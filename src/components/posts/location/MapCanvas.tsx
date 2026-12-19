import { MapContainer } from "react-leaflet";

import OsmTileLayer from "@/components/maps/OsmTileLayer";
import { LOCATION_DEFAULT_COORDINATES } from "@/constants/posts";
import type { Coordinates } from "@/types/post";

import LocationMarker from "../create-post/LocationMarker";
import MapUpdater from "./MapUpdater";
import RadiusCircle from "./RadiusCircle";

export type MapCanvasProps = {
  mapCenter?: [number, number];
  handleSelect: (coordinates: Coordinates) => Promise<void>;
  zoom: number;
  /** Draws a circle of this size around the selected point. */
  radiusKm?: number;
};

export default function MapCanvas({
  mapCenter,
  handleSelect,
  zoom,
  radiusKm,
}: MapCanvasProps) {
  return (
    <MapContainer
      center={mapCenter ?? LOCATION_DEFAULT_COORDINATES}
      zoom={zoom}
      style={{ height: "100%", width: "100%" }}
    >
      <OsmTileLayer />
      {mapCenter && <MapUpdater center={mapCenter} />}
      <LocationMarker onSelect={handleSelect} position={mapCenter} />
      {mapCenter && radiusKm && (
        <RadiusCircle center={mapCenter} radiusKm={radiusKm} />
      )}
    </MapContainer>
  );
}
