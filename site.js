// Downloads live in the repository's GitHub Releases: a page on GitHub cannot hold files over 100 MB.
const meta = document.querySelector('meta[name="github-repo"]').content.trim();
const host = location.hostname.match(/^([^.]+)\.github\.io$/);
const folder = location.pathname.split('/')[1];
const repo = meta || (host ? `${host[1]}/${folder || location.hostname}` : '');
const ready = document.querySelector('meta[name="downloads-ready"]').content === 'yes';
if (repo && ready) {
  for (const a of document.querySelectorAll('[data-file]')) a.href = `https://github.com/${repo}/releases/latest/download/${a.dataset.file}`;
} else {
  document.getElementById('nofiles').hidden = false;
  for (const a of document.querySelectorAll('.card [data-file]')) a.remove();
  const [first, second] = document.querySelectorAll('.hero [data-file]');
  first.textContent = 'בקרוב ל־Windows ולאנדרואיד';
  second.remove();
}

// On an Android phone the phone version is the main button.
if (/Android/i.test(navigator.userAgent)) {
  for (const a of document.querySelectorAll('[data-file]')) {
    const mine = a.dataset.file.endsWith('.apk');
    a.classList.toggle('btn--prominent', mine);
    a.classList.toggle('btn--tinted', !mine);
  }
}

const tabs = [...document.querySelectorAll('.segmented button')];
const pick = (b) => {
  for (const t of tabs) {
    t.setAttribute('aria-pressed', String(t === b));
    document.getElementById(t.getAttribute('aria-controls')).hidden = t !== b;
  }
};
for (const b of tabs) b.addEventListener('click', () => pick(b));
if (matchMedia('(pointer: coarse)').matches) pick(tabs[1]);
