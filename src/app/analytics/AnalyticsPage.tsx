"use client";

import { PlaceOutlined } from "@mui/icons-material";
import { Box, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import dynamic from "next/dynamic";
import { useState } from "react";

import { getClusters } from "@/api/geo";
import { queryKeys } from "@/api/queryKeys";
import ClusterItem from "@/components/analytics/ClusterItem";
import RouteLoader from "@/components/common/RouteLoader";
import StatusPage from "@/components/common/StatusPage";
import { HEADER_HEIGHT } from "@/theme";
import type { Cluster } from "@/types/post";

// Leaflet only works in a browser.
const Heatmap = dynamic(() => import("@/components/maps/heatmap/Heatmap"), {
  ssr: false,
});

// The header's bottom line adds a pixel to its height.
const MAP_TOP = { xs: HEADER_HEIGHT.xs + 1, sm: HEADER_HEIGHT.sm + 1 };

export default function AnalyticsPage() {
  const [selectedCluster, setSelectedCluster] = useState<Cluster | null>(null);
  const {
    data: clusters,
    isPending,
    isError,
  } = useQuery({ queryKey: queryKeys.clusters, queryFn: getClusters });

  return (
    <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" } }}>
      {/* The map stays in view while the list scrolls. */}
      <Box
        sx={{
          position: "sticky",
          top: MAP_TOP,
          zIndex: 1,
          isolation: "isolate",
          width: { xs: "100%", md: "60%" },
          height: {
            xs: "clamp(160px, 40dvh, 360px)",
            md: `calc(100dvh - ${MAP_TOP.sm}px - env(safe-area-inset-top))`,
          },
        }}
      >
        <Heatmap
          style={{ height: "100%", width: "100%" }}
          selectedCluster={selectedCluster}
        />
      </Box>

      <Box sx={{ flex: 1, minWidth: 0, bgcolor: "background.paper" }}>
        <Typography
          variant="h2"
          component="h1"
          sx={{ px: { xs: 2, sm: 3 }, py: 2 }}
        >
          Popular places
        </Typography>
        {isPending ? (
          <RouteLoader label="Loading places" />
        ) : isError || clusters.length === 0 ? (
          <StatusPage
            icon={<PlaceOutlined />}
            title={isError ? "Couldn't load the places" : "No places yet"}
          />
        ) : (
          <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0 }}>
            {clusters.map((cluster) => (
              <ClusterItem
                key={cluster.id}
                cluster={cluster}
                isSelected={cluster.id === selectedCluster?.id}
                onSelect={setSelectedCluster}
              />
            ))}
          </Box>
        )}
      </Box>
    </Box>
  );
}
