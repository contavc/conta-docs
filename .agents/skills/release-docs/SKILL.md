---
name: release-docs
description: Use when a Conta feature goes live for everyone, or a live one changes, to add or edit its pages on docs.conta.vc. Covers the affected pages, the Novidades list, both languages and the source notes.
---

# Release docs

1. **Confirm it is live for everyone.** Read the switch, roster or flag in the code. If it is not
   live for everyone, stop: the pull request says `Docs: later, <what turns it on>`. The exception is
   `/docs/business`, which describes Conta Business before it opens (see `AGENTS.md`).
2. **Find every page it touches.** `grep -rn "<old number, name or rule>" content/docs`. A change
   often makes a sentence on another page false.
3. **Edit the page that already covers the topic.** Add a page only when the feature is a topic of
   its own, like the Vaquinha, and list it in `meta.json` and `meta.en.json`. Explain what the
   person can do, the rules, and the limits. Step by step help stays in conta.vc/ajuda.
4. **Add the release to `content/docs/novidades.mdx` and `novidades.en.mdx`**: newest first, under
   its month, as `**Name** · date` and one or two sentences, with a link to the page.
5. **Record the evidence** in `docs/content-sources.md`: the pull requests and files checked.
6. Run `pnpm check`, `pnpm typecheck` and `pnpm build`, and read the pages in both languages.
7. Open the pull request and link it with the feature's. It merges when the feature is live, never
   before.
