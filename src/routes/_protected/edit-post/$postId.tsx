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

import ConfirmDialog from "@/components/common/ConfirmDialog";
import NotFoundPage from "@/components/common/NotFoundPage";
import ContentField from "@/components/posts/create-post/ContentField";
import LocationModal from "@/components/posts/create-post/LocationModal";
import SelectedImagesList from "@/components/posts/create-post/SelectedImagesList";
import SelectLocationButton from "@/components/posts/create-post/SelectLocationButton";
import UserInfoSection from "@/components/posts/create-post/UserInfoSection";
import EditPostActions from "@/components/posts/edit-post/EditPostActions";
import PostsLoading from "@/components/posts/post-list/PostsLoading";
import { useAuth } from "@/contexts/AuthProvider";
import useEditPost from "@/hooks/useEditPost";
import { usePost } from "@/hooks/usePost";
import type { Post } from "@/types/post";
import { extractApiErrorMessage } from "@/utils/extractErrorMessage";

export const Route = createFileRoute("/_protected/edit-post/$postId")({
  head: () => ({ meta: [{ title: "Edit post · LinkUp" }] }),
  component: EditPostPage,
});

function EditPostPage() {
  const { postId } = Route.useParams();
  const { user } = useAuth();
  const { data: post, isLoading } = usePost(postId);

  return (
    <Box
      sx={{ mx: "auto", width: "100%", maxWidth: 640, py: { xs: 0, sm: 3 } }}
    >
      {isLoading ? (
        <PostsLoading cardNumber={1} />
      ) : !post || post.author.id !== user?.id ? (
        <NotFoundPage
          title="Post not found"
          description="It may have been deleted, or it isn't yours to edit."
        />
      ) : (
        <EditPostForm post={post} />
      )}
    </Box>
  );
}

function EditPostForm({ post }: { post: Post }) {
  const {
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
  } = useEditPost(post);
  const [locationOpen, setLocationOpen] = useState(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  const error = editMutation.error ?? deleteMutation.error;
  const keptPhotos = post.photos.filter(
    (photo) => !deletedImages.includes(photo.publicId),
  );

  return (
    <Box component="form" onSubmit={submit} noValidate>
      <Card
        sx={{
          borderRadius: { xs: 0, sm: 2 },
          borderInlineWidth: { xs: 0, sm: "1px" },
        }}
      >
        <CardContent>
          <Typography variant="h2" component="h1" sx={{ mb: 2 }}>
            Edit post
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {editMutation.error
                ? "Failed to update the post. "
                : "Failed to delete the post. "}
              {extractApiErrorMessage(error, "")}
            </Alert>
          )}

          <UserInfoSection />
          <ContentField control={form.control} />
          <SelectedImagesList
            selectedImages={selectedImages}
            existingImages={keptPhotos}
            handleRemoveSelectedImage={handleRemoveSelectedImage}
            handleRemoveExistingImage={handleRemoveExistingImage}
          />
          <SelectLocationButton
            location={location}
            // The API can move a post but not clear its saved location.
            onRemove={
              post.latitude == null ? () => setLocation(null) : undefined
            }
            setModalOpen={setLocationOpen}
          />

          <Divider sx={{ my: 2 }} />

          <EditPostActions
            postId={post.id}
            handleImageSelect={handleImageSelect}
            handleDeletePost={() => setConfirmDeleteOpen(true)}
            isEditPending={editMutation.isPending}
            isDeletePending={deleteMutation.isPending}
            availableImagesCount={availableImagesCount}
          />
        </CardContent>
      </Card>

      <LocationModal
        open={locationOpen}
        initialLocation={location}
        onClose={() => setLocationOpen(false)}
        onSave={setLocation}
      />

      <ConfirmDialog
        open={confirmDeleteOpen}
        title="Delete this post?"
        description="The post, its photos and comments will be removed. This can't be undone."
        confirmLabel="Delete"
        destructive
        onCancel={() => setConfirmDeleteOpen(false)}
        onConfirm={() => {
          setConfirmDeleteOpen(false);
          deleteMutation.mutate();
        }}
      />
    </Box>
  );
}
