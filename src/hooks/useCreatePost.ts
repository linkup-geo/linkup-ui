import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { type ChangeEvent, useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { reverseGeocode } from "@/api/geo";
import { createPost } from "@/api/posts";
import { queryKeys } from "@/api/queryKeys";
import { MAX_IMAGES_COUNT } from "@/constants/posts";
import { type PostFormValues, postSchema } from "@/schemas/postSchemas";
import type { PostLocation } from "@/types/post";
import { postHref } from "@/utils/links";
import { buildCreatePostForm } from "@/utils/postForm";
import { showSuccess } from "@/utils/toasts";

export default function useCreatePost() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [location, setLocation] = useState<PostLocation | null>(null);

  const form = useForm<PostFormValues>({
    resolver: zodResolver(postSchema),
    defaultValues: { content: "" },
  });

  const mutation = useMutation({
    mutationFn: createPost,
    onSuccess: async (postId) => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.postLists });
      showSuccess("Post published");
      router.push(postHref(postId));
    },
  });

  // Suggest the device's location; the user can change or remove it.
  useEffect(() => {
    navigator.geolocation?.getCurrentPosition(async ({ coords }) => {
      const { latitude, longitude } = coords;
      const address = await reverseGeocode({ latitude, longitude });
      setLocation((current) => current ?? { latitude, longitude, address });
    });
  }, []);

  const handleImageSelect = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    setSelectedImages((prev) => [...prev, ...files].slice(0, MAX_IMAGES_COUNT));
    event.target.value = "";
  };

  const handleRemoveImage = (index: number) =>
    setSelectedImages((prev) => prev.filter((_, i) => i !== index));

  const submit = form.handleSubmit(({ content }) =>
    mutation.mutate(buildCreatePostForm(content, location, selectedImages)),
  );

  return {
    form,
    submit,
    mutation,
    selectedImages,
    handleImageSelect,
    handleRemoveImage,
    location,
    setLocation,
  };
}
