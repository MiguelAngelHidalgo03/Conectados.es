'use strict';
const choices = document.querySelectorAll('[data-pick]');
for (const button of choices) {
  button.addEventListener('click', () => {
    const n = button.dataset.pick;
    for (const other of choices) other.setAttribute('aria-pressed',String(other.dataset.pick === n));
    for (const detail of document.querySelectorAll('[data-detail]')) detail.hidden = detail.dataset.detail !== n;
    if (button.closest('.gallery')) document.querySelector('.byage').scrollIntoView({block:'nearest'});
  });
}
const slider = document.querySelector('#light');
if (slider) {
  const panel = document.querySelector('.lab');
  function sense() {
    const on = slider.valueAsNumber < 35;
    panel.classList.toggle('on',on);
    document.querySelector('#level').value = slider.value + ' %';
    document.querySelector('#state').textContent = on ? 'LED encendido' : 'LED apagado';
  }
  slider.addEventListener('input', sense);
  sense();
}
