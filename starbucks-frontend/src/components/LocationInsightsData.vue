<template>
    <div>
      <h3 class="text-xl font-bold mb-4">Location Insights Table</h3>
      <table class="min-w-full bg-white border border-gray-300">
        <thead>
          <tr>
            <th class="border-b-2 border-gray-300 px-4 py-2 text-left">Location</th>
            <th class="border-b-2 border-gray-300 px-4 py-2 text-left">Total Sales</th>
            <th class="border-b-2 border-gray-300 px-4 py-2 text-left">Total Transactions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="insight in insights" :key="insight._id">
            <td class="border-b border-gray-200 px-4 py-2">{{ insight._id }}</td>
            <td class="border-b border-gray-200 px-4 py-2">{{ insight.totalSales }}</td>
            <td class="border-b border-gray-200 px-4 py-2">{{ insight.totalTransactions }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        insights: [],
      };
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
  