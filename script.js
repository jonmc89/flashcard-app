// Mode Selector

const modeItemButtonEls = document.querySelectorAll('.mode-item');

const flashCardSectionEl = document.getElementById('flashcardSection');
const statsSectionEl = document.getElementById('statsSection');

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

        flashCardSectionEl.classList.add('hide-study-mode');

        statsSectionEl.classList.add('hide-study-mode');
      } else {
        button.classList.remove('mode-item-active');
        flashCardSectionEl.classList.remove('hide-study-mode');
        statsSectionEl.classList.remove('hide-study-mode');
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
