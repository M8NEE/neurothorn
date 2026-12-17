// The one place to change when licence keys go on sale or a support email is ready.
// Paddle checkout. Both values are public by design. Turn ON to true once Paddle approves the website.
const PADDLE = {on:false, token:'live_80952056c840de86a5b3d55a531', price:'pri_01ma2n3e5f4k5zy4yvp76k1pm0'};
const EMAIL = '';     // support email for questions and feedback
if (PADDLE.on || /[?&]_ptxn=/.test(location.search)) {
  const s = document.createElement('script'); s.src = 'https://cdn.paddle.com/paddle/v2/paddle.js';
  s.onload = () => {
    Paddle.Initialize({token: PADDLE.token, eventCallback: e => { if (e.name === 'checkout.completed') { const p = document.getElementById('thanks'); if (p) { p.hidden = false; p.scrollIntoView({block:'center'}); } } }});
    if (!PADDLE.on) return;
    const a = document.createElement('button'); a.className = 'btn buy'; a.type = 'button'; a.textContent = 'Buy a licence, £8.99';
    const buy = () => Paddle.Checkout.open({items:[{priceId: PADDLE.price, quantity:1}], settings:{displayMode:'overlay', theme:'dark', locale:'en'}});
    a.onclick = buy; document.getElementById('buy').append(' ', a);
    if (/[?&]buy\b/.test(location.search)) buy();
  };
  document.head.append(s);
}
if (EMAIL) for (const a of document.querySelectorAll('#contact, a[data-contact], a[data-email]')) { a.href = 'mailto:' + EMAIL; if (a.dataset.email !== undefined) a.textContent = EMAIL; }
// Put the download for this computer first and the other one second.
const win = /Windows/.test(navigator.userAgent), mac = /Macintosh/.test(navigator.userAgent);
if (win || mac) for (const g of document.querySelectorAll('.get')) { const mine = g.querySelector(`[data-os=${win ? 'win' : 'mac'}]`), other = g.querySelector(`[data-os=${win ? 'mac' : 'win'}]`); g.prepend(mine); other.classList.add('alt'); }
