import HeaderComponent from './view/header_component.js';
import ExpenseFormComponent from './view/add_new_buys_component.js';
import ExpenseBoardComponent from './view/buys_board.js';
import ExpenseListComponent from './view/buy_list_component.js';
import ExpenseItemComponent from './view/buys_item_component.js';
import {render, RenderPosition} from './framework/render.js';
import {mockExpenses} from './mock/mock.js';

const bodyContainer = document.querySelector('.expense-app');
const formContainer = document.querySelector('.add-expense');
const boardContainer = document.querySelector('.expense-board');

render(new HeaderComponent(), bodyContainer, RenderPosition.BEFOREBEGIN);

render(new ExpenseFormComponent(), formContainer);

const expenseBoardComponent = new ExpenseBoardComponent();
render(expenseBoardComponent, boardContainer);

const categories = ['all', 'food', 'transport', 'entertainment', 'other'];

categories.forEach(category => {
  const expenseListComponent = new ExpenseListComponent(category);
  const boardElement = expenseBoardComponent.getElement();
  render(expenseListComponent, boardElement);

  const filteredExpenses = category === 'all' 
    ? mockExpenses 
    : mockExpenses.filter(expense => expense.category === category);
  
  const listElement = expenseListComponent.getElement().querySelector('.expense-list__items');
  
  if (filteredExpenses.length === 0) {
    listElement.innerHTML = '<div class="no-expenses">Нет расходов</div>';
  } else {
    filteredExpenses.forEach(expense => {
      const expenseItemComponent = new ExpenseItemComponent(expense);
      render(expenseItemComponent, listElement);
    });
  }
});
