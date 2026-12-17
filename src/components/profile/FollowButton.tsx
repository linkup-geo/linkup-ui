import PersonAddIcon from "@mui/icons-material/PersonAdd";
import PersonRemoveIcon from "@mui/icons-material/PersonRemove";
import { Button, type ButtonProps } from "@mui/material";

import { useAuth } from "@/contexts/AuthProvider";
import { useFollow } from "@/hooks/useFollow";
import { showApiError, showLoginRequired } from "@/utils/toasts";

type FollowButtonProps = {
  userId: string;
  isFollowed: boolean;
  /** Called after the server accepts the change. */
  onChange?: (isFollowed: boolean) => void;
  showIcon?: boolean;
} & Pick<ButtonProps, "size" | "sx">;

export default function FollowButton({
  userId,
  isFollowed,
  onChange,
  showIcon = false,
  size = "small",
  sx,
}: FollowButtonProps) {
  const { isLoggedIn } = useAuth();
  const follow = useFollow();

  const handleClick = () => {
    if (!isLoggedIn) return showLoginRequired("Log in to follow people");
    const next = !isFollowed;
    follow.mutate(
      { userId, isFollowed: next },
      {
        onSuccess: () => onChange?.(next),
        onError: (error) => showApiError(error, "Couldn't update the follow"),
      },
    );
  };

  return (
    <Button
      variant={isFollowed ? "outlined" : "contained"}
      size={size}
      disabled={follow.isPending}
      onClick={handleClick}
      startIcon={
        showIcon ? (
          isFollowed ? (
            <PersonRemoveIcon />
          ) : (
            <PersonAddIcon />
          )
        ) : undefined
      }
      sx={{ minWidth: 100, flexShrink: 0, ...sx }}
    >
      {isFollowed ? "Following" : "Follow"}
    </Button>
  );
}
