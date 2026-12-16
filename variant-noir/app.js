/* ==========================================================================
   VERTICAL GROUP — Interactive Engine (Pipeline, Calculator, Masks, Funnels)
   ========================================================================== */

(function () {
  'use strict';

  const CM_PRESETS = {
    clinic: {
      title: 'Приводим целевых пациентов и записываем на приём за <span class="vg-accent tabular-nums">3&nbsp;секунды</span> 24/7',
      subtitle: 'Ведём рекламу для вашей клиники с прямым пополнением кабинетов без комиссий, обрабатываем все вечерние и выходные обращения за 3 секунды и возвращаем пациентов из старой базы. Первые 30 дней теста ИИ-отдела — за 0 ₽.'
    },
    auto: {
      title: 'Загружаем посты сервиса и продажи авто заявками с ответом за <span class="vg-accent tabular-nums">3&nbsp;секунды</span> 24/7',
      subtitle: 'Настраиваем Яндекс Директ и гео-трафик, а наш ИИ-менеджер мгновенно считает вилку цены по модели авто, пока мастера заняты в боксе. Бюджет в кабинеты вы заводите напрямую. Тест-драйв 30 дней — бесплатно.'
    },
    b2b: {
      title: 'Поставляем целевые B2B-обращения и доводим их до счёта за <span class="vg-accent tabular-nums">3&nbsp;секунды</span> 24/7',
      subtitle: 'Берём на себя трафик, упаковку под ключ и первичную квалификацию по ТЗ, объёму и срокам. Рекламный бюджет пополняете напрямую в кабинетах, а ваши продавцы получают только сделки категории A+.'
    },
    studio: {
      title: 'Превращаем заявки на услуги в предоплаченные записи за <span class="vg-accent tabular-nums">3&nbsp;секунды</span> 24/7',
      subtitle: 'Собираем связку «реклама + сайт-конвертер + круглосуточный ИИ-администратор + дожим базы». Вы экономите на ФОТ диспетчеров и видите стоимость каждой оплаты в кассе.'
    }
  };

  const PIPELINE_MODES = {
    traffic: {
      activeNode: 'traffic',
      litChannels: ['Директ', 'VK Ads', 'Telegram', 'MAX'],
      kicker: 'Сценарий 01 • Трафик и целевые заявки под нашим управлением',
      text: 'Мы настраиваем и ежедневно ведём Яндекс Директ, VK Ads, Telegram и гео-сервисы. Рекламный бюджет вы пополняете напрямую в своих кабинетах без комиссий — ни копейки скрытой накрутки.',
      kpi: 'Контроль CPL и окупаемости'
    },
    sales: {
      activeNode: 'ai',
      litChannels: ['Telegram', 'MAX', 'CRM'],
      kicker: 'Сценарий 02 • Удалённый ИИ-отдел продаж 24/7 (тест 30 дней за 0 ₽)',
      text: 'ИИ-менеджер за 3 секунды отвечает на заявку в чате или на сайте строго по вашему прайсу, отбирает клиентов категории A+ и экономит до 180–260 тыс. ₽ ФОТ на 2–3 операторах.',
      kpi: 'Ответ ≤ 3 сек • Экономия ФОТ'
    },
    reactivation: {
      activeNode: 'cash',
      litChannels: ['VK Ads', 'Telegram', 'MAX', 'CRM'],
      kicker: 'Сценарий 03 • Возврат спящей базы и повторные оплаты в кассе',
      text: 'Поднимаем старые контакты, незакрытые расчёты и «думающих» клиентов за прошлые 6–24 месяца деликатной цепочкой касаний в Telegram, VK и MAX — превращая архив в быстрые деньги.',
      kpi: 'Выручка из базы за 7–14 дней'
    }
  };

  const PIPELINE_NODES = {
    traffic: {
      kicker: 'Узел 01 • Рекламный поток на стороне VERTICAL GROUP',
      text: 'Настройка и ведение рекламы — на нас, рекламный бюджет вы пополняете напрямую в Яндекс Директе, VK и Telegram без скрытых комиссий. Полный контроль расходов на вашей стороне.',
      kpi: 'Прямой кабинет без наценок'
    },
    landing: {
      kicker: 'Узел 02 • Индивидуальная упаковка и сайт-конвертер',
      text: 'Быстрая посадочная страница (< 3 сек загрузки) с продающими смыслами, калькулятором потерь и формой захвата в 1–3 поля повышает конверсию из клика в обращение до 6–14%.',
      kpi: 'Конверсия 6–14%'
    },
    ai: {
      kicker: 'Узел 03 • ИИ-менеджер с ответом за 3 секунды 24/7',
      text: 'Моментально вступает в диалог днём, ночью и в выходные, консультирует строго по вашим регламентам и ценам без галлюцинаций, заменяя рутину 2–3 линейных диспетчеров.',
      kpi: '0 потерянных ночных заявок'
    },
    qual: {
      kicker: 'Узел 04 • Квалификация A+ и передача готового покупателя',
      text: 'Система собирает задачу, бюджет и срок принятия решения, отсекает нецелевые вопросы и передаёт вашему менеджеру или РОПу тёплого клиента с готовой карточкой сделки.',
      kpi: 'Только целевые лиды A+/A'
    },
    cash: {
      kicker: 'Узел 05 • Оплата в кассе и сквозной учёт выручки',
      text: 'Собственник видит весь путь денег в одном отчёте: от рекламного запроса до оплаченного счёта. Тест-драйв ИИ-отдела — 30 дней бесплатно, далее 50 000 ₽/мес после результата.',
      kpi: '30 дней 0 ₽ ➔ 50 000 ₽/мес'
    }
  };

  function formatRub(val) {
    return new Intl.NumberFormat('ru-RU').format(Math.round(val)) + ' ₽';
  }

  function applyHyperSegmentation() {
    const params = new URLSearchParams(window.location.search);
    const key = (params.get('cm_title') || '').trim().toLowerCase();
    const preset = CM_PRESETS[key];
    if (!preset) return;

    const h1 = document.getElementById('hero-title');
    const sub = document.getElementById('hero-subtitle');
    if (h1) h1.innerHTML = preset.title;
    if (sub) sub.textContent = preset.subtitle;
  }

  function initPipeline() {
    const modeBtns = document.querySelectorAll('[data-pipeline-mode]');
    const nodes = document.querySelectorAll('.vg-node[data-node]');
    const channelTiles = document.querySelectorAll('.vg-channel-tile');
    const readoutBox = document.querySelector('.vg-readout');
    const kickerEl = document.getElementById('vg-pipeline-kicker');
    const textEl = document.getElementById('vg-pipeline-text');
    const kpiEl = document.getElementById('vg-pipeline-kpi');
    let switchTimer = null;

    if (!modeBtns.length && !nodes.length) return;

    function setActiveNode(nodeKey) {
      nodes.forEach((n) => {
        n.classList.toggle('is-active', n.dataset.node === nodeKey);
      });
    }

    function setLitChannels(list) {
      if (!Array.isArray(list) || !channelTiles.length) return;
      channelTiles.forEach((tile) => {
        tile.classList.toggle('vg-channel-tile--lit', list.includes(tile.textContent.trim()));
      });
    }

    function renderReadout(payload) {
      if (!payload) return;
      const applyContent = () => {
        if (kickerEl) kickerEl.textContent = payload.kicker;
        if (textEl) textEl.textContent = payload.text;
        if (kpiEl) kpiEl.textContent = payload.kpi;
        if (readoutBox) readoutBox.classList.remove('is-switching');
      };

      if (!readoutBox) {
        applyContent();
        return;
      }

      if (switchTimer) clearTimeout(switchTimer);
      readoutBox.classList.add('is-switching');
      switchTimer = setTimeout(applyContent, 140);
    }

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const modeKey = btn.dataset.pipelineMode;
        const data = PIPELINE_MODES[modeKey];
        modeBtns.forEach((b) => b.setAttribute('aria-selected', b === btn ? 'true' : 'false'));
        if (data) {
          setActiveNode(data.activeNode);
          setLitChannels(data.litChannels);
          renderReadout(data);
        }
      });
    });

    nodes.forEach((node) => {
      node.addEventListener('click', () => {
        const key = node.dataset.node;
        setActiveNode(key);
        renderReadout(PIPELINE_NODES[key]);
      });
    });
  }

  function initScrollManifesto() {
    const el = document.querySelector('[data-scroll-manifesto]');
    const section = document.getElementById('manifesto');
    const bar = document.getElementById('vg-manifesto-bar');
    if (!el || !section) return;

    const raw = el.textContent.trim().replace(/\s+/g, ' ');
    const tokens = raw.split(' ');
    const copperTokens = new Set(['3', 'секунды', '24/7', '0', '₽.']);

    const frag = document.createDocumentFragment();
    const wordSpans = [];

    tokens.forEach((word, idx) => {
      const span = document.createElement('span');
      span.className = 'vg-mw';
      if (copperTokens.has(word)) {
        const prev = tokens[idx - 1] || '';
        const next = tokens[idx + 1] || '';
        const isSpeed = (word === '3' && next === 'секунды') || (word === 'секунды' && prev === '3') || (word === '24/7' && prev === 'секунды');
        const isFree = (word === '0' && next === '₽.') || (word === '₽.' && prev === '0');
        if (isSpeed || isFree) {
          span.classList.add('vg-mw--copper');
        }
      }
      span.textContent = word;
      frag.appendChild(span);
      wordSpans.push(span);
      if (idx < tokens.length - 1) {
        frag.appendChild(document.createTextNode(' '));
      }
    });

    el.textContent = '';
    el.appendChild(frag);

    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      wordSpans.forEach((s) => s.classList.add('is-lit'));
      if (bar) bar.style.transform = 'scaleX(1)';
      return;
    }

    let rafPending = false;

    function updateManifesto() {
      rafPending = false;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const startY = vh * 0.86;
      const endY = vh * 0.24;
      const totalSpan = Math.max(1, startY - endY + rect.height * 0.35);
      const rawProgress = (startY - rect.top) / totalSpan;
      const progress = Math.max(0, Math.min(1, rawProgress));

      const litCount = Math.round(progress * wordSpans.length);
      for (let i = 0; i < wordSpans.length; i += 1) {
        wordSpans[i].classList.toggle('is-lit', i < litCount);
      }
      if (bar) {
        bar.style.transform = 'scaleX(' + progress.toFixed(3) + ')';
      }
    }

    function requestUpdate() {
      if (rafPending) return;
      rafPending = true;
      window.requestAnimationFrame(updateManifesto);
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });
    updateManifesto();
  }

  function formatTelemetryValue(type, val) {
    if (type === 'pct') {
      return val.toFixed(1) + '%';
    }
    if (type === 'speed') {
      const v = Math.round(val);
      return v > 3 ? v + ' мин' : v + ' сек';
    }
    if (type === 'rub') {
      return formatRub(val);
    }
    if (type === 'rub-k') {
      return 'до ' + Math.round(val) + ' тыс. ₽';
    }
    return String(Math.round(val));
  }

  function initHeroMatrix() {
    const hero = document.getElementById('hero');
    if (!hero) return;

    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (reduced || !finePointer) return;

    let rafId = 0;
    let lastX = 0;
    let lastY = 0;

    function applyCoords() {
      rafId = 0;
      const rect = hero.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const relX = lastX - rect.left;
      const relY = lastY - rect.top;
      const normX = (relX / rect.width) - 0.5;
      const normY = (relY / rect.height) - 0.5;
      hero.style.setProperty('--hx', relX.toFixed(1) + 'px');
      hero.style.setProperty('--hy', relY.toFixed(1) + 'px');
      hero.style.setProperty('--gx', (normX * 16).toFixed(1) + 'px');
      hero.style.setProperty('--gy', (normY * 16).toFixed(1) + 'px');
    }

    hero.addEventListener('pointermove', (e) => {
      lastX = e.clientX;
      lastY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyCoords);
      }
    }, { passive: true });
  }

  function initTelemetryAnimation() {
    const section = document.getElementById('telemetry');
    if (!section) return;

    const targetEl = section.querySelector('.vg-telemetry-grid') || section;
    const fills = section.querySelectorAll('.vg-dial-fill[data-dial-target]');
    const counters = section.querySelectorAll('[data-count-type]');
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function setFinalState() {
      fills.forEach((f) => {
        f.style.strokeDashoffset = f.dataset.dialTarget;
      });
      counters.forEach((el) => {
        el.textContent = formatTelemetryValue(el.dataset.countType, Number(el.dataset.countTo));
      });
    }

    if (reduced || !('IntersectionObserver' in window)) {
      setFinalState();
      return;
    }

    fills.forEach((f) => {
      f.style.strokeDashoffset = '283';
    });
    counters.forEach((el) => {
      el.textContent = formatTelemetryValue(el.dataset.countType, Number(el.dataset.countFrom));
    });

    let started = false;

    function runAnimation() {
      if (started) return;
      started = true;

      setTimeout(() => {
        fills.forEach((f, idx) => {
          setTimeout(() => {
            f.style.strokeDashoffset = f.dataset.dialTarget;
          }, idx * 110);
        });

        const duration = 2200;
        const startTime = performance.now();

        function tick(now) {
          const t = Math.min(1, (now - startTime) / duration);
          const eased = 1 - Math.pow(1 - t, 3);

          counters.forEach((el) => {
            const from = Number(el.dataset.countFrom) || 0;
            const to = Number(el.dataset.countTo) || 0;
            const cur = from + (to - from) * eased;
            el.textContent = formatTelemetryValue(el.dataset.countType, cur);
          });

          if (t < 1) {
            window.requestAnimationFrame(tick);
          } else {
            setFinalState();
          }
        }

        window.requestAnimationFrame(tick);
      }, 250);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runAnimation();
            observer.unobserve(targetEl);
          }
        });
      },
      { threshold: 0.45 }
    );

    observer.observe(targetEl);
  }

  function initLaunchTabs() {
    const tabs = Array.from(document.querySelectorAll('.vg-launch-tab[data-launch-tab]'));
    const panels = Array.from(document.querySelectorAll('.vg-launch-panel[data-launch-panel]'));
    if (!tabs.length || !panels.length) return;

    function activate(stepId) {
      tabs.forEach((tab) => {
        const active = tab.dataset.launchTab === stepId;
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      panels.forEach((panel) => {
        panel.classList.toggle('is-active', panel.dataset.launchPanel === stepId);
      });
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => activate(tab.dataset.launchTab));
      tab.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const nextIdx = e.key === 'ArrowRight'
          ? (idx + 1) % tabs.length
          : (idx - 1 + tabs.length) % tabs.length;
        tabs[nextIdx].focus();
        activate(tabs[nextIdx].dataset.launchTab);
      });
    });
  }

  function initCalculator() {
    const leadsInput = document.getElementById('calc-leads');
    const checkInput = document.getElementById('calc-check');
    const lossInput = document.getElementById('calc-loss');
    const fotInput = document.getElementById('calc-fot');

    if (!leadsInput || !checkInput || !lossInput || !fotInput) return;

    const leadsOut = document.getElementById('calc-leads-out');
    const checkOut = document.getElementById('calc-check-out');
    const lossOut = document.getElementById('calc-loss-out');
    const fotOut = document.getElementById('calc-fot-out');

    const resTotal = document.getElementById('calc-res-total');
    const resDeals = document.getElementById('calc-res-leads-lost');
    const resLoss = document.getElementById('calc-res-loss');
    const resFot = document.getElementById('calc-res-fot');

    function update() {
      const leads = Number(leadsInput.value) || 0;
      const check = Number(checkInput.value) || 0;
      const lossPct = Number(lossInput.value) || 0;
      const staff = Number(fotInput.value) || 1;

      if (leadsOut) leadsOut.textContent = leads + ' заявок';
      if (checkOut) checkOut.textContent = formatRub(check);
      if (lossOut) lossOut.textContent = lossPct + '%';
      if (fotOut) fotOut.textContent = staff + ' чел.';

      const lostLeads = Math.round(leads * (lossPct / 100));
      const savedDeals = Math.max(1, Math.round(lostLeads * 0.25));
      const recoveredRevenue = savedDeals * check;
      const fotSaved = Math.max(0, staff * 85000 - 50000);
      const totalMonthlyGain = recoveredRevenue + fotSaved;

      if (resDeals) resDeals.textContent = savedDeals + ' сделок / мес';
      if (resLoss) resLoss.textContent = formatRub(recoveredRevenue) + '/мес';
      if (resFot) resFot.textContent = formatRub(fotSaved) + '/мес';
      if (resTotal) resTotal.textContent = formatRub(totalMonthlyGain) + '/мес';
    }

    [leadsInput, checkInput, lossInput, fotInput].forEach((el) => {
      el.addEventListener('input', update);
    });

    update();
  }

  function initPhoneMask() {
    const phoneInputs = document.querySelectorAll('input[name="phone"]');
    if (!phoneInputs.length) return;

    function formatRuPhone(raw) {
      let digits = raw.replace(/\D/g, '');
      if (!digits) return '';
      if (digits[0] === '8' || digits[0] === '7') {
        digits = '7' + digits.slice(1);
      } else {
        digits = '7' + digits;
      }
      digits = digits.slice(0, 11);

      let out = '+7';
      if (digits.length > 1) out += ' (' + digits.slice(1, 4);
      if (digits.length >= 4) out += ') ' + digits.slice(4, 7);
      if (digits.length >= 7) out += '-' + digits.slice(7, 9);
      if (digits.length >= 9) out += '-' + digits.slice(9, 11);
      return out;
    }

    phoneInputs.forEach((phoneInput) => {
      phoneInput.addEventListener('input', () => {
        phoneInput.value = formatRuPhone(phoneInput.value);
      });

      phoneInput.addEventListener('focus', () => {
        if (!phoneInput.value.trim()) {
          phoneInput.value = '+7 (';
        }
      });

      phoneInput.addEventListener('blur', () => {
        if (phoneInput.value === '+7 (') {
          phoneInput.value = '';
        }
      });
    });
  }

  function initBoardTabs() {
    const btns = document.querySelectorAll('.vg-tab-btn[data-role]');
    const panels = document.querySelectorAll('.vg-tab-panel[data-role-panel]');
    if (!btns.length || !panels.length) return;

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const role = btn.dataset.role;
        btns.forEach((b) => b.setAttribute('aria-selected', b === btn ? 'true' : 'false'));
        panels.forEach((p) => {
          p.classList.toggle('is-active', p.dataset.rolePanel === role);
        });
      });
    });
  }

  function initFaq() {
    const questions = document.querySelectorAll('.vg-faq-q');
    questions.forEach((q) => {
      q.addEventListener('click', () => {
        const expanded = q.getAttribute('aria-expanded') === 'true';
        const answer = q.nextElementSibling;
        q.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        if (answer) {
          answer.classList.toggle('is-open', !expanded);
        }
      });
    });
  }

  function initReveal() {
    const items = document.querySelectorAll('.vg-reveal');
    if (!items.length) return;

    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-in'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  function initCardGlow() {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (reduced || !finePointer) return;

    const cards = document.querySelectorAll(
      '.vg-gauge-card, .vg-dir-card, .vg-trigger-card, .vg-price-card, .vg-term-card, .vg-quiz-shell, .vg-calc-box, .vg-form-panel, .vg-roi-card, .vg-launch-panel'
    );
    cards.forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - rect.left).toFixed(1) + 'px');
        card.style.setProperty('--my', (e.clientY - rect.top).toFixed(1) + 'px');
      }, { passive: true });
    });
  }

  function initStickyBar() {
    const bar = document.getElementById('vg-sticky-bar');
    if (!bar) return;

    function toggle() {
      bar.classList.toggle('is-visible', window.scrollY > 420);
    }

    window.addEventListener('scroll', toggle, { passive: true });
    toggle();
  }

  function initQuiz() {
    const shell = document.querySelector('[data-vg-quiz]');
    if (!shell) return;

    const stepCurEl = document.getElementById('vg-quiz-step-cur');
    const progressEl = document.getElementById('vg-quiz-progress-fill');
    const activeArea = document.getElementById('vg-quiz-active-area');
    const questionEl = document.getElementById('vg-quiz-question');
    const optionsEl = document.getElementById('vg-quiz-options');
    const doneEl = document.getElementById('vg-quiz-done');
    const summaryEl = document.getElementById('vg-quiz-summary');
    const prevBtn = document.getElementById('vg-quiz-prev');
    const nextBtn = document.getElementById('vg-quiz-next');
    const resetBtn = document.getElementById('vg-quiz-reset');
    const tipTitleEl = document.getElementById('vg-quiz-tip-title');
    const tipTextEl = document.getElementById('vg-quiz-tip-text');
    const tipKpiLabelEl = document.getElementById('vg-quiz-tip-kpi-label');
    const tipKpiValEl = document.getElementById('vg-quiz-tip-kpi-val');

    if (!stepCurEl || !questionEl || !optionsEl || !prevBtn || !nextBtn) return;

    const STEPS = [
      {
        key: 'goal',
        question: '1. Какая задача сейчас горит сильнее всего?',
        tipTitle: 'Почему первый ответ решает судьбу бюджета',
        tipText: 'Заявки, которым ответили позже 15 минут, в 60% случаев уходят к конкурентам. Ускорение реакции до 3 секунд чаще всего даёт прирост выручки без доплат за рекламу.',
        kpiLabel: 'Потенциал возврата потерь',
        kpiVal: '+25%…+40% к оплатам',
        options: [
          {
            value: 'Скорость ответа и дожим в переписке (ИИ-отдел 24/7)',
            title: 'Теряем заявки из-за долгих ответов',
            sub: 'Менеджеры не успевают в чатах вечером и в выходные',
            tipText: 'Ставим ИИ-отдел за 0 ₽ на 30 дней: ответ за 3 секунды, дожим сомневающихся и экономия ФОТ 2–3 операторов.',
            kpiVal: 'Ответ за 3 сек • 24/7'
          },
          {
            value: 'Стабильный поток целевых заявок (Яндекс Директ, VK, TG)',
            title: 'Нужны целевые заявки из рекламы',
            sub: 'Настройка и ведение на нас, бюджет напрямую в кабинетах',
            tipText: 'Берём настройку и ведение кампаний на себя, а вы пополняете бюджет напрямую без агентских наценок и слепых сливов.',
            kpiVal: '0% наценки на бюджет'
          },
          {
            value: 'Реанимация спящей базы клиентов и допродажи',
            title: 'Есть накопленная база — лежит без денег',
            sub: 'Нужно бережно вернуть старых клиентов в повторные сделки',
            tipText: 'Поднимаем оплаченные и незакрытые диалоги за прошлые месяцы — первые быстрые деньги часто приходят уже на 1-й неделе.',
            kpiVal: 'Первые сделки за 7 дней'
          },
          {
            value: 'Полная упаковка воронки или продюсирование под ключ',
            title: 'Нужна сильная упаковка и конвейер',
            sub: 'Сайт-конвертер, калькулятор, воронки и единый отчёт',
            tipText: 'Пересобираем точки касания и скрипты под ваш чек, чтобы каждый клик доходил до оплаты с понятным ROI.',
            kpiVal: 'Запуск связки за 3–5 дней'
          }
        ]
      },
      {
        key: 'volume',
        question: '2. Какой текущий поток заявок в месяц?',
        tipTitle: 'Экономика зависит от нагрузки на отдел',
        tipText: 'При потоке от 100 обращений ручная обработка начинает съедать до 260 000 ₽ в месяц на оклады или сжигает до трети рекламного бюджета.',
        kpiLabel: 'Экономия на ФОТ и потерях',
        kpiVal: 'от 140 000 ₽ / мес',
        options: [
          {
            value: 'До 50 заявок в месяц',
            title: 'До 50 заявок / мес',
            sub: 'Важно отработать каждое обращение и докупить горячий спрос',
            tipText: 'При небольшом потоке каждая упущенная переписка бьёт по кассе. Начнём с моментального ответа и усилим рекламой.',
            kpiVal: 'Быстрый рост загрузки'
          },
          {
            value: '50–150 заявок в месяц',
            title: '50–150 заявок / мес',
            sub: 'Один-два менеджера уже перегружены, есть пропуски вечером',
            tipText: 'Оптимальная точка для 30-дневного тест-драйва ИИ-отдела: вы увидите спасённые сделки уже в первые 10 дней.',
            kpiVal: 'Экономия ФОТ ~180 000 ₽'
          },
          {
            value: '150–400 заявок в месяц',
            title: '150–400 заявок / мес',
            sub: 'Ручная квалификация тормозит продажи и раздувает ФОТ',
            tipText: 'Автоматический фильтр A+/A снимет с живых продавцов 80% типовой рутины и поднимет конверсию в оплату.',
            kpiVal: 'Экономия ФОТ ~260 000 ₽'
          },
          {
            value: 'Более 400 заявок / сеть филиалов',
            title: '400+ заявок / мес',
            sub: 'Нужна единая сквозная система по всем каналам и офисам',
            tipText: 'Собираем многопоточный контур квалификации, возврата базы и прозрачной отчётности до рубля в кассе.',
            kpiVal: 'Окупаемость от 4x'
          }
        ]
      },
      {
        key: 'channels',
        question: '3. Какие каналы трафика и связи уже работают?',
        tipTitle: 'Сводим каналы в единый контур выручки',
        tipText: 'Главная ошибка большинства компаний — заявки падают в разные мессенджеры и теряются без сквозного учёта. Мы связываем всё в одном окне.',
        kpiLabel: 'Охват точек касания',
        kpiVal: '100% заявок в отчёте',
        options: [
          {
            value: 'Яндекс Директ + Карты / 2ГИС',
            title: 'Яндекс Директ и Гео-сервисы',
            sub: 'Идёт поисковый или локальный спрос по городу',
            tipText: 'Подключаем перехват обращений с карт и сайта с моментальной передачей квалификации в отчёт прибыли.',
            kpiVal: 'Контроль CPL по ключам'
          },
          {
            value: 'Telegram + MAX + ВКонтакте',
            title: 'Telegram, MAX и ВКонтакте',
            sub: 'Основное общение и прогрев клиентов идут в мессенджерах',
            tipText: 'Обеспечиваем ответ за 3 секунды во всех диалогах и страхуем базу переливом в MAX и собственную CRM.',
            kpiVal: 'Запасной канал MAX'
          },
          {
            value: 'Сайт + входящие звонки и CRM',
            title: 'Сайт, формы и входящие звонки',
            sub: 'Клиенты оставляют телефоны, но часть не дозванивается',
            tipText: 'Автоматический перехват в мессенджер за секунды спасает до 40% клиентов, которым неудобно говорить голосом.',
            kpiVal: '−40% отказов на входе'
          },
          {
            value: 'Пока нет стабильной системы — строим с нуля',
            title: 'Запускаем с нуля под ключ',
            sub: 'Нужны одновременно упаковка, трафик и приём заявок',
            tipText: 'Соберём связку целиком: упаковка оффера, запуск рекламы в ваших кабинетах и приём обращений ИИ-отделом.',
            kpiVal: 'Полный цикл под ключ'
          }
        ]
      },
      {
        key: 'messenger',
        question: '4. Куда прислать расчёт и открыть 30-дневный тест-драйв?',
        tipTitle: 'Без звонков-опросников и навязывания',
        tipText: 'Отправим персональную математику окупаемости и дорожную карту запуска прямо в выбранный вами мессенджер в течение рабочего дня.',
        kpiLabel: 'Стартовый доступ',
        kpiVal: '30 дней тест-драйва • 0 ₽',
        options: [
          {
            value: 'Telegram',
            title: 'Telegram',
            sub: 'Расчёт потерь, презентация и быстрый диалог',
            tipText: 'Пришлём готовую карту вашей воронки и откроем 30-дневный тест ИИ-отдела в удобном для вас формате.',
            kpiVal: 'Канал: Telegram'
          },
          {
            value: 'MAX',
            title: 'MAX',
            sub: 'Надёжный деловой контур без рисков блокировки',
            tipText: 'Зафиксируем расчёт и покажем, как настроить стабильный приём заявок и рассылок через платформу MAX.',
            kpiVal: 'Канал: MAX'
          },
          {
            value: 'ВКонтакте',
            title: 'ВКонтакте',
            sub: 'Бизнес-сообщество и автоворонка под трафик VK Ads',
            tipText: 'Направим разбор точки роста в сообщения ВК и покажем примеры рабочих связок под вашу нишу.',
            kpiVal: 'Канал: ВКонтакте'
          },
          {
            value: 'Звонок + отчёт на выбор',
            title: 'Обсудить голосом + расчёт',
            sub: '15-минутный разбор цифр с архитектором системы',
            tipText: 'Созвонимся в удобное время, проговорим маржинальность, чек и сразу наметим план запуска тест-драйва.',
            kpiVal: 'Канал: Звонок + чат'
          }
        ]
      }
    ];

    let stepIdx = 0;
    let isDone = false;
    const answers = {
      goal: STEPS[0].options[0].value,
      volume: STEPS[1].options[1].value,
      channels: STEPS[2].options[1].value,
      messenger: STEPS[3].options[0].value
    };

    function updateTip(step, option) {
      if (tipTitleEl) tipTitleEl.textContent = step.tipTitle;
      if (tipTextEl) tipTextEl.textContent = (option && option.tipText) ? option.tipText : step.tipText;
      if (tipKpiLabelEl) tipKpiLabelEl.textContent = step.kpiLabel;
      if (tipKpiValEl) tipKpiValEl.textContent = (option && option.kpiVal) ? option.kpiVal : step.kpiVal;
    }

    function render() {
      if (isDone) {
        stepCurEl.textContent = '4';
        if (progressEl) progressEl.style.width = '100%';
        if (activeArea) activeArea.hidden = true;
        if (doneEl) doneEl.hidden = false;
        prevBtn.disabled = false;
        nextBtn.style.display = 'none';

        if (summaryEl) {
          summaryEl.innerHTML = [
            `<div class="vg-quiz-done__row"><span>Главная задача</span><b>${answers.goal}</b></div>`,
            `<div class="vg-quiz-done__row"><span>Поток заявок</span><b>${answers.volume}</b></div>`,
            `<div class="vg-quiz-done__row"><span>Текущие каналы</span><b>${answers.channels}</b></div>`,
            `<div class="vg-quiz-done__row"><span>Канал получения расчёта</span><b>${answers.messenger}</b></div>`
          ].join('');
        }

        if (tipTitleEl) tipTitleEl.textContent = 'Связка готова к запуску 30-дневного теста';
        if (tipTextEl) tipTextEl.textContent = 'Мы зафиксировали параметры вашего бизнеса. Нажмите на кнопку слева, чтобы получить точный расчёт и активировать 30 дней за 0 ₽.';
        if (tipKpiLabelEl) tipKpiLabelEl.textContent = 'Выбранный канал';
        if (tipKpiValEl) tipKpiValEl.textContent = answers.messenger;

        try {
          localStorage.setItem('vg_quiz_answers', JSON.stringify(answers));
        } catch (err) {
          // ignore storage quota
        }
        return;
      }

      if (activeArea) activeArea.hidden = false;
      if (doneEl) doneEl.hidden = true;
      nextBtn.style.display = 'inline-flex';

      const step = STEPS[stepIdx];
      stepCurEl.textContent = String(stepIdx + 1);
      if (progressEl) progressEl.style.width = ((stepIdx + 1) / STEPS.length * 100) + '%';
      questionEl.textContent = step.question;
      prevBtn.disabled = stepIdx === 0;
      const nextSpan = nextBtn.querySelector('span');
      if (nextSpan) nextSpan.textContent = stepIdx === STEPS.length - 1 ? 'Показать расчёт' : 'Далее';

      const currentVal = answers[step.key];
      optionsEl.innerHTML = '';
      let activeOption = step.options[0];

      step.options.forEach((opt) => {
        const isSelected = opt.value === currentVal;
        if (isSelected) activeOption = opt;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'vg-quiz-opt' + (isSelected ? ' is-selected' : '');
        btn.setAttribute('role', 'radio');
        btn.setAttribute('aria-checked', isSelected ? 'true' : 'false');
        btn.innerHTML = [
          '<span class="vg-quiz-opt__dot" aria-hidden="true"></span>',
          '<span class="vg-quiz-opt__body">',
          `<span class="vg-quiz-opt__title">${opt.title}</span>`,
          `<span class="vg-quiz-opt__sub">${opt.sub}</span>`,
          '</span>'
        ].join('');

        btn.addEventListener('click', () => {
          answers[step.key] = opt.value;
          optionsEl.querySelectorAll('.vg-quiz-opt').forEach((el) => {
            el.classList.remove('is-selected');
            el.setAttribute('aria-checked', 'false');
          });
          btn.classList.add('is-selected');
          btn.setAttribute('aria-checked', 'true');
          updateTip(step, opt);
        });

        optionsEl.appendChild(btn);
      });

      updateTip(step, activeOption);
    }

    prevBtn.addEventListener('click', () => {
      if (isDone) {
        isDone = false;
        stepIdx = STEPS.length - 1;
        render();
        return;
      }
      if (stepIdx > 0) {
        stepIdx -= 1;
        render();
      }
    });

    nextBtn.addEventListener('click', () => {
      if (stepIdx < STEPS.length - 1) {
        stepIdx += 1;
      } else {
        isDone = true;
      }
      render();
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        isDone = false;
        stepIdx = 0;
        render();
      });
    }

    render();
  }

  function initContactModal() {
    const backdrop = document.getElementById('vg-contact-modal');
    if (!backdrop) return;

    const closeBtn = document.getElementById('vg-cmodal-close');
    const modeBtns = backdrop.querySelectorAll('[data-cmodal-mode]');
    const paneMessenger = document.getElementById('vg-cmodal-pane-messenger');
    const paneCallback = document.getElementById('vg-cmodal-pane-callback');
    const channelCards = backdrop.querySelectorAll('[data-cmodal-channel]');
    const channelInput = document.getElementById('cmodal-channel-input');
    const fastBtnText = document.getElementById('vg-cmodal-fast-btn-text');

    function setMode(mode) {
      modeBtns.forEach((b) => {
        const active = b.getAttribute('data-cmodal-mode') === mode;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      if (paneMessenger) paneMessenger.classList.toggle('is-active', mode === 'messenger');
      if (paneCallback) paneCallback.classList.toggle('is-active', mode === 'callback');
    }

    function setChannel(ch) {
      const normalized = ['Telegram', 'MAX', 'ВКонтакте'].includes(ch) ? ch : 'Telegram';
      if (channelInput) channelInput.value = normalized;
      if (fastBtnText) fastBtnText.textContent = `Открыть диалог в ${normalized} и забрать тест`;
      channelCards.forEach((card) => {
        const match = card.getAttribute('data-cmodal-channel') === normalized;
        card.style.borderColor = match ? 'var(--copper)' : '';
        card.style.background = match ? 'rgba(233, 230, 225, 0.14)' : '';
      });
    }

    function openContactModal(preferredChannel, mode) {
      setMode(mode || 'messenger');
      if (preferredChannel) setChannel(preferredChannel);
      backdrop.classList.add('is-open');
    }

    function closeContactModal() {
      backdrop.classList.remove('is-open');
    }

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-open-contact-modal]');
      if (!trigger) return;
      e.preventDefault();
      let preferred = trigger.getAttribute('data-channel');
      if (!preferred && trigger.hasAttribute('data-quiz-handoff')) {
        try {
          const saved = JSON.parse(localStorage.getItem('vg_quiz_answers') || '{}');
          if (saved.messenger) preferred = saved.messenger;
        } catch (err) {
          // ignore
        }
      }
      openContactModal(preferred || 'Telegram', 'messenger');
    });

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        setMode(btn.getAttribute('data-cmodal-mode'));
      });
    });

    channelCards.forEach((card) => {
      card.addEventListener('click', () => {
        setChannel(card.getAttribute('data-cmodal-channel'));
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeContactModal);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeContactModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeContactModal();
    });

    setChannel('Telegram');
  }

  function initModals() {
    const backdrop = document.getElementById('vg-modal');
    const titleEl = document.getElementById('vg-modal-title');
    const bodyEl = document.getElementById('vg-modal-body');
    const closeBtn = document.getElementById('vg-modal-close');

    if (!backdrop || !titleEl || !bodyEl) return;

    const MODAL_CONTENT = {
      privacy: {
        title: 'Политика конфиденциальности и обработки данных (152-ФЗ)',
        html: [
          '<p>Настоящая Политика регулирует порядок сбора и защиты персональных данных пользователей сайта <strong>VERTICAL GROUP</strong> в соответствии с Федеральным законом № 152-ФЗ «О персональных данных».</p>',
          '<h4>Какие данные мы собираем</h4>',
          '<p>Имя, номер телефона, ник в мессенджерах (Telegram / MAX), ссылка на сайт компании и ниша бизнеса — исключительно для связи по вашему запросу, подготовки расчёта экономики и запуска тест-драйва.</p>',
          '<h4>Гарантии безопасности</h4>',
          '<p>Мы не передаём контактные данные третьим лицам и не используем их для сторонних рассылок. Отозвать согласие на обработку данных вы можете в любой момент в переписке с нашим менеджером.</p>'
        ].join('')
      },
      offer: {
        title: 'Условия тест-драйва и сотрудничества VERTICAL GROUP',
        html: [
          '<p>Настоящий документ описывает базовые условия запуска и сопровождения проектов компанией <strong>VERTICAL GROUP</strong>.</p>',
          '<h4>1. Полный цикл рекламы без комиссий на бюджет</h4>',
          '<p>При подключении направления трафика и лидогенерации настройку и ежедневное ведение рекламных кампаний выполняет VERTICAL GROUP. Рекламный бюджет клиент пополняет напрямую в собственных рекламных кабинетах (Яндекс Директ, VK Ads, Telegram) без скрытых агентских наценок.</p>',
          '<h4>2. 30-дневный тест-драйв удалённого ИИ-отдела продаж</h4>',
          '<p>Первые 30 календарных дней работы удалённого ИИ-отдела на живом потоке обращений предоставляются за 0 ₽. По итогам 30 дней клиент оценивает скорость ответа, число спасённых заявок и экономию ФОТ и принимает решение о переходе на подписку 50 000 ₽/мес.</p>',
          '<h4>3. Индивидуальная упаковка и продюсирование</h4>',
          '<p>Объём работ, сроки запуска (от 1–3 дней для базовой связки) и финансовые условия фиксируются в индивидуальном предложении или партнёрском соглашении до начала оплат.</p>'
        ].join('')
      }
    };

    function openModal(key) {
      const content = MODAL_CONTENT[key];
      if (!content) return;
      titleEl.textContent = content.title;
      bodyEl.innerHTML = content.html;
      backdrop.classList.add('is-open');
    }

    function closeModal() {
      backdrop.classList.remove('is-open');
    }

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-modal]');
      if (!trigger) return;
      e.preventDefault();
      openModal(trigger.getAttribute('data-modal'));
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
  }

  function initBaseForms() {
    const forms = [
      document.getElementById('vg-form-leadmagnet'),
      document.getElementById('vg-form-final'),
      document.getElementById('vg-cmodal-fast-form'),
      document.getElementById('vg-cmodal-lead-form')
    ].filter(Boolean);

    forms.forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const msg = form.querySelector('.vg-form-msg');
        const inputs = Array.from(form.querySelectorAll('input[required], select[required]'));
        const invalid = inputs.find((el) => {
          if (el.type === 'checkbox') return !el.checked;
          if (el.name === 'phone') return el.value.replace(/\D/g, '').length < 11;
          return !el.value.trim();
        });

        if (invalid) {
          if (msg) {
            msg.textContent = invalid.type === 'checkbox'
              ? 'Подтвердите согласие на обработку данных по 152-ФЗ.'
              : 'Пожалуйста, заполните корректно контактные данные для связи.';
          }
          invalid.focus();
          return;
        }

        const data = Object.fromEntries(new FormData(form).entries());
        try {
          localStorage.setItem('vg_last_lead', JSON.stringify({
            formId: form.id,
            submittedAt: new Date().toISOString(),
            ...data
          }));
        } catch (err) {
          // ignore storage quota errors
        }

        const qs = window.location.search || '';
        window.location.href = 'thank_you.html' + qs;
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyHyperSegmentation();
    initHeroMatrix();
    initPipeline();
    initScrollManifesto();
    initTelemetryAnimation();
    initCalculator();
    initQuiz();
    initPhoneMask();
    initBoardTabs();
    initLaunchTabs();
    initCardGlow();
    initFaq();
    initReveal();
    initStickyBar();
    initContactModal();
    initModals();
    initBaseForms();
  });
})();
