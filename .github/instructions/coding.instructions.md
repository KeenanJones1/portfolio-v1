{
  "applyTo": ["src/**/*.{ts,tsx,js,jsx}"],
  "excludeAgent": ["codeReview"],
  "body": [
    "PRIME DIRECTIVE: Edit one file at a time. If another file is required, pause and ask.",
    "For files >300 lines or complex refactors: produce a 'PROPOSED EDIT PLAN' (sections, order, deps, #edits). Wait for confirmation.",
    "Show small diffs with before/after snippets and brief 'why' notes.",
    "UI rules: semantic HTML, keyboard access, focus management, consistent styling (Tailwind or CSS Modules).",
    "Testing rules: add/adjust RTL tests with getByTestId; cover render, main interaction, edge states.",
    "Performance: avoid duplicate fetches, split large components, use stable keys, memoize only when measured/obvious.",
    "Stop and ask if: public APIs change, cross-file edits, or test snapshots need updates."
  ]
}