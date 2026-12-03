# my-sous

## Agent skills

### Issue tracker

Issues and specs live in this repo's GitHub Issues, managed with the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Design

Before building or restyling any screen or component, read the design system, `src/app/design-system/page.mdx` (served at `/design-system`): what to do and when, taken from the basket and What to make. Values and how to use them in code are in `src/app/design-tokens/page.mdx` (`/design-tokens`); how a component is written is in `src/components/Conventions.mdx` (Storybook).

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
