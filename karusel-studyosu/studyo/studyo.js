// Karusel stüdyosu. Sürükle, çift tıklayıp yaz, not bırak, Claude'a kopyala. Kurulum ve sunucu gerekmez.
(() => {
  const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const tuval = $('#tuval'), slaytlar = $$('.slayt');
  // Seçim sayfası ve denemeler: #tema={"link":"Google Fonts adresi","dosya":{"aile":"yol"},"degisken":{"--ana":"#..."}}
  const temaOku = () => {
    let t; try { t = JSON.parse(decodeURIComponent(location.hash.replace(/^#tema=/, ''))); } catch { return; }
    const kok = document.documentElement;
    kok.removeAttribute('style');
    for (const [k, v] of Object.entries(t.degisken || {})) kok.style.setProperty(k, v);
    const link = t.link || '';
    if (link.startsWith('https://fonts.googleapis.com/') && ![...document.styleSheets].some(s => s.href === link) && !$$('link').some(l => l.href === link)) document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: link }));
    for (const [aile, yol] of Object.entries(t.dosya || {})) new FontFace(aile, `url("${yol}")`).load().then(f => document.fonts.add(f), () => {});
  };
  if (location.hash.startsWith('#tema=')) temaOku();
  addEventListener('hashchange', temaOku);
  const tek = +new URLSearchParams(location.search).get('s');
  if (tek) { document.documentElement.classList.add('tek'); slaytlar[tek - 1]?.classList.add('goster'); return; }

  // --- arayüz ---
  document.body.insertAdjacentHTML('beforeend', `
    <div id="st-ui"><strong></strong><button data-is="uzak" aria-label="Uzaklaş">−</button><button data-is="yakin" aria-label="Yakınlaş">+</button>
    <button data-is="geri" disabled>Geri al</button><button data-is="kaydet">Kaydet</button><button data-is="kopya" class="ana">Claude'a kopyala</button></div>
    <div id="st-alt" hidden><button data-is="kucuk" aria-label="Yazıyı küçült">A−</button><button data-is="buyuk" aria-label="Yazıyı büyüt">A+</button>
    <input aria-label="Claude'a not" placeholder="Claude'a not: bunu iki satır yap"><button data-is="sil">Sil</button></div><div id="st-mesaj" role="status"></div>`);
  $('#st-ui strong').textContent = document.title;
  const alt = $('#st-alt'), notKutu = $('input', alt), mesajKutu = $('#st-mesaj');
  let olcek, secili = null, kaydedildi = true, mesajSaat;
  const boyutla = o => { olcek = Math.min(1, Math.max(.15, o)); tuval.style.transform = `scale(${olcek})`; tuval.style.paddingTop = 84 / olcek + 'px'; document.body.style.width = tuval.scrollWidth * olcek + 'px'; document.body.style.height = tuval.scrollHeight * olcek + 'px'; };
  boyutla((innerHeight - 170) / 1350);
  const mesaj = t => { mesajKutu.textContent = t; mesajKutu.classList.add('acik'); clearTimeout(mesajSaat); mesajSaat = setTimeout(() => mesajKutu.classList.remove('acik'), 2600); };

  // --- her öğenin kimliği ve ilk hali: Claude'a sadece değişen gider ---
  slaytlar.forEach(s => $$('.el', s).forEach((e, i) => { e.dataset.el ||= 'oge' + (i + 1); }));
  const anahtar = e => `${slaytlar.indexOf(e.closest('.slayt')) + 1}|${e.dataset.el}`;
  // SVG şekillerinde offsetLeft ve innerText yok, o yüzden ölçüler buradan alınır
  const kutu = e => { if (e.offsetLeft !== undefined) return { x: e.offsetLeft, y: e.offsetTop, w: e.offsetWidth, h: e.offsetHeight }; const c = getComputedStyle(e), p = v => parseFloat(v) || 0; return { x: p(c.left), y: p(c.top), w: p(c.width), h: p(c.height) }; };
  const yazi = e => (e.innerText || '').trim().replace(/\s*\n\s*/g, ' / ');
  const hal = e => ({ x: Math.round(kutu(e).x), y: Math.round(kutu(e).y), punto: Math.round(parseFloat(getComputedStyle(e).fontSize)), yazi: yazi(e) });
  let ilk = {};
  const ilkHal = () => { ilk = Object.fromEntries($$('.el').map(e => [anahtar(e), hal(e)])); };
  (document.fonts?.ready || Promise.resolve()).then(ilkHal);

  // --- geri al ---
  const gecmis = [];
  const resim = () => slaytlar.map(s => { const k = s.cloneNode(true); temizle(k); return k.innerHTML; });
  const adim = r => { gecmis.push(r || resim()); if (gecmis.length > 60) gecmis.shift(); $('[data-is=geri]').disabled = false; kaydedildi = false; };
  const temizle = k => { $$('.st-kilavuz', k).forEach(x => x.remove()); $$('.el', k).forEach(x => { x.classList.remove('st-secili'); x.removeAttribute('contenteditable'); x.removeAttribute('spellcheck'); if (!x.className) x.removeAttribute('class'); }); };
  const geri = () => { const r = gecmis.pop(); if (!r) return; sec(null); slaytlar.forEach((s, i) => { s.innerHTML = r[i]; }); $('[data-is=geri]').disabled = !gecmis.length; };

  const sec = e => {
    if (secili && secili !== e) { bitir(); secili.classList.remove('st-secili'); }
    secili = e; alt.hidden = !e; if (e) { e.classList.add('st-secili'); notKutu.value = e.dataset.not || ''; }
  };
  let yaziOnce = null;
  const yaz = e => { sec(e); yaziOnce = resim(); e.contentEditable = 'true'; e.spellcheck = false; e.focus(); getSelection().selectAllChildren(e); };
  const bitir = () => { if (!secili || secili.contentEditable !== 'true') return; secili.contentEditable = 'false'; secili.removeAttribute('contenteditable'); if (yaziOnce && resim().join() !== yaziOnce.join()) adim(yaziOnce); yaziOnce = null; };

  // --- sürükleme, ortaya yapışma ---
  tuval.addEventListener('pointerdown', o => {
    const e = o.target.closest('.el'); if (!e) { document.activeElement?.blur(); return sec(null); }
    if (e.isContentEditable) return;
    o.preventDefault(); document.activeElement?.blur(); sec(e);
    const s = e.closest('.slayt'), once = resim(), bx = o.clientX, by = o.clientY, { x: x0, y: y0, w, h } = kutu(e); let oynadi = false;
    e.setPointerCapture(o.pointerId);
    const kay = m => {
      let dx = (m.clientX - bx) / olcek, dy = (m.clientY - by) / olcek;
      if (!oynadi && Math.hypot(dx, dy) * olcek < 4) return;
      if (!oynadi) { oynadi = true; e.style.right = e.style.bottom = 'auto'; e.style.width = e.style.width || w + 'px'; }
      let x = x0 + dx, y = y0 + dy; $$('.st-kilavuz', s).forEach(k => k.remove());
      const cizgi = c => { const k = document.createElement('div'); k.className = 'st-kilavuz'; k.style.cssText = c; s.append(k); };
      if (Math.abs(x + w / 2 - 540) < 12) { x = 540 - w / 2; cizgi('left:538px;top:0;width:3px;height:100%'); }
      if (Math.abs(y + h / 2 - 675) < 12) { y = 675 - h / 2; cizgi('top:673px;left:0;height:3px;width:100%'); }
      e.style.left = Math.round(x) + 'px'; e.style.top = Math.round(y) + 'px';
    };
    const birak = () => { e.removeEventListener('pointermove', kay); $$('.st-kilavuz', s).forEach(k => k.remove()); if (oynadi) adim(once); };
    e.addEventListener('pointermove', kay); e.addEventListener('pointerup', birak, { once: true }); e.addEventListener('pointercancel', birak, { once: true });
  });
  tuval.addEventListener('dblclick', o => { const e = o.target.closest('.el'); if (e && yazi(e)) yaz(e); });
  tuval.addEventListener('paste', o => { if (!secili?.isContentEditable) return; o.preventDefault(); document.execCommand('insertText', false, o.clipboardData.getData('text/plain')); });

  // --- notlar ---
  notKutu.addEventListener('focus', bitir);
  notKutu.addEventListener('change', () => { if (!secili) return; adim(); const v = notKutu.value.trim(); if (v) secili.dataset.not = v; else delete secili.dataset.not; });
  notKutu.addEventListener('keydown', o => { if (o.key === 'Enter') { notKutu.blur(); mesaj('Not eklendi. Bitince "Claude\'a kopyala" düğmesine bas.'); } });

  // --- Claude'a gidecek metin ---
  const ozet = () => {
    const simdi = new Map($$('.el').map(e => [anahtar(e), e])), satir = [];
    for (const [k, e] of simdi) {
      const a = ilk[k], b = hal(e), [n, ad] = k.split('|'), d = []; if (!a) continue;
      if (Math.abs(a.x - b.x) > 1 || Math.abs(a.y - b.y) > 1) d.push(`yeri left:${b.x}px top:${b.y}px`);
      if (a.punto !== b.punto) d.push(`yazı boyu ${b.punto}px`);
      if (a.yazi !== b.yazi) d.push(`yazısı "${b.yazi}"`);
      if (e.dataset.not) d.push(`NOT: ${e.dataset.not}`);
      if (d.length) satir.push(`- Slayt ${n}, ${ad}: ${d.join('; ')}`);
    }
    for (const k in ilk) if (!simdi.has(k)) { const [n, ad] = k.split('|'); satir.push(`- Slayt ${n}, ${ad}: silindi`); }
    return satir.length ? `"${document.title}" karuselinde stüdyoda şunları değiştirdim. Aynen dosyaya işle, NOT yazanları sen yap:\n${satir.join('\n')}` : '';
  };
  const kopyala = async () => {
    bitir(); const t = ozet(); if (!t) return mesaj('Henüz bir şey değiştirmedin.');
    try { await navigator.clipboard.writeText(t); } catch { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); }
    kaydedildi = true; mesaj('Kopyalandı. Claude sohbetine yapıştır.');
  };
  const kaydet = async () => {
    bitir(); const s = secili; sec(null);
    const k = document.documentElement.cloneNode(true); temizle(k); $$('#st-ui,#st-alt,#st-mesaj', k).forEach(x => x.remove()); $('#tuval', k).removeAttribute('style'); $('body', k).removeAttribute('style');
    const b = new Blob(['<!DOCTYPE html>\n' + k.outerHTML], { type: 'text/html' }); if (s) sec(s);
    try {
      if (window.showSaveFilePicker) { const h = await showSaveFilePicker({ suggestedName: 'index.html', types: [{ accept: { 'text/html': ['.html'] } }] }); const w = await h.createWritable(); await w.write(b); await w.close(); }
      else { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'index.html'; a.click(); }
      kaydedildi = true; mesaj('Kaydedildi.');
    } catch (h) { if (h.name !== 'AbortError') mesaj('Kaydedilemedi. "Claude\'a kopyala" ile gönder.'); }
  };
  const punto = c => { if (!secili) return; bitir(); adim(); secili.style.fontSize = Math.round(parseFloat(getComputedStyle(secili).fontSize) * c) + 'px'; };
  const isler = { uzak: () => boyutla(olcek / 1.2), yakin: () => boyutla(olcek * 1.2), geri, kaydet, kopya: kopyala, kucuk: () => punto(1 / 1.06), buyuk: () => punto(1.06), sil: () => { if (!secili) return; adim(); const e = secili; sec(null); e.remove(); } };
  document.addEventListener('click', o => { const b = o.target.closest('[data-is]'); if (b) isler[b.dataset.is](); });
  document.addEventListener('keydown', o => {
    if (o.key === 'Escape') { bitir(); return sec(null); }
    if (o.target.matches('input') || o.target.isContentEditable) return;
    if ((o.ctrlKey || o.metaKey) && o.key.toLowerCase() === 'z') { o.preventDefault(); return geri(); }
    if (!secili) return;
    if (o.key === 'Delete' || o.key === 'Backspace') { o.preventDefault(); isler.sil(); }
    const y = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[o.key];
    if (y) { o.preventDefault(); const a = o.shiftKey ? 10 : 1; if (!o.repeat) adim(); const k = kutu(secili); secili.style.left = k.x + y[0] * a + 'px'; secili.style.top = k.y + y[1] * a + 'px'; }
  });
  // düz fare tekerleği yana kaydırır; sayfa ekrandan uzunsa normal çalışır
  addEventListener('wheel', o => { const d = document.documentElement; if (o.ctrlKey || o.shiftKey || o.deltaX || d.scrollHeight > d.clientHeight + 2) return; o.preventDefault(); scrollBy(o.deltaY, 0); }, { passive: false });
  addEventListener('beforeunload', o => { if (!kaydedildi) o.preventDefault(); });
})();
