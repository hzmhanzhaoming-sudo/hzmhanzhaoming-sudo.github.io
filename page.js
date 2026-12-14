const language = document.getElementById('language');
function showLanguage(code) {
  const zh = code === 'zh';
  document.documentElement.lang = zh ? 'zh' : 'en';
  document.title = zh ? 'Zhaoming Han · 哈尔滨工业大学（深圳）' : 'Zhaoming Han · HIT Shenzhen';
  language.setAttribute('aria-label', zh ? 'Switch to English' : '切换至中文');
  document.querySelector('nav').setAttribute('aria-label',zh ? '主导航' : 'Main');
  document.querySelectorAll('img[data-zh]').forEach(img => {
    img.dataset.en ??= img.alt;
    img.alt = zh ? img.dataset.zh : img.dataset.en;
  });
}
let saved;
try { saved = localStorage.getItem('language'); } catch {}
showLanguage(saved || 'en');
language.hidden = false;
language.addEventListener('click', () => {
  const next = document.documentElement.lang === 'zh' ? 'en' : 'zh';
  showLanguage(next);
  try { localStorage.setItem('language',next); } catch {}
});
const links = [...document.querySelectorAll('nav a')];
function highlight() {
  const hash = location.hash;
  const active = window.scrollY < 20 ? '#about' :
    (hash === '#education' && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5) ? '#education' :
    (document.querySelector('#research').getBoundingClientRect().top < window.innerHeight * .6 ? '#research' : '#about');
  for (const link of links) {
    if (link.hash === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', highlight, {passive:true});
window.addEventListener('hashchange',highlight);
highlight();
