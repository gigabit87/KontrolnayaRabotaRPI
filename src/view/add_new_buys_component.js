import {createElement} from '../framework/render.js';

function createExpenseFormComponentTemplate() {
  return (
    `<form class="add-expense__form" aria-label="Форма добавления расхода">
      <div class="add-expense__input-wrapper">
        <label for="expense-name">Наименование расхода</label>
        <input type="text" name="expense-name" id="expense-name" placeholder="Название расхода..." required>
      </div>
      
      <div class="add-expense__input-wrapper">
        <label for="expense-amount">Стоимость</label>
        <input type="number" name="expense-amount" id="expense-amount" placeholder="Сумма в рублях..." required>
      </div>
      
      <div class="add-expense__input-wrapper">
        <label>Категория:</label>
        <div class="add-expense__categories">
          <label>
            <input type="radio" name="expense-category" value="food" required>
            Еда
          </label>
          <label>
            <input type="radio" name="expense-category" value="transport" required>
            Транспорт
          </label>
          <label>
            <input type="radio" name="expense-category" value="entertainment" required>
            Развлечения
          </label>
          <label>
            <input type="radio" name="expense-category" value="other" required>
            Другое
          </label>
        </div>
      </div>
      
      <button class="add-expense__button" type="submit">

        <span>Добавить расход</span>
      </button>
    </form>`
  );
}

export default class ExpenseFormComponent {
  getTemplate() {
    return createExpenseFormComponentTemplate();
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