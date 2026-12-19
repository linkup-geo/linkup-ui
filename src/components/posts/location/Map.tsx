import { Box, type SxProps, type Theme } from "@mui/material";
import dynamic from "next/dynamic";

import type { MapCanvasProps } from "./MapCanvas";

// Leaflet only works in a browser. The box holds the map's place meanwhile.
const MapCanvas = dynamic(() => import("./MapCanvas"), { ssr: false });

type MapProps = MapCanvasProps & { boxStyles?: SxProps<Theme> };

export default function Map({ boxStyles, ...props }: MapProps) {
  return (
    <Box sx={{ height: 400, isolation: "isolate", ...boxStyles }}>
      <MapCanvas {...props} />
    </Box>
  );
}
