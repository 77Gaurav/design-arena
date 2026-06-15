"use client"

export function CanvasPanel() {
  return (
    <div className="relative flex h-full flex-col rounded-lg border-l-4 border-l-blue-500 border-r border-t border-b border-zinc-200 bg-white">
      <div className="flex flex-1 items-center justify-center">
        <span className="select-none text-2xl font-semibold tracking-tight text-zinc-300">
          Canvas
        </span>
      </div>

      <div className="absolute bottom-4 left-4 flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 shadow-sm">
        <button className="rounded px-2 py-1 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900">
          Zoom
        </button>
        <span className="text-zinc-200">|</span>
        <button className="rounded px-2 py-1 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900">
          Pan
        </button>
        <span className="text-zinc-200">|</span>
        <button className="rounded px-2 py-1 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900">
          Select
        </button>
        <span className="text-zinc-200">|</span>
        <button className="rounded px-2 py-1 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900">
          Delete
        </button>
      </div>
    </div>
  )
}
