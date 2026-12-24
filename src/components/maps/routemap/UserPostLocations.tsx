import { MapOutlined } from "@mui/icons-material";
import { useTheme } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import type { LatLngTuple } from "leaflet";
import { MapContainer, Marker, Polyline, Popup } from "react-leaflet";

import { getUserPostLocations } from "@/api/geo";
import { queryKeys } from "@/api/queryKeys";
import RouteLoader from "@/components/common/RouteLoader";
import { RouterLink } from "@/components/common/RouterLinks";
import StatusPage from "@/components/common/StatusPage";
import OsmTileLayer from "@/components/maps/OsmTileLayer";
import { defaultMarkerIcon } from "@/utils/defaultMarkerIcon";
import { postHref } from "@/utils/links";

/** The user's posts on a map, joined in the order they were posted. */
export default function UserPostLocations({ userId }: { userId: string }) {
  const { palette } = useTheme();
  const {
    data: locations,
    isPending,
    isError,
  } = useQuery({
    queryKey: queryKeys.userPostLocations(userId),
    queryFn: () => getUserPostLocations(userId),
  });

  if (isPending) {
    return <RouteLoader label="Loading the map" />;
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
      bounds={path}
      boundsOptions={{ padding: [48, 48], maxZoom: 13 }}
      style={{ flex: 1, isolation: "isolate" }}
      worldCopyJump
    >
      <OsmTileLayer />
      <Polyline
        positions={path}
        pathOptions={{
          color: palette.primary.main,
          weight: 2.5,
          dashArray: "5, 8",
        }}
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
              href={postHref(location.postId)}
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
