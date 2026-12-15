(() => {
  const grid = document.getElementById('experienceGrid');
  const photos = [
    ['transsion/onboarding.png', 'My first day at Transsion', '传音入职纪念', '傳音入職紀念'],
    ['fisheries-expo/interpreter.jpg', 'Interpreting at the Cornelis Vrolijk booth', '在 Cornelis Vrolijk 展位担任口译', '在 Cornelis Vrolijk 展位擔任口譯'],
    ['fisheries-expo/booth.jpg', 'China Fisheries & Seafood Expo', '中国国际渔业博览会现场合影', '中國國際漁業博覽會現場合影']
  ];
  const dialog = document.createElement('dialog');
  dialog.className = 'sheet0-dialog pathways-dialog';
  dialog.setAttribute('aria-labelledby', 'experience-photo-title');
  document.body.append(dialog);

  function mount() {
    const lang = { en: 1, 'zh-CN': 2, 'zh-HK': 3 }[document.documentElement.lang] || 1;
    for (const card of grid.children) {
      const title = card.querySelector('h3')?.textContent || '';
      const group = title.includes('MovieBox') ? photos.slice(0, 1)
        : /Fisheries|渔业|漁業/.test(title) ? photos.slice(1) : [];
      if (!group.length || card.querySelector('.experience-open')) continue;
      const poster = card.querySelector('.exp-poster-art');
      const placeholder = poster?.querySelector('.exp-poster-ghost');
      if (placeholder) {
        const cover = document.createElement('img');
        cover.src = 'assets/experience/' + group[0][0];
        cover.alt = '';
        placeholder.replaceWith(cover);
      }
      const open = document.createElement('button');
      open.type = 'button';
      open.className = 'experience-open';
      open.setAttribute('aria-haspopup', 'dialog');
      open.textContent = ['', 'View photos', '查看照片', '查看照片'][lang] + ' ↗';
      open.setAttribute('aria-label', title + ' · ' + open.textContent);
      if (poster) open.onpointerdown = event => event.stopPropagation();
      open.onclick = () => {
        dialog.innerHTML = `<header class="sheet0-top"><h3 id="experience-photo-title"></h3><button class="sheet0-close" autofocus aria-label="${['', 'Close photo', '关闭照片', '關閉照片'][lang]}">×</button></header><figure><img alt=""></figure>`;
        const heading = dialog.querySelector('h3');
        const image = dialog.querySelector('img');
        dialog.querySelector('button').onclick = () => dialog.close();
        function show(index) {
          const photo = group[index];
          heading.textContent = image.alt = photo[lang];
          image.src = 'assets/experience/' + photo[0];
        }
        show(0);
        if (group.length > 1) {
          const next = document.createElement('button');
          next.className = 'sheet0-button';
          let index = 0;
          next.textContent = '1 / 2 →';
          next.setAttribute('aria-label', ['', 'Next photo', '下一张', '下一張'][lang]);
          next.onclick = () => {
            index = (index + 1) % group.length;
            show(index);
            next.textContent = (index + 1) + ' / ' + group.length + ' →';
          };
          heading.after(next);
        }
        dialog.showModal();
      };
      (poster || card).append(open);
    }
  }
  new MutationObserver(mount).observe(grid, { childList: true });
  mount();
})();
