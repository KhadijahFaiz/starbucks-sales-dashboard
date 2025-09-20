<template>
    <div>
      <h1>Customer List</h1>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="customer in customers" :key="customer.customer_id">
            <td>{{ customer.customer_id }}</td>
            <td>{{ customer.name }}</td>
            <td>{{ customer.email }}</td>
            <td>{{ customer.phone }}</td>
            <td>
              <button @click="editCustomer(customer.customer_id)">Edit</button>
              <button @click="deleteCustomer(customer.customer_id)">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
      <button @click="addCustomer">Add Customer</button>
    </div>
  </template>
  
  <script>
  import axios from 'axios';
  
  export default {
    data() {
      return {
        customers: [],
      };
    },
    created() {
      this.fetchCustomers();
    },
    methods: {
      async fetchCustomers() {
        try {
          const response = await axios.get('http://localhost:5000/api/customers');
          this.customers = response.data;
        } catch (error) {
          console.error('Error fetching customers:', error);
        }
      },
      async deleteCustomer(customer_id) {
        try {
          await axios.delete(`http://localhost:5000/api/customers/${customer_id}`);
          this.fetchCustomers(); // Refresh the customer list
        } catch (error) {
          console.error('Error deleting customer:', error);
        }
      },
     editCustomer(customer_id) {
  // Example of using customer_id to navigate to an edit page
  this.$router.push({ name: 'EditCustomer', params: { id: customer_id } });
},

      addCustomer() {
        // Navigate to add customer page or open a modal to add
      },
    },
  };
  </script>
  