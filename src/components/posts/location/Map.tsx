import { Box, type SxProps, type Theme } from "@mui/material";
import type { ReactNode } from "react";
import { MapContainer } from "react-leaflet";

import OsmTileLayer from "@/components/maps/OsmTileLayer";
import { LOCATION_DEFAULT_COORDINATES } from "@/constants/posts";
import type { Coordinates } from "@/types/post";

import LocationMarker from "../create-post/LocationMarker";
import MapUpdater from "./MapUpdater";

export type MapProps = {
  mapCenter?: [number, number];
  handleSelect: (coordinates: Coordinates) => Promise<void>;
  zoom: number;
  mapStyles?: React.CSSProperties;
  boxStyles?: SxProps<Theme>;
  /** Extra map layers. */
  children?: ReactNode;
};

export default function Map({
  mapCenter,
  handleSelect,
  zoom,
  mapStyles = { height: "100%", width: "100%" },
  boxStyles,
  children,
}: MapProps) {
  return (
    <Box sx={{ height: 400, isolation: "isolate", ...boxStyles }}>
      <MapContainer
        center={mapCenter ?? LOCATION_DEFAULT_COORDINATES}
        zoom={zoom}
        style={mapStyles}
      >
        <OsmTileLayer />
        {mapCenter && <MapUpdater center={mapCenter} />}
        <LocationMarker onSelect={handleSelect} position={mapCenter} />
        {children}
      </MapContainer>
    </Box>
  );
}
