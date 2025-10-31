import {createElement} from '../framework/render.js';

function createExpenseListComponentTemplate(category) {
  const categoryTitles = {
    'food': 'Еда',
    'transport': 'Транспорт', 
    'entertainment': 'Развлечения',
    'other': 'Другое',
    'all': 'Все расходы'
  };

  return (
    `<div class="expense-list" data-category="${category}">
      <h3 class="expense-list__title">${categoryTitles[category]}</h3>
      <ul class="expense-list__items">

      </ul>
    </div>`
  );
}

export default class ExpenseListComponent {
  constructor(category = 'all') {
    this.category = category;
  }

  getTemplate() {
    return createExpenseListComponentTemplate(this.category);
  }

  getElement() {
    if (!this.element) {
      this.element = createElement(this.getTemplate());
    }
    return this.element;
  }

  removeElement() {
    this.element = null;
  }
}