"use client"

import { useEffect, useRef, useState } from "react"

export function ProblemPanel() {
  const contentRef = useRef<HTMLDivElement>(null)
  const [showExpand, setShowExpand] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    if (contentRef.current) {
      const height = contentRef.current.scrollHeight
      const threshold = window.innerHeight * 0.015
      setShowExpand(height > threshold)
    }
  }, [])

  return (
    <>
      <div className="flex h-full flex-col rounded-lg border-l-4 border-l-green-500 border-r border-t border-b border-zinc-200 bg-white">
        <div className="flex items-center justify-between border-b border-zinc-100 px-4 py-3">
          <h2 className="text-sm font-semibold text-zinc-800">Problem Statement</h2>
          {showExpand && (
            <button
              onClick={() => setModalOpen(true)}
              className="rounded-md border border-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-800"
            >
              Expand
            </button>
          )}
        </div>
        <div className="flex-1 overflow-auto px-4 py-3">
          <div ref={contentRef} className="space-y-3 text-sm text-zinc-600">
            <h3 className="text-base font-medium text-zinc-900">Scale Apps to Million Users</h3>
            <p>
              You are building a web application that currently runs on a single server. The user base is growing rapidly and
              is expected to reach <strong>1 million daily active users</strong> within the next year.
            </p>
            <p>
              Design a scalable architecture that can handle this growth while maintaining <strong>high availability</strong>,
              <strong> low latency</strong>, and <strong>fault tolerance</strong>.
            </p>

            <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-3">
              <p className="mb-1 text-xs font-semibold text-zinc-500">Functional Requirements:</p>
              <ul className="list-inside list-disc space-y-0.5 text-xs text-zinc-600">
                <li>User authentication and session management</li>
                <li>CRUD operations on core resources</li>
                <li>Real-time updates and notifications</li>
                <li>File uploads and media serving</li>
              </ul>
            </div>

            <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-3">
              <p className="mb-1 text-xs font-semibold text-zinc-500">Non-Functional Requirements:</p>
              <ul className="list-inside list-disc space-y-0.5 text-xs text-zinc-600">
                <li>99.9% uptime (high availability)</li>
                <li>P99 response time &lt; 200ms (low latency)</li>
                <li>Graceful degradation under failures</li>
                <li>Cost-efficient scaling</li>
              </ul>
            </div>

            <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-3">
              <p className="mb-1 text-xs font-semibold text-zinc-500">Traffic Estimates:</p>
              <ul className="list-inside list-disc space-y-0.5 text-xs text-zinc-600">
                <li>1 million DAU</li>
                <li>~5000 requests per second peak</li>
                <li>~100 TB of data to store</li>
                <li>~10:1 read-to-write ratio</li>
              </ul>
            </div>

            <div>
              <p className="mb-1 text-xs font-semibold text-zinc-500">Key Areas to Address:</p>
              <ul className="list-inside list-disc space-y-0.5 text-xs text-zinc-600">
                <li>Load balancing &amp; horizontal scaling</li>
                <li>Caching strategy (CDN, in-memory, database)</li>
                <li>Database sharding &amp; replication</li>
                <li>Microservices vs monolith trade-offs</li>
                <li>Message queues &amp; async processing</li>
                <li>Monitoring, logging &amp; alerting</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="flex flex-col overflow-hidden rounded-xl bg-white shadow-2xl"
            style={{ width: "80vw", height: "90vh" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
              <h2 className="text-base font-semibold text-zinc-800">Problem Statement</h2>
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-md border border-zinc-200 px-3 py-1.5 text-sm text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-800"
              >
                Close
              </button>
            </div>
            <div className="flex-1 overflow-auto px-6 py-4">
              <div className="space-y-3 text-sm text-zinc-600">
                <h3 className="text-base font-medium text-zinc-900">Scale Apps to Million Users</h3>
                <p>
                  You are building a web application that currently runs on a single server. The user base is growing rapidly and
                  is expected to reach <strong>1 million daily active users</strong> within the next year.
                </p>
                <p>
                  Design a scalable architecture that can handle this growth while maintaining <strong>high availability</strong>,
                  <strong> low latency</strong>, and <strong>fault tolerance</strong>.
                </p>

                <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-3">
                  <p className="mb-1 text-xs font-semibold text-zinc-500">Functional Requirements:</p>
                  <ul className="list-inside list-disc space-y-0.5 text-xs text-zinc-600">
                    <li>User authentication and session management</li>
                    <li>CRUD operations on core resources</li>
                    <li>Real-time updates and notifications</li>
                    <li>File uploads and media serving</li>
                  </ul>
                </div>

                <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-3">
                  <p className="mb-1 text-xs font-semibold text-zinc-500">Non-Functional Requirements:</p>
                  <ul className="list-inside list-disc space-y-0.5 text-xs text-zinc-600">
                    <li>99.9% uptime (high availability)</li>
                    <li>P99 response time &lt; 200ms (low latency)</li>
                    <li>Graceful degradation under failures</li>
                    <li>Cost-efficient scaling</li>
                  </ul>
                </div>

                <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-3">
                  <p className="mb-1 text-xs font-semibold text-zinc-500">Traffic Estimates:</p>
                  <ul className="list-inside list-disc space-y-0.5 text-xs text-zinc-600">
                    <li>1 million DAU</li>
                    <li>~5000 requests per second peak</li>
                    <li>~100 TB of data to store</li>
                    <li>~10:1 read-to-write ratio</li>
                  </ul>
                </div>

                <div>
                  <p className="mb-1 text-xs font-semibold text-zinc-500">Key Areas to Address:</p>
                  <ul className="list-inside list-disc space-y-0.5 text-xs text-zinc-600">
                    <li>Load balancing &amp; horizontal scaling</li>
                    <li>Caching strategy (CDN, in-memory, database)</li>
                    <li>Database sharding &amp; replication</li>
                    <li>Microservices vs monolith trade-offs</li>
                    <li>Message queues &amp; async processing</li>
                    <li>Monitoring, logging &amp; alerting</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
