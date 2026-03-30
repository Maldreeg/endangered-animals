"use client";

import { GlobePolaroids } from "@/components/ui/cobe-globe-polaroids";

export default function GlobePolaroidsDemo() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center overflow-hidden bg-white p-8">
      <div className="w-full max-w-lg">
        <GlobePolaroids />
      </div>
    </div>
  );
}