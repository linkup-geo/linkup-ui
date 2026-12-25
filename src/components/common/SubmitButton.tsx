import { Button, type ButtonProps } from "@mui/material";

import { useStarted } from "@/hooks/useStarted";

/**
 * Submits a form, once the page's scripts run. Before that the browser would
 * send the form itself and put its fields, passwords included, into the URL.
 */
export default function SubmitButton({ disabled, ...props }: ButtonProps) {
  const isStarted = useStarted();
  return (
    <Button
      type="submit"
      variant="contained"
      disabled={disabled || !isStarted}
      {...props}
    />
  );
}
