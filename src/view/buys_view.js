class ExpenseView {
    constructor() {
        this.presenter = null;
        this.components = {};
    }

    setPresenter(presenter) {
        this.presenter = presenter;
    }
    init() {
        this.components.form = new ExpenseForm('expense-form-container', this.presenter);
        this.components.filter = new ExpenseFilter('expense-filter-container', this.presenter);
        this.components.list = new ExpenseList('expense-list-container', this.presenter);
    }
    updateExpenseList(expenses) {
        this.components.list.render(expenses);
    }

    resetFilters() {
        this.components.filter.resetFilters();
    }
}