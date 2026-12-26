import { describe, expect, it } from "vitest";

import type { Post } from "@/types/post";

import { buildCreatePost, buildEditPost } from "./postPayload";

const post: Post = {
  id: "p1",
  content: "Hello",
  latitude: 0,
  longitude: 0,
  address: "Null Island",
  createdAt: "2026-01-01T00:00:00Z",
  photos: [],
  reactionCount: 0,
  isLikedByCurrentUser: false,
  commentCount: 0,
  author: { id: "u1", displayName: "Alice" },
} as Post;

describe("buildCreatePost", () => {
  it("sends a 0 coordinate", () => {
    const form = buildCreatePost(
      "Hi",
      { latitude: 0, longitude: 0, address: "" },
      [],
    );
    expect(form).toEqual({
      content: "Hi",
      latitude: 0,
      longitude: 0,
      photos: [],
    });
  });

  it("sends no location when none is picked", () => {
    expect(buildCreatePost("Hi", null, [])).toEqual({
      content: "Hi",
      photos: [],
    });
  });
});

describe("buildEditPost", () => {
  it("sends nothing when nothing changed", () => {
    const form = buildEditPost(
      post,
      "Hello",
      { latitude: 0, longitude: 0, address: "Null Island" },
      [],
      [],
    );
    expect(form).toEqual({});
  });

  it("sends both coordinates when only one changed", () => {
    const form = buildEditPost(
      post,
      "Hello",
      { latitude: 0, longitude: 1, address: "Null Island" },
      [],
      ["photo-1"],
    );
    expect(form).toEqual({
      latitude: 0,
      longitude: 1,
      photosToDelete: ["photo-1"],
    });
  });
});
