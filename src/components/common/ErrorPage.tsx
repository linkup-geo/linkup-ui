import { ErrorOutlineOutlined } from "@mui/icons-material";
import { Button } from "@mui/material";

import StatusPage from "./StatusPage";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <StatusPage
      icon={<ErrorOutlineOutlined />}
      title="Something went wrong"
      description="Please try again. If it keeps happening, reload the page."
      action={
        <Button variant="contained" onClick={retry}>
          Try again
        </Button>
      }
    />
  );
}
