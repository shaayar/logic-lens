# LogicLens – Development Context

This document explains the **engineering intent, architecture, and development rules**
behind the LogicLens VS Code extension.

It exists to help:
- Future contributors
- Maintainers
- Reviewers
- Interviewers
- My future self

understand *why* things are designed the way they are.

---

## 1. Core Objective

LogicLens is a **logic-review tool**, not a code generator.

Its purpose is to:
- Detect logical flaws and common mistakes
- Teach reasoning through feedback
- Encourage independent problem-solving

Every engineering decision must reinforce this goal.

---

## 2. Design Constraints

These constraints are intentional and must not be bypassed.

### ❌ No Automatic Execution
- The extension **never runs on keystrokes**
- Analysis is triggered manually via keyboard shortcut
- Prevents distraction and over-dependence

### ❌ No Full Code Generation
- No function rewrites
- No algorithm replacements
- No large block insertions

### ✅ Local, Deterministic First
- Static analysis before AI
- AST traversal over heuristics when possible
- AI only for explanation, not correction

---

## 3. Supported Scope (Initial)

### Languages
- JavaScript
- TypeScript

### File Scope
- Active document only
- No project-wide analysis (for now)

---

## 4. Architecture Overview

```markdown
src/
├─ extension.ts → Extension entry point
├─ analyzer/ → Logic & syntax analysis
│ ├─ index.ts → Orchestrator
│ ├─ syntaxChecks.ts → Non-AI checks
│ ├─ logicChecks.ts → Control flow & logic
│ └─ tsCompiler.ts → AST helpers
├─ diagnostics/ → VS Code diagnostics handling
├─ codeActions/ → Safe quick fixes
├─ modes/ → Coach / Strict behavior
└─ utils/ → Shared helpers
```

### Separation of Concerns
Each folder has exactly **one responsibility**.
Cross-imports should be avoided unless unavoidable.

---

## 5. Analysis Pipeline

### Step-by-step Flow

1. User triggers shortcut
2. `extension.ts` receives command
3. `analyzer/index.ts` orchestrates checks
4. Each analyzer:
   - Reads document text or AST
   - Generates diagnostics
5. Diagnostics are rendered by VS Code
6. Optional Quick Fixes appear

No analyzer mutates the document directly.

---

## 6. Coach vs Strict Mode Logic

Modes affect:
- Diagnostic severity
- Tone of explanation
- Number of flags shown

### Coach Mode
- Prefer `Warning`
- Avoid overwhelming the user
- Focus on learning moments

### Strict Mode
- Prefer `Error`
- Flags risky but valid patterns
- Suitable for interviews & production prep

Mode logic must be centralized in `modes/`.

---

## 7. Diagnostic Rules

### Diagnostics MUST be:
- Precise
- Localized
- Actionable

### Diagnostics MUST NOT:
- Be vague
- Span unnecessary ranges
- Suggest entire solutions

Each diagnostic should answer:
1. What is wrong?
2. Why is it risky?
3. What is the smallest possible fix?

---

## 8. Quick Fix Rules

Quick Fixes:
- Must be optional
- Must apply **minimal edits**
- Must not change algorithm structure

Allowed:
- Operator correction
- Boundary fixes
- Missing returns
- Safer comparisons

Disallowed:
- Logic rewrites
- Refactors
- Optimizations

---

## 9. AST Usage Guidelines

Prefer AST-based checks over string matching when:
- Analyzing loops
- Analyzing conditions
- Detecting shadowed variables
- Finding unreachable code

However:
- Simple heuristics are acceptable for MVP
- AST complexity should scale gradually

---

## 10. Performance Considerations

- Analysis runs only on demand
- No background watchers
- No file system crawling
- Keep checks O(n) per file

LogicLens must feel instant.

---

## 11. Error Handling Philosophy

- Fail silently where possible
- Never crash VS Code
- Log errors only in development
- Avoid user-facing error spam

---

## 12. Extensibility Guidelines

When adding a new check:
1. Decide: syntax or logic
2. Create a focused function
3. Register it in analyzer index
4. Add tests (future)
5. Document the rule briefly

One rule = one responsibility.

---

## 13. Testing Strategy (Future)

- Unit tests for AST rules
- Fixture-based code samples
- Snapshot diagnostics comparison

No UI tests initially.

---

## 14. AI Integration Guardrails

If AI is introduced:
- Must be opt-in
- Explanation-only
- No auto application
- No continuous prompts

AI should **reduce confusion**, not reduce effort.

---

## 15. Long-Term Vision

LogicLens aims to become:
- A reasoning companion
- A learning accelerator
- A thinking aid, not a crutch

It should make users *better without it*.

---

## 16. Guiding Question

Before adding any feature, ask:

> “Does this help the user think better,
> or does it think for them?”

If the answer is the later — don’t build it.