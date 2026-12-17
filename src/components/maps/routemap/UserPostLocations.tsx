import { MapOutlined } from "@mui/icons-material";
import { CircularProgress } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import type { LatLngTuple } from "leaflet";
import { MapContainer, Marker, Polyline, Popup } from "react-leaflet";

import { getUserPostLocations } from "@/api/geo";
import { queryKeys } from "@/api/queryKeys";
import { RouterLink } from "@/components/common/RouterLinks";
import StatusPage from "@/components/common/StatusPage";
import OsmTileLayer from "@/components/maps/OsmTileLayer";
import { DEFAULT_ZOOM } from "@/constants/posts";
import { defaultMarkerIcon } from "@/utils/defaultMarkerIcon";

/** The user's posts on a map, joined in the order they were posted. */
export default function UserPostLocations({ userId }: { userId: string }) {
  const {
    data: locations,
    isPending,
    isError,
  } = useQuery({
    queryKey: queryKeys.userPostLocations(userId),
    queryFn: () => getUserPostLocations(userId),
  });

  if (isPending) {
    return <CircularProgress sx={{ display: "block", mx: "auto", mt: 4 }} />;
  }
  if (isError || locations.length === 0) {
    return (
      <StatusPage
        icon={<MapOutlined />}
        title={isError ? "Couldn't load the map" : "No places yet"}
        description={
          isError ? undefined : "Posts with a location will show up here."
        }
      />
    );
  }

  const path: LatLngTuple[] = locations.map((l) => [l.latitude, l.longitude]);

  return (
    <MapContainer
      center={path[0]}
      zoom={DEFAULT_ZOOM}
      style={{ height: "100%", width: "100%" }}
      worldCopyJump
    >
      <OsmTileLayer />
      <Polyline
        positions={path}
        pathOptions={{ color: "#2e7d32", weight: 3, dashArray: "5, 8" }}
      />
      {locations.map((location, i) => (
        <Marker
          key={location.postId}
          position={path[i]}
          icon={defaultMarkerIcon}
        >
          <Popup>
            {format(new Date(location.createdAt), "d MMM yyyy, HH:mm")}
            <br />
            <RouterLink
              to="/posts/$postId"
              params={{ postId: location.postId }}
              sx={{ color: "primary.main", fontWeight: 600 }}
            >
              Open post
            </RouterLink>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
