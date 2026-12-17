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
      <RouterIconButton to="/profile" aria-label="Your profile">
        {user && (
          <UserAvatar id={user.id} size={34} displayName={user.displayName} />
        )}
      </RouterIconButton>
    );
  }

  return (
    <RouterButton to="/login" variant="outlined" size="small">
      Log in
    </RouterButton>
  );
}
