// models/Sales.js
const mongoose = require('mongoose');

const salesSchema = new mongoose.Schema({
    transaction_id: { type: String, required: true, unique: true }, // Unique transaction identifier
    product_id: { type: String, required: true }, // Product ID
    customer_id: { type: String, required: true }, // Customer ID
    quantity: { type: Number, required: true, min: 1 }, // Quantity sold
    price_per_unit_dollar: { type: Number, required: true }, // Price per unit
    total_price: { type: Number, required: true }, // Total price for the transaction
    transaction_date: { type: Date, required: true, default: Date.now }, // Transaction date
    payment_method: { type: String, required: true }, // Payment method
    location: { type: String, required: true },
    
});

const Sales = mongoose.model('Sales', salesSchema);
module.exports = Sales;
