// Mode Selector

const modeItemButtonEls = document.querySelectorAll('.mode-item');

modeItemButtonEls.forEach((button) => {
  button.addEventListener('click', (event) => {
    const clickedButton = event.currentTarget;

    modeItemButtonEls.forEach((button) => {
      button.setAttribute(
        'aria-pressed',
        button === clickedButton ? 'true' : 'false',
      );
      if (button === clickedButton) {
        button.classList.add('mode-item-active');
      } else {
        button.classList.remove('mode-item-active');
      }
    });
  });
});

// Catergories Menu

const catergoriesBtnEl = document.getElementById('catergoriesBtn');
const catergoriesMenuEl = document.getElementById('catergoriesMenu');

catergoriesBtnEl.addEventListener('click', () => {
  if (catergoriesBtnEl.getAttribute('aria-expanded') === 'false') {
    catergoriesBtnEl.setAttribute('aria-expanded', 'true');
    catergoriesMenuEl.inert = false;
    catergoriesMenuEl.classList.add('show-catergories-menu');
  } else {
    catergoriesBtnEl.setAttribute('aria-expanded', 'false');
    catergoriesMenuEl.inert = true;
    catergoriesMenuEl.classList.remove('show-catergories-menu');
  }
});
