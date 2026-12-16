// Сборщик вариантов интерфейса Vertical Group.
// Берёт точную копию сайта из папки original/ и для каждого варианта:
//   1) копирует все файлы в свою папку (variant-noir/, variant-gold/, variant-red/);
//   2) заменяет цвета прямо в файлах (там, где они вписаны числами, а не переменными);
//   3) подключает поверх оригинальных стилей файл темы themes/<вариант>.css;
//   4) добавляет на главный экран эмблему-картинку.
// Запуск: node build-variants.mjs
import { cp, readFile, writeFile, readdir, rm, mkdir, copyFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const src = join(root, 'original');

// Цвета оригинала → цвета варианта. Ключ — как цвет записан в исходных файлах.
const variants = {
  'variant-gold': {
    title: 'Чёрное золото',
    number: 1,
    emblem: 'emblem-gold.jpg',
    fonts: 'family=Cormorant+SC:wght@500;600;700',
    colors: {
      '#E63926': '#D4AF37', '#C82D1C': '#B8922A', '230, 57, 38': '212, 175, 55',
      '#0B0D10': '#070604', '11, 13, 16': '7, 6, 4',
      '#141619': '#100E0A', '20, 22, 25': '16, 14, 10',
      '#1C2026': '#18150F', '#080A0D': '#050403', '8, 10, 13': '5, 4, 3', '5, 6, 8': '4, 3, 2',
      '#9CA2AC': '#B3AA98', '#6C7380': '#7A715F', '#F7F5F2': '#F5EFE3', '247, 245, 242': '245, 239, 227',
    },
  },
  'variant-red': {
    title: 'Улучшенный оригинал',
    number: 2,
    emblem: 'emblem-red.jpg',
    fonts: '',
    colors: {
      '#0B0D10': '#0C0A0C', '11, 13, 16': '12, 10, 12',
      '#141619': '#151216', '20, 22, 25': '21, 18, 22',
    },
  },
  'variant-neon': {
    title: 'Неон-нуар',
    number: 3,
    emblem: 'emblem-noir.jpg',
    fonts: '',
    script: true, // подключить themes/neon.js как theme.js
    colors: {
      '#E63926': '#FF2E3B', '#C82D1C': '#E01F2C', '230, 57, 38': '255, 46, 59',
      '#0B0D10': '#050506', '11, 13, 16': '5, 5, 6',
      '#141619': '#0D0D10', '20, 22, 25': '13, 13, 16',
      '#1C2026': '#15151A', '#080A0D': '#030304', '8, 10, 13': '3, 3, 4',
    },
  },
  'variant-mono': {
    title: 'Монолит',
    number: 4,
    emblemMarkup: 'mono-emblem.html', // векторная монограмма V|G вместо фото
    fonts: 'family=Montserrat:ital,wght@0,200;0,300;0,400;0,500;0,600;1,300&family=Manrope:wght@400;500;600;700',
    script: true,
    colors: {
      '#E63926': '#F2F2F2', '#C82D1C': '#FFFFFF', '230, 57, 38': '242, 242, 242',
      '#0B0D10': '#000000', '11, 13, 16': '0, 0, 0',
      '#141619': '#070707', '20, 22, 25': '7, 7, 7',
      '#1C2026': '#0C0C0C', '#080A0D': '#000000', '8, 10, 13': '0, 0, 0', '5, 6, 8': '0, 0, 0',
      '#9CA2AC': '#8C8C8C', '#6C7380': '#5A5A5A', '#F7F5F2': '#EDEDED', '247, 245, 242': '237, 237, 237',
    },
  },
};

const textExt = new Set(['.html', '.css', '.js', '.svg']);

function recolor(text, colors) {
  for (const [from, to] of Object.entries(colors)) {
    // Цвета в CSS бывают записаны и в верхнем, и в нижнем регистре.
    const re = new RegExp(from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/, /g, ',\\s*'), 'gi');
    text = text.replace(re, to);
  }
  return text;
}

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

const emblemHtml = (file) => `
          <figure class="vg-hero__emblem" aria-hidden="true">
            <img src="assets/${file}" alt="" width="640" height="640">
          </figure>`;

// Номер версии для «чистых» пакетов: у брата сейчас ?v=6, новая версия — ?v=7,
// чтобы браузеры посетителей не взяли старые стили из памяти (кэша).
const RELEASE_V = 7;

/**
 * Собирает один вариант.
 * demo = true  — для показа: полоса «← Все варианты», пометка в заголовке вкладки;
 * demo = false — «чистый» пакет для переноса на настоящий сайт.
 */
async function build(name, v, dst, demo) {
  // Эмблема — либо фото, либо готовая разметка (например, SVG-монограмма) из папки themes/
  const emblem = v.emblemMarkup
    ? `\n${await readFile(join(root, 'themes', v.emblemMarkup), 'utf8')}`
    : emblemHtml(v.emblem);
  await rm(dst, { recursive: true, force: true });
  await cp(src, dst, { recursive: true });
  const ver = demo ? '' : `?v=${RELEASE_V}`;

  for (const file of await walk(dst)) {
    if (!textExt.has(extname(file))) continue;
    let text = await readFile(file, 'utf8');
    text = recolor(text, v.colors);

    if (extname(file) === '.html') {
      const fontLink = v.fonts
        ? `\n  <link href="https://fonts.googleapis.com/css2?${v.fonts}&display=swap" rel="stylesheet">`
        : '';
      if (!demo) {
        text = text.replace(/(styles\.css|app\.js)\?v=\d+/g, `$1${ver}`);
      }
      text = text.replace(
        /(<link rel="stylesheet" href="styles\.css\?v=\d+">)/,
        `$1${fontLink}\n  <link rel="stylesheet" href="theme.css${ver}">`,
      );
      if (demo) text = text.replace(/<title>/, `<title>[${v.title}] `);
      // Эмблема — сразу после текстового блока главного экрана.
      text = text.replace(
        /(<div class="vg-hero__top">)/,
        `<div class="vg-hero__head">${emblem}\n        $1`,
      );
      text = text.replace(
        /(<\/div>\s*\n\s*<!-- Interactive Armory-style Pipeline Console -->)/,
        `</div>\n        $1`,
      );
      if (v.script) {
        text = text.replace(/<\/body>/, `  <script src="theme.js${ver}" defer></script>\n</body>`);
      }
      // Полоса над шапкой: возврат на страницу выбора и название варианта (только в демо)
      if (demo) text = text.replace(
        /<body([^>]*)>/,
        `<body$1>
  <div class="vg-back-bar">
    <div class="vg-container vg-back-bar__inner">
      <a class="vg-back" href="../"><span class="vg-back__arrow" aria-hidden="true">←</span>Все варианты</a>
      <span class="vg-back-bar__name">${v.number ? `Вариант ${v.number} · ` : ''}<b>${v.title}</b></span>
    </div>
  </div>`,
      );
    }
    await writeFile(file, text);
  }

  const layout = await readFile(join(root, 'themes', '_hero-layout.css'), 'utf8');
  const theme = await readFile(join(root, 'themes', `${name.replace('variant-', '')}.css`), 'utf8');
  // Сначала общая раскладка, потом тема — чтобы тема могла её переопределить.
  const back = demo ? `\n${await readFile(join(root, 'themes', '_back.css'), 'utf8')}` : '';
  const head = `/* VERTICAL GROUP — тема «${v.title}». Подключается ПОСЛЕ styles.css. */\n`;
  await writeFile(join(dst, 'theme.css'), `${head}${layout}\n${theme}${back}`);
  if (v.script) {
    await copyFile(join(root, 'themes', `${name.replace('variant-', '')}.js`), join(dst, 'theme.js'));
  }
  if (v.emblem) {
    await mkdir(join(dst, 'assets'), { recursive: true });
    await copyFile(join(root, 'assets-src', v.emblem), join(dst, 'assets', v.emblem));
  }
}

// Инструкция, которая кладётся в каждый «чистый» пакет
function instruction(name, v) {
  const slug = name.replace('variant-', '');
  const newFiles = ['`theme.css` — всё новое оформление (подключается после `styles.css`)'];
  if (v.script) newFiles.push('`theme.js` — живые эффекты (подключается перед `</body>`, после `app.js`)');
  if (v.emblem) newFiles.push(`\`assets/${v.emblem}\` — эмблема для главного экрана`);
  return `# VERTICAL GROUP — вариант «${v.title}»

Готовый к переносу пакет. Внутри — ваш сайт \`vertical-preview\` целиком
(index.html, thank_you.html, styles.css, app.js, assets/) с новым оформлением.
Тексты, разделы, калькулятор, квиз, формы и логика app.js не менялись.

## Способ 1. Заменить файлы (если сайт не менялся после 17.12.2026)

1. Сделайте резервную копию текущей папки сайта.
2. Скопируйте ВСЁ содержимое этого архива поверх папки \`vertical-preview\`.
3. Откройте сайт и обновите страницу (Ctrl+F5).

## Способ 2. Перенести вручную или через ИИ (если в сайте уже есть свои правки)

Что именно изменилось по сравнению с вашим сайтом:

**Новые файлы**
${newFiles.map((f) => `- ${f}`).join('\n')}

**Изменённые файлы**
- \`index.html\` и \`thank_you.html\`:
  - после \`<link rel="stylesheet" href="styles.css?v=${RELEASE_V}">\` добавлено
    подключение \`theme.css?v=${RELEASE_V}\`${v.fonts ? ' и дополнительных шрифтов Google Fonts' : ''};
  - в \`index.html\` блок \`<div class="vg-hero__top">\` обёрнут в \`<div class="vg-hero__head">\`,
    перед ним добавлен \`<figure class="vg-hero__emblem">\` с эмблемой;${v.script ? `
  - перед \`</body>\` добавлено \`<script src="theme.js?v=${RELEASE_V}" defer></script>\`;` : ''}
  - версия \`styles.css\` и \`app.js\` поднята до \`?v=${RELEASE_V}\` (сброс кэша у посетителей).
- \`styles.css\`, \`app.js\`, SVG-логотипы: заменены только значения цветов
  (например, \`${Object.keys(v.colors)[0]}\` → \`${Object.values(v.colors)[0]}\`), больше ничего.

### Готовый текст для ИИ-ассистента

> В архиве \`vertical-group-${slug}.zip\` лежит новая версия моего сайта vertical-preview с оформлением «${v.title}».
> Перенеси оформление в мой текущий проект, ничего не ломая:
> 1) скопируй новые файлы: ${newFiles.map((f) => f.split(' — ')[0]).join(', ')};
> 2) в index.html и thank_you.html подключи theme.css сразу после styles.css${v.fonts ? ' и добавь <link> на шрифты Google Fonts из нового index.html' : ''}${v.script ? ', а theme.js — перед </body> после app.js' : ''};
> 3) в index.html оберни <div class="vg-hero__top"> в <div class="vg-hero__head"> и вставь перед ним блок <figure class="vg-hero__emblem"> из нового index.html;
> 4) в styles.css, app.js и SVG замени цвета так же, как в новой версии (сравни файлы построчно — меняются только цвета);
> 5) подними версию ?v= у styles.css, app.js, theme.css до ${RELEASE_V};
> 6) не меняй тексты, разметку разделов и логику app.js. Покажи мне итоговый diff.

## Откат

Если что-то пойдёт не так — верните резервную копию. Новое оформление целиком живёт
в \`theme.css\`${v.script ? ' и `theme.js`' : ''}: если убрать их подключение, сайт станет прежним
(кроме замены цветов в styles.css).

Подготовила: Анна Вахрушева.
`;
}

for (const [name, v] of Object.entries(variants)) {
  await build(name, v, join(root, name), true);
  const rel = join(root, 'release', name.replace('variant-', ''));
  await build(name, v, rel, false);
  await writeFile(join(rel, 'README.md'), instruction(name, v));
  console.log(`✓ ${name} — ${v.title} (демо + пакет release/${name.replace('variant-', '')})`);
}
