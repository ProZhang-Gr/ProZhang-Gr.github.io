(() => {
  const toggle = document.getElementById('language-toggle');
  function setLanguage(language) {
    const chinese = language === 'zh';
    document.documentElement.lang = chinese ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-en][data-zh]').forEach(element => {
      element.innerHTML = element.dataset[language];
    });
    document.querySelectorAll('[data-en-label][data-zh-label]').forEach(element => {
      element.setAttribute('aria-label', chinese ? element.dataset.zhLabel : element.dataset.enLabel);
    });
    toggle.textContent = chinese ? 'English' : '中文';
    toggle.lang = chinese ? 'en' : 'zh-CN';
    toggle.setAttribute('aria-label', chinese ? 'Switch to English' : '切换为中文');
    document.title = chinese ? '张子涵 · Zihan Zhang' : 'Zihan Zhang · 张子涵';
    try { localStorage.setItem('homepage-language', language); } catch { /* Storage is optional. */ }
  }
  let language = 'en';
  try { language = localStorage.getItem('homepage-language') === 'zh' ? 'zh' : 'en'; } catch { /* Default to English. */ }
  setLanguage(language);
  toggle.addEventListener('click', () => setLanguage(document.documentElement.lang === 'en' ? 'zh' : 'en'));
})();
