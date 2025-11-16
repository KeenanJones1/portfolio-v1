# Project Overview

This is a modern React + TypeScript portfolio site (Vite). Goals: clean UI, fast loads, strong a11y, and maintainable code.

# Tech & Style

- Stack: Astro, React, TypeScript, Tailwind CSS.
- UI: semantic HTML, keyboard-first a11y, minimal dependencies.
- Styling: choose ONE (Tailwind **or** CSS Modules). Use tokens/variables; avoid magic numbers.
- Testing default: RTL with `getByTestId`.

# Coding Guidelines

- Small, focused components. Prefer composition; state in hooks/containers.
- Avoid unnecessary re-renders; memoize only when measured/obvious.
- Async: `async/await`, explicit error paths, user-friendly messages.
- Accessibility: proper roles/labels, focus management in modals, color contrast.
- Performance: code-split pages/large components, avoid duplicative fetches.

# Working Agreement for Copilot

- Don’t edit more than one file at a time unless I say so.
- For large files/complex work: propose an **Edit Plan** first (sections to change, order, dependencies, number of edits).
- After each edit: report “✅ Completed [n]/[N], ready for next?”
- Ask before: (a) cross-file changes, (b) API shape changes, (c) snapshot/golden test updates.

# Test Policy

- Add/update tests for meaningful behavior; prefer `getByTestId` for queries.
- Cover: render, main interaction, edge state (loading/error/empty).
- Keep tests fast and deterministic.
