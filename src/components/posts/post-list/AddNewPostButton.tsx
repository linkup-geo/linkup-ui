import { Add } from "@mui/icons-material";
import { Fab } from "@mui/material";
import { Link } from "@tanstack/react-router";

export default function AddNewPostButton() {
  return (
    <Fab
      component={Link}
      to="/create-post"
      color="primary"
      aria-label="Create a post"
      sx={{ position: "fixed", bottom: 24, right: 24 }}
    >
      <Add />
    </Fab>
  );
}
