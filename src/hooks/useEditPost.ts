import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { type ChangeEvent, useState } from "react";
import { useForm } from "react-hook-form";

import { deletePost, updatePost } from "@/api/posts";
import { queryKeys } from "@/api/queryKeys";
import { MAX_IMAGES_COUNT } from "@/constants/posts";
import { type PostFormValues, postSchema } from "@/schemas/postSchemas";
import type { Post, PostLocation } from "@/types/post";
import { buildEditPostForm, postLocationOf } from "@/utils/postForm";
import { showSuccess } from "@/utils/toasts";

/** Edit form for a loaded post. Mount it once the post is available. */
export default function useEditPost(post: Post) {
  const navigate = useNavigate();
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
    mutationFn: (form: FormData) => updatePost(post.id, form),
    onSuccess: async () => {
      await refreshCaches();
      showSuccess("Post updated");
      navigate({ to: "/posts/$postId", params: { postId: post.id } });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => deletePost(post.id),
    onSuccess: async () => {
      queryClient.removeQueries({ queryKey: queryKeys.post(post.id) });
      await queryClient.invalidateQueries({ queryKey: queryKeys.postLists });
      showSuccess("Post deleted");
      navigate({ to: "/", search: { sort: "recent" } });
    },
  });

  const handleImageSelect = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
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

  const submit = form.handleSubmit(({ content }) =>
    editMutation.mutate(
      buildEditPostForm(post, content, location, selectedImages, deletedImages),
    ),
  );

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
