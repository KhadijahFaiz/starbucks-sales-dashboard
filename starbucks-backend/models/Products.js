// models/Product.js
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    product_id: { type: String, required: true, unique: true }, // Unique identifier for the product
    name: { type: String, required: true }, // Name of the product
    category: { type: String, required: true }, // Category of the product
    base_price: { type: Number, required: true }, // Base price of the product
    price_changes: [
        {
            date: { type: Date, default: Date.now }, // Date of price change (default to current date)
            old_price: { type: Number, required: true }, // Old price before change
            new_price: { type: Number, required: true } // New price after change
        }
    ],
    stock_quantity: { type: Number, required: true },  // Ensure this is defined// Current stock quantity
});

// You can also add instance methods, e.g., to apply stock changes
productSchema.methods.updateStock = function (quantityChange) {
    this.stock_quantity += quantityChange;
    return this.save();
};

const Product = mongoose.model('Product', productSchema);
module.exports = Product;
