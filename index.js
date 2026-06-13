let selectedUnit = null;
let inputtedBirthdate = null;

const MAX_YEARS = 99;
const MS_PER_DAY = 1000 * 3600 * 24;
const unitAmountPerYear = new Map([
  ['weeks', 52],
  ['months', 12],
  ['years', 1]
]);
const daysPerUnit = new Map([
  ['weeks', 7],
  ['months', 31],
  ['years', 365]
]);

function onUnitSelect(e) {
  if (!e?.value) {
    return;
  }

  selectedUnit = e.value;

  const squareCount = MAX_YEARS * unitAmountPerYear.get(selectedUnit);
  const squareContainer = document.getElementById('square-container');
  if (!squareContainer) {
    console.error('Square container not found.');
    return;
  }

  squareContainer.replaceChildren();
  for (let i = 0; i < squareCount; i++) {
    const square = document.createElement('div');
    if (!square) {
      console.error('Square element could not be created.');
      return;
    }

    square.classList.add('square');
    squareContainer.appendChild(square);
  }

  fillCells();
}

function birthdateSubmit() {
  const monthInput = document.getElementById('birthdate-month');
  const dayInput = document.getElementById('birthdate-day');
  const yearInput = document.getElementById('birthdate-year');

  if (!monthInput || !dayInput || !yearInput) {
    console.error('One or more birthdate inputs not found.');
    return;
  }

  const monthValue = parseInt(monthInput.value);
  const dayValue = parseInt(dayInput.value);
  const yearValue = parseInt(yearInput.value);
  if (!monthValue || !dayValue || !yearValue) {
    console.error('Values from one or more birthdate inputs could not be parsed.');
    return;
  }

  inputtedBirthdate = new Date(yearValue, monthValue - 1, dayValue);
  fillCells();
}

function fillCells() {
  if (!selectedUnit || !inputtedBirthdate)
    return;

  const now = new Date();
  if (inputtedBirthdate > now) {
    console.error('Invalid birthdate provided.');
    return;
  }

  const squareContainer = document.getElementById('square-container');
  if (!squareContainer) {
    console.error('Square container not found');
    return;
  }

  for (let ch of squareContainer.children) {
    ch.className = 'square';
  }

  const diffInMs = now - inputtedBirthdate;
  const diffInUnit = Math.floor(diffInMs / MS_PER_DAY) / daysPerUnit.get(selectedUnit);
  for (let i = 0; i < diffInUnit; i++)
    squareContainer.children[i].classList.add('filled');

  return;
}
