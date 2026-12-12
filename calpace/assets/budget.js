// A sample day only. No input leaves this page.
const budget = document.querySelector('.budget');
const choices = budget.querySelector('fieldset');
const meals = [
  { kcal: 412, protein: 22, fat: 12, carbohydrate: 54 },
  { kcal: 628, protein: 38, fat: 24, carbohydrate: 65 },
  { kcal: 618, protein: 36, fat: 18, carbohydrate: 78 }
];
const targets = { kcal: 2000, protein: 100, fat: 65, carbohydrate: 250 };
const number = new Intl.NumberFormat(document.documentElement.lang);

function showBudget() {
  const through = Number(choices.querySelector(':checked').value) + 1;
  const total = key => meals.slice(0, through).reduce((sum, meal) => sum + meal[key], 0);
  const logged = total('kcal');
  budget.querySelector('[data-value="kcal"]').textContent = number.format(logged);
  budget.querySelector('[data-value="remaining"]').textContent = number.format(targets.kcal - logged);
  budget.querySelector('.arc').setAttribute('stroke-dashoffset', 100 * (1 - logged / targets.kcal));
  for (const key of ['protein', 'fat', 'carbohydrate']) {
    const value = total(key);
    budget.querySelector('[data-value="' + key + '"]').textContent = number.format(value);
    budget.querySelector('.' + key + ' .track span').style.setProperty('--fraction', value / targets[key]);
  }
}

choices.addEventListener('change', showBudget);
window.addEventListener('pageshow', showBudget);
showBudget();
choices.hidden = false;
