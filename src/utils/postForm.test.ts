import { describe, expect, it } from "vitest";

import type { Post } from "@/types/post";

import { buildCreatePostForm, buildEditPostForm } from "./postForm";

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

const entries = (form: FormData) =>
  Object.fromEntries([...form.keys()].map((key) => [key, form.getAll(key)]));

describe("buildCreatePostForm", () => {
  it("sends a 0 coordinate", () => {
    const form = buildCreatePostForm(
      "Hi",
      { latitude: 0, longitude: 0, address: "" },
      [],
    );
    expect(entries(form)).toEqual({
      Content: ["Hi"],
      Latitude: ["0"],
      Longitude: ["0"],
    });
  });

  it("sends no location when none is picked", () => {
    expect(entries(buildCreatePostForm("Hi", null, []))).toEqual({
      Content: ["Hi"],
    });
  });
});

describe("buildEditPostForm", () => {
  it("sends nothing when nothing changed", () => {
    const form = buildEditPostForm(
      post,
      "Hello",
      { latitude: 0, longitude: 0, address: "Null Island" },
      [],
      [],
    );
    expect(entries(form)).toEqual({});
  });

  it("sends both coordinates when only one changed", () => {
    const form = buildEditPostForm(
      post,
      "Hello",
      { latitude: 0, longitude: 1, address: "Null Island" },
      [],
      ["photo-1"],
    );
    expect(entries(form)).toEqual({
      Latitude: ["0"],
      Longitude: ["1"],
      PhotosToDelete: ["photo-1"],
    });
  });
});
