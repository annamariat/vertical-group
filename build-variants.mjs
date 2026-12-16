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

for (const [name, v] of Object.entries(variants)) {
  const dst = join(root, name);
  // Эмблема — либо фото, либо готовая разметка (например, SVG-монограмма) из папки themes/
  const emblem = v.emblemMarkup
    ? `\n${await readFile(join(root, 'themes', v.emblemMarkup), 'utf8')}`
    : emblemHtml(v.emblem);
  await rm(dst, { recursive: true, force: true });
  await cp(src, dst, { recursive: true });

  for (const file of await walk(dst)) {
    if (!textExt.has(extname(file))) continue;
    let text = await readFile(file, 'utf8');
    text = recolor(text, v.colors);

    if (extname(file) === '.html') {
      const fontLink = v.fonts
        ? `\n  <link href="https://fonts.googleapis.com/css2?${v.fonts}&display=swap" rel="stylesheet">`
        : '';
      text = text.replace(
        /(<link rel="stylesheet" href="styles\.css\?v=\d+">)/,
        `$1${fontLink}\n  <link rel="stylesheet" href="theme.css">`,
      );
      text = text.replace(/<title>/, `<title>[${v.title}] `);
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
        text = text.replace(/<\/body>/, `  <script src="theme.js" defer></script>\n</body>`);
      }
      // Полоса над шапкой: возврат на страницу выбора и название варианта
      text = text.replace(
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
  const back = await readFile(join(root, 'themes', '_back.css'), 'utf8');
  await writeFile(join(dst, 'theme.css'), `${layout}\n${theme}\n${back}`);
  if (v.script) {
    await copyFile(join(root, 'themes', `${name.replace('variant-', '')}.js`), join(dst, 'theme.js'));
  }
  if (v.emblem) {
    await mkdir(join(dst, 'assets'), { recursive: true });
    await copyFile(join(root, 'assets-src', v.emblem), join(dst, 'assets', v.emblem));
  }
  console.log(`✓ ${name} — ${v.title}`);
}
