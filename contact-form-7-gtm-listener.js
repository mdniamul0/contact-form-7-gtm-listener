/* Contact Form 7 listener by MD Niamul - mdniamul.com
   Fires cf7_submit once per Contact Form 7 message that is really sent.
   Listens to CF7's own 'wpcf7mailsent' event (status mail_sent), not
   'wpcf7submit', which also fires on validation errors, spam and failed
   mail. Works for every CF7 form on the page, also ones that load
   later, and never sends what people typed. */
(function () {
  if (window.__mdnCF7Basic) return; // tag fired twice: keep one copy
  window.__mdnCF7Basic = true;
  window.dataLayer = window.dataLayer || [];
  var seen = {};

  document.addEventListener('wpcf7mailsent', function (e) {
    var d = (e && e.detail) || {};
    var id = d.contactFormId;
    if (!id) return;
    var r = d.apiResponse || {};
    var key = (d.unitTag || id) + '|' + (r.posted_data_hash || new Date().getTime());
    if (seen[key]) return; // one push per message
    seen[key] = true;
    window.dataLayer.push({
      event: 'cf7_submit',
      form_id: String(id),
      page_id: d.containerPostId ? String(d.containerPostId) : '',
      page_path: window.location.pathname
    });
  });
})();
