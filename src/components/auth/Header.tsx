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
import { usePathname } from "next/navigation";
import { useState } from "react";

import logo from "@/assets/logo.svg";
import {
  RouterButton,
  RouterLink,
  RouterListItemButton,
} from "@/components/common/RouterLinks";
import { HEADER_HEIGHT } from "@/theme";

import AuthButton from "./AuthButton";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Locations", href: "/locations" },
  { label: "Search", href: "/search" },
  { label: "Analytics", href: "/analytics" },
] as const;

const ACTIVE = '&[aria-current="page"]';

function Brand({ size }: { size: number }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      <Box component="img" src={logo.src} alt="" sx={{ height: size }} />
      <Typography variant="h6" component="span" sx={{ fontWeight: 700 }}>
        LinkUp
      </Typography>
    </Box>
  );
}

export default function Header() {
  const pathname = usePathname();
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
        color: "text.primary",
        pt: "env(safe-area-inset-top)",
      }}
    >
      <Container maxWidth="lg">
        <Toolbar
          disableGutters
          sx={{ justifyContent: "space-between", minHeight: HEADER_HEIGHT }}
        >
          <RouterLink
            href="/"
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
              gap: 1,
            }}
          >
            {NAV_ITEMS.map((item) => (
              <RouterButton
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                color="inherit"
                sx={{
                  [ACTIVE]: { color: "primary.main" },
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
        >
          <Box sx={{ p: 2 }}>
            <Brand size={32} />
          </Box>
          <List>
            {NAV_ITEMS.map((item) => (
              <ListItem key={item.href} disablePadding>
                <RouterListItemButton
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  sx={{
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
