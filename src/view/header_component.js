import {createElement} from '../framework/render.js';

function createHeaderComponentTemplate() {
  return (
    `<header class="expense-header">
      <div class="expense-header__inner">
        <h1>Учет расходов</h1>
      </div>
    </header>`
  );
}

export default class HeaderComponent {
  getTemplate() {
    return createHeaderComponentTemplate();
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