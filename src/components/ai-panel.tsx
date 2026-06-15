"use client"

export function AIPanel() {
  return (
    <div className="flex h-full flex-col rounded-lg border-l-4 border-l-zinc-700 border-r border-t border-b border-zinc-200 bg-white">
      <div className="border-b border-zinc-100 px-4 py-3">
        <h2 className="text-sm font-semibold text-zinc-800">AI Panel</h2>
      </div>
      <div className="flex-1 overflow-auto p-4">
        <div className="flex h-full items-center justify-center rounded-lg border border-dashed border-zinc-300">
          <span className="text-sm text-zinc-400">Chat area</span>
        </div>
      </div>
      <div className="border-t border-zinc-100 px-4 py-3">
        <div className="rounded-lg border border-zinc-200 px-3 py-2 text-sm text-zinc-400">
          Type a message...
        </div>
      </div>
    </div>
  )
}
