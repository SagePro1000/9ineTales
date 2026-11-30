"use client";

import Link from "next/link";
import { createContext, useContext, useState, type ReactNode } from "react";

export type AudienceRole = "reader" | "creator" | "both";

type WaitlistContextValue = {
  role: AudienceRole;
  setRole: (role: AudienceRole) => void;
  chooseRole: (role: AudienceRole) => void;
  resetVersion: number;
  setPreviewComplete: (complete: boolean) => void;
};

const WaitlistContext = createContext<WaitlistContextValue | null>(null);

export function WaitlistProvider({
  children,
  initialRole = "reader",
}: {
  children: ReactNode;
  initialRole?: AudienceRole;
}) {
  const [role, setRole] = useState<AudienceRole>(initialRole);
  const [resetVersion, setResetVersion] = useState(0);
  const [previewComplete, setPreviewComplete] = useState(false);

  function chooseRole(nextRole: AudienceRole) {
    setRole(nextRole);
    if (previewComplete) {
      setResetVersion((version) => version + 1);
      setPreviewComplete(false);
    }
  }

  return (
    <WaitlistContext.Provider
      value={{ role, setRole, chooseRole, resetVersion, setPreviewComplete }}
    >
      {children}
    </WaitlistContext.Provider>
  );
}

export function useWaitlist() {
  const context = useContext(WaitlistContext);
  if (!context)
    throw new Error("Waitlist controls must be inside WaitlistProvider.");
  return context;
}

export function AudienceLink({
  role,
  className,
  children,
}: {
  role: "reader" | "creator";
  className?: string;
  children: ReactNode;
}) {
  const href = role === "creator" ? "/creator" : "/reader";
  return (
    <Link href={href} scroll={false} className={className} data-role-target={role}>
      {children}
    </Link>
  );
}