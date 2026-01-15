# LogicLens – AI Development Context

## Project Overview
LogicLens is a Visual Studio Code extension designed to analyze **user-written JavaScript/TypeScript code** and provide logical feedback without generating full solutions.

The extension acts as a **logic reviewer and coach**, not a code generator.

---

## Core Principles (NON-NEGOTIABLE)

- ❌ DO NOT generate complete solutions or rewrite user code
- ❌ DO NOT auto-fix logic without user action
- ❌ DO NOT replace thinking with AI output

- ✅ Analyze existing code only
- ✅ Highlight logical issues and typos
- ✅ Provide minimal, localized fixes
- ✅ Explain reasoning clearly and briefly

---

## Target Users
- Beginner to intermediate developers
- Students learning programming logic
- Developers preparing for interviews
- Users trying to reduce AI dependency

---

## Supported Languages
- JavaScript
- TypeScript

---

## Operating Modes

### Coach Mode
- Default mode
- Gentle warnings
- Beginner-friendly explanations
- Focus on learning

### Strict Mode
- Aggressive diagnostics
- Errors instead of warnings
- Enforces best practices

Mode is toggled manually by the user.

---

## Extension Behavior Rules

### Analysis
- Read only the **active document**
- Analyze full file when triggered
- Never run automatically on keystroke
- Triggered via keyboard shortcut

### Diagnostics
- Use VS Code Diagnostic API
- Prefer warnings over errors in Coach Mode
- Diagnostics must be precise and localized

---

## Allowed Suggestions

✔ Minimal fixes:
- Changing operators
- Adjusting loop bounds
- Adding missing returns
- Renaming shadowed variables

✔ Explanations:
- Why the logic is risky
- What edge case fails
- What the user likely intended

---

## Disallowed Suggestions

✘ Full function rewrites  
✘ Algorithm replacements  
✘ “Optimized” alternative solutions  
✘ AI-generated entire blocks  

---

## AI Usage (Optional / Future)

If AI is used:
- Must be **opt-in**
- Triggered only on user request (e.g., “Explain issue”)
- Explanation only — not solution generation
- Responses must be concise and educational

---

## File Structure Expectations

- `extension.ts` → entry point
- `analyzer/` → logic & syntax checks
- `diagnostics/` → VS Code diagnostics
- `modes/` → coach/strict logic
- `codeActions/` → safe quick fixes only

---

## Design Philosophy

This project prioritizes:
- Developer reasoning
- Learning through feedback
- Native VS Code UX
- Deterministic analysis first
- AI as a *teacher*, not a *writer*

---

## Golden Rule

If a suggestion removes the need for the user to think,
**it does not belong in this extension.**