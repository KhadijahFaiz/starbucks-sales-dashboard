<template>
    <div>
      <h3 class="text-xl font-bold mb-4">Location Insights Chart</h3>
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
        insights: [],
      };
    },
    computed: {
      chartData() {
        return {
          labels: this.insights.map(insight => insight._id),
          datasets: [
            {
              label: 'Total Sales',
              backgroundColor: '#42A5F5',
              data: this.insights.map(insight => insight.totalSales),
            },
            {
              label: 'Total Transactions',
              backgroundColor: '#66BB6A',
              data: this.insights.map(insight => insight.totalTransactions),
            },
          ],
        };
      },
    },
    created() {
      this.fetchLocationInsights();
    },
    methods: {
      async fetchLocationInsights() {
        try {
          const response = await fetch('http://localhost:5000/api/location-insights');
          this.insights = await response.json();
        } catch (error) {
          console.error('Error fetching location insights:', error);
        }
      },
    },
  };
  </script>
  
  <style scoped>
  /* Add any additional styles you need here */
  </style>
  