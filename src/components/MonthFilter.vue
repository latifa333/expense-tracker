<template>
  <div class="flex flex-wrap gap-2">
    <button
      @click="store.setSelectedMonth(null)"
      :class="[
        'px-3 py-1.5 rounded-full text-sm font-medium transition-all',
        store.selectedMonth === null
          ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-white'
          : 'bg-neutral-800 text-white/70 hover:bg-neutral-700 border border-white/10'
      ]"
    >
      All Time
    </button>
    <button
      v-for="month in months"
      :key="month.index"
      @click="store.setSelectedMonth(month.index)"
      :class="[
        'px-3 py-1.5 rounded-full text-sm font-medium transition-all',
        store.selectedMonth === month.index
          ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-white'
          : 'bg-neutral-800 text-white/70 hover:bg-neutral-700 border border-white/10'
      ]"
    >
      {{ month.name }}
    </button>
  </div>
</template>

<script setup>
import { useTransactionStore } from '../stores/transactionStore';

const store = useTransactionStore();

const months = [
  { name: 'Jan', index: 0 }, { name: 'Feb', index: 1 }, { name: 'Mar', index: 2 },
  { name: 'Apr', index: 3 }, { name: 'May', index: 4 }, { name: 'Jun', index: 5 },
  { name: 'Jul', index: 6 }, { name: 'Aug', index: 7 }, { name: 'Sep', index: 8 },
  { name: 'Oct', index: 9 }, { name: 'Nov', index: 10 }, { name: 'Dec', index: 11 }
];
</script>