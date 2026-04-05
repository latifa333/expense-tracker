<template>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
    <div class="bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 rounded-2xl p-5 border border-emerald-500/20">
      <p class="text-white/50 text-sm uppercase tracking-wide">Total Income</p>
      <p class="text-3xl font-bold text-emerald-400 mt-2">+${{ store.totalIncome.toLocaleString() }}</p>
    </div>

    <div class="bg-gradient-to-br from-rose-500/20 to-rose-600/10 rounded-2xl p-5 border border-rose-500/20">
      <p class="text-white/50 text-sm uppercase tracking-wide">Total Expenses</p>
      <p class="text-3xl font-bold text-rose-400 mt-2">-${{ store.totalExpense.toLocaleString() }}</p>
    </div>

    <div :class="[
      'rounded-2xl p-5 border',
      store.balance >= 0 
        ? 'bg-gradient-to-br from-teal-500/20 to-teal-600/10 border-teal-500/20' 
        : 'bg-gradient-to-br from-rose-500/20 to-rose-600/10 border-rose-500/20'
    ]">
      <p class="text-white/50 text-sm uppercase tracking-wide">Balance</p>
      <p :class="[
        'text-3xl font-bold mt-2',
        store.balance >= 0 ? 'text-teal-400' : 'text-rose-400'
      ]">
        ${{ store.balance.toLocaleString() }}
      </p>
    </div>
  </div>
</template>

<script setup>
import { useTransactionStore } from '../stores/transactionStore';

const store = useTransactionStore();
</script>