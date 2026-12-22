import { TravelExploreOutlined } from "@mui/icons-material";
import { Box } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

import { getDefaultLocation } from "@/api/geo";
import StatusPage from "@/components/common/StatusPage";
import Map from "@/components/posts/location/Map";
import RadiusSelect from "@/components/posts/location/RadiusSelect";
import FilteringTabs from "@/components/posts/post-list/FilteringTabs";
import PostFeed from "@/components/posts/post-list/PostFeed";
import { DEFAULT_RADIUS_KM, DEFAULT_ZOOM } from "@/constants/posts";
import { locationsSearchSchema } from "@/schemas/searchSchemas";

export const Route = createFileRoute("/locations")({
  validateSearch: locationsSearchSchema,
  head: () => ({ meta: [{ title: "Posts nearby · LinkUp" }] }),
  component: LocationsPage,
});

function LocationsPage() {
  const {
    sort,
    latitude,
    longitude,
    radius = DEFAULT_RADIUS_KM,
  } = Route.useSearch();
  const navigate = Route.useNavigate();
  const hasLocation = latitude != null && longitude != null;

  const update = (changes: Partial<ReturnType<typeof Route.useSearch>>) =>
    navigate({ search: (prev) => ({ ...prev, ...changes }), replace: true });

  // Without a point in the URL, start where the API guesses the visitor is.
  useEffect(() => {
    if (hasLocation) return;
    let cancelled = false;
    getDefaultLocation()
      .then((point) => {
        if (!cancelled)
          navigate({
            search: (prev) => ({ ...prev, ...point }),
            replace: true,
          });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [hasLocation, navigate]);

  return (
    <>
      <Box sx={{ position: "relative" }}>
        <Map
          mapCenter={hasLocation ? [latitude, longitude] : undefined}
          handleSelect={async (point) => update(point)}
          zoom={DEFAULT_ZOOM}
          boxStyles={{ height: { xs: 260, sm: 320 }, mb: 0 }}
        />
        <Box sx={{ position: "absolute", top: 10, right: 10, zIndex: 1000 }}>
          <RadiusSelect
            radius={radius}
            onChange={(next) => update({ radius: next })}
          />
        </Box>
      </Box>

      <FilteringTabs sort={sort} setFilter={(next) => update({ sort: next })} />

      <Box
        sx={{ width: "100%", maxWidth: 650, mx: "auto", py: { xs: 2, sm: 4 } }}
      >
        {hasLocation ? (
          <PostFeed
            filters={{ sort, latitude, longitude, radius }}
            emptyTitle="No posts around here"
            emptyDescription="Try a bigger radius or another place on the map."
          />
        ) : (
          <StatusPage
            icon={<TravelExploreOutlined />}
            title="Pick a place"
            description="Click the map to see posts near that point."
          />
        )}
      </Box>
    </>
  );
}
