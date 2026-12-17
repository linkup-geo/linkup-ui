import type { Post, PostLocation } from "@/types/post";

/** The multipart body for `POST /posts`. */
export function buildCreatePostForm(
  content: string,
  location: PostLocation | null,
  photos: File[],
): FormData {
  const form = new FormData();
  form.append("Content", content);
  if (location) {
    form.append("Latitude", String(location.latitude));
    form.append("Longitude", String(location.longitude));
    if (location.address) form.append("Address", location.address);
  }
  photos.forEach((file) => form.append("PostPhotos", file));
  return form;
}

/** The multipart body for `PATCH /posts/{id}`: only what changed. */
export function buildEditPostForm(
  post: Post,
  content: string,
  location: PostLocation | null,
  photosToAdd: File[],
  photosToDelete: string[],
): FormData {
  const form = new FormData();
  if (content !== post.content) form.append("Content", content);

  // The API moves a post only when it gets both coordinates.
  if (
    location &&
    (location.latitude !== post.latitude ||
      location.longitude !== post.longitude)
  ) {
    form.append("Latitude", String(location.latitude));
    form.append("Longitude", String(location.longitude));
  }
  if (location?.address && location.address !== post.address) {
    form.append("Address", location.address);
  }

  photosToAdd.forEach((file) => form.append("PhotosToAdd", file));
  photosToDelete.forEach((id) => form.append("PhotosToDelete", id));
  return form;
}

export function postLocationOf(post: Post): PostLocation | null {
  return post.latitude != null && post.longitude != null
    ? {
        latitude: post.latitude,
        longitude: post.longitude,
        address: post.address,
      }
    : null;
}
