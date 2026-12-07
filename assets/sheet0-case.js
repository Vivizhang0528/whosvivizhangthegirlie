(() => {
  const grid = document.getElementById('experienceGrid');
  const images = ['Sheet0-UX宣传.jpg', 'Sheet0-产品真实性诠释.jpg', 'Sheet0-实施爬取宣传.jpg'];
  const copy = {
    zh: {
      open: '查看 Sheet0 GTM 成果 ↗', close: '关闭案例', zoom: '放大作品',
      intro: '从产品价值表达、社媒宣传物料到上手文档，帮助用户认识并理解 Sheet0。',
      creative: '宣传作品', summary: '让产品价值被看见、被理解。', nav: ['宣传作品', '产品文档', '运营账号'], ph: '我的 Product Hunt 账号', highlights: ['减少逐条检查。', '让数据可信。', '采集更多，切换更少。'], docsKey: '把产品功能变成可操作的步骤。', channelsKey: '连接产品与海外用户。', launch: '参与 Product Hunt 首次发布', first: 'Product of the Day',
      titles: ['自动分类体验', '真实可信的数据', '并行网页采集'],
      captions: ['将自动分类转化为清晰的用户收益：减少逐条检查数据的操作。', '通过 “Not found” 展示产品对缺失数据的处理，传达真实、可信的产品价值。', '通过并行浏览的真实界面，传达更高效的数据采集与更少的页面切换。'],
      docs: '产品文档撰写', docsBody: '撰写 Sheet0 Quick Start，涵盖产品介绍、上手流程、核心概念与常见问题。', read: '阅读 Quick Start ↗',
      channels: '参与运营 / 投流的账号', resources: '项目资源', website: 'Sheet0 官网', library: 'Sheet0 案例库', examples: '查看示例成果',
    },
    en: {
      open: 'View Sheet0 GTM Work ↗', close: 'Close case study', zoom: 'Enlarge creative',
      intro: 'Communicating Sheet0’s product value through social creatives and practical onboarding documentation.',
      creative: 'Campaign creatives', summary: 'Make product value clear.', nav: ['Creatives', 'Documentation', 'Channels'], ph: 'My Product Hunt profile', highlights: ['Less manual checking.', 'Data you can trust.', 'Collect more. Switch less.'], docsKey: 'Turn features into clear steps.', channelsKey: 'Connect with global users.', launch: 'Supported the first Product Hunt launch', first: 'Product of the Day',
      titles: ['Automatic tagging', 'Data you can trust', 'Parallel browsing'],
      captions: ['Turning automatic tagging into a clear user benefit: less manual, one-by-one data checking.', 'Using “Not found” to explain how the product handles missing data and communicates trust.', 'Showing the browsing interface to communicate efficient data collection with less tab switching.'],
      docs: 'Product documentation', docsBody: 'Wrote the Sheet0 Quick Start, covering the product introduction, onboarding workflow, core concepts and FAQs.', read: 'Read the Quick Start ↗',
      channels: 'Accounts I helped manage / promote', resources: 'Project resources', website: 'Sheet0 official site', library: 'Sheet0 Case Library', examples: 'Explore example outputs',
    },
    zhHant: {
      open: '查看 Sheet0 GTM 成果 ↗', close: '關閉案例', zoom: '放大作品',
      intro: '從產品價值表達、社群宣傳素材到入門文件，幫助使用者認識並理解 Sheet0。',
      creative: '宣傳作品', summary: '讓產品價值被看見、被理解。', nav: ['宣傳作品', '產品文件', '營運帳號'], ph: '我的 Product Hunt 帳號', highlights: ['減少逐筆檢查。', '讓資料可信。', '擷取更多，切換更少。'], docsKey: '把產品功能變成可操作的步驟。', channelsKey: '連結產品與海外使用者。', launch: '參與 Product Hunt 首次發布', first: 'Product of the Day',
      titles: ['自動分類體驗', '真實可信的資料', '並行網頁擷取'],
      captions: ['將自動分類轉化為清晰的使用者收益：減少逐筆檢查資料的操作。', '透過 “Not found” 展示產品對缺失資料的處理，傳達真實、可信的產品價值。', '透過並行瀏覽的真實介面，傳達更有效率的資料擷取與更少的頁面切換。'],
      docs: '產品文件撰寫', docsBody: '撰寫 Sheet0 Quick Start，涵蓋產品介紹、入門流程、核心概念與常見問題。', read: '閱讀 Quick Start ↗',
      channels: '參與營運 / 廣告投放的帳號', resources: '專案資源', website: 'Sheet0 官網', library: 'Sheet0 案例庫', examples: '查看範例成果',
    },
  };
  const dialog = document.createElement('dialog');
  dialog.className = 'sheet0-dialog';
  dialog.setAttribute('aria-labelledby', 'sheet0-title');
  document.body.append(dialog);
  const zoom = document.createElement('dialog');
  zoom.className = 'sheet0-dialog sheet0-zoom';
  document.body.append(zoom);
  const link = (url, label, detail = '') => `<a class="sheet0-link" href="${url}" target="_blank" rel="noopener noreferrer">${label}${detail ? `<small>${detail}</small>` : ''}</a>`;
  const getCopy = () => /^zh-(HK|TW|MO)|hant/i.test(document.documentElement.lang) ? copy.zhHant : document.documentElement.lang.startsWith('zh') ? copy.zh : copy.en;
  const emphasis = value => `<span class="sheet0-emphasis"><span aria-hidden="true">${value}</span><strong>${value}</strong></span>`;
  const emphasisObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        emphasisObserver.unobserve(entry.target);
      }
    });
  }, { root: dialog, threshold: 0.5 });
  dialog.addEventListener('close', () => emphasisObserver.disconnect());
  function openCase() {
    const c = getCopy();
    dialog.innerHTML = `<header class="sheet0-top"><span>SHEET0 / GTM</span><nav aria-label="Sheet0"><button data-section="creatives">01 ${c.nav[0]}</button><button data-section="docs">02 ${c.nav[1]}</button><button data-section="channels">03 ${c.nav[2]}</button></nav><button class="sheet0-close" aria-label="${c.close}" autofocus>×</button></header>
      <div class="sheet0-body"><div class="sheet0-overview"><div><span class="sheet0-eyebrow">PRODUCT MARKETING · CONTENT · GTM</span><h2 id="sheet0-title">Sheet0 GTM</h2><p class="sheet0-key">${emphasis(c.summary)}</p><p>${c.intro}</p>${link('https://www.producthunt.com/@wenwei_zhang', `${c.ph} ↗`, '@wenwei_zhang')}</div><aside class="sheet0-results"><p>${c.launch}</p><div><strong>#1</strong><span>${c.first}</span></div><div><strong>600</strong><span>Upvotes</span></div></aside></div>
      <section class="sheet0-section" id="sheet0-creatives" tabindex="-1"><span class="sheet0-eyebrow">01 / CREATIVE WORK</span><h3>${c.creative}</h3>
      <button class="sheet0-hero-image" aria-label="${c.zoom}"><img alt="" /></button><p class="sheet0-caption" id="sheet0-caption" aria-live="polite"></p>
      <div class="sheet0-thumbs">${images.map((file, i) => `<button data-image="${i}" aria-pressed="false"><img src="assets/${file}" alt="" />${c.titles[i]}</button>`).join('')}</div></section>
      <section class="sheet0-section" id="sheet0-docs" tabindex="-1"><span class="sheet0-eyebrow">02 / PRODUCT EDUCATION</span><h3>${c.docs}</h3><p class="sheet0-key">${emphasis(c.docsKey)}</p><p>${c.docsBody}</p>${link('https://docs.sheet0.com/quickstart', c.read)}</section>
      <section class="sheet0-section" id="sheet0-channels" tabindex="-1"><span class="sheet0-eyebrow">03 / GLOBAL CHANNELS</span><h3>${c.channels}</h3><p class="sheet0-key">${emphasis(c.channelsKey)}</p><div class="sheet0-links">
      ${link('https://x.com/Sheet0AI', 'X (Twitter) ↗', '@Sheet0AI')}
      ${link('https://www.instagram.com/sheet0_ai/', 'Instagram ↗', '@sheet0_ai')}
      ${link('https://www.linkedin.com/company/sheet0', 'LinkedIn ↗', 'Sheet0')}
      ${link('https://www.youtube.com/@Sheet0-ai', 'YouTube ↗', '@Sheet0-ai')}</div></section>
      <section class="sheet0-section"><h3>${c.resources}</h3><div class="sheet0-links">${link('https://sheet0.com/', `${c.website} ↗`)}${link('https://www.notion.so/2f52f695bbdb8079a94dd4dc998ad475?v=2f52f695bbdb80208efa000c4210c631&source=copy_link', `${c.library} ↗`, c.examples)}</div></section></div>`;
    let selected = 0;
    function selectImage(i) {
      selected = i;
      const hero = dialog.querySelector('.sheet0-hero-image img');
      hero.src = `assets/${images[i]}`;
      hero.alt = c.titles[i];
      const caption = dialog.querySelector('#sheet0-caption');
      caption.querySelectorAll('.sheet0-emphasis').forEach(el => emphasisObserver.unobserve(el));
      caption.innerHTML = `${emphasis(c.highlights[i])}<span class="sheet0-caption-detail">${c.captions[i]}</span>`;
      emphasisObserver.observe(caption.querySelector('.sheet0-emphasis'));
      dialog.querySelectorAll('[data-image]').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.image) === i)));
    }
    dialog.querySelectorAll('[data-image]').forEach(button => button.addEventListener('click', () => selectImage(Number(button.dataset.image))));
    dialog.querySelector('.sheet0-close').addEventListener('click', () => dialog.close());
    dialog.querySelectorAll('[data-section]').forEach(button => button.addEventListener('click', () => {
      const section = dialog.querySelector(`#sheet0-${button.dataset.section}`);
      section.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
      section.focus({ preventScroll: true });
    }));
    dialog.querySelector('.sheet0-hero-image').addEventListener('click', () => {
      zoom.setAttribute('aria-label', c.titles[selected]);
      zoom.innerHTML = `<header class="sheet0-top"><span>${c.titles[selected]}</span><button class="sheet0-close" aria-label="${c.close}" autofocus>×</button></header><img src="assets/${images[selected]}" alt="${c.titles[selected]}" />`;
      zoom.querySelector('button').addEventListener('click', () => zoom.close());
      zoom.showModal();
    });
    selectImage(0);
    dialog.showModal();
    dialog.scrollTop = 0;
    dialog.querySelectorAll('.sheet0-emphasis').forEach(el => emphasisObserver.observe(el));
  }
  function mount() {
    const card = [...grid.querySelectorAll('.exp-card')].find(item => item.querySelector('h3')?.textContent.includes('Sheet0'));
    if (!card || card.querySelector('.sheet0-entry')) return;
    const entry = document.createElement('div');
    entry.className = 'sheet0-entry';
    entry.innerHTML = `<div class="sheet0-preview" aria-hidden="true">${images.map(file => `<img src="assets/${file}" alt="" loading="lazy" />`).join('')}</div><button class="sheet0-button" aria-haspopup="dialog">${getCopy().open}</button>`;
    entry.querySelector('button').addEventListener('click', openCase);
    card.append(entry);
  }
  new MutationObserver(mount).observe(grid, { childList: true });
  mount();
})();
