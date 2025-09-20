<template>
    <div>
      <h3 class="text-xl font-bold mb-4">Location Performance Table</h3>
      <table class="min-w-full bg-white border border-gray-300">
        <thead>
          <tr>
            <th class="border-b-2 border-gray-300 px-4 py-2 text-left">Location</th>
            <th class="border-b-2 border-gray-300 px-4 py-2 text-left">Total Revenue</th>
            <th class="border-b-2 border-gray-300 px-4 py-2 text-left">Total Quantity Sold</th>
            <th class="border-b-2 border-gray-300 px-4 py-2 text-left">Number of Transactions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="performance in performances" :key="performance._id">
            <td class="border-b border-gray-200 px-4 py-2">{{ performance._id }}</td>
            <td class="border-b border-gray-200 px-4 py-2">{{ performance.totalRevenue }}</td>
            <td class="border-b border-gray-200 px-4 py-2">{{ performance.totalQuantitySold }}</td>
            <td class="border-b border-gray-200 px-4 py-2">{{ performance.numberOfTransactions }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        performances: [],
      };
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
  