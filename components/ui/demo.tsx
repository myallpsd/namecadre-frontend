"use client"

import { GlobePulse } from "@/components/ui/cobe-globe-pulse"

export default function GlobePulseDemo() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center overflow-hidden bg-background p-8 dark:bg-background">
      <div className="aspect-square w-full max-w-lg">
        <GlobePulse className="h-full w-full" />
      </div>
    </div>
  )
}
