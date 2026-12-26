import type {
  CreatePostPayload,
  EditPostPayload,
  Post,
  PostLocation,
  UploadedPhoto,
} from "@/types/post";

/** The body for `POST /posts`. */
export const buildCreatePost = (
  content: string,
  location: PostLocation | null,
  photos: UploadedPhoto[],
): CreatePostPayload => ({
  content,
  ...(location && {
    latitude: location.latitude,
    longitude: location.longitude,
    ...(location.address && { address: location.address }),
  }),
  photos,
});

/** The body for `PATCH /posts/{id}`: only what changed. */
export function buildEditPost(
  post: Post,
  content: string,
  location: PostLocation | null,
  photosToAdd: UploadedPhoto[],
  photosToDelete: string[],
): EditPostPayload {
  const hasMoved =
    location &&
    (location.latitude !== post.latitude ||
      location.longitude !== post.longitude);

  return {
    ...(content !== post.content && { content }),
    // The API moves a post only when it gets both coordinates.
    ...(hasMoved && {
      latitude: location.latitude,
      longitude: location.longitude,
    }),
    ...(location?.address &&
      location.address !== post.address && { address: location.address }),
    ...(photosToAdd.length > 0 && { photosToAdd }),
    ...(photosToDelete.length > 0 && { photosToDelete }),
  };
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
