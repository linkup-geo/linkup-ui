import { Add } from "@mui/icons-material";
import { Fab } from "@mui/material";
import Link from "next/link";

export default function AddNewPostButton() {
  return (
    <Fab
      component={Link}
      href="/create-post"
      color="primary"
      aria-label="Create a post"
      sx={{
        position: "fixed",
        bottom: "calc(24px + env(safe-area-inset-bottom))",
        right: "calc(24px + env(safe-area-inset-right))",
        zIndex: 4,
      }}
    >
      <Add />
    </Fab>
  );
}
