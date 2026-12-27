import type { UploadedPhoto } from "@/types/post";

import { apiClient } from "./clients";

type UploadPermit = { url: string; fields: Record<string, string> };

/** Photos that are already uploaded: sending a post again doesn't repeat them. */
const uploaded = new WeakMap<File, UploadedPhoto>();

/** The size as shown, which for phone photos may be the stored one turned. */
async function measure(file: File) {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    return { width: image.naturalWidth, height: image.naturalHeight };
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function upload(file: File, { url, fields }: UploadPermit) {
  const form = new FormData();
  for (const [name, value] of Object.entries(fields)) form.append(name, value);
  form.append("file", file);

  const response = await fetch(url, { method: "POST", body: form });
  if (!response.ok) throw new Error(`Uploading a photo failed`);
  const answer = (await response.json()) as {
    public_id: string;
    version: number;
    signature: string;
    width: number;
    height: number;
  };

  const { width, height } = await measure(file).catch(() => answer);
  uploaded.set(file, {
    publicId: answer.public_id,
    version: answer.version,
    signature: answer.signature,
    width,
    height,
  });
}

/**
 * Uploads photos straight to the image storage, with the API's permission.
 * Returns the storage's signed receipts, in the same order, for the post.
 */
export async function uploadPhotos(files: File[]): Promise<UploadedPhoto[]> {
  const missing = files.filter((file) => !uploaded.has(file));
  if (missing.length > 0) {
    const { data: permits } = await apiClient.post<UploadPermit[]>(
      "/posts/photo-uploads",
      { count: missing.length },
    );
    // Wait for all of them, so one failure doesn't lose the others' receipts.
    const results = await Promise.allSettled(
      missing.map((file, index) => upload(file, permits[index])),
    );
    if (results.some(({ status }) => status === "rejected")) {
      throw new PhotoUploadError();
    }
  }
  return files.map((file) => uploaded.get(file)!);
}

export class PhotoUploadError extends Error {
  override message = "Some photos couldn't be uploaded. Please try again.";
}
