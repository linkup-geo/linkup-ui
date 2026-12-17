import { ErrorOutlineOutlined } from "@mui/icons-material";
import { Button } from "@mui/material";
import { type ErrorComponentProps, useRouter } from "@tanstack/react-router";

import StatusPage from "./StatusPage";

export default function ErrorPage({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <StatusPage
      icon={<ErrorOutlineOutlined />}
      title="Something went wrong"
      description="Please try again. If it keeps happening, reload the page."
      action={
        <Button
          variant="contained"
          onClick={() => {
            reset();
            router.invalidate();
          }}
        >
          Try again
        </Button>
      }
    />
  );
}
