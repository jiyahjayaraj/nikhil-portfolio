"use client";

import CustomCursor from "./CustomCursor";
import GrainOverlay from "./GrainOverlay";

interface ClientWrapperProps {
  children: React.ReactNode;
}

export default function ClientWrapper({ children }: ClientWrapperProps) {
  return (
    <>
      <CustomCursor />
      <GrainOverlay />
      {children}
    </>
  );
}
