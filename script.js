const S = window.SITE, $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const wa = text => `https://wa.me/${S.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
const make = { phone: v => `tel:${v}`, email: v => `mailto:${v}`, whatsapp: () => wa('Hi, I would like to ask about ') };
// Links are filled from config.js and hidden if empty
$$('[data-link]').forEach(a => {
  const k = a.dataset.link, v = S[k];
  if (!v) { a.hidden = true; return; }
  a.href = make[k] ? make[k](v) : v;
  if (/^http/.test(a.href)) { a.target = '_blank'; a.rel = 'noopener'; }
});
$$('[data-text]').forEach(e => { e.textContent = S[e.dataset.text] || e.dataset.fallback || ''; });
$$('.yr').forEach(e => { e.textContent = new Date().getFullYear(); });

// Bulk order page: map, and a form that opens WhatsApp with the message ready
const mp = $('#map');
if (mp) mp.src = `https://www.google.com/maps?q=${encodeURIComponent(S.mapQuery)}&z=16&output=embed`;
const f = $('#form');
if (f) {
  $('input[name=date]', f).min = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  f.onsubmit = e => {
    e.preventDefault();
    const st = $('#status'), d = new FormData(f);
    const lines = ['Hi, I would like to enquire about a bulk order.', 'Name: ' + d.get('name'), 'What I need: ' + d.get('items'), 'Quantity: ' + d.get('qty')];
    if (d.get('date')) lines.push('Needed by: ' + d.get('date'));
    window.open(wa(lines.join('\n')), '_blank', 'noopener');
    st.textContent = 'Opening WhatsApp. If nothing opens, please message or call us on ' + (S.phoneDisplay || 'the number on this page') + '.';
  };
}
