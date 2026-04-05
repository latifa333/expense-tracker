<template>
  <div class="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition group">
    <div class="flex items-center gap-3 flex-1">
      <div :class="[
        'w-1 h-10 rounded-full',
        transaction.type === 'income' ? 'bg-emerald-500' : 'bg-rose-500'
      ]"></div>
      <div class="flex-1">
        <p class="text-white font-medium">{{ transaction.description }}</p>
        <p class="text-white/40 text-xs">{{ transaction.category }} • {{ transaction.date }}</p>
      </div>
    </div>
    
    <div class="flex items-center gap-3">
      <p :class="[
        'font-semibold',
        transaction.type === 'income' ? 'text-emerald-400' : 'text-rose-400'
      ]">
        {{ transaction.type === 'income' ? '+' : '-' }}${{ Math.abs(transaction.amount).toLocaleString() }}
      </p>
      
      <button
        @click="handleDelete"
        class="opacity-0 group-hover:opacity-100 text-white/40 hover:text-rose-400 transition"
      >
        ✕
      </button>
    </div>
  </div>
</template>

<script setup>
import { useTransactionStore } from '../stores/transactionStore';

const props = defineProps(['transaction']);
const store = useTransactionStore();

const handleDelete = () => {
  if (confirm('Delete this transaction?')) {
    store.deleteTransaction(props.transaction.id);
  }
};
</script>