/**
 * Neem Web Studio – India pages (English / Tamil).
 * Loaded after script.js. Handles the India contact form (WhatsApp, in the page's
 * language) and translates the shared sample lightbox on the Tamil page.
 * No external dependencies.
 */
(function () {
  var WA_NUMBER = '918754493414';
  var isTamil = document.documentElement.lang === 'ta';

  document.addEventListener('DOMContentLoaded', function () {
    initIndiaForm();
    if (isTamil) translateLightbox();
  });

  function val(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : '';
  }

  function initIndiaForm() {
    var form = document.getElementById('indiaContactForm');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = val('formName'), business = val('formBusiness'), type = val('formType'),
          phone = val('formPhone'), notes = val('formMessage');
      if (!name || !business || !phone) {
        alert(isTamil
          ? 'தயவுசெய்து பெயர், கிளினிக் / சலூன் பெயர், போன் எண் ஆகியவற்றை நிரப்புங்கள்.'
          : 'Please fill in your name, clinic / salon name and phone number.');
        return;
      }
      var text = isTamil
        ? '*இலவச மாதிரி வெப்சைட் கோரிக்கை - Neem Web Studio*\n\n' +
          '*பெயர்:* ' + name + '\n' +
          '*கிளினிக் / சலூன்:* ' + business + '\n' +
          '*தொழில் வகை:* ' + (type || 'குறிப்பிடவில்லை') + '\n' +
          '*போன்:* ' + phone + '\n' +
          (notes ? '*குறிப்புகள்:* ' + notes + '\n' : '') +
          '\n_Neem Web Studio இந்தியா வெப்சைட்டிலிருந்து அனுப்பப்பட்டது_'
        : '*Free Sample Website Request - Neem Web Studio (Chennai)*\n\n' +
          '*Name:* ' + name + '\n' +
          '*Clinic / Salon:* ' + business + '\n' +
          '*Business type:* ' + (type || 'Not specified') + '\n' +
          '*Phone:* ' + phone + '\n' +
          (notes ? '*Notes:* ' + notes + '\n' : '') +
          '\n_Sent from the Neem Web Studio India website_';
      window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
    });
  }

  /* The shared lightbox in script.js has no Tamil labels. */
  function translateLightbox() {
    var map = {
      'View larger': 'பெரிதாகப் பார்க்க',
      'Zoom in': 'பெரிதாக்கு',
      'Fit to screen': 'திரைக்கு ஏற்ப',
      'Sample design': 'மாதிரி டிசைன்'
    };
    var box = document.getElementById('sampleLightbox');
    document.querySelectorAll('.work-zoom-btn').forEach(function (btn) {
      var span = btn.querySelector('span');
      if (span && map[span.textContent]) span.textContent = map[span.textContent];
      var t = btn.closest('.work-card');
      var title = t && t.querySelector('.work-card-title');
      if (title) btn.setAttribute('aria-label', title.textContent.trim() + ' – பெரிதாகப் பார்க்க');
    });
    if (!box) return;
    var kicker = box.querySelector('.lightbox-kicker');
    if (kicker) kicker.textContent = map['Sample design'];
    var foot = box.querySelector('.lightbox-foot');
    if (foot) foot.textContent = 'இது ஒரு மாதிரி டிசைன் மட்டுமே. ஸ்க்ரோல் செய்து அல்லது பெரிதாக்கிப் பாருங்கள். மூட Esc அழுத்துங்கள்.';
    var close = box.querySelector('.lightbox-close');
    if (close) close.setAttribute('aria-label', 'மூடு');
    var zoomSpan = box.querySelector('.lightbox-zoom span');
    if (zoomSpan && 'MutationObserver' in window) {
      var fix = function () {
        var t = map[zoomSpan.textContent];
        if (t) zoomSpan.textContent = t;
      };
      new MutationObserver(fix).observe(zoomSpan, { childList: true, characterData: true, subtree: true });
      fix();
    }
  }
})();
