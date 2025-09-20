<template>
    <div>
      <h2>{{ isEditing ? 'Edit Customer' : 'Add Customer' }}</h2>
      <form @submit.prevent="isEditing ? updateCustomer() : createCustomer()">
        <div>
          <label for="customer_id">Customer ID:</label>
          <input type="text" v-model="customer.customer_id" required />
        </div>
        <div>
          <label for="name">Name:</label>
          <input type="text" v-model="customer.name" required />
        </div>
        <div>
          <label for="email">Email:</label>
          <input type="email" v-model="customer.email" required />
        </div>
        <div>
          <label for="phone">Phone:</label>
          <input type="tel" v-model="customer.phone" required />
        </div>
        <div>
          <label for="address">Address:</label>
          <input type="text" v-model="customer.address" required />
        </div>
        <button type="submit">{{ isEditing ? 'Update Customer' : 'Add Customer' }}</button>
        <button type="button" @click="clearForm">Clear</button>
      </form>
  
      <h3>Customer List</h3>
      <ul>
        <li v-for="cust in customers" :key="cust.customer_id">
          {{ cust.name }} - {{ cust.email }}
          <button @click="editCustomer(cust)">Edit</button>
          <button @click="deleteCustomer(cust.customer_id)">Delete</button>
        </li>
      </ul>
    </div>
  </template>
  
  <script>
  import axios from 'axios';
  
  export default {
    data() {
      return {
        customer: {
          customer_id: '',
          name: '',
          email: '',
          phone: '',
          address: ''
        },
        customers: [],
        isEditing: false
      };
    },
    methods: {
      async fetchCustomers() {
        const response = await axios.get('http://localhost:5000/api/customers');
        this.customers = response.data;
      },
      async createCustomer() {
        await axios.post('http://localhost:5000/api/customers', this.customer);
        this.fetchCustomers();
        this.clearForm();
      },
      async updateCustomer() {
        await axios.put(`http://localhost:5000/api/customers/${this.customer.customer_id}`, this.customer);
        this.fetchCustomers();
        this.clearForm();
        this.isEditing = false;
      },
      async deleteCustomer(customer_id) {
        await axios.delete(`http://localhost:5000/api/customers/${customer_id}`);
        this.fetchCustomers();
      },
      editCustomer(customer) {
        this.customer = { ...customer };
        this.isEditing = true;
      },
      clearForm() {
        this.customer = {
          customer_id: '',
          name: '',
          email: '',
          phone: '',
          address: ''
        };
        this.isEditing = false;
      }
    },
    mounted() {
      this.fetchCustomers();
    }
  };
  </script>
  
  <style scoped>
  /* Add any styles needed */
  </style>
  