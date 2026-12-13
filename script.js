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
