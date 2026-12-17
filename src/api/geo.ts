import type {
  Bounds,
  Cluster,
  Coordinates,
  HeatmapPoint,
  TimestampedPostLocation,
} from "@/types/post";

import { apiClient } from "./clients";

/** The address at a point, or an empty string when it can't be found. */
export async function reverseGeocode({
  latitude,
  longitude,
}: Coordinates): Promise<string> {
  try {
    const { data } = await apiClient.get<string | null>("/geo/reverse", {
      params: { lat: latitude, lon: longitude },
    });
    return data ?? "";
  } catch {
    return "";
  }
}

/** A starting point for the map, guessed by the API from the request. */
export async function getDefaultLocation(): Promise<Coordinates> {
  const { data } = await apiClient.get<Coordinates>("/geo/default");
  return data;
}

export async function getHeatmapPoints(
  bounds: Bounds,
  zoom: number,
): Promise<HeatmapPoint[]> {
  const { data } = await apiClient.get<HeatmapPoint[]>(
    "/posts/heatmap-points",
    { params: { ...bounds, zoom } },
  );
  return data;
}

export async function getClusters(): Promise<Cluster[]> {
  const { data } = await apiClient.get<Cluster[]>("/posts/clusters");
  return data;
}

export async function getUserPostLocations(
  userId: string,
): Promise<TimestampedPostLocation[]> {
  const { data } = await apiClient.get<TimestampedPostLocation[]>(
    "/posts/post-locations",
    { params: { userId } },
  );
  return data;
}
