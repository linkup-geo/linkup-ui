import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** False in the server's HTML and while the page starts, then true. */
export const useStarted = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
