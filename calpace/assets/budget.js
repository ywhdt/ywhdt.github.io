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
const dial = budget.querySelector('.dial');
const scale = dial.querySelector('.ticks');

// Match the app's 60 intervals, with a longer tick every fifth step.
const ticks = Array.from({ length: 61 }, (_, i) => {
  const tick = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  tick.setAttribute('d', i % 5 ? 'M23 144h4' : 'M18 144h9');
  tick.setAttribute('transform', 'rotate(' + i * 3 + ' 157 144)');
  scale.append(tick);
  return tick;
});

function showBudget() {
  const through = Number(choices.querySelector(':checked').value) + 1;
  const total = key => meals.slice(0, through).reduce((sum, meal) => sum + meal[key], 0);
  const logged = total('kcal');
  budget.querySelector('[data-value="kcal"]').textContent = number.format(logged);
  budget.querySelector('[data-value="remaining"]').textContent = number.format(targets.kcal - logged);
  const progress = Math.min(logged / targets.kcal, 1);
  dial.style.setProperty('--progress', progress);
  ticks.forEach((tick, i) => tick.classList.toggle('filled', i / 60 <= progress));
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
