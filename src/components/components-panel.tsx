"use client"

export function ComponentsPanel() {
  function handleDragStart(e: React.DragEvent, label: string) {
    e.dataTransfer.setData("text/plain", label);
    e.dataTransfer.effectAllowed = "copy";
  }

  return (
    <div className="flex h-full flex-col rounded-lg border-l-4 border-l-orange-500 border-r border-t border-b border-zinc-200 bg-white">
      <div className="border-b border-zinc-100 px-4 py-3">
        <h2 className="text-sm font-semibold text-zinc-800">Components</h2>
      </div>
      <div className="flex-1 overflow-auto p-3">
          <div className="flex flex-wrap gap-2">
          {Array.from({ length: 9 }).map((_, i) => (
            <div
              key={i}
              draggable
              onDragStart={(e) => handleDragStart(e, `Box ${i + 1}`)}
              className="size-24 cursor-grab rounded-lg border border-zinc-200 bg-zinc-50 transition-colors hover:border-zinc-300 hover:bg-zinc-100 active:cursor-grabbing"
            />
          ))}
        </div>
      </div>
    </div>
  )
}
