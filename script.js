// Fetch Data

async function getData() {
  try {
    const response = await fetch('data.json');

    if (!response.ok) {
      throw new Error('Something went wrong');
    }

    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.log('Failed to obtain data', error);
  }
}

getData();

// Mode Selector

const modeItemButtonEls = document.querySelectorAll('.mode-item');

const flashCardSectionEl = document.getElementById('flashcardSection');
const statsSectionEl = document.getElementById('statsSection');
const createCardSectionEl = document.getElementById('createCardSection');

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
        flashCardSectionEl.classList.add('hide-mode');
        statsSectionEl.classList.add('hide-mode');
        createCardSectionEl.classList.remove('hide-mode');
      } else {
        button.classList.remove('mode-item-active');
        flashCardSectionEl.classList.remove('hide-mode');
        statsSectionEl.classList.remove('hide-mode');
        createCardSectionEl.classList.add('hide-mode');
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
