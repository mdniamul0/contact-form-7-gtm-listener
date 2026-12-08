# Contact Form 7 GTM Event Listener

**Free Google Tag Manager listener for Contact Form 7 tracking.** It fires one `cf7_submit` event for every Contact Form 7 message that is really sent, so you can track CF7 submissions in GA4, Google Ads, Meta Pixel and any other tag.

![Contact Form 7 GTM Event Listener](docs/banner.png)

**Full guide, install video and copy button:** https://mdniamul.com/gtm-event-listeners/contact-form-7-gtm-listener/

---

## What it does

Contact Form 7 fires DOM events for every result. Most tracking scripts listen to `wpcf7submit`, which fires after **every** click of Send, also on validation errors, spam and failed mail. This listener uses `wpcf7mailsent`, which fires only when CF7 sent the message.

```js
{
  event: 'cf7_submit',
  form_id: '138',
  page_id: '140',
  page_path: '/contact/'
}
```

Built-in safety:

- Only sent messages count; errors, spam, failed mail and aborted submits never do
- Every CF7 form on the page, also popups and page builders
- No jQuery needed
- One push per message, also when the tag fires twice
- Never sends what people typed

## Install in 6 steps

1. Keep your Contact Form 7 forms as they are.
2. **GTM → Tags → New → Custom HTML.** Paste [`contact-form-7-gtm-listener.html`](contact-form-7-gtm-listener.html). Trigger: **All Pages**.
3. **Triggers → New → Custom Event**, event name `cf7_submit`. Add `form_id equals 138` to track one form.
4. **Variables → New → Data Layer Variable**: `form_id`, `page_id`.
5. Fire your **GA4 event** (for example `generate_lead`), **Google Ads conversion** or **Meta Pixel** `Lead` event on that trigger.
6. **Preview**, submit once with a wrong email (no event), then a real test message, check Tag Assistant, then **Publish**.

## Files

| File | What it is |
|---|---|
| `contact-form-7-gtm-listener.html` | Ready to paste into a GTM Custom HTML tag |
| `contact-form-7-gtm-listener.js` | Same code without the `<script>` tags |
| `examples/sample-datalayer-output.json` | What the push looks like |

## Videos

- Install the free code: https://mdniamul.com/gtm-event-listeners/contact-form-7-gtm-listener/#install-video
- What the advanced version collects: https://mdniamul.com/gtm-event-listeners/contact-form-7-gtm-listener/#advanced

## Step-by-step guide

- [How to set up WordPress form tracking in GA4 using GTM](https://mdniamul.com/blog/how-to-set-up-wp-form-tracking-in-ga4-using-gtm/)

## Need more data? Advanced version

The free code tells you a Contact Form 7 message was sent. The **advanced version** also sends the lead's SHA-256 hashed email, name, phone and address, company, the CF7 submission hash, field labels (never the answers), UTM values, 17 ad click IDs, first-party cookies (`_ga`, `_fbp`, `_fbc`, `_gcl_au` and more), visitor location and a unique `event_id`. Ready for Google Ads Enhanced Conversions, Meta CAPI, TikTok Events API and server-side GTM.

It comes with a setup video, a PDF guide and a GTM import file in your client portal. The code starts from $89, and setup packages are available:

- Prices: https://mdniamul.com/gtm-event-listeners/contact-form-7-gtm-listener/#pricing
- WhatsApp: https://api.whatsapp.com/send?phone=8801776485758
- Book a call: https://calendly.com/mdniamul
- All listeners: https://mdniamul.com/gtm-event-listeners/

Want it done for you? See my [Google Ads tracking specialist](https://mdniamul.com/google-ads-tracking-specialist/) and [server-side tracking service](https://mdniamul.com/server-side-tracking-service/) pages.

## Troubleshooting

- **No event:** GTM does not load on the page, a caching or optimization plugin delays GTM, or CF7's JavaScript is blocked (the page reloads on submit).
- **See what CF7 sends:** run `document.addEventListener('wpcf7submit',e=>console.log(e.detail.status,e.detail))` in the console, then submit. Only `mail_sent` is tracked.
- **mail_failed:** CF7 could not send the email. Fix your mail setup (an SMTP plugin).
- **Two events:** an older wpcf7submit script or GTM's Form Submission trigger is still live. Keep one.

## About

Built by **[MD Niamul](https://mdniamul.com)**, GoHighLevel & AI Agent Automation, Marketing Attribution and Server-Side Tracking Specialist. Founder of Digital Soldier Agency and official Stape partner.

[Website](https://mdniamul.com) · [Free GTM listeners](https://mdniamul.com/gtm-event-listeners/) · [Book a call](https://calendly.com/mdniamul) · [LinkedIn](https://linkedin.com/in/mdniamul)

## License

MIT. Free to use on your own and your clients' sites. See [LICENSE](LICENSE).
