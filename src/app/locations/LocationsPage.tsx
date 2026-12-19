"use client";

import { TravelExploreOutlined } from "@mui/icons-material";
import { Box } from "@mui/material";
import { useEffect } from "react";

import { getDefaultLocation } from "@/api/geo";
import PageColumn from "@/components/common/PageColumn";
import StatusPage from "@/components/common/StatusPage";
import Map from "@/components/posts/location/Map";
import RadiusPicker from "@/components/posts/location/RadiusPicker";
import FilteringTabs from "@/components/posts/post-list/FilteringTabs";
import PostFeed from "@/components/posts/post-list/PostFeed";
import {
  DEFAULT_RADIUS_KM,
  DEFAULT_ZOOM,
  RADIUS_OPTIONS_KM,
} from "@/constants/posts";
import { replaceSearch, useSearch } from "@/hooks/useSearch";
import { locationsSearchSchema } from "@/schemas/searchSchemas";

export default function LocationsPage() {
  const {
    sort,
    latitude,
    longitude,
    radius = DEFAULT_RADIUS_KM,
  } = useSearch(locationsSearchSchema);
  const hasLocation = latitude != null && longitude != null;

  // Without a point in the URL, start where the API guesses the visitor is.
  useEffect(() => {
    if (hasLocation) return;
    let cancelled = false;
    getDefaultLocation()
      .then((point) => {
        if (!cancelled) replaceSearch(point);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [hasLocation]);

  return (
    <>
      <Box sx={{ position: "relative" }}>
        <Map
          mapCenter={hasLocation ? [latitude, longitude] : undefined}
          handleSelect={async (point) => replaceSearch(point)}
          zoom={DEFAULT_ZOOM}
          radiusKm={radius}
          boxStyles={{ height: "clamp(220px, 45dvh, 440px)" }}
        />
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
            onChange={(next) => replaceSearch({ radius: next })}
          />
        </Box>
      </Box>

      <PageColumn>
        <FilteringTabs
          sort={sort}
          setFilter={(next) => replaceSearch({ sort: next })}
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
