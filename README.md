# LogicLens 🧠✨

**LogicLens** is a VS Code extension that helps developers *think through their code* instead of relying on AI to write it for them.

It acts like a **logic-first code reviewer**, analyzing your existing JavaScript / TypeScript code for:
- Logical mistakes
- Common typos
- Risky patterns
- Beginner pitfalls

LogicLens does **not generate full solutions** or rewrite your code.  
It highlights problems, explains *why* they matter, and suggests **minimal inline fixes**.

---

## ✨ Why LogicLens?

With growing AI exposure, many new developers struggle with:
- Writing basic logic
- Understanding control flow
- Catching edge cases
- Debugging their own code

LogicLens is built to **coach**, not replace, human reasoning.

---

## 🚀 Features

### 🔍 One-Shortcut Code Review
Run a full logic check on the active file using a keyboard shortcut — no command palette needed.

**Shortcut:**  
`Ctrl + Alt + L`

---

### 🧑‍🏫 Coach Mode (default)
- Gentle warnings
- Logical hints
- Beginner-friendly explanations

---

### 🧑‍⚖️ Strict Mode
- Aggressive flagging
- Treats logical issues as errors
- Useful for interviews and production prep

**Toggle mode:**  
`Ctrl + Alt + M`

---

### 🧠 What LogicLens Detects (Initial)

- Off-by-one loop errors
- Infinite loops
- Always-true / always-false conditions
- Unused variables
- Shadowed variables
- Missing return statements
- Risky comparisons (`==` vs `===`)
- Array out-of-bounds access

---

### 🛠 Inline Feedback (Native VS Code UX)

- Squiggly underlines
- Hover explanations
- Quick Fix suggestions (where safe)

No popups. No clutter.

---

## 🧩 Supported Languages

- JavaScript (`.js`)
- TypeScript (`.ts`)

---

## ❌ What LogicLens Will NOT Do

- ❌ Generate full functions
- ❌ Rewrite your solution
- ❌ Auto-fix logic without consent
- ❌ Replace learning with shortcuts

---

## 🧪 Usage

1. Write your code normally
2. Press `Ctrl + Alt + L`
3. Review highlighted issues
4. Hover to understand
5. Apply fixes selectively

---

## 🛣 Roadmap

- AST-based deep logic analysis
- Language-aware diagnostics
- Optional AI explanations (opt-in)
- Beginner vs Interview mode presets
- Support for Python & C++ (future)

---

## 📦 Installation

Coming soon on the VS Code Marketplace.

---

## 🧠 Philosophy

> "Good developers write code.  
> Great developers understand *why* it works."

LogicLens exists to build the second kind.

---

## 📄 License

MIT
