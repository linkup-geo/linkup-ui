import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { createPost, reverseGeocode } from "@/api/posts";
import { MAX_IMAGES_COUNT } from "@/constants/posts";
import { type PostFormValues, postSchema } from "@/schemas/postSchemas";

export default function useCreatePost() {
  const navigate = useNavigate();
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [location, setLocation] = useState<PostLocation | null>(null);

  const {
    mutate: handleCreatePost,
    isPending,
    isError,
  } = useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      navigate({ to: "/", search: { sort: "recent" } });
    },
    onError: (error: any) => {
      console.error("Failed to create post:", error);
    },
  });

  const {
    handleSubmit,
    control,
    formState: { errors },
    watch,
  } = useForm<PostFormValues>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      content: "",
    },
  });

  const contentValue = watch("content") || "";

  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setSelectedImages((prev) => [...prev, ...files].slice(0, MAX_IMAGES_COUNT));
  };

  const handleRemoveImage = (index: number) => {
    setSelectedImages((prev) => prev.filter((_, i) => i !== index));
  };

  const onSubmit = (data: PostFormValues) => {
    const formData = new FormData();

    formData.append("Content", data.content);

    if (data.latitude) formData.append("Latitude", String(data.latitude));
    if (data.longitude) formData.append("Longitude", String(data.longitude));
    if (data.address) formData.append("Address", data.address);

    selectedImages.forEach((file) => {
      formData.append("PostPhotos", file);
    });

    handleCreatePost(formData);
  };

  const requestUserLocation = () => {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords;
      const address = await reverseGeocode(pos.coords);
      setLocation({ latitude, longitude, address });
    });
  };

  useEffect(() => {
    requestUserLocation();
  }, []);

  return {
    onSubmit,
    handleSubmit,
    control,
    isPending,
    isError,
    errors,
    contentValue,
    handleImageSelect,
    handleRemoveImage,
    selectedImages,
    location,
    setLocation,
  };
}
