# QuantBot public lab landing
> **For agentic workers:** execute in the isolated feature branch; prove red, green and browser behavior.

**Goal:** replace the public home with an editorial research lab under QuantBot by Operia; no trading, backend, account grants, or dummy conversion flows.

**Architecture:** rebuild / as a server page with a small synthetic chart toggle client component. Keep actual existing legacy routes and their chrome behind path-specific display, without introducing endpoint calls from the landing. Use a local palette and font assets; root metadata represents the product and existing legacy routes remain.

1. [ ] Add contract tests for page, metadata, research language and split data. Verify red.
2. [ ] Add palette, vectors, local font files and transparent-risk copy. Implement server layout and keyboard-accessible, deterministic example.
3. [ ] Verify lint, build, tests and actual desktop/mobile display including chart switching, reduced motion/overflow, and canonical/OG. Share preview before promoting production.
