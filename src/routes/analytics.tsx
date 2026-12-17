import {
  Box,
  CircularProgress,
  List,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";

import { getClusters } from "@/api/geo";
import { queryKeys } from "@/api/queryKeys";
import ClusterItem from "@/components/analytics/ClusterItem";
import Heatmap from "@/components/maps/heatmap/Heatmap";
import type { Cluster } from "@/types/post";

export const Route = createFileRoute("/analytics")({
  head: () => ({ meta: [{ title: "Analytics · LinkUp" }] }),
  component: Analytics,
});

function Analytics() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [selectedCluster, setSelectedCluster] = useState<Cluster | null>(null);
  const navigate = useNavigate();

  const { data: clusters, isLoading } = useQuery({
    queryKey: queryKeys.clusters,
    queryFn: getClusters,
  });

  const handleClusterClick = (cluster: Cluster) => {
    setSelectedCluster(cluster);
  };

  return (
    <Box>
      <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" } }}>
        <Heatmap
          style={{
            height: isMobile ? "300px" : "calc(100vh - 65px)",
            width: isMobile ? "100%" : "60%",
            position: isMobile ? "relative" : "sticky",
            top: isMobile ? 0 : "65px",
            zIndex: 1,
          }}
          selectedCluster={selectedCluster}
        />
        <Box
          sx={{
            mt: { xs: 2, md: 2 },
            maxWidth: 800,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            flexGrow: 1,
            height: {
              xs: "calc(100vh - 380px)",
              md: "100%",
            },
          }}
        >
          <Typography
            variant="h6"
            gutterBottom
            sx={{
              textAlign: "center",
              mb: { xs: 2, md: 4 },
            }}
          >
            Clusters of Posts
          </Typography>

          {isLoading ? (
            <CircularProgress />
          ) : !clusters || clusters.length === 0 ? (
            <Typography>No cluster data available.</Typography>
          ) : (
            <List
              sx={{
                overflowY: "auto",
                width: "100%",
                px: 2,
                flexGrow: 1,
              }}
            >
              {clusters.map((cluster) => (
                <ClusterItem
                  key={cluster.id}
                  cluster={cluster}
                  onSelect={handleClusterClick}
                  isSelected={cluster.id === selectedCluster?.id}
                  onOpenLocations={(c) => {
                    navigate({
                      to: "/locations",
                      search: {
                        sort: "recent",
                        latitude: c.latitude,
                        longitude: c.longitude,
                        radius: 20,
                      },
                    });
                  }}
                />
              ))}
            </List>
          )}
        </Box>
      </Box>
    </Box>
  );
}
