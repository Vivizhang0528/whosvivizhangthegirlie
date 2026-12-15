(() => {
  const endpoint = 'https://formspree.io/f/xppwrvvd';
  const copy = {
    en: {
      hello: 'Hello, lovely to see you here.', who: 'A little curious — who is stopping by?', roles: ['A friend of Vivi’s', 'HR / recruitment partner', 'A teacher', 'Just looking around'],
      prompts: ['Oh, it’s you! What nickname should I know you by?', 'Lovely to meet you! Which company are you with?', 'Hello! How would you like me to address you?', 'Would you like to leave a name for this little encounter?'],
      optional: 'A nickname or company is enough. It’s completely okay not to share.', next: 'Next', back: 'Back', skip: 'Just browsing', close: 'Close survey', send: 'Leave a little paw print',
      resume: 'Thank you for getting to know me.', chat: 'Would you like to have a little chat?', yes: 'Yes, let’s chat', later: 'Let me think about it', email: 'Email Vivi', wechat: 'Copy WeChat', copied: 'Copied!', copyFail: 'Please copy the number above manually.',
      rating: 'How does this little website feel to you?', stars: 'Website design · optional, 1–5 stars', star: 'stars', message: 'Something you loved, or something to improve?', placeholder: 'One sentence is lovely. Not comfortable sharing? Leaving this blank is absolutely fine.',
      submit: 'Send my thoughts to Vivi', privacy: 'Optional. Only submitted answers are sent to Vivi via Formspree and stored there. No need to share private details.',
      sending: 'Sending…', error: 'Could not confirm delivery. Your answers are still here. Please try again, or email Vivi.', thanks: 'Your little paw print has arrived. Thank you 💙', done: 'Keep exploring', feedback: 'Leave Vivi a note', progress: 'Questions completed', language: 'Survey language',
      scores: ['Room to improve', 'Not quite for me', 'Pretty nice', 'I like it!', 'Love it!']
    },
    'zh-CN': {
      hello: '嗨，欢迎来我的小小世界。', who: '好奇问一句，是谁来串门啦？', roles: ['我是你的朋友', '我是 HR／招聘伙伴', '我是老师', '偶然路过，来认识一下'],
      prompts: ['原来是你！留个昵称，让我知道谁来串门了？', '很高兴认识你！方便告诉我，你来自哪家公司吗？', '老师好！方便告诉我怎么称呼您吗？', '要不要留个名字，让这次相遇有个落款？'],
      optional: '昵称或公司就好；不愿意告诉我也完全没关系。', next: '下一步', back: '上一步', skip: '先悄悄逛逛', close: '关闭问卷', send: '留下我的小脚印',
      resume: '谢谢你花时间认识我。', chat: '如果你也觉得聊得来，要不要打个招呼？', yes: '好呀，聊一聊', later: '我再想想，先逛逛', email: '发邮件给 Vivi', wechat: '复制微信号', copied: '复制好啦！', copyFail: '请手动复制上方的微信号。',
      rating: '凭直觉，你喜欢这个小站吗？', stars: '网站设计 · 选填，1–5 星', star: '星', message: '哪里让你眼前一亮，或有一点想吐槽？', placeholder: '一句话也可以。不想告诉我也没关系，留空就好。',
      submit: '把想法递给 Vivi', privacy: '完全自愿。仅在提交后，回答才会经 Formspree 发送给 Vivi 并保存在该服务中。不必提供隐私信息。',
      sending: '正在送出…', error: '暂时无法确认送达，回答仍在这里。可以重试，或直接给 Vivi 发邮件。', thanks: '收到你的小脚印啦，谢谢你的认真 💙', done: '继续慢慢逛', feedback: '给 Vivi 留句话', progress: '已完成问题', language: '问卷语言',
      scores: ['还有不少可以改进', '还没太打动我', '感觉不错', '挺喜欢的！', '很喜欢，想再逛逛！']
    },
    'zh-TW': {
      hello: '嗨，歡迎來我的小小世界。', who: '好奇問一句，是誰來串門啦？', roles: ['我是你的朋友', '我是 HR／招聘夥伴', '我是老師', '偶然路過，來認識一下'],
      prompts: ['原來是你！留個暱稱，讓我知道誰來串門了？', '很高興認識你！方便告訴我，你來自哪家公司嗎？', '老師好！方便告訴我怎麼稱呼您嗎？', '要不要留個名字，讓這次相遇有個落款？'],
      optional: '暱稱或公司就好；不願意告訴我也完全沒關係。', next: '下一步', back: '上一步', skip: '先悄悄逛逛', close: '關閉問卷', send: '留下我的小腳印',
      resume: '謝謝你花時間認識我。', chat: '如果你也覺得聊得來，要不要打個招呼？', yes: '好呀，聊一聊', later: '我再想想，先逛逛', email: '寄信給 Vivi', wechat: '複製微信號', copied: '複製好啦！', copyFail: '請手動複製上方的微信號。',
      rating: '憑直覺，你喜歡這個小站嗎？', stars: '網站設計 · 選填，1–5 星', star: '星', message: '哪裡讓你眼前一亮，或有一點想吐槽？', placeholder: '一句話也可以。不想告訴我也沒關係，留空就好。',
      submit: '把想法遞給 Vivi', privacy: '完全自願。僅在提交後，回答才會經 Formspree 傳送給 Vivi 並儲存在該服務中。不必提供隱私資訊。',
      sending: '正在送出…', error: '暫時無法確認送達，回答仍在這裡。可以重試，或直接寄信給 Vivi。', thanks: '收到你的小腳印啦，謝謝你的認真 💙', done: '繼續慢慢逛', feedback: '給 Vivi 留句話', progress: '已完成問題', language: '問卷語言',
      scores: ['還有不少可以改進', '還沒太打動我', '感覺不錯', '挺喜歡的！', '很喜歡，想再逛逛！']
    }
  };
  const storage = {
    get(key) { try { return localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch {} }
  };
  const browserLanguage = navigator.language.toLowerCase();
  let language = storage.get('vivi-survey-language') || (/zh-(tw|hk|mo)|hant/.test(browserLanguage) ? 'zh-TW' : browserLanguage.startsWith('zh') ? 'zh-CN' : 'en');
  if (!copy[language]) language = 'en';
  let kind = 'welcome', step = 0, busy = false, finished = false, status = '';
  let directNote = false;
  let resumePrompted = false, welcomeDismissed = false, returnFocus = null;
  const answers = { role: null, name: '', chat: null, rating: '', message: '' };
  const panel = document.createElement('aside');
  panel.className = 'vivi-survey'; panel.hidden = true; panel.setAttribute('aria-labelledby', 'survey-title');
  const launcher = document.createElement('button');
  launcher.className = 'survey-launcher'; launcher.hidden = true;
  document.body.append(panel, launcher);
  const dog = '<svg viewBox="0 0 64 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path fill="#faf9f4" d="M14 30Q6 22 7 14Q15 17 17 25L38 24L40 12Q46 4 54 12L56 19L62 22L59 28L49 29L45 35L19 35Z"/><path d="M42 12Q33 11 36 23Q41 27 45 17M19 35L15 43M25 35L29 43M39 35L36 43M45 34L49 41"/><circle cx="53" cy="17" r="1" fill="currentColor"/></svg>';
  function render(focus = false) {
    const t = copy[language];
    panel.lang = language;
    launcher.textContent = '🐾 ' + t.feedback;
    const progress = finished ? 100 : step * 50;
    panel.innerHTML = `<div class="survey-header"><div class="survey-languages" role="group" aria-label="${t.language}">${[['zh-CN','简'],['zh-TW','繁'],['en','EN']].map(([id,label]) => `<button type="button" data-language="${id}" aria-pressed="${language === id}">${label}</button>`).join('')}</div><button type="button" data-action="close" aria-label="${t.close}">×</button></div>
      <div class="survey-track" style="--progress:${progress}%" role="progressbar" aria-label="${t.progress}" aria-valuemin="0" aria-valuemax="2" aria-valuenow="${finished ? 2 : step}"><div class="survey-track-fill"></div><div class="survey-dog running">${dog}</div></div><div class="survey-step">${finished ? 2 : step} / 2</div>
      <h2 id="survey-title" tabindex="-1">${finished ? t.thanks : kind === 'welcome' ? t.hello : directNote ? t.feedback : t.resume}</h2><div id="survey-content"></div><p class="survey-status" role="status" aria-live="polite"></p>`;
    if (directNote) panel.querySelectorAll('.survey-track, .survey-step').forEach(el => el.remove());
    const content = panel.querySelector('#survey-content');
    if (finished) content.innerHTML = `<button type="button" data-action="close">${t.done}</button>`;
    else if (step === 0) {
      content.innerHTML = `<p>${kind === 'welcome' ? t.who : t.chat}</p><div class="survey-options">${(kind === 'welcome' ? t.roles : [t.yes,t.later]).map((label,i) => `<button type="button" data-choice="${i}">${label}</button>`).join('')}</div><button type="button" data-action="close">${t.skip}</button>`;
    } else {
      content.innerHTML = `<form id="vivi-survey-form"><div id="survey-fields"></div><p class="survey-privacy">${t.privacy}</p><div class="survey-actions"><button type="button" data-action="back">${t.back}</button><button type="submit" class="survey-primary">${kind === 'welcome' ? t.send : t.submit}</button></div></form>`;
      if (directNote) content.querySelector('[data-action="back"]').remove();
      const fields = content.querySelector('#survey-fields');
      if (kind === 'welcome') {
        fields.innerHTML = `<label for="survey-name">${t.prompts[answers.role]}</label><input id="survey-name" name="visitor_name" type="text" maxlength="120" placeholder="${t.optional}"><p class="survey-muted">${t.optional}</p>`;
        fields.querySelector('input').value = answers.name;
      } else {
        fields.innerHTML = `${!directNote && answers.chat === 'yes' ? `<div class="survey-contacts"><a href="mailto:26124419g@connect.polyu.hk">${t.email}</a><br>26124419g@connect.polyu.hk<br>WeChat: <b>13996004138</b><br><button type="button" data-action="copy">${t.wechat}</button></div>` : ''}<p>${t.rating}</p><fieldset class="survey-stars"><legend>${t.stars}</legend>${[1,2,3,4,5].map(n => `<label><input type="radio" name="rating" value="${n}" aria-label="${n} ${t.star}" ${Number(answers.rating) === n ? 'checked' : ''}><span class="${n <= Number(answers.rating) ? 'filled' : ''}" aria-hidden="true">${n <= Number(answers.rating) ? '★' : '☆'}</span></label>`).join('')}</fieldset><p id="survey-score" class="survey-muted">${answers.rating ? t.scores[Number(answers.rating)-1] : ''}</p><label for="survey-message">${t.message}</label><textarea id="survey-message" name="message" maxlength="1200" placeholder="${t.placeholder}"></textarea>`;
        const message = fields.querySelector('textarea');
        message.value = answers.message;
        if (directNote) {
          fields.prepend(message);
          fields.prepend(fields.querySelector('label[for="survey-message"]'));
          message.placeholder = t.feedback;
        }
      }
    }
    const notice = panel.querySelector('.survey-status');
    notice.textContent = status;
    if (!finished && (directNote || status === t.error)) {
      const mail = document.createElement('a');
      mail.style.overflowWrap = 'anywhere';
      mail.textContent = t.email + ' · 26124419g@connect.polyu.hk';
      mail.href = 'mailto:26124419g@connect.polyu.hk';
      mail.onclick = () => {
        const body = kind === 'welcome' ? answers.name : answers.message;
        mail.href = 'mailto:26124419g@connect.polyu.hk?subject=Vivi%20portfolio&body=' + encodeURIComponent(body);
      };
      notice.after(mail);
    }
    if (status === t.error) panel.scrollTop = panel.scrollHeight;
    if (focus && status !== t.error) panel.querySelector('#survey-title').focus({preventScroll:true});
  }
  function open(type, focus = false, direct = false) {
    directNote = direct;
    kind = type; step = direct ? 1 : 0; finished = false; status = ''; returnFocus = document.activeElement;
    panel.hidden = false; launcher.hidden = true; render(focus); panel.scrollTop = 0;
  }
  function close() {
    if (busy) return;
    if (finished) Object.assign(answers, {role:null, name:'', chat:null, rating:'', message:''});
    panel.hidden = true; launcher.hidden = false;
    if (kind === 'welcome') { welcomeDismissed = !finished; storage.set('vivi-welcome-seen','1'); }
    if (panel.contains(document.activeElement)) (returnFocus?.isConnected && returnFocus !== document.body ? returnFocus : launcher).focus();
  }
  panel.addEventListener('input', event => {
    if (event.target.id === 'survey-name') answers.name = event.target.value;
    if (event.target.id === 'survey-message') answers.message = event.target.value;
  });
  panel.addEventListener('change', event => {
    if (event.target.name === 'rating') {
      answers.rating = event.target.value;
      panel.querySelectorAll('.survey-stars label').forEach((label,i) => {
        label.querySelector('span').textContent = i < Number(answers.rating) ? '★' : '☆';
        label.querySelector('span').classList.toggle('filled', i < Number(answers.rating));
      });
      panel.querySelector('#survey-score').textContent = copy[language].scores[Number(answers.rating)-1];
    }
  });
  panel.addEventListener('click', async event => {
    const button = event.target.closest('button'); if (!button || busy) return;
    if (button.dataset.language) { status = ''; language = button.dataset.language; storage.set('vivi-survey-language',language); render(); panel.querySelector(`[data-language="${language}"]`).focus(); }
    if (button.dataset.choice !== undefined) { if (kind === 'welcome') answers.role = Number(button.dataset.choice); else answers.chat = button.dataset.choice === '0' ? 'yes' : 'not_yet'; step = 1; status = ''; render(true); }
    if (button.dataset.action === 'back') { step = 0; status = ''; render(true); }
    if (button.dataset.action === 'close') close();
    if (button.dataset.action === 'copy') {
      try { await navigator.clipboard.writeText('13996004138'); status = copy[language].copied; } catch { status = copy[language].copyFail; }
      panel.querySelector('.survey-status').textContent = status;
    }
  });
  panel.addEventListener('keydown', event => { if (event.key === 'Escape') { event.stopPropagation(); close(); } });
  panel.addEventListener('submit', async event => {
    event.preventDefault(); if (busy) return;
    busy = true; status = copy[language].sending;
    panel.querySelector('.survey-status').textContent = status;
    panel.querySelectorAll('button, input, textarea').forEach(el => el.disabled = true);
    const payload = { survey: kind, language, _subject: `Vivi portfolio — ${kind === 'welcome' ? 'visitor introduction' : 'resume feedback'}` };
    if (kind === 'welcome') Object.assign(payload, { visitor_role: ['friend','hr','teacher','visitor'][answers.role], visitor_name: answers.name.trim() });
    else Object.assign(payload, { chat_interest: directNote ? 'direct note' : answers.chat, rating: answers.rating || 'not provided', message: answers.message.trim() });
    const controller = new AbortController(); const timeout = setTimeout(() => controller.abort(),20000);
    try {
      const response = await fetch(endpoint, { method:'POST', headers:{Accept:'application/json','Content-Type':'application/json'}, body:JSON.stringify(payload), signal:controller.signal });
      if (!response.ok) throw new Error('Submission failed');
      if ((await response.json()).ok !== true) throw new Error('Unconfirmed submission');
      finished = true; status = ''; storage.set(kind === 'welcome' ? 'vivi-welcome-seen' : 'vivi-feedback-sent','1');
    } catch { status = copy[language].error; }
    finally { clearTimeout(timeout); busy = false; render(true); }
  });
  launcher.addEventListener('click', () => open('resume', true, true));
  const resume = document.getElementById('resumeModal');
  function offerFeedback() {
    if (resumePrompted || storage.get('vivi-feedback-sent')) { launcher.hidden = false; return; }
    resumePrompted = true;
    setTimeout(() => {
      if (resume.classList.contains('open')) return;
      if (!panel.hidden) return;
      if (welcomeDismissed) { launcher.hidden = false; return; }
      open('resume');
    },800);
  }
  let wasOpen = resume.classList.contains('open');
  new MutationObserver(() => {
    const isOpen = resume.classList.contains('open');
    if (isOpen) { if (!panel.hidden) close(); launcher.hidden = true; }
    if (wasOpen && !isOpen) offerFeedback();
    wasOpen = isOpen;
  }).observe(resume,{attributes:true,attributeFilter:['class']});
  resume.querySelectorAll('[download]').forEach(link => link.addEventListener('click', () => {
    setTimeout(() => { resume.classList.remove('open'); document.body.classList.remove('modal-open'); },300);
  }));
  render();
  setTimeout(() => { if (!storage.get('vivi-welcome-seen') && !resumePrompted && !resume.classList.contains('open') && panel.hidden) open('welcome'); else if (panel.hidden && !resume.classList.contains('open')) launcher.hidden = false; },5000);
})();
