<template> 
    <div class="max-w-7xl mx-auto mt-10 p-5 bg-white shadow-lg rounded-lg">
        <h2 class="text-2xl font-bold mb-4">Sales List</h2>
        <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-100">
                <tr>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Transaction ID</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product ID</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer ID</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price Per Unit</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Price</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payment Method</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Transaction Date</th>
                    
                </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
                <tr v-for="sale in sales" :key="sale.transaction_id">
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ sale.transaction_id }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ sale.product_id }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ sale.customer_id }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ sale.quantity }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ sale.price_per_unit_dollar }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ sale.total_price }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ sale.payment_method }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ sale.location }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ new Date(sale.transaction_date).toLocaleString() }}</td>
                    
                </tr>
            </tbody>
        </table>
    </div>
</template>

<script>
import axios from 'axios';
import { useRouter } from 'vue-router'; // Import useRouter to navigate

export default {
    data() {
        return {
            sales: []
        };
    },
    created() {
        this.fetchSales();
    },
    methods: {
        async fetchSales() {
            try {
                const response = await axios.get('http://localhost:5000/api/sales');
                this.sales = response.data;
            } catch (error) {
                console.error('Error fetching sales:', error);
            }
        },
        async deleteSale(transaction_id) {
            try {
                await axios.delete(`http://localhost:5000/api/sales/${transaction_id}`);
                this.fetchSales(); // Refresh the list after deletion
            } catch (error) {
                console.error('Error deleting sale:', error);
            }
        },
        confirmDelete(transaction_id) {
            if (confirm('Are you sure you want to delete this sale?')) {
                this.deleteSale(transaction_id);
            }
        },
        editSale(sale) {
            const router = useRouter();
            router.push({ name: 'SalesForm', params: { sale: sale } }); // Navigate to SalesForm with sale data
        }
    }
};
</script>

<style scoped>
/* Additional styles can go here */
</style>
