"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import dynamic from "next/dynamic";

export type AppAuthState = {
  isLoaded: boolean;
  isSignedIn: boolean;
  clerkActive: boolean;
  preloadClerk: () => void;
  openSignIn: () => void;
  renderUserButton: (() => ReactNode) | null;
};

const defaultAuthState: AppAuthState = {
  isLoaded: true,
  isSignedIn: false,
  clerkActive: false,
  preloadClerk: () => {},
  openSignIn: () => {},
  renderUserButton: null,
};

const AppAuthContext = createContext<AppAuthState>(defaultAuthState);

export function useAppAuth() {
  return useContext(AppAuthContext);
}

const loadActiveClerk = () =>
  import("./active-clerk").then((mod) => mod.ActiveClerk);

const ActiveClerk = dynamic(loadActiveClerk, {
  ssr: false,
});

const emptySubscribe = () => () => {};

function hasClerkSessionHints(): boolean {
  if (typeof window === "undefined") return false;
  const search = window.location.search;
  const hash = window.location.hash;
  if (search.includes("__clerk") || hash.includes("__clerk")) {
    return true;
  }
  const cookies = document.cookie;
  return (
    /(?:^|;\s*)__session=/.test(cookies) ||
    /(?:^|;\s*)__client_uat=(?!0(?:;|$))/.test(cookies) ||
    /(?:^|;\s*)__clerk_db_jwt=/.test(cookies)
  );
}

export function ClerkShell({ children }: { children: ReactNode }) {
  const autoActivate = useSyncExternalStore(
    emptySubscribe,
    hasClerkSessionHints,
    () => false,
  );
  const [manualActive, setManualActive] = useState(false);
  const clerkActive = autoActivate || manualActive;

  const [pendingSignIn, setPendingSignIn] = useState(false);
  const [authState, setAuthState] = useState<
    Omit<AppAuthState, "clerkActive" | "preloadClerk" | "openSignIn">
  >({
    isLoaded: true,
    isSignedIn: false,
    renderUserButton: null,
  });
  const openSignInRef = useRef<(() => void) | null>(null);

  const preloadClerk = useCallback(() => {
    void loadActiveClerk();
  }, []);

  const openSignIn = useCallback(() => {
    if (openSignInRef.current) {
      openSignInRef.current();
      return;
    }
    setPendingSignIn(true);
    setManualActive(true);
  }, []);

  const handleClerkReady = useCallback(
    (next: {
      isLoaded: boolean;
      isSignedIn: boolean;
      openSignIn: () => void;
      renderUserButton: () => ReactNode;
    }) => {
      openSignInRef.current = next.openSignIn;
      setAuthState({
        isLoaded: next.isLoaded,
        isSignedIn: next.isSignedIn,
        renderUserButton: next.renderUserButton,
      });
      if (pendingSignIn && next.isLoaded && !next.isSignedIn) {
        setPendingSignIn(false);
        next.openSignIn();
      } else if (pendingSignIn && next.isLoaded && next.isSignedIn) {
        setPendingSignIn(false);
      }
    },
    [pendingSignIn],
  );

  const value: AppAuthState = {
    ...authState,
    clerkActive,
    preloadClerk,
    openSignIn,
  };

  if (clerkActive) {
    return (
      <ActiveClerk onAuthSync={handleClerkReady}>
        <AppAuthContext.Provider value={value}>{children}</AppAuthContext.Provider>
      </ActiveClerk>
    );
  }

  return (
    <AppAuthContext.Provider value={value}>{children}</AppAuthContext.Provider>
  );
}
