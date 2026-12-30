# conta-docs

Public documentation of Conta, at `docs.conta.vc`. `README.md` has the stack, the structure and
the editorial line. This repository uses **pnpm**.

## Releases update these docs (user direction 2026-12-26)

When a feature goes live for everyone, or a live one changes in a way customers would notice, the
person or agent who ships it updates these docs as part of the same work, without being asked.
The app and backend repositories ask for a `Docs:` line on their pull requests. Follow
`.agents/skills/release-docs/SKILL.md`.

- **Only what is live for everyone.** A canary, a cohort, a dark merge or an announced date does
  not go in. The one exception is `/docs/business` (user direction 2026-12-26): it describes
  Conta Business before it opens and must say so at the top. Never describe there anything that is
  switched off for launch. The home page may link to it, without dates or eligibility. Rewrite the page when Business opens.
- **Checked against the code.** Rates, limits, fees, deadlines and eligibility come from the
  current code of the app and the backend, never from memory or from an older doc. Record what
  you checked in the backend repository's private source notes, never here.
- **Correct what the change makes false.** Search every page for the old behavior. A wrong number
  about money is worse than a missing page.
- **Keep infrastructure out of Novidades.** If a technical change makes customer instructions
  inaccurate, correct the affected pages in both languages without a release note. Otherwise
  leave the docs unchanged. Cover any separate customer feature on its own merits.
- **Portuguese and English together**, each written natively. `pnpm check` refuses a page or a
  release that exists in one language only. `pnpm build` runs it.
- **Some features are not announced on purpose.** If the feature's pull request says so, leave it
  out, and do not name it anywhere in this repository.

## This repository is public (user direction 2026-12-29)

Anyone can read every file here, and also the branch names, commits, pull requests and comments.
None of them may contain:

- names of tables, columns, functions, settings, switches, jobs or secrets;
- file paths, commit ids, pull request or issue numbers and links from private repositories;
- features that are not public, internal limits, rollout state or operational details;
- customer data, wallet addresses or credentials.

Describe a change by what customers see. `docs/content-sources.md` holds only public references and
the editorial limits of the docs. The link between the two pull requests goes on the private one.
