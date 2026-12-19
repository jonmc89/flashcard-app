// Variable

const flashCardCatergoryEl = document.getElementById('flashCardCatergory');
const flashCardQuestionEl = document.getElementById('flashCardQuestion');
const masteredValueEl = document.getElementById('masteredValue');
const answerValueEl = document.getElementById('answerValue');
const currentCardIndexEl = document.getElementById('currentCardIndex');
const flashcardFooterCardAmountEl = document.getElementById(
  'flashcardFooterCardAmount',
);
const flashcardEl = document.getElementById('flashcard');
const flashCardClickTextEl = document.getElementById('flashCardClickText');
const answerHeaderEl = document.getElementById('answerHeader');
const modeItemButtonEls = document.querySelectorAll('.mode-item');
const flashCardSectionEl = document.getElementById('flashcardSection');
const statsSectionEl = document.getElementById('statsSection');
const createCardSectionEl = document.getElementById('createCardSection');
const catergoriesBtnEl = document.getElementById('catergoriesBtn');
const catergoriesMenuEl = document.getElementById('catergoriesMenu');
const prevCardEl = document.getElementById('prevCard');
const nextCardEl = document.getElementById('nextCard');
const iKnowThisBtnEl = document.getElementById('iKnowThisBtn');

// Fetch Data

let cardIndex = 0;
let data;
let knownCount;

async function getData() {
  try {
    const response = await fetch('data.json');
    if (!response.ok) {
      throw new Error('Something went wrong');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.log('Failed to obtain data', error);
  }
}

// Display Data

async function displayData() {
  data = await getData();

  if (!data) return;
  let cardTotalValue = data.flashcards.length;
  knownCount = data.flashcards[cardIndex].knownCount;

  // Flashcard

  flashCardCatergoryEl.textContent = data.flashcards[cardIndex].category;
  flashCardQuestionEl.textContent = data.flashcards[cardIndex].question;
  masteredValueEl.textContent = knownCount;

  answerValueEl.textContent = data.flashcards[cardIndex].answer;

  // Flashcard Footer

  currentCardIndexEl.textContent = cardIndex + 1;
  flashcardFooterCardAmountEl.textContent = cardTotalValue;

  // Stats

  const totalCardsNumEl = document.getElementById('totalCardsNum');
  totalCardsNumEl.textContent = cardTotalValue;
}

displayData();

// Reveal Answer

flashcardEl.addEventListener('click', () => {
  flashCardQuestionEl.classList.toggle('hide-question');
  flashCardClickTextEl.classList.toggle('hide-question');
  answerHeaderEl.classList.toggle('show-answer');
  answerValueEl.classList.toggle('show-answer');
  flashcardEl.classList.toggle('flashcard-answer-color');
});

// Update Card

function updateCard() {
  // FlashCard
  flashCardCatergoryEl.textContent = data.flashcards[cardIndex].category;
  flashCardQuestionEl.textContent = data.flashcards[cardIndex].question;
  masteredValueEl.textContent = data.flashcards[cardIndex].knownCount;
  answerValueEl.textContent = data.flashcards[cardIndex].answer;

  //Flashcard Footer
  currentCardIndexEl.textContent = cardIndex + 1;
}

// Reset Flashcard

function resetFlashcard() {
  flashCardQuestionEl.classList.remove('hide-question');
  flashCardClickTextEl.classList.remove('hide-question');
  answerHeaderEl.classList.remove('show-answer');
  answerValueEl.classList.remove('show-answer');
  flashcardEl.classList.remove('flashcard-answer-color');
}

// Increase Decrease Card Index

nextCardEl.addEventListener('click', () => {
  if (cardIndex < data.flashcards.length - 1) {
    cardIndex++;
    updateCard();
    resetFlashcard();
  }
});

prevCardEl.addEventListener('click', () => {
  if (cardIndex > 0) {
    cardIndex--;
    updateCard();
    resetFlashcard();
  }
});

// Increase Mastered

function increaseMastered() {
  if (data.flashcards[cardIndex].knownCount < 5) {
    data.flashcards[cardIndex].knownCount++;
    updateCard();
  }
}

iKnowThisBtnEl.addEventListener('click', () => {
  increaseMastered();
});

// Mode Selector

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
