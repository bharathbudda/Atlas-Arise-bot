# BUK Law Partners website: versions

The site lives in `buklawpartners-site/` and goes live from the `main` branch on Netlify. This file sits outside that folder, so it is never served.

## How we number

- **n.0 (major):** a redesign or a big shift in how the site looks, reads or works. Example: 3.0, the Dec 2026 redesign.
- **n.1, n.2 (minor):** a set of features or a visible round of improvements on the same design. Example: a new page, a new section, a batch of design tips.
- **n.1.1 (patch):** a small fix with no new feature. Example: a typo, a broken link, a numbering slip, a spacing bug.

A version number is given when a change goes live, not while it sits on the preview. Each live version gets a line below with the date, the commit and one sentence on what changed. The version before every major change is kept as a restore point (a `release/n.0` branch), so the site can be put back in one step if B asks.

## Log

| Version | Live on | Commit | What changed |
|---|---|---|---|
| 2.0 | 29 Nov 2026 | 9a02f49 | The site before the redesign. Kept as the restore point on branch `release/2.0`. |
| 3.0 | 16 Dec 2026 | 7ff7caf | Full redesign: new hero, palette and type, rewritten copy, calmer inner pages with an enquiry sheet, scan-first reading boxes, icon system, chambers photo gallery, phone swipe rows, and the motion layer (first and second sets of tips). |

## Waiting on the preview

| Proposed | Commits | What changes |
|---|---|---|
| 3.1 | 57788c7, 93dd9f7, 61fd973 | Visual craft (third set of tips): full-height sections that fit phone browsers, soft edges on swipe rows that show which way there is more, icon lines that match their labels, smoother badge gradients; plus the "How a matter runs" numbering fix (IV, V). |
| 3.2 | 00d7432 to 58b75cc, on the preview link | Home page polish with the Unslop method: sentence case for headings, buttons, nav and labels (the gold section kicker stays uppercase), no full stops on headlines, a neutral button shadow instead of the gold glow, named transitions instead of `transition: all`. Home page only; sits on top of 3.1. |
| 3.3 | 034ae48, on the preview link | UI states (fourth set of tips): a proper "page not found" page with the ways back, call-back requests that say when the phone is offline and keep what was typed, photo boxes that show a soft tint while loading. Sits on top of 3.2. |

## Restoring an earlier version

Only on B's say-so. Point `main` back at the restore branch's commit (for 2.0: `release/2.0`, commit 9a02f49) or redeploy that commit in Netlify's Deploys list. Log the restore as its own line.
