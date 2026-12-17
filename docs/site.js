// The one place to change when licence keys go on sale or a support email is ready.
const SHOP = '';      // checkout link, for example https://neurothorn.lemonsqueezy.com/buy/...
const EMAIL = '';     // support email for questions and feedback
if (SHOP) { const a = document.createElement('a'); a.className = 'btn buy'; a.href = SHOP; a.textContent = 'Buy a licence, £8.99'; document.getElementById('buy').append(' ', a); }
if (EMAIL) for (const a of document.querySelectorAll('#contact, a[data-contact], a[data-email]')) { a.href = 'mailto:' + EMAIL; if (a.dataset.email !== undefined) a.textContent = EMAIL; }
// Put the download for this computer first and the other one second.
const win = /Windows/.test(navigator.userAgent), mac = /Macintosh/.test(navigator.userAgent);
if (win || mac) for (const g of document.querySelectorAll('.get')) { const mine = g.querySelector(`[data-os=${win ? 'win' : 'mac'}]`), other = g.querySelector(`[data-os=${win ? 'mac' : 'win'}]`); g.prepend(mine); other.classList.add('alt'); }
