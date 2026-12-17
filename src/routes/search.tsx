import { Search } from "@mui/icons-material";
import { Box, Card, InputAdornment, TextField } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";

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
    <Box
      sx={{ width: "100%", maxWidth: 650, mx: "auto", py: { xs: 2, sm: 4 } }}
    >
      <Card sx={{ borderRadius: { xs: 0, sm: 4 } }}>
        <Box sx={{ p: 2 }}>
          <TextField
            type="search"
            fullWidth
            autoFocus
            placeholder="Search people by name"
            value={query}
            onChange={(event) =>
              navigate({ search: { query: event.target.value }, replace: true })
            }
            slotProps={{
              htmlInput: { "aria-label": "Search people by name" },
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              },
            }}
          />
        </Box>
        {query.trim() ? <SearchedUsers query={query} /> : <RecommendedUsers />}
      </Card>
    </Box>
  );
}
