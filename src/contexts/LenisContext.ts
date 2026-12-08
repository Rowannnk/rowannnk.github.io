import { createContext, useContext, useSyncExternalStore } from "react";
import type Lenis from "lenis";

type LenisStore = {
  subscribe: (listener: () => void) => () => void;
  getSnapshot: () => Lenis | null;
  set: (instance: Lenis | null) => void;
};

export function createLenisStore(): LenisStore {
  let instance: Lenis | null = null;
  const listeners = new Set<() => void>();

  return {
    subscribe(listener) {
      listeners.add(listener);

      return () => {
        listeners.delete(listener);
      };
    },

    getSnapshot() {
      return instance;
    },

    set(nextInstance) {
      if (instance === nextInstance) return;

      instance = nextInstance;
      listeners.forEach((listener) => listener());
    },
  };
}

export const LenisContext = createContext<LenisStore>(createLenisStore());

export function useLenis() {
  const store = useContext(LenisContext);

  return useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getSnapshot,
  );
}
