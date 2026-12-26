(() => {
  const P = window.PRODUCTS, KEY = 'casahayaa-v5-cart', $ = (s, r = document) => r.querySelector(s);
  let mem = [];
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return mem; } };
  const save = c => { mem = c; try { localStorage.setItem(KEY, JSON.stringify(c)); } catch {} draw(); };
  const dlg = $('#cart');
  function draw() {
    const c = load().filter(l => P[l.id]), n = c.reduce((a, l) => a + l.q, 0), total = c.reduce((a, l) => a + l.q * P[l.id].price, 0);
    $('#count').textContent = n;
    $('#lines').innerHTML = c.length ? c.map((l, i) => `<div class="line"><img src="${P[l.id].img}" alt=""><div><h3>${P[l.id].name}</h3><p>Size ${Number(l.s)}</p><div class="qty"><button data-i="${i}" data-d="-1" aria-label="Remove one ${P[l.id].name}">−</button><span>${l.q}</span><button data-i="${i}" data-d="1" aria-label="Add one ${P[l.id].name}">+</button></div></div><span>$${l.q * P[l.id].price}</span></div>`).join('') : '<p>Your bag is empty.</p><a class="btn" href="shop.html">Shop the collection</a>';
    $('#sum').hidden = !c.length;
    $('#total').textContent = '$' + total.toFixed(2);
    $('#checkmsg').textContent = '';
  }
  $('#open').onclick = () => { draw(); dlg.showModal(); };
  $('#close').onclick = () => dlg.close();
  dlg.onclick = e => { if (e.target === dlg) dlg.close(); };
  $('#lines').onclick = e => {
    const b = e.target.closest('[data-i]'); if (!b) return;
    const c = load(), i = +b.dataset.i, d = b.dataset.d; c[i].q += +d; if (c[i].q < 1) c.splice(i, 1); save(c);
    ($(`#lines [data-i="${i}"][data-d="${d}"]`) || $('#close')).focus();
  };
  $('#checkout').onclick = () => { $('#checkmsg').textContent = 'This is a preview. On the live store, this opens Shopify checkout.'; };
  const buy = $('#buy');
  if (buy) {
    buy.onsubmit = e => {
      e.preventDefault();
      const s = new FormData(buy).get('size');
      if (!s) { $('#err').textContent = 'Choose a size to add this set.'; $('input[name=size]').focus(); return; }
      const c = load(), hit = c.find(l => l.id === buy.dataset.id && l.s === s);
      hit ? hit.q++ : c.push({ id: buy.dataset.id, s, q: 1 }); save(c); dlg.showModal();
    };
    buy.onchange = () => { $('#err').textContent = ''; };
  }
  const h = $('#height');
  if (h) h.onchange = () => {
    if (!h.value) { $('#fit').innerHTML = ''; return; }
    const v = +h.value, m = [[50,58,60],[52,60,62],[54,62,64],[56,64,66],[58,66,68],[60,68,70]].filter(r => v >= r[1] && v <= r[2]).map(r => r[0]);
    const stock = m.filter(s => [52,54,56].includes(s));
    const out = m.filter(s => !stock.includes(s));
    $('#fit').innerHTML = `<b>Size ${m.join(' or ')}</b>` + (m.length > 1 ? `You are between two sizes. ${m[1]} is 2 inches longer than ${m[0]}. ` : `This abaya is ${m[0]} inches long. `) + (out.length ? `Size ${out.join(' and ')} is not available yet.` : '');
  };
  document.querySelectorAll('form[data-demo]').forEach(f => f.onsubmit = e => { e.preventDefault(); f.parentElement.querySelector('.say').textContent = 'This is a preview, so nothing was sent.'; });
  draw();
})();
(() => {
  const m = document.querySelector('#menu'), h = document.querySelector('.head');
  document.querySelector('#menuopen').onclick = () => m.showModal();
  document.querySelector('#menuclose').onclick = () => m.close();
  if (document.body.classList.contains('home')) {
    const f = () => h.classList.toggle('solid', scrollY > innerHeight * .7);
    addEventListener('scroll', f, { passive: true }); f();
  }
})();
(() => {
  const f = document.querySelector('#buy'), o = document.querySelector('#fitline');
  if (!f || !o) return;
  const t = { 52: `5'0" to 5'2"`, 54: `5'2" to 5'4"`, 56: `5'4" to 5'6"` };
  f.addEventListener('change', e => { if (e.target.name === 'size') o.textContent = `${e.target.value} inches long, for heights ${t[e.target.value]}`; });
})();
