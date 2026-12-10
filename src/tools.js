import './fonts.js';
import QRCode from 'qrcode';
import { $, initLang, initTracking, copyText, track } from './lib/core.js';

initLang();
initTracking();

const form = $('#tool-form');

function messengerLink(raw) {
  const s = String(raw || '').trim();
  if (!s) return '';
  const id = s.match(/[?&]id=(\d{6,})/);
  if (id) return `https://m.me/${id[1]}`;
  const m = s.replace(/^https?:\/\//, '').replace(/^(www\.|m\.|web\.)?(facebook\.com|fb\.com|fb\.me|m\.me)\//i, '').split(/[/?#]/)[0];
  const user = m.replace(/[^A-Za-z0-9.\-_]/g, '');
  return user && user.length >= 3 ? `https://m.me/${user}` : '';
}

function whatsappLink(raw, msg) {
  const d = String(raw || '').replace(/[^\d]/g, '');
  if (d.length < 10) return '';
  const intl = /^01\d{9}$/.test(d) ? `88${d}` : d.replace(/^00/, '');
  return `https://wa.me/${intl}${msg ? `?text=${encodeURIComponent(msg)}` : ''}`;
}

async function paint(card, url) {
  card.hidden = !url;
  if (!url) return;
  const canvas = card.querySelector('canvas');
  card.querySelector('input').value = url;
  await QRCode.toCanvas(canvas, url, { width: 220, margin: 1, color: { dark: '#0a1020', light: '#ffffff' }, errorCorrectionLevel: 'M' });
}

let used = false;
async function update() {
  const fd = new FormData(form);
  const m = messengerLink(fd.get('page'));
  const w = whatsappLink(fd.get('wa'), String(fd.get('msg') || '').trim());
  await Promise.all([paint($('#card-m'), m), paint($('#card-w'), w)]);
  $('#tool-empty').hidden = !!(m || w);
  if ((m || w) && !used) { used = true; track('tool_used'); }
}

form.addEventListener('input', update);
form.addEventListener('submit', (e) => e.preventDefault());

document.querySelectorAll('.qr-card').forEach((card) => {
  card.querySelector('[data-copy]').addEventListener('click', () => copyText(card.querySelector('input').value));
  card.querySelector('[data-dl]').addEventListener('click', () => {
    const a = document.createElement('a');
    a.download = `${card.id === 'card-m' ? 'messenger' : 'whatsapp'}-qr.png`;
    a.href = card.querySelector('canvas').toDataURL('image/png');
    a.click();
    track('tool_qr_download');
  });
});
update();
