<template>
    <div>
      <h2>Add Sales Data</h2>
      <form @submit.prevent="submitData">
        <input v-model="salesData.product" placeholder="Product Name" required />
        <input v-model="salesData.amount" type="number" placeholder="Amount" required />
        <button type="submit">Add Data</button>
      </form>
    </div>
  </template>
  
  <script>
  import axios from 'axios';
  
  export default {
    data() {
      return {
        salesData: {
          product: '',
          amount: null
        }
      };
    },
    methods: {
      async submitData() {
        try {
          await axios.post('http://localhost:5000/api/sales', this.salesData);
          alert('Data added successfully');
          this.salesData = { product: '', amount: null }; // Reset form
        } catch (error) {
          console.error('Error adding data:', error);
          alert('Failed to add data');
        }
      }
    }
  };
  </script>
  