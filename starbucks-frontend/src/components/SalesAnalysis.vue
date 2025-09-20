<template>
    <div class="p-4">
      <h3 class="text-xl font-semibold mb-4">Total Sales Over Time</h3>
      <canvas id="totalSalesChart"></canvas>
  
      
    </div>
  </template>
  
  <script>
  import { onMounted } from 'vue';
  import axios from 'axios';
  import Chart from 'chart.js/auto';
  
  export default {
    setup() {
      const fetchTotalSales = async () => {
        const response = await axios.get('http://localhost:5000/api/analytics/sales-over-time');
        return response.data;
      };
  
    
  
      const createTotalSalesChart = async () => {
        const data = await fetchTotalSales();
        const labels = data.map(item => item._id);
        const totalSales = data.map(item => item.totalSales);
  
        new Chart(document.getElementById('totalSalesChart'), {
          type: 'line',
          data: {
            labels,
            datasets: [{
              label: 'Total Sales ($)',
              data: totalSales,
              borderColor: 'rgba(75, 192, 192, 1)',
              backgroundColor: 'rgba(75, 192, 192, 0.2)',
              borderWidth: 2,
            }]
          },
          options: {
            responsive: true,
            plugins: {
              legend: {
                display: true,
              }
            }
          }
        });
      };
  
     
  
      onMounted(() => {
        createTotalSalesChart();
      
      });
  
      return {};
    }
  };
  </script>
  
  <style scoped>
  /* Additional styles for Sales Analysis can go here */
  </style>
  