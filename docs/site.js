// The one place to change when a tip link or a support email is ready.
// Tip link (Ko-fi, Buy Me a Coffee or PayPal.me). Leave empty until there is one.
const DONATE = '';
const EMAIL = '';     // support email for questions and feedback
if (DONATE) { const a = document.createElement('a'); a.className = 'btn pri'; a.href = DONATE; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Leave a tip'; document.getElementById('tip').replaceChildren(a); }
if (EMAIL) for (const a of document.querySelectorAll('#contact, a[data-contact], a[data-email]')) { a.href = 'mailto:' + EMAIL; if (a.dataset.email !== undefined) a.textContent = EMAIL; }
// Put the download for this computer first and the other one second.
const win = /Windows/.test(navigator.userAgent), mac = /Macintosh/.test(navigator.userAgent);
if (win || mac) for (const g of document.querySelectorAll('.get')) { const mine = g.querySelector(`[data-os=${win ? 'win' : 'mac'}]`), other = g.querySelector(`[data-os=${win ? 'mac' : 'win'}]`); g.prepend(mine); other.classList.add('alt'); }
// Star count from GitHub's public API. If it fails, the buttons just show without a number.
fetch('https://api.github.com/repos/M8NEE/neurothorn').then(r => r.ok ? r.json() : null).then(d => { if (!d || !(d.stargazers_count >= 1)) return; for (const e of document.querySelectorAll('[data-stars]')) { e.textContent = d.stargazers_count; e.hidden = false; } }).catch(() => {});
