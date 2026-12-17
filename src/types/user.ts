/** The signed-in user (`GET /auth/me`). */
export type CurrentUser = {
  id: string;
  displayName: string;
  email: string;
  isVerified: boolean;
  followersCount: number;
  followingCount: number;
};

/** Someone else's profile (`GET /users/{id}`). */
export type UserProfile = {
  id: string;
  displayName: string;
  isVerified: boolean;
  followersCount: number;
  followingCount: number;
  isFollowing: boolean;
};

export type UserSummary = {
  id: string;
  displayName: string;
};

export type RecommendedUser = {
  user: UserSummary;
  sameLocationsCount: number | null;
  followersCount: number | null;
};

export type SearchedUser = {
  id: string;
  displayName: string;
  isFollowed: boolean;
};

export type LoginPayload = {
  email: string;
  password: string;
};

export type RegisterPayload = {
  email: string;
  displayName: string;
  password: string;
};
