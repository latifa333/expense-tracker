import { defineStore } from 'pinia';

export const useTransactionStore = defineStore('transaction', {
  state: () => ({
    transactions: [],
    selectedCategory: null,
    selectedMonth: null,
    selectedType: 'all',
  }),

  getters: {
    totalIncome() {
      return this.transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
    },

    totalExpense() {
      return this.transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + Math.abs(t.amount), 0);
    },

    balance() {
      return this.totalIncome - this.totalExpense;
    },

    filteredByCategory() {
      if (!this.selectedCategory) return this.transactions;
      return this.transactions.filter(t => t.category === this.selectedCategory);
    },

    filteredByMonth() {
      let result = this.filteredByCategory;
      
      if (this.selectedMonth !== null) {
        result = result.filter(t => {
          const date = new Date(t.date);
          return date.getMonth() === this.selectedMonth && date.getFullYear() === new Date().getFullYear();
        });
      }
      
      if (this.selectedType !== 'all') {
        result = result.filter(t => t.type === this.selectedType);
      }
      
      return result;
    },

    monthlyData() {
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const incomeData = new Array(12).fill(0);
      const expenseData = new Array(12).fill(0);

      this.transactions.forEach(t => {
        const month = new Date(t.date).getMonth();
        if (t.type === 'income') {
          incomeData[month] += t.amount;
        } else {
          expenseData[month] += Math.abs(t.amount);
        }
      });

      return { months, incomeData, expenseData };
    },

    categories() {
      const cats = new Set();
      this.transactions.forEach(t => cats.add(t.category));
      return Array.from(cats).sort();
    },
  },

  actions: {
    addTransaction(transaction) {
      const amount = transaction.type === 'expense' 
        ? -Math.abs(transaction.amount) 
        : Math.abs(transaction.amount);
      
      this.transactions.unshift({
        id: Date.now(),
        description: transaction.description,
        amount: amount,
        category: transaction.category,
        date: transaction.date || new Date().toISOString().split('T')[0],
        type: transaction.type,
      });
      this.saveToLocalStorage();
    },

    deleteTransaction(id) {
      this.transactions = this.transactions.filter(t => t.id !== id);
      this.saveToLocalStorage();
    },

    editTransaction(id, updatedData) {
      const index = this.transactions.findIndex(t => t.id === id);
      if (index !== -1) {
        this.transactions[index] = { ...this.transactions[index], ...updatedData };
        this.saveToLocalStorage();
      }
    },

    setSelectedCategory(category) {
      this.selectedCategory = this.selectedCategory === category ? null : category;
    },

    setSelectedMonth(month) {
      this.selectedMonth = this.selectedMonth === month ? null : month;
    },

    setSelectedType(type) {
      this.selectedType = type;
    },

    loadFromLocalStorage() {
      const saved = localStorage.getItem('expense-tracker');
      if (saved) {
        this.transactions = JSON.parse(saved);
      }
    },

    saveToLocalStorage() {
      localStorage.setItem('expense-tracker', JSON.stringify(this.transactions));
    },
  },
});