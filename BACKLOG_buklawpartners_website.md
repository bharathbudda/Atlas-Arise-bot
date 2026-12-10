# buklawpartners.com: website backlog

Kept at the repo root so Netlify never publishes it (the site is served from `buklawpartners-site/`).
For full background, see `HANDOFF_BUK_Website_and_Video_Content.md`. Newest items first within each group.

## Waiting on Bharath

- [ ] **Verified practice figures** (added 29 Nov 2026). Bharath to verify exact counts from the firm's records before any figure is designed in. Examples:
  - land acquisition clients advised
  - matters before the AP High Court
  - companies advised

  Notes for whoever builds it:
  - Each figure must be provable from the files.
  - Word them as plain facts ("Matters handled since 1995: …"), not as claims about results.
  - Bharath to take the final call on the Bar Council Rule 36 risk; see the discussion of 29 Nov 2026.
  - Until then, the site uses specific client profiles ("This page is for you if…") instead of numbers.
- [ ] Original files of the other office photos on the Google Business Profile, for an office gallery. Only one was reachable while signed out.
- [ ] Address wording: "RR Colony" (site) or "Reddy and Reddy's Colony" (Google listing). They should match for local search.
- [ ] District wording: "Chittoor District" is used across the site, but Tirupati has been in Tirupati district since 2022.
- [ ] Photos of T. Kiran Kumar and K. Pramod Kumar Reddy. When they arrive, save them as `photos/kiran-kumar.jpg` and `photos/pramod-kumar.jpg` and restore the `<img>` tags in `index.html`.
- [ ] Decide whether the GitHub repo should be private, or the site moved to a private repo (it is public now).
- [ ] Optional: about 16 Higgsfield credits if photographic article images are wanted instead of the gold-line illustrations.
- [ ] Housekeeping:
  - send one test enquiry through each form (`consultation` modal, `quick-enquiry` on the homepage);
  - turn on Netlify form email notifications;
  - submit `sitemap.xml` in Google Search Console.

## Next to build

- [ ] Optional: automatic WhatsApp alert to the office for every enquiry (WhatsApp Business Platform + a Netlify function + an approved message template). Today the visitor taps send in their own WhatsApp, and a copy is saved in Netlify Forms either way.
- [ ] Startup guides: founders' agreement checklist, company vs LLP explainer, trademark basics. Legal content to be checked independently before publishing.
- [ ] AP stamp duty and registration fee calculator. Verify the current AP rates first, with an independent legal check.
- [ ] Cheque bounce story game (choose-your-path, both sides).
- [ ] "Spot the mistakes" in a will and in a rental agreement (original AP scenarios).
- [ ] Guides written for both sides of a dispute: for example, "Received a SARFAESI notice?" and "Received a cheque bounce notice?" as standalone articles.
- [ ] Telugu versions of the buying guides and the property checklist.
- [ ] Run-on sentence sweep across the inner pages. Fix by hand; never by bulk find-and-replace.
- [ ] Optional: a neutral usage counter (for example, "checklists built"). It measures tool use, not clients, so it is Rule 36-safe, but it needs a small backend.

## Done (recent)

- [x] 8 Dec 2026: three kinds of work (court, advisory and non-litigation, startups):
  - new hero line "Courtroom. Counsel. Company.";
  - a "How the firm can help" section;
  - two new Start Here groups;
  - new pages `startup-legal-services-ap.html` and `legal-advisory-opinions-ap.html`;
  - the contact form replaced by a four-step guided enquiry that ends in a WhatsApp message to the office and also saves to Netlify Forms (`quick-enquiry`, new fields `kind`, `matter`, `stage`, `reply_by`).
- [x] 29 Nov 2026: mobile and desktop polish:
  - portrait office photo in the phone hero, with the address card moved off the first screen;
  - Start Here grouped into four headed columns;
  - fixed the about section running past the right edge;
  - justified, hyphenated body text with easier line spacing.
- [x] 29 Nov 2026: funnel structure on all 14 service pages and 8 articles:
  - "This page is for you if…" at the top;
  - a useful next step (a tool or guide);
  - an "If this is your situation" panel that opens the homepage form with the matter pre-selected;
  - GA4 events on every step: `next_step`, `enquiry_start`, `call`, `whatsapp`, `contact_bar`, `start_here`, `hero_contact`, `quick_enquiry`.
- [x] 29 Nov 2026: homepage copy rewrite ("Land. Loans. Litigation. Built on the record."), the "Talk to the office" form, and the contact bar on every page.
- [x] 29 Nov 2026: premium redesign: layered full-bleed hero, single typeface, cool palette.
- [x] 27–28 Nov 2026: Start Here paths, Resources hub, cheque and SARFAESI timelines, the Spot the Mistakes game, illustrations, and the property checklist (PR #2).

- 10 Dec: office walk-through (scroll-scrubbed, 3 clips). Inner pages rebuilt on one aligned grid: hero with 'this page is for you if' card, on-this-page bar, reading progress, numbered sections, service cards, FAQ accordions, guided WhatsApp enquiry beside every practice page, article and tool (preset per page), enquiry band on Insights and Resources. Shared assets/enquiry.js now also drives the homepage.
