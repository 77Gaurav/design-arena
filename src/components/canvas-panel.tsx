"use client"

import { useCallback, useEffect, useRef, useState } from "react";
import { IoMdResize } from "react-icons/io";
import {
  IoArrowUp,
  IoArrowDown,
  IoArrowBack,
  IoArrowForward,
} from "react-icons/io5";

const MIN_ZOOM = 0.2;
const MAX_ZOOM = 8;
const EDGE_THRESHOLD = 8;

interface CanvasItem {
  id: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

type ResizeHandle =
  | "nw" | "n" | "ne"
  | "e"
  | "se" | "s" | "sw"
  | "w";

const ZONE_CURSOR: Record<ResizeHandle, string> = {
  nw: "cursor-nwse-resize",
  n: "cursor-ns-resize",
  ne: "cursor-nesw-resize",
  e: "cursor-ew-resize",
  se: "cursor-nwse-resize",
  s: "cursor-ns-resize",
  sw: "cursor-nesw-resize",
  w: "cursor-ew-resize",
};

const ZONE_ICON: Record<ResizeHandle, React.ReactNode> = {
  nw: <IoMdResize className="size-3 rotate-0" />,
  n: <IoArrowUp className="size-3" />,
  ne: <IoMdResize className="size-3 rotate-90" />,
  e: <IoArrowForward className="size-3" />,
  se: <IoMdResize className="size-3" />,
  s: <IoArrowDown className="size-3" />,
  sw: <IoMdResize className="size-3 -rotate-90" />,
  w: <IoArrowBack className="size-3" />,
};

export function CanvasPanel() {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [items, setItems] = useState<CanvasItem[]>([]);
  const [mode, setMode] = useState<"pan" | "click">("pan");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoverZone, setHoverZone] = useState<ResizeHandle | null>(null);
  const [indicator, setIndicator] = useState({ x: 0, y: 0, show: false });
  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
    itemId: string;
  } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isPanning = useRef(false);
  const lastPos = useRef({ x: 0, y: 0 });
  const isDragging = useRef(false);
  const dragId = useRef<string | null>(null);
  const dragOffset = useRef({ x: 0, y: 0 });
  const resizing = useRef<ResizeHandle | null>(null);
  const resizeOrig = useRef({ x: 0, y: 0, w: 0, h: 0 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    function onWheel(e: WheelEvent) {
      if (!(e.ctrlKey || e.metaKey)) return;
      e.preventDefault();
      const rect = el!.getBoundingClientRect();
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      setZoom((prev) => {
        const delta = -e.deltaY * 0.001;
        const factor = 1 + delta;
        const next = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, prev * factor));
        setPan((p) => ({
          x: cx - (cx - p.x) * (next / prev),
          y: cy - (cy - p.y) * (next / prev),
        }));
        return next;
      });
    }

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (
        (e.key === "Delete" || e.key === "Backspace") &&
        selectedId &&
        mode === "click"
      ) {
        deleteItem(selectedId);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedId, mode]);

  const screenToCanvas = useCallback(
    (clientX: number, clientY: number) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return { x: 0, y: 0 };
      return {
        x: (clientX - rect.left - pan.x) / zoom,
        y: (clientY - rect.top - pan.y) / zoom,
      };
    },
    [pan, zoom]
  );

  const itemToScreen = useCallback(
    (item: CanvasItem) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return { x: 0, y: 0, w: 0, h: 0 };
      return {
        x: rect.left + pan.x + item.x * zoom,
        y: rect.top + pan.y + item.y * zoom,
        w: item.w * zoom,
        h: item.h * zoom,
      };
    },
    [pan, zoom]
  );

  function getHoverZone(
    clientX: number,
    clientY: number,
    item: CanvasItem
  ): ResizeHandle | null {
    const s = itemToScreen(item);
    const t = EDGE_THRESHOLD;

    const onLeft = Math.abs(clientX - s.x) <= t;
    const onRight = Math.abs(clientX - (s.x + s.w)) <= t;
    const onTop = Math.abs(clientY - s.y) <= t;
    const onBottom = Math.abs(clientY - (s.y + s.h)) <= t;
    const insideX = clientX >= s.x && clientX <= s.x + s.w;
    const insideY = clientY >= s.y && clientY <= s.y + s.h;

    if (!insideX || !insideY) return null;

    if (onTop && onLeft) return "nw";
    if (onTop && onRight) return "ne";
    if (onBottom && onLeft) return "sw";
    if (onBottom && onRight) return "se";
    if (onTop) return "n";
    if (onBottom) return "s";
    if (onLeft) return "w";
    if (onRight) return "e";

    return null;
  }

  function findItem(pos: { x: number; y: number }) {
    return [...items].reverse().find(
      (item) =>
        pos.x >= item.x &&
        pos.x <= item.x + item.w &&
        pos.y >= item.y &&
        pos.y <= item.y + item.h
    );
  }

  function handleMouseDown(e: React.MouseEvent) {
    if (e.button !== 0) return;
    const pos = screenToCanvas(e.clientX, e.clientY);

    if (mode === "click") {
      const hit = findItem(pos);
      if (hit) {
        const zone = getHoverZone(e.clientX, e.clientY, hit);
        if (zone) {
          resizing.current = zone;
          dragId.current = hit.id;
          setSelectedId(hit.id);
          resizeOrig.current = { x: hit.x, y: hit.y, w: hit.w, h: hit.h };
          return;
        }
        setSelectedId(hit.id);
        isDragging.current = false;
        dragId.current = hit.id;
        dragOffset.current = { x: pos.x - hit.x, y: pos.y - hit.y };
        return;
      } else {
        setSelectedId(null);
      }
    }

    isPanning.current = true;
    lastPos.current = { x: e.clientX, y: e.clientY };
  }

  function handleMouseMove(e: React.MouseEvent) {
    if (mode === "click" && dragId.current) {
      const pos = screenToCanvas(e.clientX, e.clientY);

      if (resizing.current) {
        const h = resizing.current;
        const orig = resizeOrig.current;
        setItems((prev) =>
          prev.map((item) => {
            if (item.id !== dragId.current) return item;
            let { x, y, w, h: height } = { ...item };

            if (h.includes("e")) w = Math.max(24, pos.x - orig.x);
            if (h.includes("w")) {
              const dw = orig.x - pos.x;
              w = Math.max(24, orig.w + dw);
              x = pos.x;
            }
            if (h.includes("s")) height = Math.max(24, pos.y - orig.y);
            if (h.includes("n")) {
              const dh = orig.y - pos.y;
              height = Math.max(24, orig.h + dh);
              y = pos.y;
            }

            return { ...item, x, y, w, h: height };
          })
        );
        return;
      }

      isDragging.current = true;
      setItems((prev) =>
        prev.map((item) =>
          item.id === dragId.current
            ? {
                ...item,
                x: pos.x - dragOffset.current.x,
                y: pos.y - dragOffset.current.y,
              }
            : item
        )
      );
      return;
    }

    if (mode === "click" && selectedId && !isPanning.current) {
      const sel = items.find((i) => i.id === selectedId);
      if (sel) {
        const zone = getHoverZone(e.clientX, e.clientY, sel);
        setHoverZone(zone);
        if (zone) {
          setIndicator({ x: e.clientX, y: e.clientY, show: true });
        } else {
          setIndicator((prev) => ({ ...prev, show: false }));
        }
      }
    }

    if (!isPanning.current) return;
    const dx = e.clientX - lastPos.current.x;
    const dy = e.clientY - lastPos.current.y;
    lastPos.current = { x: e.clientX, y: e.clientY };
    setPan((prev) => ({ x: prev.x + dx, y: prev.y + dy }));
  }

  function handleMouseUp() {
    isPanning.current = false;
    if (!isDragging.current && !resizing.current && dragId.current) {
      setSelectedId(dragId.current);
    }
    isDragging.current = false;
    dragId.current = null;
    resizing.current = null;
  }

  function handleMouseLeave(e: React.MouseEvent) {
    handleMouseUp();
    setHoverZone(null);
    setIndicator((prev) => ({ ...prev, show: false }));
  }

  function handleContextMenu(e: React.MouseEvent) {
    e.preventDefault();
    const pos = screenToCanvas(e.clientX, e.clientY);
    const hit = findItem(pos);
    if (hit) {
      setContextMenu({ x: e.clientX, y: e.clientY, itemId: hit.id });
      setSelectedId(hit.id);
    } else {
      setContextMenu(null);
    }
  }

  function handleCanvasMouseDown(e: React.MouseEvent) {
    if (contextMenu) setContextMenu(null);
    handleMouseDown(e);
  }

  function deleteItem(id: string) {
    setItems((prev) => prev.filter((item) => item.id !== id));
    if (selectedId === id) setSelectedId(null);
    setContextMenu(null);
  }

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    const label = e.dataTransfer.getData("text/plain");
    if (!label) return;

    const pos = screenToCanvas(e.clientX, e.clientY);

    setItems((prev) => [
      ...prev,
      { id: crypto.randomUUID(), label, x: pos.x - 48, y: pos.y - 48, w: 96, h: 96 },
    ]);
  }

  const zoomIn = () =>
    setZoom((prev) => {
      const next = Math.min(MAX_ZOOM, +(prev * 1.25).toFixed(2));
      const rect = containerRef.current?.getBoundingClientRect();
      if (rect) {
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        setPan((p) => ({
          x: cx - (cx - p.x) * (next / prev),
          y: cy - (cy - p.y) * (next / prev),
        }));
      }
      return next;
    });

  const zoomOut = () =>
    setZoom((prev) => {
      const next = Math.max(MIN_ZOOM, +(prev / 1.25).toFixed(2));
      const rect = containerRef.current?.getBoundingClientRect();
      if (rect) {
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        setPan((p) => ({
          x: cx - (cx - p.x) * (next / prev),
          y: cy - (cy - p.y) * (next / prev),
        }));
      }
      return next;
    });

  const zoomPercent = Math.round(zoom * 100);

  const cursorClass =
    mode === "click" && hoverZone
      ? ZONE_CURSOR[hoverZone]
      : mode === "pan"
        ? "cursor-grab active:cursor-grabbing"
        : "cursor-default";

  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-lg border-l-4 border-l-blue-500 border-r border-t border-b border-zinc-200 bg-[#f9fafb]">
      <div
        ref={containerRef}
        className={`size-full overflow-hidden ${cursorClass}`}
        onMouseDown={handleCanvasMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        onContextMenu={handleContextMenu}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <div
          className="size-full"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: "0 0",
          }}
        >
          <div className="relative size-full">
            {items.map((item) => (
              <div key={item.id}>
                <div
                  className={`absolute flex items-center justify-center rounded-lg border-2 text-xs font-medium shadow-sm transition-transform duration-150 ${
                    selectedId === item.id
                      ? "scale-90 border-blue-500 bg-blue-50 text-blue-700 shadow-md"
                      : "scale-100 border-blue-400 bg-blue-50 text-blue-700 hover:scale-105"
                  }`}
                  style={{ left: item.x, top: item.y, width: item.w, height: item.h }}
                >
                  {item.label}
                </div>

                {mode === "click" && selectedId === item.id && (
                  <div
                    className="absolute rounded-lg border-2 border-dashed border-blue-300 pointer-events-none"
                    style={{
                      left: item.x - 4,
                      top: item.y - 4,
                      width: item.w + 8,
                      height: item.h + 8,
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {mode === "click" && indicator.show && hoverZone && (
        <div
          className="pointer-events-none fixed z-50 flex size-5 items-center justify-center rounded-sm border border-blue-400 bg-white text-blue-500 shadow-sm"
          style={{ left: indicator.x + 12, top: indicator.y - 10 }}
        >
          {ZONE_ICON[hoverZone]}
        </div>
      )}

      {contextMenu && (
        <div
          className="fixed z-50 min-w-[120px] rounded-lg border border-zinc-200 bg-white py-1 shadow-lg"
          style={{ left: contextMenu.x, top: contextMenu.y }}
        >
          <button
            onClick={() => deleteItem(contextMenu.itemId)}
            className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-medium text-red-600 transition-colors hover:bg-red-50"
          >
            Delete
          </button>
        </div>
      )}

      <div className="flex items-center justify-between border-t border-zinc-200 bg-white px-3 py-1.5">
        <div className="flex items-center gap-1">
          <button
            onClick={() => setMode("click")}
            className={`rounded px-3 py-1 text-xs font-medium transition-colors ${
              mode === "click"
                ? "bg-blue-100 text-blue-700"
                : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
            }`}
          >
            Click
          </button>
          <button
            onClick={() => setMode("pan")}
            className={`rounded px-3 py-1 text-xs font-medium transition-colors ${
              mode === "pan"
                ? "bg-blue-100 text-blue-700"
                : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
            }`}
          >
            Pan
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={zoomOut}
            disabled={zoom <= MIN_ZOOM}
            className="rounded px-2 py-1 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 disabled:opacity-30"
          >
            Zoom−
          </button>
          <button
            onClick={zoomIn}
            disabled={zoom >= MAX_ZOOM}
            className="rounded px-2 py-1 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 disabled:opacity-30"
          >
            Zoom+
          </button>
          <span className="ml-1 min-w-[3rem] text-right text-xs font-medium text-zinc-500 tabular-nums">
            {zoomPercent}%
          </span>
        </div>
      </div>
    </div>
  );
}
