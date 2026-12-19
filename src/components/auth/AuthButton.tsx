import {
  RouterButton,
  RouterIconButton,
} from "@/components/common/RouterLinks";
import { useAuth } from "@/contexts/AuthProvider";

import UserAvatar from "./UserAvatar";

export default function AuthButton() {
  const { user, isLoggedIn } = useAuth();

  if (isLoggedIn) {
    return (
      <RouterIconButton href="/profile" aria-label="Your profile">
        {user && (
          <UserAvatar id={user.id} size={34} displayName={user.displayName} />
        )}
      </RouterIconButton>
    );
  }

  return (
    <RouterButton href="/login" color="inherit" sx={{ whiteSpace: "nowrap" }}>
      Log in
    </RouterButton>
  );
}
