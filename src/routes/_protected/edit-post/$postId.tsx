import {
  Alert,
  Box,
  Card,
  CardContent,
  Divider,
  Typography,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { getPostById } from "@/api/posts";
import Header from "@/components/auth/Header";
import ContentField from "@/components/posts/create-post/ContentField";
import LocationModal from "@/components/posts/create-post/LocationModal";
import SelectedImagesList from "@/components/posts/create-post/SelectedImagesList";
import SelectLocationButton from "@/components/posts/create-post/SelectLocationButton";
import UserInfoSection from "@/components/posts/create-post/UserInfoSection";
import EditPostActions from "@/components/posts/edit-post/EditPostActions";
import PostNotFound from "@/components/posts/post-list/PostNotFound";
import PostsLoading from "@/components/posts/post-list/PostsLoading";
import useEditPost from "@/hooks/useEditPost";
import { extractApiErrorMessage } from "@/utils/extractErrorMessage";

export const Route = createFileRoute("/_protected/edit-post/$postId")({
  component: EditPostPage,
});

export default function EditPostPage() {
  const { postId } = Route.useParams();

  const {
    data: initialPost,
    isLoading: isPostLoading,
    isError: isPostError,
  } = useQuery({
    queryKey: ["posts", postId],
    queryFn: () => getPostById({ postId }),
    enabled: !!postId,
  });

  const {
    onEditPost,
    handleSubmit,
    control,
    errors,
    contentValue,
    isEditPending,
    isEditError,
    editError,
    handleRemoveSelectedImage,
    handleRemoveExistingImage,
    selectedImages,
    location,
    setLocation,
    handleImageSelect,
    handleDeletePost,
    isDeletePending,
    isDeleteError,
    deleteError,
    availableImagesCount,
  } = useEditPost({ postId, initialPost });

  const [modalOpen, setModalOpen] = useState(false);

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "background.default" }}>
      <Header />
      <Box
        sx={{ mx: "auto", width: "100%", maxWidth: 650, py: { xs: 0, sm: 8 } }}
      >
        {isPostLoading ? (
          <PostsLoading cardNumber={1} />
        ) : isPostError ? (
          <PostNotFound />
        ) : (
          <Box
            component="form"
            onSubmit={handleSubmit((data) =>
              onEditPost({ ...data, ...location }),
            )}
          >
            <Card sx={{ maxWidth: 600, width: "100%" }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
                  Edit Post
                </Typography>

                {isEditError && (
                  <Alert severity="error" sx={{ mb: 3 }}>
                    Failed to update post.{" "}
                    {extractApiErrorMessage(editError, "")}
                  </Alert>
                )}

                {isDeleteError && (
                  <Alert severity="error" sx={{ mb: 3 }}>
                    Failed to delete post.{" "}
                    {extractApiErrorMessage(deleteError, "")}
                  </Alert>
                )}

                <UserInfoSection />
                <ContentField
                  control={control}
                  errors={errors}
                  value={contentValue}
                />
                <SelectedImagesList
                  selectedImages={selectedImages}
                  existingImages={initialPost?.photos}
                  handleRemoveSelectedImage={handleRemoveSelectedImage}
                  handleRemoveExistingImage={handleRemoveExistingImage}
                />
                <SelectLocationButton
                  location={location}
                  setLocation={setLocation}
                  setModalOpen={setModalOpen}
                />

                <Divider sx={{ mb: 3 }} />

                <EditPostActions
                  handleImageSelect={handleImageSelect}
                  handleDeletePost={handleDeletePost}
                  isEditPending={isEditPending}
                  isDeletePending={isDeletePending}
                  availableImagesCount={availableImagesCount}
                />
              </CardContent>
            </Card>
          </Box>
        )}
      </Box>

      <LocationModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={(loc) => setLocation(loc)}
        initialLocation={location}
      />
    </Box>
  );
}
