<template>
  <div class="bg-gray-100 min-h-screen bg-cover bg-center" :style="{ backgroundImage: 'url(' + require('@/assets/background_image.jpg') + ')' }">
    <header class="bg-gray-800 bg-opacity-90 p-4 shadow-lg text-center">
      <img :src="require('@/assets/starbucks_logo.png')" alt="Starbucks Logo" class="mx-auto h-24 w-24 mb-4" />
      <h1 class="text-white text-5xl font-bold text-center text-shadow">Starbucks Corporation</h1>
    <br/>
      <p class="text-white text-xl mt-2">Welcome to Starbucks' Dashboard</p>
    </header>
    
    

    <nav class="bg-gray-600 bg-opacity-90 p-4 shadow-lg text-center" style="margin-top: 0;">
      <router-link to="/sales" class="text-white font-bold mx-4 transition duration-300 hover:underline">Sales</router-link>
      <router-link to="/products" class="text-white font-bold mx-4 transition duration-300 hover:underline">Products</router-link>
      <router-link to="/sales-analysis" class="text-white font-bold mx-4 transition duration-300 hover:underline">Sales Analysis</router-link>
      <router-link to="/product-analysis" class="text-white font-bold mx-4 transition duration-300 hover:underline">Product Analysis</router-link>
      <router-link to="/customer-details" class="text-white font-bold mx-4 transition duration-300 hover:underline">Customer Details</router-link>
      <router-link to="/location-insights" class="text-white font-bold mx-4 transition duration-300 hover:underline">Location Insights</router-link>
    </nav>
    
    <main class="p-4">
      <div class="max-w-7xl mx-auto bg-white rounded-lg shadow-md p-6">
        <router-view /> <!-- This will switch between the pages -->
      </div>
    </main>
  </div>
</template>

<script>
export default {
  name: 'App',
};
</script>

<style scoped>
nav {
  margin-top: 0; /* Ensure no top margin */
}

nav a {
  font-size: 1.2rem;
  text-decoration: none;
}

.text-shadow {
  text-shadow: 4px 4px 4px rgba(0, 0, 0, 0.5);
}

p {
  font-size: 1.25rem;
}

/* Styling for the logo */
img {
  max-height: 6rem; /* Controls the size of the logo */
  display: block;
  margin: 0 auto;
}

/* Additional styling can go here */
</style>
