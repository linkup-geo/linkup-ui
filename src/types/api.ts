/** One page of a cursor-paged list. `nextCursor` is null on the last page. */
export type PagedResult<T> = {
  items: T[];
  nextCursor: string | null;
};

/** RFC 7807 error body returned by the API. */
export type ProblemDetails = {
  title?: string;
  status?: number;
  code?: string;
  /** Field name to messages; only on validation errors. */
  errors?: Record<string, string[]>;
};
