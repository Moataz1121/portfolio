"use client";

import { MotionConfig } from "motion/react";

export default function Providers({ children }: { children: React.ReactNode }) {
  // "user" = respect the OS "reduce motion" setting: transforms are dropped, fades stay.
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
