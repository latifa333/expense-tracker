<template>
  <div class="bg-white/5 rounded-2xl p-5 border border-white/10">
    <h3 class="text-white font-semibold text-lg mb-4">Add Transaction</h3>
    
    <form @submit.prevent="handleSubmit">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label class="text-white/50 text-sm block mb-1">Description</label>
          <input
            v-model="form.description"
            type="text"
            required
            class="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/20 focus:border-teal-500/50 focus:outline-none transition"
            placeholder="Groceries, Salary..."
          />
        </div>

        <div>
          <label class="text-white/50 text-sm block mb-1">Amount ($)</label>
          <input
            v-model.number="form.amount"
            type="number"
            required
            class="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/20 focus:border-teal-500/50 focus:outline-none transition"
            placeholder="0.00"
          />
        </div>

        <select
  v-model="form.category"
  required
  class="w-full px-4 py-2 bg-neutral-800 border border-white/10 rounded-xl text-white focus:border-teal-500/50 focus:outline-none transition"
>
  <option value="" disabled class="bg-neutral-900 text-white">Select category</option>
  <option v-for="cat in categories" :key="cat" :value="cat" class="bg-neutral-900 text-white">{{ cat }}</option>
  <option value="Other" class="bg-neutral-900 text-white">Other</option>
</select>

        <div>
          <label class="text-white/50 text-sm block mb-1">Date</label>
          <input
            v-model="form.date"
            type="date"
            required
            class="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:border-teal-500/50 focus:outline-none transition"
          />
        </div>

        <div class="md:col-span-2">
          <div class="flex gap-3">
            <button
              type="button"
              @click="setType('expense')"
              :class="[
                'flex-1 py-2 rounded-xl font-medium transition',
                form.type === 'expense' 
                  ? 'bg-rose-500 text-white' 
                  : 'bg-white/5 text-white/60 hover:bg-white/10'
              ]"
            >
              Expense
            </button>
            <button
              type="button"
              @click="setType('income')"
              :class="[
                'flex-1 py-2 rounded-xl font-medium transition',
                form.type === 'income' 
                  ? 'bg-emerald-500 text-white' 
                  : 'bg-white/5 text-white/60 hover:bg-white/10'
              ]"
            >
              Income
            </button>
          </div>
        </div>
      </div>

      <button
        type="submit"
        class="w-full mt-4 py-2 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-xl text-white font-medium hover:scale-[1.02] transition-transform"
      >
        Add Transaction
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { useTransactionStore } from '../stores/transactionStore';

const store = useTransactionStore();

const categories = [
  'Food', 'Transport', 'Shopping', 'Entertainment', 'Bills', 'Salary', 'Freelance', 'Gift'
];

const form = reactive({
  description: '',
  amount: 0,
  category: '',
  date: new Date().toISOString().split('T')[0],
  type: 'expense',
});

const setType = (type) => {
  form.type = type;
};

const handleSubmit = () => {
  if (form.amount <= 0) return;
  
  store.addTransaction({
    description: form.description,
    amount: form.type === 'expense' ? -Math.abs(form.amount) : Math.abs(form.amount),
    category: form.category,
    date: form.date,
    type: form.type,
  });

  form.description = '';
  form.amount = 0;
  form.category = '';
  form.type = 'expense';
};
</script>