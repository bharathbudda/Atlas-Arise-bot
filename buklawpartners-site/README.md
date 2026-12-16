# buklawpartners.com — site source

Static HTML for https://buklawpartners.com (hosted on Netlify).

This folder was seeded on 2026-11-04 from the **live deployed site**, which is newer than
the June 2025 local files. Netlify's build-time processing has already been applied to
these files: links use clean URLs (`/property-lawyer-tirupati`), and the Netlify form
attribute on `consultForm` was stripped at deploy time.

Netlify settings when connecting this repo: base directory `buklawpartners-site`,
no build command, publish directory `buklawpartners-site`.

This folder is separate from the Atlas Telegram bot in the repo root, and does not affect it.

## Performance rules (16 Dec 2026)

The site is static, so of the five performance practices only three apply. N+1 queries and database indexes do not arise: the site reads no database.

Images, for new work: the one main image at the top of a page loads at once (`fetchpriority="high"`, no `loading`). Every image below it carries `loading="lazy" decoding="async"` and its `width` and `height`, so the page does not jump while it loads. New photos ship as `<picture>` with a WebP source and a smaller variant for phones, as the hero, tour and chambers photos do. Older pages do not all meet this yet: most images below the top lack `decoding="async"`, the top images on the tool, timeline and resources pages lack `fetchpriority="high"`, and the partner portraits and team avatars are plain JPGs (the avatars are 600px files shown at 52 to 64px). Bring a page up to the rule when you next edit it.

Caching: photos and illustrations are cached by browsers for 30 days (`netlify.toml`). When you replace one, save it under a new file name and update the page, or returning visitors can see the old picture until their copy expires.

Instant feedback: the call-back form shows progress the moment it is pressed, but says "sent" only after Netlify confirms. It never claims success before the server answers, because a falsely confirmed enquiry is a lost client.
