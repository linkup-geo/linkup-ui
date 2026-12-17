import { useMediaQuery, useTheme } from "@mui/material";
import { CircleMarker } from "react-leaflet";

import { useMapBounds } from "@/hooks/useMapBounds";
import type { HeatmapPoint } from "@/types/post";
import type { Bounds } from "@/types/post";

export default function WeightedPointsLayer({
  points,
  onBoundsChange,
  onZoomChange,
}: {
  points: HeatmapPoint[];
  onBoundsChange: (bounds: Bounds) => void;
  onZoomChange: (zoom: number) => void;
}) {
  useMapBounds(onBoundsChange, onZoomChange);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const maxCount = Math.max(...points.map((p) => p.count), 1);
  const scaleFactor = isMobile ? 12 : 15;
  return (
    <>
      {points.map((p, i) => {
        const intensity = p.count / maxCount;

        const baseRadius = 10 + Math.sqrt(intensity) * scaleFactor;

        return (
          <div key={i}>
            <CircleMarker
              center={[p.latitude, p.longitude]}
              radius={baseRadius * 1.6}
              pathOptions={{
                fillColor: "#ff0000",
                fillOpacity: 0.08,
                stroke: false,
              }}
            />

            <CircleMarker
              center={[p.latitude, p.longitude]}
              radius={baseRadius * 1.1}
              pathOptions={{
                fillColor: "#ff4500",
                fillOpacity: 0.18,
                stroke: false,
              }}
            />

            <CircleMarker
              center={[p.latitude, p.longitude]}
              radius={baseRadius * 0.6}
              pathOptions={{
                fillColor: "#ffff00",
                fillOpacity: 0.5,
                stroke: false,
              }}
            />
          </div>
        );
      })}
    </>
  );
}
