import { Avatar } from "@mui/material";

type UserAvatarProps = {
  id: string;
  displayName: string;
  size?: number;
};

function stringToHue(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash) % 360;
}

function initialsOf(name: string): string {
  const [first = "?", second = ""] = name.trim().split(/\s+/);
  return (first[0] + (second[0] ?? "")).toUpperCase();
}

export default function UserAvatar({
  id,
  displayName,
  size = 56,
}: UserAvatarProps) {
  const hue = stringToHue(id);

  return (
    <Avatar
      alt={displayName}
      sx={{
        background: `linear-gradient(135deg, hsl(${hue}, 70%, 60%), hsl(${(hue + 40) % 360}, 70%, 70%))`,
        width: size,
        height: size,
        fontSize: size / 2.5,
        fontWeight: 700,
        color: "rgba(0, 0, 0, 0.8)",
        border: "2px solid rgba(0, 0, 0, 0.15)",
      }}
    >
      {initialsOf(displayName)}
    </Avatar>
  );
}
