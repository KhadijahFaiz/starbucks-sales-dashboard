<template>
    <div class="container mx-auto p-6">
        <h2 class="sales-heading">Customer Management</h2>

        <!-- Alert Messages -->
        <div v-if="message" :class="['p-4 mb-4 rounded', messageType === 'error' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700']">
            {{ message }}
        </div>

        <!-- Customer Form -->
        <div class="bg-white shadow-md rounded-lg p-6 mb-6">
            <h3 class="text-2xl font-semibold mb-4">{{ isEditing ? 'Edit Customer' : 'Add Customer' }}</h3>
            <form @submit.prevent="handleSubmit" class="grid gap-4">
                <div class="grid grid-cols-2 gap-4">
                    <input 
                        v-model="customerForm.name" 
                        type="text" 
                        placeholder="Name" 
                        required 
                        class="border p-2 rounded focus:outline-none focus:border-blue-500"
                    />
                    <input 
                        v-model="customerForm.email" 
                        type="email" 
                        placeholder="Email" 
                        required 
                        class="border p-2 rounded focus:outline-none focus:border-blue-500"
                    />
                </div>
                <input 
                    v-model="customerForm.phone" 
                    type="text" 
                    placeholder="Phone" 
                    required 
                    class="border p-2 rounded focus:outline-none focus:border-blue-500"
                />
                <input 
                    v-model="customerForm.address.street" 
                    type="text" 
                    placeholder="Street Address" 
                    required 
                    class="border p-2 rounded focus:outline-none focus:border-blue-500"
                />
                <div class="grid grid-cols-3 gap-4">
                    <input 
                        v-model="customerForm.address.city" 
                        type="text" 
                        placeholder="City" 
                        required 
                        class="border p-2 rounded focus:outline-none focus:border-blue-500"
                    />
                    <input 
                        v-model="customerForm.address.state" 
                        type="text" 
                        placeholder="State" 
                        required 
                        class="border p-2 rounded focus:outline-none focus:border-blue-500"
                    />
                    <input 
                        v-model="customerForm.address.zip_code" 
                        type="text" 
                        placeholder="ZIP Code" 
                        required 
                        class="border p-2 rounded focus:outline-none focus:border-blue-500"
                    />
                </div>
                <div class="flex gap-2">
                    <button 
                        type="submit" 
                        class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
                    >
                        {{ isEditing ? 'Update Customer' : 'Add Customer' }}
                    </button>
                    <button 
                        v-if="isEditing" 
                        type="button" 
                        @click="cancelEdit" 
                        class="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors"
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>

        <!-- Customers Table -->
        <div class="bg-white shadow-md rounded-lg p-6">
            <h3 class="text-2xl font-semibold mb-4">Customer List</h3>
            <div class="overflow-x-auto">
                <table class="min-w-full divide-y divide-gray-200">
                    <thead>
                        <tr>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Address</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-200">
                        <tr v-for="customer in customers" :key="customer._id">
                            <td class="px-6 py-4 whitespace-nowrap">{{ customer.name }}</td>
                            <td class="px-6 py-4 whitespace-nowrap">{{ customer.email }}</td>
                            <td class="px-6 py-4 whitespace-nowrap">{{ customer.phone }}</td>
                            <td class="px-6 py-4 whitespace-nowrap">
                                {{ customer.address.street }}, {{ customer.address.city }}, 
                                {{ customer.address.state }} {{ customer.address.zip_code }}
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap">
                                <button 
                                    @click="editCustomer(customer)" 
                                    class="text-yellow-600 hover:text-yellow-900 mr-2"
                                >
                                    Edit
                                </button>
                                <button 
                                    @click="deleteCustomer(customer._id)" 
                                    class="text-red-600 hover:text-red-900"
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</template>

<script>
import axios from 'axios';

export default {
    name: 'CustomerManagement',
    data() {
        return {
            customers: [],
            customerForm: {
                name: '',
                email: '',
                phone: '',
                address: {
                    street: '',
                    city: '',
                    state: '',
                    zip_code: ''
                }
            },
            isEditing: false,
            currentCustomerId: null,
            message: '',
            messageType: ''
        }
    },
    methods: {
        async fetchCustomers() {
            try {
                const response = await axios.get('http://localhost:5000/api/customers');
                this.customers = response.data;
            } catch (error) {
                this.showMessage('Error fetching customers', 'error');
            }
        },
        async handleSubmit() {
            try {
                if (this.isEditing) {
                    await axios.put(`http://localhost:5000/api/customers/${this.currentCustomerId}`, this.customerForm);
                    this.showMessage('Customer updated successfully', 'success');
                } else {
                    await axios.post('http://localhost:5000/api/customers', this.customerForm);
                    this.showMessage('Customer added successfully', 'success');
                }
                this.resetForm();
                await this.fetchCustomers();
            } catch (error) {
                this.showMessage(error.response?.data?.message || 'An error occurred', 'error');
            }
        },
        editCustomer(customer) {
            this.isEditing = true;
            this.currentCustomerId = customer._id;
            this.customerForm = {
                name: customer.name,
                email: customer.email,
                phone: customer.phone,
                address: { ...customer.address }
            };
        },
        async deleteCustomer(id) {
            if (confirm('Are you sure you want to delete this customer?')) {
                try {
                    await axios.delete(`http://localhost:5000/api/customers/${id}`);
                    this.showMessage('Customer deleted successfully', 'success');
                    await this.fetchCustomers();
                } catch (error) {
                    this.showMessage('Error deleting customer', 'error');
                }
            }
        },
        cancelEdit() {
            this.resetForm();
        },
        resetForm() {
            this.customerForm = {
                name: '',
                email: '',
                phone: '',
                address: {
                    street: '',
                    city: '',
                    state: '',
                    zip_code: ''
                }
            };
            this.isEditing = false;
            this.currentCustomerId = null;
        },
        showMessage(message, type) {
            this.message = message;
            this.messageType = type;
            setTimeout(() => {
                this.message = '';
                this.messageType = '';
            }, 3000);
        }
    },
    mounted() {
        this.fetchCustomers();
    }
}
</script>
<style scoped>
.container {
    background-color: #f9fafb; /* Tailwind's gray-50 */
}
.sales-heading {
    font-size: 2.5rem;
    font-weight: bold;
    color: #2c3e50;
    text-align: center;
    margin-top: 20px;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
    letter-spacing: 1.5px;
    border-bottom: 3px solid #3498db;
    padding-bottom: 10px;
}
</style>
