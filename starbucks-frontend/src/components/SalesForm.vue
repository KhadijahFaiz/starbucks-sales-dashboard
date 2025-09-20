<template>
    <div class="max-w-lg mx-auto mt-10 p-5 bg-white shadow-lg rounded-lg">
        <h2 class="text-2xl font-bold mb-4">{{ editing ? "Edit Sale" : "Add Sale" }}</h2>
        <form @submit.prevent="editing ? updateSale() : addSale()">
            <!-- Sale Form Fields -->
            <div class="mb-4">
                <label for="transaction_id" class="block text-gray-700">Transaction ID</label>
                <input
                    v-model="sale.transaction_id"
                    id="transaction_id"
                    type="text"
                    placeholder="Transaction ID"
                    required
                    class="mt-1 block w-full border border-gray-300 rounded-md p-2"
                />
            </div>
            <div class="mb-4">
                <label for="product_id" class="block text-gray-700">Product ID</label>
                <input
                    v-model="sale.product_id"
                    id="product_id"
                    type="text"
                    placeholder="Product ID"
                    required
                    class="mt-1 block w-full border border-gray-300 rounded-md p-2"
                />
            </div>
            <div class="mb-4">
                <label for="customer_id" class="block text-gray-700">Customer ID</label>
                <input
                    v-model="sale.customer_id"
                    id="customer_id"
                    type="text"
                    placeholder="Customer ID"
                    required
                    class="mt-1 block w-full border border-gray-300 rounded-md p-2"
                />
            </div>
            <div class="mb-4">
                <label for="quantity" class="block text-gray-700">Quantity</label>
                <input
                    v-model="sale.quantity"
                    id="quantity"
                    type="number"
                    placeholder="Quantity"
                    required
                    min="1"
                    class="mt-1 block w-full border border-gray-300 rounded-md p-2"
                />
            </div>
            <div class="mb-4">
                <label for="price_per_unit_dollar" class="block text-gray-700">Price Per Unit ($)</label>
                <input
                    v-model="sale.price_per_unit_dollar"
                    id="price_per_unit_dollar"
                    type="number"
                    placeholder="Price Per Unit"
                    required
                    min="0"
                    class="mt-1 block w-full border border-gray-300 rounded-md p-2"
                />
            </div>
            <div class="mb-4">
                <label for="payment_method" class="block text-gray-700">Payment Method</label>
                <select
                    v-model="sale.payment_method"
                    id="payment_method"
                    required
                    class="mt-1 block w-full border border-gray-300 rounded-md p-2"
                >
                    <option disabled value="">Select Payment Method</option>
                    <option value="Cash">Cash</option>
                    <option value="Credit Card">Credit Card</option>
                    <option value="Mobile Payment">Mobile Payment</option>
                </select>
            </div>
            <div class="mb-4">
                <label for="location" class="block text-gray-700">Location</label>
                <input
                    v-model="sale.location"
                    id="location"
                    type="text"
                    placeholder="Location"
                    required
                    class="mt-1 block w-full border border-gray-300 rounded-md p-2"
                />
            </div>
            <button type="submit" class="w-full bg-blue-400 hover:bg-blue-700 text-white font-bold py-2 rounded">
                {{ editing ? "Update Sale" : "Add Sale" }}
            </button>
            <button v-if="editing" @click="cancelEdit" class="w-full mt-2 bg-red-500 hover:bg-red-700 text-white font-bold py-2 rounded">
                Cancel Edit
            </button>
        </form>

        
    </div>

    
 
    
</template>

<script>
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import axios from 'axios';

export default {
    setup() {
        const route = useRoute();
        const router = useRouter();
        const sale = ref({
            transaction_id: '',
            product_id: '',
            customer_id: '',
            quantity: 1,
            price_per_unit: 0,
            total_price: 0,
            payment_method: '',
            location: '',
            transaction_date: new Date().toISOString().slice(0, 10) // Set current date
        });

        const editing = ref(false);

        const init = () => {
            if (route.params.sale) {
                Object.assign(sale.value, route.params.sale); // Populate form with sale data
                editing.value = true; // Set editing mode
            }
        };

        const addSale = async () => {
            sale.value.total_price = sale.value.quantity * sale.value.price_per_unit; // Calculate total price
            try {
                await axios.post('http://localhost:5000/api/sales', sale.value);
                alert('Product added successfully!');
                router.push({ name: 'SalesList' }); // Redirect after adding
            } catch (error) {
                console.error('Error adding sale:', error);
            }
        };

        const updateSale = async () => {
            sale.value.total_price = sale.value.quantity * sale.value.price_per_unit; // Update total price
            try {
                await axios.put(`http://localhost:5000/api/sales/${sale.value.transaction_id}`, sale.value);
                router.push({ name: 'SalesList' }); // Redirect after updating
            } catch (error) {
                console.error('Error updating sale:', error);
            }
        };

        const cancelEdit = () => {
            router.push({ name: 'SalesList' });
        };

        init();

        return {
            sale,
            editing,
            addSale,
            updateSale,
            cancelEdit
        };
    }
};
</script>

<style scoped>
/* Additional styles can go here */
</style>
