// Вариант 4 — «Неон-нуар»: живые эффекты поверх сайта.
// Работает отдельно от app.js брата и ничего в нём не меняет.
// Если у посетителя включено «уменьшить движение» — тяжёлые эффекты не запускаются.
(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches; // мышка, а не палец
  const hero = document.getElementById('hero');

  /* ---------- 1. Киношная заставка: один раз за визит ---------- */
  function intro() {
    if (reduced || !hero) return;
    try {
      if (sessionStorage.getItem('neon_intro_seen')) return;
      sessionStorage.setItem('neon_intro_seen', '1');
    } catch {
      /* приватный режим — просто показываем */
    }
    const el = document.createElement('div');
    el.className = 'neon-intro';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = `
      <div class="neon-intro__inner">
        <img class="neon-intro__logo" src="assets/avatar_vg_circle.svg" alt="">
        <div class="neon-intro__word">VERTICAL&nbsp;GROUP</div>
        <div class="neon-intro__line"></div>
      </div>`;
    document.body.appendChild(el);
    document.documentElement.style.overflow = 'hidden';
    const close = () => {
      el.classList.add('is-out');
      document.documentElement.style.overflow = '';
      setTimeout(() => el.remove(), 1000);
    };
    setTimeout(close, 1700);
    el.addEventListener('click', close, { once: true }); // нетерпеливым — по клику
  }

  /* ---------- 2. Заголовок проявляется по словам ---------- */
  function splitTitle() {
    const title = document.getElementById('hero-title');
    if (!title || reduced) return;
    let i = 0;
    const wrap = (node) => {
      const span = document.createElement('span');
      span.className = 'neon-w';
      span.style.setProperty('--i', i++);
      return span;
    };
    [...title.childNodes].forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            const s = wrap();
            s.textContent = part;
            frag.appendChild(s);
          }
        });
        node.replaceWith(frag);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        const s = wrap();
        node.replaceWith(s);
        s.appendChild(node);
      }
    });
    title.classList.add('neon-ready');
    const delay = document.querySelector('.neon-intro') ? 1500 : 50;
    setTimeout(() => title.classList.add('neon-in'), delay);
  }

  /* ---------- 3. Искры на главном экране ---------- */
  function embers() {
    if (!hero || reduced) return;
    const canvas = document.createElement('canvas');
    canvas.className = 'neon-embers';
    canvas.setAttribute('aria-hidden', 'true');
    hero.prepend(canvas);
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;
    let running = true;
    const count = window.innerWidth < 760 ? 24 : 50;
    const parts = [];

    // Оптимизация: рисуем красный и оранжевый уголёк ОДИН раз в маленький холст,
    // а потом каждый кадр просто копируем готовую картинку (drawImage) — это очень дёшево.
    const makeSprite = (hue) => {
      const s = document.createElement('canvas');
      s.width = s.height = 64;
      const c = s.getContext('2d');
      const g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, `hsla(${hue}, 100%, 72%, 1)`);
      g.addColorStop(0.35, `hsla(${hue}, 100%, 55%, 0.45)`);
      g.addColorStop(1, `hsla(${hue}, 100%, 50%, 0)`);
      c.fillStyle = g;
      c.fillRect(0, 0, 64, 64);
      return s;
    };
    const sprites = { 356: makeSprite(356), 28: makeSprite(28) };

    const resize = () => {
      w = hero.clientWidth;
      h = hero.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const spawn = (p, anywhere) => {
      p.x = Math.random() * w;
      p.y = anywhere ? Math.random() * h : h + 10;
      p.r = Math.random() * 1.8 + 0.4;
      p.vy = Math.random() * 0.6 + 0.25;
      p.vx = (Math.random() - 0.5) * 0.3;
      p.life = Math.random() * 0.6 + 0.4;
      p.hue = Math.random() < 0.25 ? 28 : 356; // оранжевые и красные угольки
      p.t = Math.random() * Math.PI * 2;
      return p;
    };
    resize();
    for (let i = 0; i < count; i++) parts.push(spawn({}, true));

    const tick = () => {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      for (const p of parts) {
        p.t += 0.02;
        p.x += p.vx + Math.sin(p.t) * 0.25;
        p.y -= p.vy;
        if (p.y < -10) spawn(p, false);
        const size = p.r * 12;
        ctx.globalAlpha = Math.max(0, Math.min(1, p.y / h) * p.life);
        ctx.drawImage(sprites[p.hue], p.x - size / 2, p.y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);

    // Не тратим батарейку, когда главный экран не виден
    new IntersectionObserver(([entry]) => {
      const was = running;
      running = entry.isIntersecting && !document.hidden;
      if (running && !was) requestAnimationFrame(tick);
    }).observe(hero);
    window.addEventListener('resize', resize);
  }

  /* ---------- 4. Бегущая строка под главным экраном ---------- */
  function marquee() {
    if (!hero) return;
    const words = [
      'Ответ за 3 секунды', 'Яндекс Директ', 'VK Ads', 'Telegram', 'MAX', 'ИИ-отдел продаж 24/7',
      'Бюджет напрямую без комиссий', 'Возврат спящей базы', 'Тест-драйв 30 дней за 0 ₽', 'Сквозная аналитика',
    ];
    const line = words.map((t) => `<span class="neon-marquee__item">${t}</span>`).join('');
    const el = document.createElement('div');
    el.className = 'neon-marquee';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = `<div class="neon-marquee__track">${line}${line}</div>`;
    hero.after(el);
  }

  /* ---------- 5. Полоска прогресса прокрутки ---------- */
  function progress() {
    const bar = document.createElement('div');
    bar.className = 'neon-progress';
    document.body.appendChild(bar);
    let queued = false;
    const update = () => {
      queued = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.setProperty('--p', max > 0 ? (window.scrollY / max).toFixed(4) : 0);
    };
    window.addEventListener('scroll', () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  /* ---------- 6. Прожектор, 3D-наклоны и «магнитные» кнопки (только мышка) ---------- */
  function pointerFx() {
    if (!finePointer || reduced) return;

    const spot = document.createElement('div');
    spot.className = 'neon-spot';
    spot.setAttribute('aria-hidden', 'true');
    document.body.appendChild(spot);
    window.addEventListener('pointermove', (e) => {
      spot.style.setProperty('--mx', `${e.clientX}px`);
      spot.style.setProperty('--my', `${e.clientY}px`);
    }, { passive: true });

    const tilt = (el, max) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        el.style.setProperty('--rx', `${((x - 0.5) * max).toFixed(2)}deg`);
        el.style.setProperty('--ry', `${((0.5 - y) * max).toFixed(2)}deg`);
        el.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`);
        el.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`);
      });
      el.addEventListener('pointerleave', () => {
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
      });
    };

    const emblem = document.querySelector('.vg-hero__emblem');
    if (emblem && hero) {
      // Эмблема поворачивается за курсором по всему главному экрану
      hero.addEventListener('pointermove', (e) => {
        const r = emblem.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
        const dy = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
        emblem.style.setProperty('--rx', `${(dx * 24).toFixed(2)}deg`);
        emblem.style.setProperty('--ry', `${(-dy * 24).toFixed(2)}deg`);
      });
      hero.addEventListener('pointerleave', () => {
        emblem.style.setProperty('--rx', '0deg');
        emblem.style.setProperty('--ry', '0deg');
      });
    }

    document
      .querySelectorAll('.vg-dir-card, .vg-price-card, .vg-roi-card, .vg-step-card, .vg-gauge-card, .vg-trigger-card, .vg-term-card')
      .forEach((el) => tilt(el, 7));

    document.querySelectorAll('.vg-btn--primary').forEach((btn) => {
      btn.classList.add('neon-magnet');
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        btn.style.transform = `translate(${(x * 0.18).toFixed(1)}px, ${(y * 0.3).toFixed(1)}px)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }

  intro();
  splitTitle();
  embers();
  marquee();
  progress();
  pointerFx();
})();
