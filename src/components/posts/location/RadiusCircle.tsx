import { useTheme } from "@mui/material";
import { latLng } from "leaflet";
import { useEffect, useRef } from "react";
import { Circle, useMap } from "react-leaflet";

type RadiusCircleProps = {
  center: [number, number];
  radiusKm: number;
};

/**
 * The searched area. The map zooms to it at first and when the radius changes;
 * picking another point keeps the zoom, so browsing isn't interrupted.
 */
export default function RadiusCircle({ center, radiusKm }: RadiusCircleProps) {
  const map = useMap();
  const { palette } = useTheme();
  const latestCenter = useRef(center);

  useEffect(() => {
    latestCenter.current = center;
  });

  useEffect(() => {
    const bounds = latLng(latestCenter.current).toBounds(radiusKm * 2000);
    map.fitBounds(bounds, { padding: [8, 8], maxZoom: 17, animate: false });
  }, [map, radiusKm]);

  return (
    <Circle
      center={center}
      radius={radiusKm * 1000}
      interactive={false}
      pathOptions={{
        color: palette.primary.main,
        weight: 1.5,
        fillColor: palette.primary.main,
        fillOpacity: 0.08,
      }}
    />
  );
}
