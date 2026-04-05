<template>
  <div class="bg-white/5 rounded-2xl p-5 border border-white/10">
    <h3 class="text-white font-semibold mb-4">Monthly Summary</h3>
    <canvas ref="chartCanvas"></canvas>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import { Chart, registerables } from 'chart.js';
import { useTransactionStore } from '../stores/transactionStore';

Chart.register(...registerables);

const store = useTransactionStore();
const chartCanvas = ref(null);
let chartInstance = null;

const createChart = () => {
  if (!chartCanvas.value) return;
  
  if (chartInstance) {
    chartInstance.destroy();
  }

  const { months, incomeData, expenseData } = store.monthlyData;

  chartInstance = new Chart(chartCanvas.value, {
    type: 'bar',
    data: {
      labels: months,
      datasets: [
        {
          label: 'Income',
          data: incomeData,
          backgroundColor: 'rgba(16, 185, 129, 0.7)',
          borderRadius: 8,
        },
        {
          label: 'Expenses',
          data: expenseData,
          backgroundColor: 'rgba(244, 63, 94, 0.7)',
          borderRadius: 8,
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          labels: {
            color: 'rgba(255,255,255,0.7)',
          }
        }
      },
      scales: {
        y: {
          ticks: {
            color: 'rgba(255,255,255,0.5)',
          },
          grid: {
            color: 'rgba(255,255,255,0.05)',
          }
        },
        x: {
          ticks: {
            color: 'rgba(255,255,255,0.5)',
          },
          grid: {
            display: false,
          }
        }
      }
    }
  });
};

onMounted(() => {
  createChart();
});

watch(() => store.transactions, () => {
  createChart();
}, { deep: true });
</script>