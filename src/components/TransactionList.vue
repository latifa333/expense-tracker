<template>
  <div class="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
    <div class="p-4 border-b border-white/10">
      <h3 class="text-white font-semibold">Recent Transactions</h3>
    </div>
    
    <div class="divide-y divide-white/10">
      <TransactionItem 
        v-for="transaction in store.filteredByMonth" 
        :key="transaction.id" 
        :transaction="transaction" 
      />
      
      <div v-if="!store.filteredByMonth.length" class="p-8 text-center text-white/40">
        No transactions yet. Add your first one above.
      </div>
    </div>
  </div>
</template>

<script setup>
import { useTransactionStore } from '../stores/transactionStore';
import TransactionItem from './TransactionItem.vue';

const store = useTransactionStore();
</script>