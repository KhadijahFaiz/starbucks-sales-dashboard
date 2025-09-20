<template>
    <div>
      <h2>Sales Data</h2>
      <ul>
        <li v-for="(item, index) in salesData" :key="index">
          {{ item.product }}: {{ item.amount }}
        </li>
      </ul>
    </div>
  </template>
  
  <script>
  import axios from 'axios';
  
  export default {
    data() {
      return {
        salesData: []
      };
    },
    async created() {
      await this.fetchData();
    },
    methods: {
      async fetchData() {
        try {
          const response = await axios.get('http://localhost:5000/api/sales');
          this.salesData = response.data;
        } catch (error) {
          console.error('Error fetching data:', error);
        }
      }
    }
  };
  </script>
  