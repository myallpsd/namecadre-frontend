"use client"

import { GlobePulse } from "@/components/ui/cobe-globe-pulse"

export default function GlobePulseDemo() {
  return (
    <div className="mx-auto w-full max-w-xl">
      <div className="aspect-square w-full">
        <GlobePulse className="h-full w-full" />
      </div>
    </div>
  )
}
