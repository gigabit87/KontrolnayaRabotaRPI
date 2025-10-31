import {createElement} from '../framework/render.js';

function createExpenseItemComponentTemplate(expenseData) {
  const {name, amount, category} = expenseData;
  
  const categoryClasses = {
    'food': 'expense-item--food',
    'transport': 'expense-item--transport',
    'entertainment': 'expense-item--entertainment',
    'other': 'expense-item--other'
  };

  const categoryTitles = {
    'food': 'Еда',
    'transport': 'Транспорт',
    'entertainment': 'Развлечения', 
    'other': 'Другое'
  };

  return (
    `<li class="expense-item ${categoryClasses[category] || ''}">
      <div class="expense-item__name">${name}</div>
      <div class="expense-item__details">
        <span class="expense-item__category">${categoryTitles[category]}</span>
        <span class="expense-item__amount">${amount} руб.</span>
      </div>
    </li>`
  );
}

export default class ExpenseItemComponent {
  constructor(expenseData) {
    this.expenseData = expenseData;
  }

  getTemplate() {
    return createExpenseItemComponentTemplate(this.expenseData);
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