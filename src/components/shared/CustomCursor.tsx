"use client";

import { useCursor } from "@/hooks/useCursor";

export const CustomCursor = () => {
  const { dotRef, ringRef } = useCursor();

  return (
    <>
      <div
        ref={dotRef}
        className="cursor-dot hidden h-2 w-2 bg-primary mix-blend-difference md:block"
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className="cursor-ring hidden h-10 w-10 border border-primary/40 md:block"
        aria-hidden="true"
      />
    </>
  );
};
