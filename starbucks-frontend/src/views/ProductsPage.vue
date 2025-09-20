<template>
    <div>
        <h2 class="sales-heading">Product Management</h2>
      <ProductForm @product-added="fetchProducts" />
      <ProductList ref="productList" />
    </div>
  </template>
  
  <script>
  import ProductForm from '../components/ProductForm.vue';
  import ProductList from '../components/ProductList.vue';
  
  export default {
    components: {
      ProductForm,
      ProductList,
    },
    methods: {
      fetchProducts() {
        this.$refs.productList.fetchProducts(); // Refresh product list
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