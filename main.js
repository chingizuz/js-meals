const mealsWrapper = document.querySelector('.meals');
const mealTemplate = document.querySelector('.mealtemplate').content;
const categoriesDiv = document.querySelector('.categories');

// ✅ Render meals
function renderMeals(list = []) {
  mealsWrapper.innerHTML = '';

  const fragment = document.createDocumentFragment();
  for (const meal of list) {
    const clone = mealTemplate.cloneNode(true);
    clone.querySelector('.meal-pic').src = meal.rasm;
    clone.querySelector('.meal-pic').alt = meal.nom;
    clone.querySelector('.meal-name').textContent = meal.nom;
    clone.querySelector('.meal-price').textContent = `${meal.narx} so'm`;
    clone.querySelector('.meal-text').textContent = meal.matn;
    clone.querySelector('.meal-type').textContent = meal.tur;
    fragment.appendChild(clone);
  }

  mealsWrapper.appendChild(fragment);
}

// ✅ Initial render
renderMeals(taomlar);

// ✅ Category filter (event delegation)
categoriesDiv.addEventListener('click', e => {
  const target = e.target.closest('.category');
  if (!target) return;

  // Update active class
  categoriesDiv.querySelectorAll('.category')
    .forEach(el => el.classList.remove('active'));
  target.classList.add('active');

  // Filter and render
  const category = target.dataset.type;
  const filtered = category === 'hammasi'
    ? taomlar
    : taomlar.filter(m => m.tur === category);

  renderMeals(filtered);
});