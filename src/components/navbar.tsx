"use client"

import { ThemeToggle } from "./theme-toggle"

export function Navbar() {
  return (
    <nav className="mx-4 flex items-center justify-between rounded-xl border border-zinc-300 bg-white px-5 py-2.5 shadow-sm">
      <div className="flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-zinc-900 text-xs font-bold text-white">
          D
        </div>
        <span className="text-sm font-semibold text-zinc-800">Design Arena</span>
      </div>

      <div className="flex items-center gap-4">
        <ThemeToggle />
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-200 text-xs font-semibold text-zinc-600 ring-1 ring-zinc-300">
            U
          </div>
          <span className="text-xs font-medium text-zinc-600">user profile</span>
        </div>
      </div>
    </nav>
  )
}
