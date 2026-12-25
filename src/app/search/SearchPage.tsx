"use client";

import { Search } from "@mui/icons-material";
import { InputAdornment, TextField } from "@mui/material";
import { startTransition, useEffect, useOptimistic, useRef } from "react";

import PageColumn from "@/components/common/PageColumn";
import StickyBar from "@/components/common/StickyBar";
import RecommendedUsers from "@/components/people/recommended/RecommendedUsers";
import SearchedUsers from "@/components/people/searched/SearchedUsers";
import { replaceSearch, useSearch } from "@/hooks/useSearch";
import { userSearchSchema } from "@/schemas/searchSchemas";

export default function SearchPage() {
  const { query } = useSearch(userSearchSchema);
  // The URL updates a moment later; the field must show each key at once.
  const [text, setText] = useOptimistic(query);

  // On a touch screen this would open the keyboard over the page.
  const field = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (window.matchMedia("(hover: hover)").matches) field.current?.focus();
  }, []);

  const search = (next: string) =>
    startTransition(() => {
      setText(next);
      replaceSearch({ query: next || undefined });
    });

  return (
    <PageColumn>
      <StickyBar>
        <TextField
          type="search"
          size="small"
          fullWidth
          inputRef={field}
          placeholder="Search people by name"
          value={text}
          onChange={(event) => search(event.target.value)}
          slotProps={{
            htmlInput: { "aria-label": "Search people by name" },
            input: {
              sx: { bgcolor: "background.paper", height: 44 },
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
            },
          }}
        />
      </StickyBar>
      {query.trim() ? <SearchedUsers query={query} /> : <RecommendedUsers />}
    </PageColumn>
  );
}
