import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** False while the built HTML is being hydrated, true from then on. Guards anything the server cannot know. */
export const useHydrated = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
