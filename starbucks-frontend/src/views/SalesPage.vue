<template>
    <div>
        <h2 class="sales-heading">Sales Management</h2>
      <SalesForm @sale-added="fetchSales" />
      <SalesList ref="salesList" />
    </div>
  </template>
  
  <script>
  import SalesForm from '../components/SalesForm.vue';
  import SalesList from '../components/SalesList.vue';
  
  export default {
    components: {
      SalesForm,
      SalesList,
    },
    methods: {
      fetchSales() {
        this.$refs.salesList.fetchSales(); // Refresh sales list
      },
    },
  };
  </script>
  
  <style scoped>
.sales-heading {
  font-size: 2.5rem; /* Adjusts the font size */
  font-weight: bold; /* Makes the text bold */
  color: #2c3e50; /* Darker shade for contrast */
  text-align: center; /* Centers the heading */
  margin-top: 20px; /* Adds spacing at the top */
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3); /* Adds a subtle shadow for depth */
  letter-spacing: 1.5px; /* Adds spacing between letters */
  border-bottom: 3px solid #3498db; /* Adds a bottom border for emphasis */
  padding-bottom: 10px; /* Spacing between text and border */
}
</style>