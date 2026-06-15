# DesignArena

DesignArena is an AI-assisted system design workspace where engineers solve design problems visually on a canvas while an AI acts as a senior engineer, interviewer, reviewer, and discussion partner.

The goal is not to generate architecture diagrams automatically.

The goal is to help engineers think.

Users create system designs, make architectural decisions, discuss tradeoffs, answer AI questions, and receive structured feedback throughout the design session.

---

# 1. Problem Statement

## Existing Problems

Most engineers learn System Design through:

* YouTube videos
* Blogs
* Interview prep websites
* Whiteboard practice

These methods are passive.

The engineer watches solutions but rarely practices making decisions independently.

Current AI tools also have limitations:

### ChatGPT

* Strong explanations
* Weak visual collaboration
* No persistent architecture canvas
* No design review workflow

### Whiteboards

* Good visualization
* No feedback loop
* No architectural guidance

### Interview Platforms

* Static questions
* No adaptive discussion
* Limited visual thinking

---

## DesignArena Solution

DesignArena combines:

### Visual Design Canvas

Users create:

* Services
* Databases
* Queues
* APIs
* Infrastructure

using a node-based visual canvas.

### AI Senior Engineer

The AI continuously:

* Asks questions
* Challenges assumptions
* Requests clarifications
* Discusses tradeoffs
* Reviews decisions

Example:

> Why did you choose PostgreSQL instead of Cassandra?

> How will this service scale during traffic spikes?

> What happens if Redis fails?

### Session-Based Learning

Every design exercise becomes a structured session containing:

* Problem statement
* Architecture
* Decisions
* Discussions
* Feedback
* Final review

---

## Product Vision

DesignArena should feel like:

> "Pair programming with a Staff Engineer for System Design."

Not:

> "Generate architecture diagram with AI."

---

# 2. Frontend Architecture

## High-Level Structure

```txt
Browser
    │
    ▼
Next.js Application
    │
    ├── Problem Statement
    ├── React Flow Canvas
    ├── AI Review Panel
    ├── Session Controls
    └── State Management
```

---

## Technology Stack

```txt
Framework     : Next.js
Language      : TypeScript
Styling       : TailwindCSS
Canvas        : React Flow
State         : Zustand
Forms         : React Hook Form
Data Fetching : TanStack Query
```

---

## Folder Structure

```txt
src/

├── app/
│
├── components/
│
├── features/
│   ├── problem/
│   ├── canvas/
│   ├── panel/
│   ├── review/
│   ├── timer/
│   └── session/
│
├── store/
│
├── hooks/
│
├── lib/
│
├── types/
│
└── services/
```

---

## Core UI Layout

```txt
+---------------------------------------------------+
| Navbar                                            |
+---------------------------------------------------+

+--------------------+------------------------------+
|                    |                              |
|                    |                              |
|                    |                              |
|      Canvas        |         AI Panel             |
|                    |                              |
|                    |                              |
|                    |                              |
+--------------------+------------------------------+
```

Resizable Split View

Features:

* Drag separator
* Collapse panel
* Fullscreen canvas
* Responsive layout

---

## Frontend State

### Local UI State

```ts
panelOpen
selectedNode
zoomLevel
draggingNode
activeTab
```

Managed using Zustand.

---

### Session State

```ts
Session {
    id
    problemStatement
    canvas
    reviewHistory
    decisions
    messages
}
```

This state is synchronized with the backend.

---

## Frontend Design Principles

### Feature-Based Organization

Avoid:

```txt
pages/
components/
utils/
```

at scale.

Prefer:

```txt
features/
    canvas/
    panel/
    review/
```

Every feature owns:

* UI
* hooks
* types
* services

---

### Canvas First

The canvas is the primary product surface.

AI is a supporting feature.

Most engineering effort should optimize:

* node interactions
* usability
* responsiveness
* persistence

before optimizing prompts.

---

# 3. Backend Architecture

## High-Level Architecture

```txt
Frontend

    │

    ▼

API Layer

    │

    ▼

Service Layer

    │

    ▼

Repository Layer

    │

    ▼

PostgreSQL
```

---

## Core Domain Models

### User

```ts
User {
    id
    email
    name
}
```

---

### Workspace

```ts
Workspace {
    id
    name
    ownerId
}
```

---

### Session

```ts
Session {
    id
    workspaceId
    problemStatement
    status
    createdAt
}
```

---

### Canvas

```ts
Canvas {
    id
    sessionId
}
```

---

### Review

```ts
Review {
    id
    sessionId
    score
    feedback
}
```

---

### Message

```ts
Message {
    id
    sessionId
    role
    content
}
```

---

# Service Layer

Business logic lives here.

Example:

```txt
services/

├── SessionService
├── CanvasService
├── ReviewService
├── AIReviewService
└── WorkspaceService
```

---

## AI Service

The AI should be isolated.

```txt
AIReviewService
```

Responsibilities:

```txt
Generate Questions
Evaluate Decisions
Generate Feedback
Generate Scores
```

The rest of the application should not know:

* which model is used
* prompt structure
* provider details

This enables switching between:

* OpenAI
* Anthropic
* Gemini
* Local Models

without touching business logic.

---

## Event Model

Instead of only storing final state:

```txt
Canvas State
```

store important events:

```txt
NodeCreated
NodeDeleted
NodeMoved

DecisionMade

QuestionAsked
QuestionAnswered

ReviewStarted
ReviewCompleted
```

Benefits:

* Session replay
* Audit history
* Learning analytics
* Future collaboration support

---

## Database Choice

### PostgreSQL

Preferred because data is relational.

```txt
Workspace
    └── Sessions
            ├── Canvas
            ├── Reviews
            └── Messages
```

PostgreSQL handles this naturally.

---

## Initial API Surface

### Session APIs

```http
POST   /sessions
GET    /sessions/:id
PATCH  /sessions/:id
DELETE /sessions/:id
```

### Canvas APIs

```http
GET    /sessions/:id/canvas
PATCH  /sessions/:id/canvas
```

### Review APIs

```http
POST   /sessions/:id/review
GET    /sessions/:id/review
```

### AI APIs

```http
POST   /sessions/:id/message
POST   /sessions/:id/evaluate
```

---

## Development Roadmap

### Phase 1

```txt
Next.js
Tailwind
React Flow
Zustand
Local Storage
Static Canvas
```

### Phase 2

```txt
Repository Interfaces
REST APIs
PostgreSQL
Authentication
```

### Phase 3

```txt
AI Review Service
Decision Evaluation
Feedback Generation
Scoring Engine
```

### Phase 4

```txt
Session Replay
Collaboration
WebSockets
Multi-user Workspaces
```

### Phase 5

```txt
Interview Mode
Staff Engineer Mode
Mock System Design Rounds
Analytics
Team Training
```

---

# Guiding Principle

DesignArena is not an AI diagram generator.

It is a decision-making environment where engineers learn system design by building, defending, and refining architectural decisions with continuous feedback from an AI senior engineer.
