<template>
    <div class="p-4">
      <h3 class="text-xl font-semibold mb-4">Product Performance</h3>
      <canvas id="productPerformanceChart"></canvas>
    </div>
  </template>
  
  <script>
  import { onMounted } from 'vue';
  import axios from 'axios';
  import Chart from 'chart.js/auto';
  
  export default {
    setup() {
      const fetchProductPerformance = async () => {
        const response = await axios.get('http://localhost:5000/api/analytics/product-performance');
        return response.data;
      };
  
      const createProductPerformanceChart = async () => {
        const data = await fetchProductPerformance();
        const labels = data.map(item => item._id);
        const totalRevenue = data.map(item => item.totalRevenue);
  
        new Chart(document.getElementById('productPerformanceChart'), {
          type: 'bar',
          data: {
            labels,
            datasets: [{
              label: 'Total Revenue ($)',
              data: totalRevenue,
              backgroundColor: 'rgba(255, 159, 64, 0.2)',
              borderColor: 'rgba(255, 159, 64, 1)',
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
        createProductPerformanceChart();
      });
  
      return {};
    }
  };
  </script>
  
  <style scoped>
  /* Additional styles for Product Analysis can go here */
  </style>
  