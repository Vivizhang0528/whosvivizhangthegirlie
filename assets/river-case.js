(() => {
  const grid = document.getElementById('experienceGrid');
  const images = ['创新星河1.jpg', '创新星河2.jpg', '创新星河3.png'];
  const dialog = document.createElement('dialog');
  dialog.className = 'sheet0-dialog river-dialog';
  dialog.setAttribute('aria-labelledby', 'river-title');
  document.body.append(dialog);
  function labels() {
    const language = document.documentElement.lang;
    if (language === 'en') return {title: 'Brilliant Star River', open: 'View project work ↗', close: 'Close case', intro: 'Classroom activities and teaching materials from the education project.', photos: ['Biodiversity classroom activity', 'Student presentation', 'Classroom discussion'], deck: 'Teaching slides · 43 slides', download: 'Download teaching slides (.pptx, 35.5 MB) ↓', enlarge: 'Open full image ↗'};
    if (language === 'zh-HK') return {title: '創新星河', open: '查看專案成果 ↗', close: '關閉案例', intro: '教育專案中的課堂活動紀錄與教學資料。', photos: ['生物多樣性課堂活動', '學生展示環節', '課堂討論環節'], deck: '教學課件 · 43 頁', download: '下載教學課件（.pptx，35.5 MB）↓', enlarge: '查看原圖 ↗'};
    return {title: '创新星河', open: '查看项目成果 ↗', close: '关闭案例', intro: '教育项目中的课堂活动记录与教学资料。', photos: ['生物多样性课堂活动', '学生展示环节', '课堂讨论环节'], deck: '教学课件 · 43 页', download: '下载教学课件（.pptx，35.5 MB）↓', enlarge: '查看原图 ↗'};
  }
  function openCase() {
    const c = labels();
    dialog.innerHTML = `<header class="sheet0-top"><span>PRODUCT · EDUCATION · COMMUNITY</span><button class="sheet0-close" aria-label="${c.close}" autofocus>×</button></header><div class="sheet0-body"><h2 id="river-title">${c.title}</h2><p>${c.intro}</p><img class="river-photo" alt="" /><p class="river-caption" aria-live="polite"></p><a class="river-original" target="_blank" rel="noopener">${c.enlarge}</a><div class="sheet0-thumbs">${images.map((file, i) => `<button data-river-image="${i}" aria-pressed="false"><img src="assets/${file}" alt="" />${c.photos[i]}</button>`).join('')}</div><section class="sheet0-section"><h3>${c.deck}</h3><a class="sheet0-link" href="assets/创新星河ppt.pptx" download>${c.download}</a></section></div>`;
    function select(i) {
      const photo = dialog.querySelector('.river-photo');
      photo.src = `assets/${images[i]}`;
      photo.alt = c.photos[i];
      dialog.querySelector('.river-caption').textContent = c.photos[i];
      dialog.querySelector('.river-original').href = photo.src;
      dialog.querySelectorAll('[data-river-image]').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.riverImage) === i)));
    }
    dialog.querySelectorAll('[data-river-image]').forEach(b => b.onclick = () => select(Number(b.dataset.riverImage)));
    dialog.querySelector('.sheet0-close').onclick = () => dialog.close();
    select(0);
    dialog.showModal();
    dialog.scrollTop = 0;
  }
  function mount() {
    const card = [...grid.querySelectorAll('.exp-card')].find(c => /Brilliant Star River|星河創|星河创/.test(c.querySelector('h3')?.textContent));
    if (!card || card.querySelector('.river-entry')) return;
    const entry = document.createElement('div');
    entry.className = 'sheet0-entry river-entry';
    entry.innerHTML = `<div class="sheet0-preview" aria-hidden="true">${images.map(file => `<img src="assets/${file}" alt="" loading="lazy" />`).join('')}</div><button class="sheet0-button" aria-haspopup="dialog">${labels().open}</button>`;
    entry.querySelector('button').onclick = openCase;
    card.append(entry);
  }
  new MutationObserver(mount).observe(grid, {childList: true});
  mount();
})();
