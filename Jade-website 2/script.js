// 01 — Load images. Keep a quiet placeholder until an image exists.
function loadImage(element, path, title) {
  if (!path) return;
  const image = new Image();
  image.alt = title;
  image.onload = () => {
    element.querySelector('.placeholder')?.remove();
    element.append(image);
  };
  image.src = path;
}

// 00 — Language: English / 中文. The choice is remembered in this browser;
// ?lang=zh or ?lang=en in the address also works.
const PAGE_TITLES = {
  'home-page': ['Jade 玉', '玉 Jade'],
  'ritual-page': ['Ritual 礼器 | Jade', '礼器 Ritual | 玉'],
  'wish-page': ['Wish 期许 | Jade', '期许 Wish | 玉'],
  'royalty-page': ['Royalty 权贵 | Jade', '权贵 Royalty | 玉'],
  'amulet-page': ['Amulet 护身 | Jade', '护身 Amulet | 玉']
};
let currentLang = (() => {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (fromUrl === 'zh' || fromUrl === 'en') return fromUrl;
  try { return localStorage.getItem('jade-lang') === 'zh' ? 'zh' : 'en'; } catch (error) { return 'en'; }
})();

function applyLanguage(lang) {
  currentLang = lang;
  try { localStorage.setItem('jade-lang', lang); } catch (error) { /* storage unavailable */ }
  const zh = lang === 'zh';
  document.documentElement.lang = zh ? 'zh-CN' : 'en';
  document.body.classList.toggle('lang-zh', zh);
  document.querySelectorAll('[data-zh]').forEach(el => {
    if (el.dataset.en === undefined) el.dataset.en = el.textContent;
    el.textContent = zh ? el.dataset.zh : el.dataset.en;
  });
  document.querySelectorAll('[data-zh-html]').forEach(el => {
    if (el.dataset.enHtml === undefined) el.dataset.enHtml = el.innerHTML;
    el.innerHTML = zh ? el.dataset.zhHtml : el.dataset.enHtml;
  });
  document.querySelectorAll('[data-zh-label]').forEach(el => {
    if (el.dataset.enLabel === undefined) el.dataset.enLabel = el.getAttribute('aria-label');
    el.setAttribute('aria-label', zh ? el.dataset.zhLabel : el.dataset.enLabel);
  });
  document.querySelectorAll('[data-title-zh]').forEach(el => {
    el.dataset.title = zh ? el.dataset.titleZh : el.dataset.titleEn;
    el.setAttribute('aria-label', `${zh ? '查看' : 'View'} ${el.dataset.title}`);
  });
  document.querySelectorAll('.lang-switch [data-lang]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
  });
  const titles = PAGE_TITLES[[...document.body.classList].find(c => PAGE_TITLES[c])];
  if (titles) document.title = titles[zh ? 1 : 0];
  renderPoem();
}
document.querySelectorAll('.lang-switch [data-lang]').forEach(button => {
  button.addEventListener('click', () => applyLanguage(button.dataset.lang));
});

// Homepage: a line of classical poetry about jade, chosen at random on every visit.
const JADE_POEMS = [
  { lines: ['洛阳亲友如相问，', '一片冰心在玉壶。'], source: '王昌龄《芙蓉楼送辛渐》', sourceEn: 'Wang Changling, “Seeing Off Xin Jian at Hibiscus Tower”', en: 'If friends in Luoyang ask after me — / a heart of ice in a jade vase.' },
  { lines: ['沧海月明珠有泪，', '蓝田日暖玉生烟。'], source: '李商隐《锦瑟》', sourceEn: 'Li Shangyin, “The Inlaid Zither”', en: 'Moon on the wide sea: the pearls hold tears. / Sun warm on Lantian: the jade breathes smoke.' },
  { lines: ['投我以木桃，', '报之以琼瑶。'], source: '《诗经·卫风·木瓜》', sourceEn: 'Book of Songs, “The Quince”', en: 'You gave me a peach; / I gave you a jewel of jade.' },
  { lines: ['言念君子，', '温其如玉。'], source: '《诗经·秦风·小戎》', sourceEn: 'Book of Songs, “Small War Chariot”', en: 'I think of my lord — / warm and gentle as jade.' },
  { lines: ['有匪君子，', '如切如磋，如琢如磨。'], source: '《诗经·卫风·淇奥》', sourceEn: 'Book of Songs, “The Banks of the Qi”', en: 'How refined the gentleman — / as if cut and filed, carved and polished.' },
  { lines: ['葡萄美酒夜光杯，', '欲饮琵琶马上催。'], source: '王翰《凉州词》', sourceEn: 'Wang Han, “Song of Liangzhou”', en: 'Fine grape wine in cups of glowing jade — / we would drink, but the pipa on horseback calls.' },
  { lines: ['玉不琢，不成器；', '人不学，不知道。'], source: '《礼记·学记》', sourceEn: 'Book of Rites, “Record of Learning”', en: 'Jade uncarved becomes no vessel; / a person untaught does not know the Way.' },
  { lines: ['昆山玉碎凤凰叫，', '芙蓉泣露香兰笑。'], source: '李贺《李凭箜篌引》', sourceEn: 'Li He, “Li Ping Plays the Harp”', en: 'Kunlun jade shatters, the phoenix cries; / lotuses weep dew, sweet orchids laugh.' },
  { lines: ['我欲乘风归去，', '又恐琼楼玉宇，高处不胜寒。'], source: '苏轼《水调歌头》', sourceEn: 'Su Shi, “Prelude to Water Music”', en: 'I would ride the wind back home, / but fear those towers of jade — too cold, so high.' },
  { lines: ['玉阶生白露，', '夜久侵罗袜。'], source: '李白《玉阶怨》', sourceEn: 'Li Bai, “Lament on the Jade Steps”', en: 'White dew rises on the jade steps; / the night grows long and soaks her silk stockings.' },
  { lines: ['玉露凋伤枫树林，', '巫山巫峡气萧森。'], source: '杜甫《秋兴八首·其一》', sourceEn: 'Du Fu, “Autumn Meditations”', en: 'Jade dew withers the maple woods; / Wu Mountain and Wu Gorge lie bleak and still.' },
  { lines: ['凤箫声动，玉壶光转，', '一夜鱼龙舞。'], source: '辛弃疾《青玉案·元夕》', sourceEn: 'Xin Qiji, “Green Jade Table: Lantern Festival”', en: 'Phoenix flutes sound, the jade-pot moon turns, / and all night the fish and dragon lanterns dance.' }
];
const poem = JADE_POEMS[Math.floor(Math.random() * JADE_POEMS.length)];
function renderPoem() {
  const lines = document.querySelector('#poem-lines');
  if (!lines) return;
  lines.replaceChildren(...poem.lines.map(line => Object.assign(document.createElement('span'), { textContent: line })));
  const translation = document.querySelector('#poem-translation');
  translation.textContent = poem.en;
  translation.hidden = currentLang === 'zh';
  document.querySelector('#poem-source').textContent = currentLang === 'zh' ? poem.source : `${poem.sourceEn} ${poem.source}`;
}

const modal = document.querySelector('#modal');
let previousFocus;
function showDetail(artwork) {
  previousFocus = document.activeElement;
  const title = artwork.dataset.title;
  document.querySelector('#detail-title').textContent = title;
  const zhText = artwork.querySelector('.art-description-zh');
  const textSource = currentLang === 'zh' && zhText ? zhText : artwork.querySelector('.art-description');
  document.querySelector('#detail-text').textContent = textSource.textContent.trim();
  const link = document.querySelector('#detail-link');
  if (link) { link.hidden = !artwork.dataset.link; link.href = artwork.dataset.link || ''; }
  const target = document.querySelector('#detail-image');
  target.classList.remove('zoomable', 'zooming');
  target.innerHTML = `<span class="placeholder">${currentLang === 'zh' ? '作品图片' : 'Artwork image'}</span>`;
  loadImage(target, artwork.dataset.image, title);
  if (artwork.dataset.image) {
    target.classList.add('zoomable');
    target.insertAdjacentHTML('beforeend', `<span class="zoom-hint">${currentLang === 'zh' ? '鼠标悬停放大' : 'Hover to zoom'}</span>`);
  }
  modal.showModal();
  document.body.style.overflow = 'hidden';
}
// Hover magnifier: the image enlarges under the pointer and follows it.
const zoomBox = document.querySelector('#detail-image');
function zoomAt(event) {
  if (!zoomBox.classList.contains('zoomable') || !zoomBox.querySelector('img')) return;
  const rect = zoomBox.getBoundingClientRect();
  const point = event.touches ? event.touches[0] : event;
  const x = Math.min(100, Math.max(0, (point.clientX - rect.left) / rect.width * 100));
  const y = Math.min(100, Math.max(0, (point.clientY - rect.top) / rect.height * 100));
  zoomBox.style.setProperty('--zoom-x', `${x}%`);
  zoomBox.style.setProperty('--zoom-y', `${y}%`);
  zoomBox.classList.add('zooming');
}
function zoomOut() { zoomBox.classList.remove('zooming'); }
zoomBox.addEventListener('mouseenter', zoomAt);
zoomBox.addEventListener('mousemove', zoomAt);
zoomBox.addEventListener('mouseleave', zoomOut);
zoomBox.addEventListener('touchstart', zoomAt, { passive: true });
zoomBox.addEventListener('touchmove', zoomAt, { passive: true });
zoomBox.addEventListener('touchend', zoomOut);

modal.querySelector('.close').addEventListener('click', () => modal.close());
modal.addEventListener('click', event => { if (event.target === modal) modal.close(); });
modal.addEventListener('close', () => {
  document.body.style.overflow = '';
  previousFocus?.focus();
});
document.querySelectorAll('.slide').forEach(artwork => {
  loadImage(artwork, artwork.dataset.image, artwork.dataset.title);
});
function setupTiles() {
  document.querySelectorAll('.tile').forEach(artwork => {
    loadImage(artwork, artwork.dataset.image, artwork.dataset.title);
    artwork.addEventListener('click', () => showDetail(artwork));
  });
}

// Supabase: if supabase-config.js holds your project URL and anon key, the
// gallery is built from the "artworks" table. Otherwise the works written in
// the HTML are shown.
async function loadFromSupabase() {
  const config = window.SUPABASE_CONFIG || {};
  const gallery = document.querySelector('.gallery');
  const category = gallery?.classList.contains('home')
    ? 'home'
    : document.body.className.match(/(\w+)-page/)?.[1];
  if (!config.url || !config.anonKey || !gallery || !category) return false;
  const url = `${config.url.replace(/\/$/, '')}/rest/v1/artworks?select=*&category=eq.${encodeURIComponent(category)}&order=sort_order`;
  try {
    const response = await fetch(url, { headers: { apikey: config.anonKey, Authorization: `Bearer ${config.anonKey}` } });
    if (!response.ok) throw new Error(`Supabase answered ${response.status}`);
    const works = await response.json();
    if (!works.length) return false;
    gallery.replaceChildren(...works.map((work, i) => {
      const title = [work.title_en, work.title_zh].filter(Boolean).join(' ');
      const titleZh = work.title_zh || work.title_en;
      const tile = document.createElement('button');
      tile.className = 'tile';
      tile.type = 'button';
      tile.dataset.title = title;
      tile.dataset.titleEn = title;
      tile.dataset.titleZh = titleZh;
      tile.dataset.image = work.image_url || '';
      tile.dataset.link = work.source_url || '';
      tile.setAttribute('aria-label', `View ${title}`);
      const placeholder = document.createElement('span');
      placeholder.className = 'placeholder';
      placeholder.textContent = String(i + 1).padStart(2, '0');
      const description = document.createElement('span');
      description.className = 'art-description';
      description.hidden = true;
      description.textContent = [
        [work.period, work.material].filter(Boolean).join('\n'),
        work.description,
        work.collection && `Collection: ${work.collection}`
      ].filter(Boolean).join('\n\n');
      const descriptionZh = document.createElement('span');
      descriptionZh.className = 'art-description-zh';
      descriptionZh.hidden = true;
      descriptionZh.textContent = [
        [work.period_zh, work.material_zh].filter(Boolean).join('\n'),
        work.description_zh,
        work.collection_zh && `收藏：${work.collection_zh}`
      ].filter(Boolean).join('\n\n');
      tile.append(placeholder, description);
      if (descriptionZh.textContent) tile.append(descriptionZh);
      return tile;
    }));
    return true;
  } catch (error) {
    console.warn('Could not load works from Supabase; showing the works in the HTML.', error);
    return false;
  }
}
loadFromSupabase().then(() => { setupTiles(); applyLanguage(currentLang); });

// 02 — Homepage carousels (hero slider and Jade Today). Side images select a
// slide; the centre one opens its details. The Jade Today slider shows two
// works on each side of the centre, the hero slider one.
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('.slider').forEach(slider => {
  const slides = [...slider.querySelectorAll('.slide')];
  const dotBox = slider.nextElementSibling?.classList.contains('dots') ? slider.nextElementSibling : null;
  const dots = dotBox ? [...dotBox.querySelectorAll('button')] : [];
  const side = slider.classList.contains('today-slider') ? 2 : 1;
  let index = 0;
  let hovered = false;
  let focused = false;
  function displaySlides() {
    slides.forEach((slide, i) => {
      let offset = (i - index + slides.length) % slides.length;
      if (offset > slides.length / 2) offset -= slides.length;
      slide.hidden = Math.abs(offset) > side;
      slide.style.order = offset;
      slide.classList.toggle('active', offset === 0);
      slide.classList.toggle('far', Math.abs(offset) === 2);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('on', i === index);
      dot.setAttribute('aria-current', i === index ? 'true' : 'false');
    });
  }
  function move(amount) {
    index = (index + amount + slides.length) % slides.length;
    displaySlides();
  }
  slides.forEach((slide, i) => slide.addEventListener('click', () => {
    if (i === index) { if (!slider.hasAttribute('data-no-detail')) showDetail(slide); }
    else { index = i; displaySlides(); }
  }));
  dots.forEach((dot, i) => dot.addEventListener('click', () => { index = i; displaySlides(); }));
  slider.querySelector('.prev').addEventListener('click', () => move(-1));
  slider.querySelector('.next').addEventListener('click', () => move(1));
  slider.addEventListener('mouseenter', () => hovered = true);
  slider.addEventListener('mouseleave', () => hovered = false);
  slider.addEventListener('focusin', () => focused = true);
  slider.addEventListener('focusout', event => { focused = slider.contains(event.relatedTarget); });
  setInterval(() => { if (!hovered && !focused && !modal.open && !reducedMotion.matches) move(1); }, side > 1 ? 5000 : 4000);
  displaySlides();
});

// 03 — Scroll-driven parallax, blur and fade on the four category pages.
const hero = document.querySelector('.section-hero');
if (hero) {
  let frame = 0;
  const clamp = value => Math.min(1, Math.max(0, value));
  const smooth = value => { const t = clamp(value); return t * t * (3 - 2 * t); };
  function updateMotion() {
    frame = 0;
    const rect = hero.getBoundingClientRect();
    const progress = reducedMotion.matches ? 0 : clamp(-rect.top / Math.max(rect.height, 1));
    const fade = smooth(progress / .76);
    const set = (property, value) => hero.style.setProperty(property, value);
    set('--image-opacity', .92 * (1 - fade));
    set('--image-blur', `${18 * fade}px`);
    set('--image-shift', `${Math.min(rect.height * .23, 150) * progress}px`);
    set('--image-scale', 1.04 + .08 * progress);
    set('--title-shift', `${-70 * progress}px`);
    set('--title-opacity', 1 - smooth((progress - .12) / .58));
    set('--cue-opacity', 1 - smooth(progress / .25));
  }
  function scheduleMotion() { if (!frame) frame = requestAnimationFrame(updateMotion); }
  window.addEventListener('scroll', scheduleMotion, { passive: true });
  window.addEventListener('resize', scheduleMotion, { passive: true });
  window.addEventListener('pageshow', scheduleMotion);
  reducedMotion.addEventListener?.('change', scheduleMotion);
  updateMotion();
}

applyLanguage(currentLang);
