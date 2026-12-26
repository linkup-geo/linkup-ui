import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { type ChangeEvent, useState } from "react";
import { useForm } from "react-hook-form";

import { uploadPhotos } from "@/api/photos";
import { deletePost, updatePost } from "@/api/posts";
import { queryKeys } from "@/api/queryKeys";
import { MAX_IMAGES_COUNT } from "@/constants/posts";
import { type PostFormValues, postSchema } from "@/schemas/postSchemas";
import type { Post, PostLocation } from "@/types/post";
import { postHref } from "@/utils/links";
import { keepUsablePhotos } from "@/utils/photoFiles";
import { buildEditPost, postLocationOf } from "@/utils/postPayload";
import { showSuccess } from "@/utils/toasts";

/** Edit form for a loaded post. Mount it once the post is available. */
export default function useEditPost(post: Post) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [deletedImages, setDeletedImages] = useState<string[]>([]);
  const [location, setLocation] = useState<PostLocation | null>(() =>
    postLocationOf(post),
  );

  const availableImagesCount =
    MAX_IMAGES_COUNT -
    post.photos.length +
    deletedImages.length -
    selectedImages.length;

  const form = useForm<PostFormValues>({
    resolver: zodResolver(postSchema),
    defaultValues: { content: post.content },
  });

  const refreshCaches = () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: queryKeys.postLists }),
      queryClient.invalidateQueries({ queryKey: queryKeys.post(post.id) }),
    ]);

  const editMutation = useMutation({
    mutationFn: async ({ content }: PostFormValues) => {
      const photos = await uploadPhotos(selectedImages);
      await updatePost(
        post.id,
        buildEditPost(post, content, location, photos, deletedImages),
      );
    },
    onSuccess: async () => {
      await refreshCaches();
      showSuccess("Post updated");
      router.push(postHref(post.id));
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => deletePost(post.id),
    onSuccess: async () => {
      queryClient.removeQueries({ queryKey: queryKeys.post(post.id) });
      await queryClient.invalidateQueries({ queryKey: queryKeys.postLists });
      showSuccess("Post deleted");
      router.push("/");
    },
  });

  const handleImageSelect = (event: ChangeEvent<HTMLInputElement>) => {
    const files = keepUsablePhotos(Array.from(event.target.files ?? []));
    setSelectedImages((prev) => [
      ...prev,
      ...files.slice(0, availableImagesCount),
    ]);
    event.target.value = "";
  };

  const handleRemoveSelectedImage = (index: number) =>
    setSelectedImages((prev) => prev.filter((_, i) => i !== index));

  const handleRemoveExistingImage = (publicId: string) =>
    setDeletedImages((prev) => [...prev, publicId]);

  const submit = form.handleSubmit((values) => editMutation.mutate(values));

  return {
    form,
    submit,
    editMutation,
    deleteMutation,
    selectedImages,
    deletedImages,
    availableImagesCount,
    handleImageSelect,
    handleRemoveSelectedImage,
    handleRemoveExistingImage,
    location,
    setLocation,
  };
}
