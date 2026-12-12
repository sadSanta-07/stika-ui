"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  ClerkProvider,
  UserButton,
  useAuth,
  useClerk,
  useUser,
} from "@clerk/nextjs";
import posthog from "posthog-js";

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
  const { user } = useUser();
  const identifiedRef = useRef(false);

  // Sync identity with PostHog: identify with Clerk's stable user id once the
  // user is known (also covers page refresh while signed in), and reset only on
  // the transition out of a signed-in session.
  const userId = user?.id;
  useEffect(() => {
    if (!isLoaded) return;
    if (isSignedIn && userId) {
posthog.identify(userId);
      identifiedRef.current = true;
    } else if (!isSignedIn && identifiedRef.current) {
      posthog.reset();
      identifiedRef.current = false;
    }
  }, [isLoaded, isSignedIn, userId]);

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
    <ClerkProvider>
      <ClerkBridge onAuthSync={onAuthSync}>{children}</ClerkBridge>
    </ClerkProvider>
  );
}
