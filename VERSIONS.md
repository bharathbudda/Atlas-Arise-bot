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
| 3.3 | 034ae48, on the preview link | UI states (fifth set of tips): a proper "page not found" page with the ways back, call-back requests that say when the phone is offline and keep what was typed, photo boxes that show a soft tint while loading. Sits on top of 3.2. |
| 3.4 | 9de26b2 to fdff057, on the preview link | Never-list (B's 20 signs of AI-made design, Dec 19): no arrows on buttons and links, no dots between words (commas, slashes in breadcrumbs), no small labels above headings (section kickers, page tags, "At a glance", "Enquiry form", "A useful next step"), no italic word in headlines, cool grey page background instead of cream, no coloured left borders, no numbered sections, steps or points (01, I to V, 1 to 5), no icons on rows of cards or before headings, the approach and courts sections as plain columns instead of cards, no green status dot, no warm glow behind the home hero, no fade-in on scroll, four uses of "real" and a few clipped sentences reworded. Site-wide. Removes 3.1's IV and V numbering and 3.2's uppercase kicker. Sits on top of 3.3. |
| 3.5 | 4a2855b to a2fd79e, on the preview link | Home page rebuilt from scratch after B found 3.4 amateurish (Dec 19): five short sections (hero, what the firm handles, the firm, the advocates, contact) instead of fifteen, a serif display face (Cormorant Garamond) with Inter Tight text, the office photos redrawn as gold line drawings on navy and an ink drawing on white instead of the phone photos, one stylesheet (assets/home.css) instead of four layers, the enquiry form and the Bar Council disclaimer unchanged. Inner pages unchanged. Sits on top of 3.4. |
| 3.5.1 | 807be53 to 32b9bff, on the preview link | Site fixes from the search and AI visibility audit (Dec 19): one address per page (the short form, /about not /about.html) in canonical tags, sitemap, llms.txt and links; the office address written one way everywhere (Flat No. 103, VV Plaza, Reddy and Reddy's Colony (RR Colony), Tirupati 517501); structured data with the firm's id, founding year, the Google profile in sameAs, all nine advocates and the partner's Bar Council enrolment, no review ratings; an About page with the advocates, their practice and the forums where they appear; the 1995 line tied to the chambers Budda Udaya Kumar set up when he began practice (B confirmed Dec 19); an IndexNow key file for Bing (the first ping goes at go-live). Sits on top of 3.5. |
| 3.5.2 | d390389, on the preview link | Office hours match the Google profile, as B asked (Dec 31): every day, 9 AM to 10 PM, in the home page hero note, the contact details and the structured data. Sits on top of 3.5.1. |
| 3.6 | 85bbe83, on the preview link | Enquiry form and its reply (Dec 30): the form sits on an ivory card that stands off the navy page, with a Need, About, Stage, Contact tracker; a missing name, number or tick is pointed out under the field itself; the WhatsApp button shows that it is recording; after sending, a dialog says the enquiry is recorded, gives a reference (BUK-DDMM-XXXX, also saved with the enquiry and added to the WhatsApp message), repeats what was sent, and says when the office will be in touch by Indian time and the office hours (before 10 PM today if sent before 8 PM, otherwise from 9 AM tomorrow; B chose to keep the reply time, Dec 30). Keeps 3.3's offline handling and the call-back progress line. Site-wide. Sits on top of 3.5.2. |

## Restoring an earlier version

Only on B's say-so. Point `main` back at the restore branch's commit (for 2.0: `release/2.0`, commit 9a02f49) or redeploy that commit in Netlify's Deploys list. Log the restore as its own line.
