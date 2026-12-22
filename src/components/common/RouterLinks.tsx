/**
 * MUI components that navigate with TanStack Router, with typed `to`, `params`
 * and `search`.
 */
import {
  Button,
  type ButtonProps,
  IconButton,
  type IconButtonProps,
  Link,
  type LinkProps,
  ListItemButton,
  type ListItemButtonProps,
} from "@mui/material";
import { createLink } from "@tanstack/react-router";

export const RouterLink = createLink((props: LinkProps) => (
  <Link underline="none" color="inherit" {...props} />
));

export const RouterButton = createLink((props: ButtonProps) => (
  <Button component="a" {...props} />
));

export const RouterIconButton = createLink((props: IconButtonProps) => (
  <IconButton component="a" {...props} />
));

export const RouterListItemButton = createLink(
  (props: ListItemButtonProps<"a">) => (
    <ListItemButton component="a" {...props} />
  ),
);
