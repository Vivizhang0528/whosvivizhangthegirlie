(() => {
  const copy = {
    en: { title: 'Stage LED Visual Design', intro: 'Two music-stage visuals: Guan Huo and Liu Hua. Select a film below, then press play.', close: 'Close case study', names: ['Guan Huo · 观火', 'Liu Hua · 流花'], type: 'Stage LED visuals', watch: 'Play using the video controls. Sound is available.', open: 'Open video ↗' },
    'zh-CN': { title: '舞台 LED 视觉设计', intro: '《观火》与《流花》两部舞台视觉作品。选择作品后，点击播放即可观看。', close: '关闭案例', names: ['观火', '流花'], type: '舞台 LED 视觉作品', watch: '使用播放器控制播放、音量与全屏。', open: '打开视频 ↗' },
    'zh-HK': { title: '舞臺 LED 視覺設計', intro: '《觀火》與《流花》兩部舞臺視覺作品。選擇作品後，點擊播放即可觀看。', close: '關閉案例', names: ['觀火', '流花'], type: '舞臺 LED 視覺作品', watch: '使用播放器控制播放、音量與全螢幕。', open: '開啟影片 ↗' }
  };
  const films = [{ key: 'guanhuo', duration: '04:06' }, { key: 'liuhua', duration: '04:46' }];
  const dialog = document.createElement('dialog');
  dialog.className = 'sheet0-dialog stage-dialog';
  dialog.setAttribute('aria-labelledby', 'stage-title');
  document.body.append(dialog);
  dialog.addEventListener('close', () => {
    const video = dialog.querySelector('video');
    video.pause();
    video.removeAttribute('src');
    video.load();
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('[data-stage-case]')) return;
    const c = copy[document.documentElement.lang] || copy.en;
    dialog.innerHTML = `<header class="sheet0-top"><span>SELECTED WORK / STAGE VISUALS</span><button class="sheet0-close" aria-label="${c.close}" autofocus>×</button></header>
      <div class="sheet0-body"><span class="sheet0-eyebrow">MOTION · MUSIC · LED</span><h2 id="stage-title">${c.title}</h2><p>${c.intro}</p>
      <div class="stage-select">${films.map((film, i) => `<button data-film="${i}" aria-pressed="false"><img src="assets/stage-led/${film.key}.jpg" alt="" /><span>${c.names[i]}<small>${film.duration} · 16:9</small></span></button>`).join('')}</div>
      <h3 id="stage-film-title" aria-live="polite"></h3><video controls playsinline preload="none" aria-labelledby="stage-film-title"></video>
      <p class="sheet0-caption">${c.watch} <a class="stage-direct" target="_blank" rel="noopener">${c.open}</a></p></div>`;
    const player = dialog.querySelector('video');
    function selectFilm(index) {
      const film = films[index];
      player.pause();
      player.poster = `assets/stage-led/${film.key}.jpg`;
      player.src = `assets/stage-led/${film.key}.mp4`;
      player.load();
      dialog.querySelector('#stage-film-title').textContent = `${c.names[index]} / ${c.type}`;
      dialog.querySelector('.stage-direct').href = player.src;
      dialog.querySelectorAll('[data-film]').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.film) === index)));
    }
    dialog.querySelectorAll('[data-film]').forEach(button => button.addEventListener('click', () => selectFilm(Number(button.dataset.film))));
    dialog.querySelector('.sheet0-close').addEventListener('click', () => dialog.close());
    selectFilm(0);
    dialog.showModal();
    dialog.scrollTop = 0;
  });
})();
