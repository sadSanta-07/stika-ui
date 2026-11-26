"use client";

import { useEffect, type ReactNode } from "react";
import { ClerkProvider, UserButton, useAuth, useClerk } from "@clerk/nextjs";

type SyncPayload = {
  isLoaded: boolean;
  isSignedIn: boolean;
  openSignIn: () => void;
  renderUserButton: () => ReactNode;
};

function ClerkBridge({
  onAuthSync,
  children,
}: {
  onAuthSync: (payload: SyncPayload) => void;
  children: ReactNode;
}) {
  const { isLoaded, isSignedIn } = useAuth();
  const clerk = useClerk();

  useEffect(() => {
    onAuthSync({
      isLoaded,
      isSignedIn: Boolean(isSignedIn),
      openSignIn: () => clerk.openSignIn(),
      renderUserButton: () => <UserButton />,
    });
  }, [isLoaded, isSignedIn, clerk, onAuthSync]);

  return <>{children}</>;
}

export function ActiveClerk({
  onAuthSync,
  children,
}: {
  onAuthSync: (payload: SyncPayload) => void;
  children: ReactNode;
}) {
  return (
    <ClerkProvider prefetchUI={false}>
      <ClerkBridge onAuthSync={onAuthSync}>{children}</ClerkBridge>
    </ClerkProvider>
  );
}
