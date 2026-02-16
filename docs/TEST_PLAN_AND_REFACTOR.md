# Workflow Builder — Test Plan & Refactor Notes

This document defines the **test structure** and **DRY/refactor opportunities** before any feature implementation. Implementation will follow TDD (Red–Green–Refactor) and this plan.

---

## 1. Existing Codebase Summary

- **App**: Default Vite template (`App.tsx` with counter, logos). No workflow logic.
- **Styling**: Plain CSS (`index.css`, `App.css`). PRD allows Tailwind or Styled Components; neither is installed.
- **Testing**: No Vitest or React Testing Library; no existing `.test.ts` / `.spec.tsx` files.
- **Conclusion**: No overlapping workflow logic to reuse. The only pattern is simple `useState` in `App`; workflow state will be more complex and should live in a dedicated hook/context.

**Pre-implementation setup**: Add Vitest + React Testing Library (and jsdom), and either Tailwind CSS or Styled Components so we can match the design (colors, spacing, alignment) and keep styling DRY.

---

## 2. Refactor / Reusable Utility Suggestions (Before Implementation)

To stay DRY from the start:

| Opportunity | Suggestion | Rationale |
|-------------|------------|-----------|
| **Design tokens** | Centralize in `src/constants/theme.ts` (or Tailwind config): `#f5f5f5`, `#0a0a0a`, `#a500dd`. | PRD specifies exact colors; single source of truth. |
| **Copy / strings** | `src/constants/copy.ts` (or `locales`): e.g. "Workflow Builder", "Add Node", "Question". | Avoid hard-coded strings; PRD calls this out. |
| **Predefined questions** | `src/constants/questions.ts`: ordered list of static question strings for new nodes. | "Add Node" uses predefined static questions; one place to maintain and test. |
| **ID generation** | `src/utils/id.ts`: e.g. `generateNodeId()` (and optionally `generateEdgeId()`) for stable, unique IDs. | Nodes/edges need stable keys; reuse in state and tests. |
| **Workflow state** | Custom hook e.g. `useWorkflow()` in `src/hooks/useWorkflow.ts`: nodes array, edges array, `addNode()`, and any future actions. | Keeps components thin; state logic testable in isolation; can later back with Context if needed. |
| **Types** | `src/types/workflow.ts`: `QuestionNode`, `Edge`, `WorkflowState` (discriminated unions if we add more node types later). | Strict TypeScript; single place for domain types. |
| **UI primitives** | `src/components/ui/`: e.g. `Button` (for "Add Node" styling), and any shared card/icon wrappers. | Reusable atoms; consistent look and behavior. |

Implement these utilities/hooks/types first with **tests**, then build components and integration on top.

---

## 3. Test Cases (Structure Only — No Implementation Yet)

Tests will be colocated or in `*.test.ts` / `*.spec.tsx` next to the code they cover. Structure by layer:

---

### 3.1 Constants & Types

**File**: `src/constants/theme.test.ts` (if we use a theme module) or covered via component tests.

- Theme/copy constants export the correct values (e.g. primary `#a500dd`, gray `#f5f5f5`, black `#0a0a0a`).
- Copy constants export non-empty strings for "Workflow Builder", "Add Node", "Question".

**File**: `src/constants/questions.test.ts`

- Predefined questions array is non-empty.
- Each question is a non-empty string.
- Order is stable (e.g. first question matches the one from the design: co-insurance / diagnostic lab).

**File**: `src/types/workflow.ts` — type-only; no runtime tests. Rely on TypeScript and usage in other tests.

---

### 3.2 Utilities

**File**: `src/utils/id.test.ts`

- `generateNodeId()` returns a non-empty string.
- Consecutive calls return different values (uniqueness).
- `generateEdgeId()` (if added) same behavior.

---

### 3.3 Workflow State (Custom Hook)

**File**: `src/hooks/useWorkflow.test.ts`

- **Initial state**: With no prior actions, workflow has one node (or zero, depending on product decision) and edges consistent with that (e.g. one node ⇒ no edges).
- **addNode**: Calling `addNode()` appends a new node; node count increases by 1; new node has correct shape (id, type "question", text from predefined list, position or order).
- **addNode — question rotation**: New nodes use the next predefined question in order (and wrap or error when exhausted, per product rule).
- **Edges**: After adding a second node, an edge exists from the first node’s output to the second node’s input; edge has correct source/target ids.
- **Idempotent IDs**: Each node has a unique id (e.g. from `generateNodeId()`); no duplicate ids in the list.

These tests drive the design of `useWorkflow()` and its return value (nodes, edges, addNode).

---

### 3.4 UI Components (Unit / RTL)

**File**: `src/components/ui/Button.test.tsx`

- Renders children (e.g. icon + "Add Node").
- Supports an `onClick` handler; when clicked, handler is called once.
- Has accessible role/name (e.g. button with visible text or aria-label) for "Add Node".

**File**: `src/components/WorkflowHeader.test.tsx` (or equivalent)

- Renders title "Workflow Builder" (from constants).
- Renders an "Add Node" button (using shared Button).
- Clicking "Add Node" triggers the provided callback (e.g. from context or props).

**File**: `src/components/QuestionNode.test.tsx`

- Renders node type label "Question" and the question icon (Lucide).
- Renders the question text passed in (e.g. the co-insurance/diagnostic lab sentence).
- Renders an input handle (top center) and an output handle (bottom center) — presence and placement (e.g. data attributes or roles for testing).
- Does not render handles for other node types if we later add variants (or we test the "question" variant only here).

**File**: `src/components/WorkflowEdge.test.tsx` (or `Edge.test.tsx`)

- Renders a line between two node positions (or node ids); visually we test that it receives source/target and renders (e.g. SVG path or line).
- Renders a directional indicator (arrow) along the edge (e.g. midway, pointing down for vertical flow).

**File**: `src/components/WorkflowCanvas.test.tsx` (or `Canvas.test.tsx`)

- Renders a dotted grid background (e.g. canvas or div with expected class/attribute).
- Renders all nodes from provided state (e.g. two nodes ⇒ two `QuestionNode` components).
- Renders all edges from provided state (e.g. one edge between the two nodes).
- Layout: nodes are arranged in sequence (vertical stack, centered); exact positioning can be tested via style or data attributes if we need pixel-perfect checks.

---

### 3.5 Integration (App / Workflow Flow)

**File**: `src/App.test.tsx` (or `WorkflowBuilder.test.tsx`)

- **Initial load**: Page shows "Workflow Builder" header and at least one Question node with predefined content (e.g. first static question).
- **Add Node**: Initial state has one node; after clicking "Add Node", two nodes are visible; after a second click, three nodes are visible.
- **Sequence**: Nodes are connected in order: first node’s output → second node’s input, second → third, etc. (one fewer edge than nodes when linear).
- **Content**: Each new node shows the next predefined question in sequence (no duplicate content unless we intentionally allow wrap).
- **Design**: "Add Node" button uses primary color (#a500dd); canvas uses medium gray (#f5f5f5); text/headings use black (#0a0a0a). (Can assert via computed styles or class names that map to these tokens.)

---

### 3.6 Visual / Design Regression (Optional)

- If we introduce visual regression tooling later (e.g. Percy, Chromatic, or screenshot tests), add cases for: header + one node, header + two nodes with one edge, and "Add Node" button hover/focus.

---

## 4. Test File Checklist (Summary)

| Layer | Test File(s) | Purpose |
|-------|----------------|--------|
| Constants | `constants/questions.test.ts`, theme/copy if extracted | Correct values and order |
| Utils | `utils/id.test.ts` | Unique, non-empty IDs |
| Hook | `hooks/useWorkflow.test.ts` | Initial state, addNode, edges, question rotation |
| UI | `components/ui/Button.test.tsx` | Render, click, a11y |
| Feature | `WorkflowHeader`, `QuestionNode`, `WorkflowEdge`, `WorkflowCanvas` `.test.tsx` | Render and wiring to state/callbacks |
| Integration | `App.test.tsx` or `WorkflowBuilder.test.tsx` | Full flow: add node, sequence, content, colors |

---

## 5. Implementation Order (TDD)

1. **Setup**: Vitest + RTL + (Tailwind or Styled Components); ensure `npm run test` runs.
2. **Constants & types**: Add `theme`, `copy`, `questions`, and `workflow` types; write constant tests, then implementation.
3. **Utils**: Write `id.test.ts` (red), then `id.ts` (green).
4. **Hook**: Write `useWorkflow.test.ts` (red), then `useWorkflow.ts` (green), then refactor.
5. **UI**: Button tests → Button component; then header, node, edge, canvas tests → components.
6. **Integration**: App/WorkflowBuilder tests → wire state and layout; match design (spacing, padding, alignment per screenshot).
7. **Refactor**: Extract any repeated logic into shared hooks or utils; keep tests green.

No feature code should be written without an accompanying test file (per PRD). This plan defines that structure so implementation can proceed in small, test-driven steps.
