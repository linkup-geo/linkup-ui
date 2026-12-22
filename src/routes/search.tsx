import { Search } from "@mui/icons-material";
import { InputAdornment, TextField } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";

import PageColumn from "@/components/common/PageColumn";
import StickyBar from "@/components/common/StickyBar";
import RecommendedUsers from "@/components/people/recommended/RecommendedUsers";
import SearchedUsers from "@/components/people/searched/SearchedUsers";
import { userSearchSchema } from "@/schemas/searchSchemas";

export const Route = createFileRoute("/search")({
  validateSearch: userSearchSchema,
  head: () => ({ meta: [{ title: "Find people · LinkUp" }] }),
  component: UsersSearchPage,
});

function UsersSearchPage() {
  const { query } = Route.useSearch();
  const navigate = Route.useNavigate();

  return (
    <PageColumn>
      <StickyBar>
        <TextField
          type="search"
          size="small"
          fullWidth
          // On a touch screen this would open the keyboard over the page.
          autoFocus={window.matchMedia("(hover: hover)").matches}
          placeholder="Search people by name"
          value={query}
          onChange={(event) =>
            navigate({ search: { query: event.target.value }, replace: true })
          }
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
