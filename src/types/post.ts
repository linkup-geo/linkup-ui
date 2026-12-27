import type { UserSummary } from "./user";

export type PostPhoto = {
  id: string;
  url: string;
  publicId: string;
  /** In pixels; null for photos uploaded before the API kept sizes. */
  width: number | null;
  height: number | null;
};

/** A photo in the image storage, with the storage's signature as a receipt. */
export type UploadedPhoto = {
  publicId: string;
  version: number;
  signature: string;
  width: number;
  height: number;
};

export type CreatePostPayload = {
  content: string;
  latitude?: number;
  longitude?: number;
  address?: string;
  photos: UploadedPhoto[];
};

export type EditPostPayload = {
  content?: string;
  latitude?: number;
  longitude?: number;
  address?: string;
  photosToAdd?: UploadedPhoto[];
  /** Their `publicId`s. */
  photosToDelete?: string[];
};

export type Post = {
  id: string;
  content: string;
  latitude: number | null;
  longitude: number | null;
  address: string | null;
  reactionCount: number;
  isLikedByCurrentUser: boolean;
  commentCount: number;
  createdAt: string;
  photos: PostPhoto[];
  author: UserSummary;
};

export type PostComment = {
  id: string;
  content: string;
  postId: string;
  author: UserSummary;
  reactionCount: number;
  isLikedByCurrentUser: boolean;
  repliedTo: string | null;
  createdAt: string;
  updatedAt: string | null;
};

export type PostSort = "top" | "recent" | "following";

/** Filters of a post list. Every field takes part in the list's query key. */
export type PostListFilters = {
  sort: PostSort;
  latitude?: number;
  longitude?: number;
  radius?: number;
  authorId?: string;
  pageSize?: number;
};

export type Coordinates = {
  latitude: number;
  longitude: number;
};

export type PostLocation = Coordinates & {
  address: string | null;
};

export type TimestampedPostLocation = Coordinates & {
  postId: string;
  createdAt: string;
};

export type Bounds = {
  minLat: number;
  maxLat: number;
  minLon: number;
  maxLon: number;
};

export type HeatmapPoint = Coordinates & {
  count: number;
};

export type Cluster = Coordinates & {
  id: number;
  name: string;
  count: number;
};
