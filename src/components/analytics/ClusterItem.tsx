import { Box, ButtonBase, Typography } from "@mui/material";

import { RouterButton } from "@/components/common/RouterLinks";
import { DEFAULT_RADIUS_KM } from "@/constants/posts";
import type { Cluster } from "@/types/post";
import { plural } from "@/utils/plural";

type ClusterItemProps = {
  cluster: Cluster;
  isSelected: boolean;
  onSelect: (cluster: Cluster) => void;
};

/** A popular place: the row shows it on the map, the link opens its posts. */
export default function ClusterItem({
  cluster,
  isSelected,
  onSelect,
}: ClusterItemProps) {
  return (
    <Box
      component="li"
      sx={{
        display: "flex",
        alignItems: "center",
        pr: { xs: 1, sm: 2 },
        borderTop: 1,
        borderColor: "divider",
        bgcolor: isSelected ? "action.selected" : undefined,
        "@media (hover: hover)": {
          "&:hover": {
            bgcolor: isSelected ? "action.selected" : "action.hover",
          },
        },
      }}
    >
      <ButtonBase
        onClick={() => onSelect(cluster)}
        aria-pressed={isSelected}
        sx={{
          flex: 1,
          minWidth: 0,
          justifyContent: "flex-start",
          textAlign: "left",
          px: { xs: 2, sm: 3 },
          py: 1.5,
          "&:focus-visible": {
            outline: 2,
            outlineOffset: -4,
            borderRadius: 1,
          },
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="subtitle1" noWrap>
            {cluster.name}
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            {plural(cluster.count, "post")}
          </Typography>
        </Box>
      </ButtonBase>
      <RouterButton
        to="/locations"
        search={{
          latitude: cluster.latitude,
          longitude: cluster.longitude,
          radius: DEFAULT_RADIUS_KM,
        }}
        size="small"
        sx={{ flexShrink: 0, color: "text.primary" }}
      >
        View posts
      </RouterButton>
    </Box>
  );
}
