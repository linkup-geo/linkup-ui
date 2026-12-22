import { Menu as MenuIcon } from "@mui/icons-material";
import {
  AppBar,
  Box,
  Container,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Toolbar,
  Typography,
} from "@mui/material";
import { useState } from "react";

import logo from "@/assets/logo.svg";
import {
  RouterButton,
  RouterLink,
  RouterListItemButton,
} from "@/components/common/RouterLinks";

import AuthButton from "./AuthButton";

const NAV_ITEMS = [
  { label: "Home", to: "/", exact: true },
  { label: "Locations", to: "/locations", exact: false },
  { label: "Search", to: "/search", exact: false },
  { label: "Analytics", to: "/analytics", exact: false },
] as const;

// TanStack Router marks the link of the current page with data-status="active".
const ACTIVE = '&[data-status="active"]';

function Brand({ size }: { size: number }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      <Box component="img" src={logo} alt="" sx={{ height: size }} />
      <Typography variant="h6" component="span" sx={{ fontWeight: 700 }}>
        LinkUp
      </Typography>
    </Box>
  );
}

export default function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <AppBar
      position="sticky"
      color="default"
      elevation={0}
      sx={{
        borderBottom: 1,
        borderColor: "divider",
        bgcolor: "background.paper",
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: "space-between" }}>
          <RouterLink
            to="/"
            aria-label="LinkUp home"
            sx={{
              color: "inherit",
              textDecoration: "none",
              userSelect: "none",
            }}
          >
            <Brand size={36} />
          </RouterLink>

          <Box
            component="nav"
            aria-label="Main"
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              gap: 2,
            }}
          >
            {NAV_ITEMS.map((item) => (
              <RouterButton
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.exact, includeSearch: false }}
                color="inherit"
                sx={{
                  fontWeight: 500,
                  borderRadius: 0,
                  borderBottom: 2,
                  borderColor: "transparent",
                  [ACTIVE]: {
                    borderColor: "primary.main",
                    color: "primary.main",
                  },
                }}
              >
                {item.label}
              </RouterButton>
            ))}
            <AuthButton />
          </Box>

          <Box
            sx={{ display: { xs: "flex", md: "none" }, alignItems: "center" }}
          >
            <AuthButton />
            <IconButton
              color="inherit"
              aria-label="Open menu"
              edge="end"
              onClick={() => setDrawerOpen(true)}
              sx={{ ml: 1 }}
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </Container>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        sx={{ display: { md: "none" }, "& .MuiDrawer-paper": { width: 240 } }}
      >
        <Box
          component="nav"
          aria-label="Main"
          onClick={() => setDrawerOpen(false)}
          sx={{ textAlign: "center" }}
        >
          <Box sx={{ display: "flex", justifyContent: "center", p: 2 }}>
            <Brand size={32} />
          </Box>
          <List>
            {NAV_ITEMS.map((item) => (
              <ListItem key={item.to} disablePadding>
                <RouterListItemButton
                  to={item.to}
                  activeOptions={{ exact: item.exact, includeSearch: false }}
                  sx={{
                    textAlign: "center",
                    [ACTIVE]: {
                      color: "primary.main",
                      bgcolor: "action.selected",
                    },
                  }}
                >
                  <ListItemText primary={item.label} />
                </RouterListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
}
