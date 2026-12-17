import CenterFocusStrongIcon from "@mui/icons-material/CenterFocusStrong";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import PlaceIcon from "@mui/icons-material/Place";
import {
  Box,
  IconButton,
  Menu,
  MenuItem,
  Paper,
  Typography,
} from "@mui/material";
import { useState } from "react";

import type { Cluster } from "@/types/post";

type ClusterItemProps = {
  cluster: Cluster;
  onSelect: (cluster: Cluster) => void;
  isSelected: boolean;
  onOpenLocations: (cluster: Cluster) => void;
};

export default function ClusterItem({
  cluster,
  onSelect,
  isSelected,
  onOpenLocations,
}: ClusterItemProps) {
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);

  const openMenu = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setMenuAnchor(event.currentTarget);
  };

  const closeMenu = () => setMenuAnchor(null);

  const handleOpenLocations = () => {
    closeMenu();
    onOpenLocations(cluster);
  };

  const handleCenterMap = () => {
    closeMenu();
    onSelect(cluster);
  };

  return (
    <Paper
      onClick={() => onSelect(cluster)}
      sx={{
        p: 2,
        mb: 2,
        width: "100%",
        borderRadius: 3,
        cursor: "pointer",
        transition: "0.2s ease",
        "&:hover": {
          boxShadow: 4,
          backgroundColor: isSelected ? "#abf2aa" : "#bff4be",
        },
        backgroundColor: isSelected ? "#abf2aa" : "background.default",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Box>
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: "bold",
            }}
          >
            {cluster.name}
          </Typography>

          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            {cluster.count} posts
          </Typography>
        </Box>

        <IconButton onClick={openMenu}>
          <MoreVertIcon />
        </IconButton>

        <Menu
          anchorEl={menuAnchor}
          open={Boolean(menuAnchor)}
          onClose={(e: React.MouseEvent<HTMLButtonElement>) => {
            e.stopPropagation();
            closeMenu();
          }}
        >
          <MenuItem onClick={handleOpenLocations}>
            <PlaceIcon sx={{ mr: 1 }} />
            View Posts
          </MenuItem>

          <MenuItem onClick={handleCenterMap}>
            <CenterFocusStrongIcon sx={{ mr: 1 }} />
            Center Map Here
          </MenuItem>
        </Menu>
      </Box>
    </Paper>
  );
}
