import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { type ChangeEvent, useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { reverseGeocode } from "@/api/geo";
import { uploadPhotos } from "@/api/photos";
import { createPost } from "@/api/posts";
import { queryKeys } from "@/api/queryKeys";
import { MAX_IMAGES_COUNT } from "@/constants/posts";
import { type PostFormValues, postSchema } from "@/schemas/postSchemas";
import type { PostLocation } from "@/types/post";
import { postHref } from "@/utils/links";
import { keepUsablePhotos } from "@/utils/photoFiles";
import { buildCreatePost } from "@/utils/postPayload";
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
    mutationFn: async ({ content }: PostFormValues) => {
      const photos = await uploadPhotos(selectedImages);
      return createPost(buildCreatePost(content, location, photos));
    },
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
    const files = keepUsablePhotos(Array.from(event.target.files ?? []));
    setSelectedImages((prev) => [...prev, ...files].slice(0, MAX_IMAGES_COUNT));
    event.target.value = "";
  };

  const handleRemoveImage = (index: number) =>
    setSelectedImages((prev) => prev.filter((_, i) => i !== index));

  const submit = form.handleSubmit((values) => mutation.mutate(values));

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
