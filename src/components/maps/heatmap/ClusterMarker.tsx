import { useEffect } from "react";
import { Marker, Popup, useMap } from "react-leaflet";

import type { Cluster } from "@/types/post";
import { defaultMarkerIcon } from "@/utils/defaultMarkerIcon";
import { plural } from "@/utils/plural";

export default function ClusterMarker({ cluster }: { cluster: Cluster }) {
  const map = useMap();

  useEffect(() => {
    map.setView([cluster.latitude, cluster.longitude], 5, { animate: true });
  }, [cluster, map]);

  return (
    <Marker
      position={[cluster.latitude, cluster.longitude]}
      icon={defaultMarkerIcon}
    >
      <Popup>
        <strong>{cluster.name}</strong>
        <br />
        {plural(cluster.count, "post")}
      </Popup>
    </Marker>
  );
}
