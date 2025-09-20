<template>
  <div class="max-w-lg mx-auto mt-10 p-5 bg-white shadow-lg rounded-lg">
    <h2 class="text-2xl font-bold mb-4">Manage Products</h2>
    <form @submit.prevent="saveProduct">
      <div class="mb-4">
        <label for="product_id" class="block text-gray-700">Product ID</label>
        <input
          v-model="product.product_id"
          id="product_id"
          type="text"
          placeholder="Product ID"
          required
          class="mt-1 block w-full border border-gray-300 rounded-md p-2"
        />
      </div>
      <div class="mb-4">
        <label for="name" class="block text-gray-700">Name</label>
        <input
          v-model="product.name"
          id="name"
          type="text"
          placeholder="Product Name"
          required
          class="mt-1 block w-full border border-gray-300 rounded-md p-2"
        />
      </div>
      <div class="mb-4">
        <label for="category" class="block text-gray-700">Category</label>
        <input
          v-model="product.category"
          id="category"
          type="text"
          placeholder="Category"
          required
          class="mt-1 block w-full border border-gray-300 rounded-md p-2"
        />
      </div>
      <div class="mb-4">
        <label for="base_price" class="block text-gray-700">Base Price</label>
        <input
          v-model="product.base_price"
          id="base_price"
          type="number"
          placeholder="Base Price"
          required
          min="0"
          class="mt-1 block w-full border border-gray-300 rounded-md p-2"
        />
      </div>
      <div class="mb-4">
    <label for="stock_quantity" class="block text-gray-700">Stock Quantity</label>
    <input
      v-model="product.stock_quantity"
      id="stock_quantity"
      type="number"
      placeholder="Stock Quantity"
      required
      min="0"
      class="mt-1 block w-full border border-gray-300 rounded-md p-2"
    />
  </div>
      <button type="submit" class="w-full bg-blue-400 hover:bg-blue-700 text-white font-bold py-2 rounded">
        {{ isEditMode ? 'Update Product' : 'Add Product' }}
      </button>
    </form>

    <!-- List of products -->
    <div v-if="products.length" class="mt-10">
      <h2 class="text-xl font-bold">Products List</h2>
      <table class="min-w-full bg-white">
        <thead>
          <tr>
            <th>Product ID</th>
            <th>Name</th>
            <th>Category</th>
            <th>Base Price</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="productItem in products" :key="productItem.product_id">
            <td>{{ productItem.product_id }}</td>
            <td>{{ productItem.name }}</td>
            <td>{{ productItem.category }}</td>
            <td>{{ productItem.base_price }}</td>
            <td>{{ productItem.stock }}</td>
            <td>
              <button @click="editProduct(productItem)" class="text-blue-500">Edit</button>
              <button @click="deleteProduct(productItem.product_id)" class="text-red-500">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      product: {
        product_id: '',
        name: '',
        category: '',
        base_price: '',
        stock_quantity: ''
      },
      products: [],
      isEditMode: false
    };
  },
  methods: {
    async fetchProducts() {
      try {
        const response = await axios.get('http://localhost:5000/api/products');
        this.products = response.data;
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    },
    async saveProduct() {
      try {
        if (this.isEditMode) {
          await this.updateProduct();
        } else {
          await this.addProduct();
        }
        this.resetForm();
        this.fetchProducts();
      } catch (error) {
        console.error('Error saving product:', error);
      }
    },
    async addProduct() {
      try {
        await axios.post('http://localhost:5000/api/products', this.product);
        alert('Product added successfully!');
      } catch (error) {
        console.error('Error adding product:', error);
        alert('Error adding product');
      }
    },
    async updateProduct() {
      try {
        await axios.put(`http://localhost:5000/api/products/${this.product.product_id}`, this.product);
        alert('Product updated successfully!');
        this.isEditMode = false;
      } catch (error) {
        console.error('Error updating product:', error);
        alert('Error updating product');
      }
    },
    async deleteProduct(product_id) {
      try {
        await axios.delete(`http://localhost:5000/api/products/${product_id}`);
        alert('Product deleted successfully!');
        this.fetchProducts();
      } catch (error) {
        console.error('Error deleting product:', error);
        alert('Error deleting product');
      }
    },
    editProduct(productItem) {
      this.product = { ...productItem };
      this.isEditMode = true;
    },
    resetForm() {
      this.product = {
        product_id: '',
        name: '',
        category: '',
        base_price: '',
        stock_quantity: ''
      };
      this.isEditMode = false;
    }
  },
  mounted() {
    this.fetchProducts();
  }
};
</script>
<style scoped>
/* Add any necessary styling */
</style>
  