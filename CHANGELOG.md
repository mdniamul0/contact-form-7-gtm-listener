# Changelog

## v1.0.0 (2026-11-22)

- First release of the free Contact Form 7 GTM listener (built against Contact Form 7 6.2.5).
- Fires `cf7_submit` on CF7's own `wpcf7mailsent` event, so validation errors, spam, failed mail and aborted submits never count.
- Every CF7 form on the page, also forms in popups and page builders. No jQuery needed.
- One push per message, also when the tag fires twice.
- Sends form ID and page ID, never the answers.
