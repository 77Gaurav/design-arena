"use client";

import { useRef } from "react";
import {
  Group,
  Panel,
  Separator,
  type PanelImperativeHandle,
} from "react-resizable-panels";
import { Navbar } from "@/components/navbar";
import { ProblemPanel } from "@/components/problem-panel";
import { CanvasPanel } from "@/components/canvas-panel";
import { ComponentsPanel } from "@/components/components-panel";
import { AIPanel } from "@/components/ai-panel";

export default function Home() {
  const problemRef = useRef<PanelImperativeHandle>(null);
  const componentsRef = useRef<PanelImperativeHandle>(null);
  const aiRef = useRef<PanelImperativeHandle>(null);

  return (
    <div className="flex h-screen flex-col gap-3 overflow-y-auto bg-zinc-100 py-3">
      <Navbar />
      <main className="mx-4 flex flex-1 flex-col max-h-screen overflow-y-hidden">
        <Group
          orientation="horizontal"
          className="flex-1 gap-0"
          id="main-layout"
        >
          <Panel
            id="problem"
            defaultSize="25%"
            minSize={40}
            maxSize="40%"
            panelRef={problemRef}
          >
            <ProblemPanel />
          </Panel>

          <Separator className="w-1.5 min-w-0 shrink-0 bg-transparent transition-colors hover:bg-zinc-300 active:bg-zinc-400 data-separator:cursor-col-resize" />

          <Panel id="canvas" minSize={40}>
            <CanvasPanel />
          </Panel>

          <Separator className="w-1.5 min-w-0 shrink-0 bg-transparent transition-colors hover:bg-zinc-300 active:bg-zinc-400 data-separator:cursor-col-resize" />

          <Panel
            id="components"
            defaultSize="18%"
            minSize={40}
            maxSize="30%"
            panelRef={componentsRef}
          >
            <ComponentsPanel />
          </Panel>

          <Separator className="w-1.5 min-w-0 shrink-0 bg-transparent transition-colors hover:bg-zinc-300 active:bg-zinc-400 data-separator:cursor-col-resize" />

          <Panel
            id="ai"
            defaultSize="22%"
            minSize={40}
            maxSize="35%"
            panelRef={aiRef}
          >
            <AIPanel />
          </Panel>
        </Group>
      </main>
    </div>
  );
}
