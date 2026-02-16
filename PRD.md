# PRD: Workflow Builder

### 1. Project Overview
**Objective**
Imagine you work in Smarter Technology’s virtual call center.
Your objective is to build an interface that allows humans to define the workflows required for LLM agents to make phone calls and collect information from insurers.

---

### 2. Tech Stack & Standards
The AI agent must adhere to these specific technologies and coding standards. No exceptions.

| Category          | Specification                                      |
| :---------------- | :------------------------------------------------- |
| **Framework** | React (Latest Stable)                              |
| **Language** | TypeScript (Strict Mode)                           |
| **Styling** | [e.g., Tailwind CSS / Styled Components]           |
| **State Management**| [e.g., React Context ]   |
| **Testing** | Vitest + React Testing Library (or Jest)           |
| **Linting** | ESLint + Prettier                                  |

---

### 3. Core Development Principles
To ensure maintainability, the agent must follow these rules for every file generated:

#### **A. Test-Driven Development (TDD)**
The agent must follow the **Red-Green-Refactor** cycle:
1. **Red:** Write a failing test for a small piece of functionality.
2. **Green:** Write the minimum code necessary to make the test pass.
3. **Refactor:** Clean up the code while ensuring tests remain green.
*Requirement:* No feature code should be written without an accompanying test file (`.test.ts` or `.spec.tsx`).

#### **B. DRY (Don't Repeat Yourself)**
* Identify repetitive logic and abstract it into **custom hooks** or **utility functions**.
* Maintain a `/components/ui` folder for reusable atomic elements.
* Avoid hard-coded strings; use a `constants.ts` or `locales` file.

#### **C. TypeScript Strictness**
* No use of `any`. 
* Use `unknown` or specific interfaces for API data.
* Define interfaces/types for all component props.
* Use discriminated unions for complex state.

---

### 4. Functional Requirements

* The UI displays nodes that represent questions that the LLM agent will ask, and edges (represented by arrows) that connect them together in a sequence.
* Clicking the “Add Node” button should append a new node to the end of the sequence (use predefined, static questions for the content of new nodes).
*Iconography should use [the Lucide icon set](https://lucide.dev).


---

### 5. Design & UI/UX Specifications
*use attached screenshot for design, match the design exactly. Pay special attention to the spacing, padding, and alignment of the elements.
* use #f5f5f5 for the medium gray color
* use #0a0a0a for the black color
* use color #a500dd for the primary color

