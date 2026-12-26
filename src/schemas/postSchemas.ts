import { z } from "zod";

export const POST_MAX_LENGTH = 300;

export const postSchema = z.object({
  content: z
    .string()
    .trim()
    .min(5, "Content is too short")
    .max(
      POST_MAX_LENGTH,
      `Content must be at most ${POST_MAX_LENGTH} characters`,
    ),
});

export type PostFormValues = z.infer<typeof postSchema>;
