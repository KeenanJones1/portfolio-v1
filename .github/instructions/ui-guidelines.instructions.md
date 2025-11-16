{
  "applyTo": ["src/**/*.{tsx,jsx,css,scss}"],
  "body": [
    "Structure: presentational components + hooks/containers for logic.",
    "Accessibility: semantic elements; proper labels; focus handling for dialogs; avoid color-only cues.",
    "Styles: keep logic and styles separate; scope selectors; use tokens/variables; avoid IDs; low specificity.",
    "React lifecycle: avoid heavy work in render; split large components; correct list keys; no blocking handlers.",
    "JS logic: use guard clauses; prefer clean ternaries; short-circuit when clearer (`&&`, `??`, `||`).",
    "Testing default: RTL with getByTestId; cover render/interaction/edge; keep deterministic.",
    "When changing existing UI, propose quick perf/a11y checks (re-render hotspots, keyboard flow, color contrast)."
  ]
}
