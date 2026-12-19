import {
  Alert,
  Box,
  Card,
  CardContent,
  Divider,
  Typography,
} from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import ContentField from "@/components/posts/create-post/ContentField";
import CreatePostActions from "@/components/posts/create-post/CreatePostActions";
import LocationModal from "@/components/posts/create-post/LocationModal";
import SelectedImagesList from "@/components/posts/create-post/SelectedImagesList";
import SelectLocationButton from "@/components/posts/create-post/SelectLocationButton";
import UserInfoSection from "@/components/posts/create-post/UserInfoSection";
import useCreatePost from "@/hooks/useCreatePost";
import { extractApiErrorMessage } from "@/utils/extractErrorMessage";

export const Route = createFileRoute("/_protected/create-post")({
  head: () => ({ meta: [{ title: "New post · LinkUp" }] }),
  component: CreatePostPage,
});

function CreatePostPage() {
  const {
    form,
    submit,
    mutation,
    selectedImages,
    handleImageSelect,
    handleRemoveImage,
    location,
    setLocation,
  } = useCreatePost();
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <Box
      component="form"
      onSubmit={submit}
      noValidate
      sx={{ mx: "auto", width: "100%", maxWidth: 640, py: { xs: 0, sm: 3 } }}
    >
      <Card
        sx={{
          borderRadius: { xs: 0, sm: 2 },
          borderInlineWidth: { xs: 0, sm: "1px" },
        }}
      >
        <CardContent>
          <Typography variant="h2" component="h1" sx={{ mb: 2 }}>
            New post
          </Typography>

          {mutation.isError && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {extractApiErrorMessage(
                mutation.error,
                "Failed to create the post. Please try again.",
              )}
            </Alert>
          )}

          <UserInfoSection />
          <ContentField control={form.control} />
          <SelectedImagesList
            selectedImages={selectedImages}
            handleRemoveSelectedImage={handleRemoveImage}
          />
          <SelectLocationButton
            location={location}
            onRemove={() => setLocation(null)}
            setModalOpen={setModalOpen}
          />

          <Divider sx={{ my: 2 }} />

          <CreatePostActions
            selectedImages={selectedImages}
            handleImageSelect={handleImageSelect}
            isPending={mutation.isPending}
          />
        </CardContent>
      </Card>

      <LocationModal
        open={modalOpen}
        initialLocation={location}
        onClose={() => setModalOpen(false)}
        onSave={setLocation}
      />
    </Box>
  );
}
