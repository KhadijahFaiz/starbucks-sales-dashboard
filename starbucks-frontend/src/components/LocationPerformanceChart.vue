<template>
    <div>
      <h3 class="text-xl font-bold mb-4">Location Performance Chart</h3>
      <bar-chart :chart-data="chartData" />
    </div>
  </template>
  
  <script>
  import { Bar } from 'vue-chartjs';
  import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from 'chart.js';
  
  ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);
  
  export default {
    components: {
      BarChart: Bar,
    },
    data() {
      return {
        performances: [],
      };
    },
    computed: {
      chartData() {
        return {
          labels: this.performances.map(performance => performance._id),
          datasets: [
            {
              label: 'Total Revenue',
              backgroundColor: '#42A5F5',
              data: this.performances.map(performance => performance.totalRevenue),
            },
            {
              label: 'Total Quantity Sold',
              backgroundColor: '#66BB6A',
              data: this.performances.map(performance => performance.totalQuantitySold),
            },
            {
              label: 'Number of Transactions',
              backgroundColor: '#FFA726',
              data: this.performances.map(performance => performance.numberOfTransactions),
            },
          ],
        };
      },
    },
    created() {
      this.fetchLocationPerformance();
    },
    methods: {
      async fetchLocationPerformance() {
        try {
          const response = await fetch('http://localhost:5000/api/location-performance');
          this.performances = await response.json();
        } catch (error) {
          console.error('Error fetching location performance:', error);
        }
      },
    },
  };
  </script>
  
  <style scoped>
  /* Add any additional styles you need here */
  </style>
  