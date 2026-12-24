// The buttons appear by themselves once a release with the files is published on GitHub.
const repo = document.querySelector('meta[name="github-repo"]').content.trim();
const kinds = { windows: /\.exe$/i, android: /\.apk$/i };
const buttons = [...document.querySelectorAll('[data-get]')];
const show = (assets) => {
  let any = false;
  for (const [kind, name] of Object.entries(kinds)) {
    const file = assets.find((a) => name.test(a.name) && a.state === 'uploaded');
    if (!file) continue;
    any = true;
    for (const b of buttons) if (b.dataset.get === kind) { b.href = file.browser_download_url; b.hidden = false; }
  }
  document.getElementById('soon').hidden = any;
  document.getElementById('nofiles').hidden = any;
};
fetch(`https://api.github.com/repos/${repo}/releases/latest`)
  .then((r) => (r.ok ? r.json() : { assets: [] }))
  .then((r) => show(r.assets))
  .catch(() => {});

// On an Android phone the phone version is the main button.
if (/Android/i.test(navigator.userAgent)) {
  for (const b of buttons) {
    const mine = b.dataset.get === 'android';
    b.classList.toggle('btn--prominent', mine);
    b.classList.toggle('btn--tinted', !mine);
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
