<template>
  <div class="flex flex-wrap gap-2">
    <button
      @click="store.setSelectedCategory(null)"
      :class="[
        'px-3 py-1.5 rounded-full text-sm font-medium transition-all',
        store.selectedCategory === null
          ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-white'
          : 'bg-neutral-800 text-white/70 hover:bg-neutral-700 border border-white/10'
      ]"
    >
      All Categories
    </button>
    <button
      v-for="cat in store.categories"
      :key="cat"
      @click="store.setSelectedCategory(cat)"
      :class="[
        'px-3 py-1.5 rounded-full text-sm font-medium transition-all',
        store.selectedCategory === cat
          ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-white'
          : 'bg-neutral-800 text-white/70 hover:bg-neutral-700 border border-white/10'
      ]"
    >
      {{ cat }}
    </button>
  </div>
</template>

<script setup>
import { useTransactionStore } from '../stores/transactionStore';

const store = useTransactionStore();
</script>