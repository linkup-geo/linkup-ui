import type React from "react";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { postSchema, type PostFormValues } from "@/schemas/postSchemas";
import { deletePostById, updatePost } from "@/api/posts";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { MAX_IMAGES_COUNT } from "@/constants/posts";

type UseEditPostProps = {
  postId: string;
  initialPost?: Post;
};

export default function useEditPost({ postId, initialPost }: UseEditPostProps) {
  const navigate = useNavigate();

  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [deletedImages, setDeletedImages] = useState<string[]>([]);
  const [location, setLocation] = useState<PostLocation | null>(null);

  const availableImagesCount =
    MAX_IMAGES_COUNT - (initialPost?.photos.length ?? 0) - selectedImages.length + deletedImages.length;

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm<PostFormValues>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      content: initialPost?.content || "",
    },
  });

  const contentValue = watch("content") ?? "";

  const {
    mutate: handleEditPost,
    isPending: isEditPending,
    isError: isEditError,
    error: editError,
  } = useMutation({
    mutationFn: updatePost,
    onSuccess: () => {
      navigate({ to: "/", search: { sort: "recent" } });
    },
    onError: (error: any) => {
      console.error("Failed to update post:", error);
    },
  });

  useEffect(() => {
    if (!initialPost) return;

    reset({
      content: initialPost.content,
    });

    const latitude = Number(initialPost?.latitude);
    const longitude = Number(initialPost?.longitude);

    if (!isNaN(latitude) && !isNaN(longitude)) {
      const initialLocation: PostLocation = {
        latitude,
        longitude,
        address: initialPost.address,
      };
      setLocation(initialLocation);
    }
  }, [initialPost]);

  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (initialPost == null) return;
    const files = Array.from(event.target.files || []);
    const filesToAdd = files.slice(0, availableImagesCount);

    setSelectedImages((prev) => [...prev, ...filesToAdd]);
    event.target.value = "";
  };

  const handleRemoveSelectedImage = (index: number) => {
    setSelectedImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleRemoveExistingImage = (publicId: string) => {
    setDeletedImages((prev) => [...prev, publicId]);
  };

  const onEditPost = async (data: PostFormValues) => {
    if (initialPost == null) return;

    const formData = new FormData();
    if (data.content != initialPost.content) formData.append("Content", data.content);
    // The API moves a post only when it gets both coordinates.
    const { latitude, longitude } = data;
    if (
      latitude != null &&
      longitude != null &&
      (latitude !== Number(initialPost.latitude) || longitude !== Number(initialPost.longitude))
    ) {
      formData.append("Latitude", String(latitude));
      formData.append("Longitude", String(longitude));
    }
    if (data.address && data.address != initialPost.address) formData.append("Address", data.address);
    selectedImages.forEach((file) => {
      formData.append("PhotosToAdd", file);
    });
    deletedImages.forEach((file) => {
      formData.append("PhotosToDelete", file);
    });

    handleEditPost({ postId, data: formData });
  };

  const {
    mutate: handleDeletePost,
    isPending: isDeletePending,
    isError: isDeleteError,
    error: deleteError,
  } = useMutation({
    mutationFn: () => {
      if (!initialPost) return Promise.reject();
      return deletePostById(initialPost.id);
    },
    onSuccess: () => {
      navigate({ to: "/", search: { sort: "recent" } });
    },
    onError: (error: any) => {
      console.error("Failed to delete post:", error);
    },
  });

  return {
    onEditPost,
    handleSubmit,
    control,
    errors,
    contentValue,
    handleImageSelect,
    handleRemoveSelectedImage,
    handleRemoveExistingImage,
    selectedImages,
    location,
    setLocation,
    isEditPending,
    isEditError,
    editError,
    handleDeletePost,
    isDeletePending,
    isDeleteError,
    deleteError,
    availableImagesCount,
  };
}
