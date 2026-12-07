(() => {
  const grid = document.getElementById('portfolioGrid');
  const dialog = document.createElement('dialog');
  dialog.className = 'sheet0-dialog library-dialog';
  dialog.setAttribute('aria-labelledby', 'library-title');
  document.body.append(dialog);
  const english = () => document.documentElement.lang === 'en';
  const label = (zh, en) => english() ? en : zh;
  dialog.addEventListener('close', () => {
    dialog.querySelector('iframe')?.remove();
    dialog.querySelector('.library-preview')?.remove();
  });

  function showFile(file, viewer, caption, original, list, button) {
    viewer.querySelector('iframe')?.remove();
    viewer.querySelector('.library-preview')?.remove();
    caption.textContent = file.title;
    original.href = file.url;

    if (file.preview) {
      const figure = document.createElement('figure');
      figure.className = 'library-preview';
      const img = document.createElement('img');
      img.src = file.preview;
      img.alt = file.title;
      img.loading = 'lazy';
      figure.append(img);
      if (String(file.type || '').startsWith('video/')) {
        const badge = document.createElement('span');
        badge.className = 'library-preview-badge';
        badge.textContent = label('视频预览', 'Video preview');
        figure.append(badge);
      }
      viewer.append(figure);
    } else {
      const frame = document.createElement('iframe');
      frame.src = 'https://drive.google.com/file/d/' + file.id + '/preview';
      frame.title = file.title;
      frame.allow = 'fullscreen';
      frame.allowFullscreen = true;
      viewer.append(frame);
    }

    list.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  }

  function openGroup(group) {
    dialog.replaceChildren();
    const header = document.createElement('header');
    header.className = 'sheet0-top';
    const heading = document.createElement('h2');
    heading.id = 'library-title';
    heading.textContent = english() ? group.en : group.zh;
    const close = document.createElement('button');
    close.className = 'sheet0-close';
    close.textContent = '×';
    close.setAttribute('aria-label', label('关闭案例', 'Close case'));
    close.autofocus = true;
    close.onclick = () => dialog.close();
    header.append(heading, close);
    const body = document.createElement('div');
    body.className = 'library-body';
    const list = document.createElement('div');
    list.className = 'library-list';
    const viewer = document.createElement('div');
    viewer.className = 'library-viewer';
    const caption = document.createElement('h3');
    const hint = document.createElement('p');
    hint.textContent = label('预览为作品截图。需要完整文件时请点“打开原文件”。', 'Preview shows a hosted screenshot. Use “Open original” for the full file.');
    const original = document.createElement('a');
    original.target = '_blank';
    original.rel = 'noopener noreferrer';
    original.textContent = label('打开原文件 ↗', 'Open original ↗');
    original.className = 'sheet0-link';
    viewer.append(caption, original, hint);
    group.files.forEach((file, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      if (file.preview) {
        const thumb = document.createElement('img');
        thumb.src = file.preview;
        thumb.alt = '';
        thumb.loading = 'lazy';
        button.append(thumb);
      }
      const text = document.createElement('span');
      text.textContent = file.title;
      button.append(text);
      button.setAttribute('aria-pressed', 'false');
      button.onclick = () => showFile(file, viewer, caption, original, list, button);
      list.append(button);
      if (index === 0) button.click();
    });
    body.append(list, viewer);
    dialog.append(header, body);
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  function mount() {
    if (grid.querySelector('.library-card')) return;
    grid.querySelectorAll('.portfolio-frame').forEach(card => {
      card.remove();
    });
    window.portfolioLibrary.forEach((group, index) => {
      const card = document.createElement('article');
      card.className = 'portfolio-frame library-card';
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'library-cover';
      button.setAttribute('aria-haspopup', 'dialog');
      if (group.cover) {
        const img = document.createElement('img');
        img.src = group.cover;
        img.alt = '';
        img.loading = 'lazy';
        const overlay = document.createElement('span');
        overlay.className = 'library-cover-label';
        overlay.textContent = String(index + 1).padStart(2, '0') + ' / ' + group.en;
        button.append(img, overlay);
      } else {
        button.textContent = String(index + 1).padStart(2, '0') + ' / ' + group.en;
      }
      button.onclick = () => openGroup(group);
      const title = document.createElement('h3');
      title.textContent = english() ? group.en : group.zh;
      const detail = document.createElement('p');
      detail.textContent = group.files.length + label(' 件作品 · 点击查看', ' works · Explore the collection');
      card.append(button, title, detail);
      grid.append(card);
    });
  }
  new MutationObserver(mount).observe(grid, {childList: true});
  mount();
})();
