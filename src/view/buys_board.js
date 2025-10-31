import {createElement} from '../framework/render.js';

function createExpenseBoardComponentTemplate() {
  return (
    `<div class="expense-board">
    </div>`
  );
}

export default class ExpenseBoardComponent {
  getTemplate() {
    return createExpenseBoardComponentTemplate();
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