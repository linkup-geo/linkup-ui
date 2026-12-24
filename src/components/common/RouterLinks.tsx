/** MUI components that navigate with Next.js. */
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
import type { Route } from "next";
import NextLink from "next/link";

type To<Props> = Omit<Props, "href"> & { href: Route };

export function RouterLink(props: To<LinkProps>) {
  return (
    <Link component={NextLink} underline="none" color="inherit" {...props} />
  );
}

export function RouterButton(props: To<ButtonProps>) {
  return <Button component={NextLink} {...props} />;
}

export function RouterIconButton(props: To<IconButtonProps>) {
  return <IconButton component={NextLink} {...props} />;
}

export function RouterListItemButton(props: To<ListItemButtonProps>) {
  return <ListItemButton component={NextLink} {...props} />;
}
