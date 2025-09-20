<template>
    <div>
      <section class="mb-10">
        <h2 class="text-3xl font-bold mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-gray-800 to-black drop-shadow-lg">
  Sales Management
</h2>


        <SalesForm @sale-added="fetchSales" />
        <SalesList ref="salesList" />
      </section>
      <section class="mb-10">
        <h2 class="text-3xl font-bold mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-gray-800 to-black drop-shadow-lg">Product Management</h2>
        <ProductForm @product-added="fetchProducts" />
        <ProductList ref="productList" />
      </section>
      <section class="mb-10">
        <h2 class="text-3xl font-bold mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-gray-800 to-black drop-shadow-lg">Sales Analysis</h2>
        <SalesAnalysis />
      </section>
      <section class="mb-10">
        <h2 class="text-3xl font-bold mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-gray-800 to-black drop-shadow-lg">Product Analysis</h2>
        <ProductAnalysis />
      </section>
    </div>
  </template>
  
  <script>
  import SalesForm from '../components/SalesForm.vue';
  import SalesList from '../components/SalesList.vue';
  import ProductForm from '../components/ProductForm.vue';
  import ProductList from '../components/ProductList.vue';
  import SalesAnalysis from '../components/SalesAnalysis.vue';
  import ProductAnalysis from '../components/ProductAnalysis.vue';
  
  export default {
    components: {
      SalesForm,
      SalesList,
      ProductForm,
      ProductList,
      SalesAnalysis,
      ProductAnalysis,
    },
    methods: {
      fetchSales() {
        this.$refs.salesList.fetchSales(); // Refresh sales list
      },
      fetchProducts() {
        this.$refs.productList.fetchProducts(); // Refresh product list
      },
    },
  };
  </script>
  
  <style scoped>
  /* Add styles specific to this component */
  </style>
  