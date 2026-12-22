import { Button } from "@mui/material";

import { useAuth } from "@/contexts/AuthProvider";
import { useFollow } from "@/hooks/useFollow";
import { showApiError, showLoginRequired } from "@/utils/toasts";

type FollowButtonProps = {
  userId: string;
  isFollowed: boolean;
  /** Called after the server accepts the change. */
  onChange?: (isFollowed: boolean) => void;
  /** Filled, for a page's main action; lists use the quiet outline. */
  prominent?: boolean;
};

export default function FollowButton({
  userId,
  isFollowed,
  onChange,
  prominent = false,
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
      variant={prominent && !isFollowed ? "contained" : "outlined"}
      size={prominent ? "medium" : "small"}
      disabled={follow.isPending}
      onClick={handleClick}
      sx={{
        minWidth: 104,
        flexShrink: 0,
        ...(isFollowed && { color: "text.secondary", borderColor: "divider" }),
      }}
    >
      {isFollowed ? "Following" : "Follow"}
    </Button>
  );
}
