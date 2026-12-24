// On an Android phone the phone version is the main button.
if (/Android/i.test(navigator.userAgent)) {
  for (const b of document.querySelectorAll('[data-get]')) {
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
