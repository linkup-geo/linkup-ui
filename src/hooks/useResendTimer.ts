import { useEffect, useState } from "react";

import { getVerificationCooldown } from "@/api/auth";

const RESEND_TIMEOUT_SECONDS = 30;

/** Seconds until the verification email can be resent; 0 means now. */
export function useResendTimer() {
  // Wait for the server's cooldown before allowing a resend.
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);

  useEffect(() => {
    getVerificationCooldown()
      .then((seconds) => setSecondsLeft(Math.max(0, seconds)))
      .catch(() => setSecondsLeft(0));
  }, []);

  const isCounting = !!secondsLeft;
  useEffect(() => {
    if (!isCounting) return;
    const interval = setInterval(
      () => setSecondsLeft((seconds) => Math.max(0, (seconds ?? 1) - 1)),
      1000,
    );
    return () => clearInterval(interval);
  }, [isCounting]);

  return {
    secondsLeft: secondsLeft ?? 0,
    canResend: secondsLeft === 0,
    startResendTimer: () => setSecondsLeft(RESEND_TIMEOUT_SECONDS),
  };
}
