import { TravelExploreOutlined } from "@mui/icons-material";
import { Box } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

import { getDefaultLocation } from "@/api/geo";
import PageColumn from "@/components/common/PageColumn";
import StatusPage from "@/components/common/StatusPage";
import Map from "@/components/posts/location/Map";
import RadiusCircle from "@/components/posts/location/RadiusCircle";
import RadiusPicker from "@/components/posts/location/RadiusPicker";
import FilteringTabs from "@/components/posts/post-list/FilteringTabs";
import PostFeed from "@/components/posts/post-list/PostFeed";
import {
  DEFAULT_RADIUS_KM,
  DEFAULT_ZOOM,
  RADIUS_OPTIONS_KM,
} from "@/constants/posts";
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
          boxStyles={{ height: "clamp(220px, 45dvh, 440px)" }}
        >
          {hasLocation && (
            <RadiusCircle center={[latitude, longitude]} radiusKm={radius} />
          )}
        </Map>
        <Box
          sx={{
            position: "absolute",
            top: 12,
            right: { xs: 0, sm: 12 },
            left: { xs: 0, sm: "auto" },
            display: "flex",
            justifyContent: "center",
            pointerEvents: "none",
            "& > *": { pointerEvents: "auto" },
          }}
        >
          <RadiusPicker
            radius={radius}
            onChange={(next) => update({ radius: next })}
          />
        </Box>
      </Box>

      <PageColumn>
        <FilteringTabs
          sort={sort}
          setFilter={(next) => update({ sort: next })}
        />
        {hasLocation ? (
          <PostFeed
            filters={{ sort, latitude, longitude, radius }}
            emptyTitle="No posts around here"
            emptyDescription="Try a bigger radius or another place on the map."
            endTitle="That's everything around here"
            endDescription={
              radius < Math.max(...RADIUS_OPTIONS_KM)
                ? "Try a bigger radius or another place on the map."
                : "Try another place on the map."
            }
          />
        ) : (
          <StatusPage
            icon={<TravelExploreOutlined />}
            title="Pick a place"
            description="Tap the map to see posts near that point."
          />
        )}
      </PageColumn>
    </>
  );
}
