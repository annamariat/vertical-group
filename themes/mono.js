// Вариант 5 — «Монолит»: детали, которые замечает внимательный глаз.
// 1) тонкое перекрестие во весь экран за курсором и координаты X/Y, как на чертёжном столе;
// 2) указатель раздела справа: N° 03 / 14 и шкала прокрутки.
// Скрипт брата app.js не меняется. На телефоне и при «уменьшить движение» перекрестие не включается.
(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const pad = (n, len) => String(Math.max(0, Math.round(n))).padStart(len, '0');

  /* ---------- 1. Перекрестие с координатами ---------- */
  if (finePointer && !reduced) {
    const cross = document.createElement('div');
    cross.className = 'mono-cross';
    cross.setAttribute('aria-hidden', 'true');
    cross.innerHTML = '<div class="mono-cross__x"></div><div class="mono-cross__y"></div><div class="mono-cross__label"></div>';
    document.body.appendChild(cross);
    const label = cross.querySelector('.mono-cross__label');

    let tx = -100;
    let ty = -100;
    let x = tx;
    let y = ty;
    let raf = 0;

    // Линии догоняют курсор плавно (ease), а не прыгают — так выглядит «дорого»
    const step = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      cross.style.setProperty('--x', `${x.toFixed(1)}px`);
      cross.style.setProperty('--y', `${y.toFixed(1)}px`);
      label.textContent = `X ${pad(tx, 4)} · Y ${pad(ty + window.scrollY, 5)}`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(step) : 0;
    };

    window.addEventListener('pointermove', (e) => {
      tx = e.clientX;
      ty = e.clientY;
      cross.classList.add('is-on');
      if (!raf) raf = requestAnimationFrame(step);
    }, { passive: true });

    document.addEventListener('pointerleave', () => cross.classList.remove('is-on'));
  }

  /* ---------- 2. Указатель раздела ---------- */
  const sections = [...document.querySelectorAll('main > section')];
  if (sections.length) {
    const total = pad(sections.length, 2);
    const box = document.createElement('div');
    box.className = 'mono-index';
    box.setAttribute('aria-hidden', 'true');
    box.innerHTML = `<span class="mono-index__now">N° 01</span>
      <span class="mono-index__rail"><span class="mono-index__fill"></span></span>
      <span>${total}</span>`;
    document.body.appendChild(box);
    const now = box.querySelector('.mono-index__now');

    let queued = false;
    const update = () => {
      queued = false;
      const mid = window.innerHeight * 0.4;
      let current = 0;
      sections.forEach((s, i) => {
        if (s.getBoundingClientRect().top <= mid) current = i;
      });
      now.textContent = `N° ${pad(current + 1, 2)}`;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      box.style.setProperty('--p', max > 0 ? (window.scrollY / max).toFixed(4) : 0);
    };
    window.addEventListener('scroll', () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }
})();
