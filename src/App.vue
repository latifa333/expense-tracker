<template>
  <div class="min-h-screen bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900">
    <header class="sticky top-0 z-40 backdrop-blur-xl bg-black/30 border-b border-white/5">
      <div class="max-w-6xl mx-auto px-4 py-6">
        <h1 class="text-3xl font-bold bg-gradient-to-r from-teal-200 to-emerald-200 bg-clip-text text-transparent text-center">
          Expense Tracker
        </h1>
        <p class="text-white/40 text-center text-sm mt-1">
          Track income & expenses • Monthly charts • Local storage
        </p>
      </div>
    </header>

    <main class="max-w-6xl mx-auto px-4 py-8">
      <SummaryCards />

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <TransactionForm />
        <MonthlyChart />
      </div>

      <div class="mt-8">
        <div class="flex flex-wrap gap-4 items-center justify-between mb-4">
          <CategoryFilter />
          <MonthFilter />
        </div>
        <TransactionList />
      </div>
    </main>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useTransactionStore } from './stores/transactionStore';
import SummaryCards from './components/SummaryCards.vue';
import TransactionForm from './components/TransactionForm.vue';
import MonthlyChart from './components/MonthlyChart.vue';
import CategoryFilter from './components/CategoryFilter.vue';
import MonthFilter from './components/MonthFilter.vue';
import TransactionList from './components/TransactionList.vue';

const store = useTransactionStore();

onMounted(() => {
  store.loadFromLocalStorage();
});
</script>