import { useMediaQuery, useTheme } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { MapContainer } from "react-leaflet";

import { getHeatmapPoints } from "@/api/geo";
import { queryKeys } from "@/api/queryKeys";
import OsmTileLayer from "@/components/maps/OsmTileLayer";
import {
  HEATMAP_DEFAULT_COORDINATES_DESKTOP,
  HEATMAP_DEFAULT_COORDINATES_MOBILE,
  HEATMAP_ZOOM,
} from "@/constants/posts";
import type { Bounds, Cluster } from "@/types/post";

import ClusterMarker from "./ClusterMarker";
import WeightedPointsLayer from "./WeightedPointsLayer";

type HeatMapProps = {
  style?: React.CSSProperties;
  selectedCluster: Cluster | null;
};

export default function Heatmap({ style, selectedCluster }: HeatMapProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [bounds, setBounds] = useState<Bounds | null>(null);
  const [zoom, setZoom] = useState<number>(HEATMAP_ZOOM);

  const { data: points = [] } = useQuery({
    queryKey: queryKeys.heatmap(bounds, zoom),
    queryFn: () => getHeatmapPoints(bounds!, zoom),
    enabled: !!bounds,
  });

  return (
    <MapContainer
      key={isMobile ? "mobile" : "desktop"}
      center={
        isMobile
          ? HEATMAP_DEFAULT_COORDINATES_MOBILE
          : HEATMAP_DEFAULT_COORDINATES_DESKTOP
      }
      zoom={zoom}
      worldCopyJump
      style={{ outline: "none", ...style }}
      className="no-outline"
    >
      <OsmTileLayer />

      <WeightedPointsLayer
        points={points}
        onBoundsChange={setBounds}
        onZoomChange={setZoom}
      />

      {selectedCluster && <ClusterMarker cluster={selectedCluster} />}
    </MapContainer>
  );
}
