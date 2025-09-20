const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Sales = require('./models/Sales'); // Ensure this path is correct
const Products = require('./models/Products'); 
const customerRoutes = require('./routes/customers'); // Import the customer routes

 // Corrected casing
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log('MongoDB connection error:', err));

// Basic route
app.get('/', (req, res) => {
    res.send('Welcome to the Starbucks API');
});

// Sales CRUD routes
app.get('/api/sales', async (req, res) => {
    console.log('Fetching all sales...');
    try {
        const sales = await Sales.find();
        res.json(sales);
    } catch (err) {
        console.error(err);
        res.status(500).send({ message: 'Error fetching sales' });
    }
});

app.post('/api/sales', async (req, res) => {
    console.log('Creating new sale...');
    try {
        const newSale = new Sales(req.body);
        await newSale.save();
        res.status(201).json(newSale);
    } catch (err) {
        console.error(err);
        res.status(400).send({ message: 'Error creating sale' });
    }
});

app.put('/api/sales/:transaction_id', async (req, res) => {
    console.log('Updating sale with ID:', req.params.transaction_id); // Corrected
    try {
        const updatedSale = await Sales.findByIdAndUpdate(req.params.transaction_id, req.body, { new: true });
        if (!updatedSale) {
            return res.status(404).send({ message: 'Sale not found' });
        }
        res.json(updatedSale);
    } catch (err) {
        console.error(err);
        res.status(400).send({ message: 'Error updating sale' });
    }
});


app.delete('/api/sales/:transaction_id', async (req, res) => {
    console.log('Deleting sale with ID:', req.params.transaction_id); // Corrected
    try {
        const deletedSale = await Sales.findByIdAndDelete(req.params.transaction_id);
        if (!deletedSale) {
            return res.status(404).send({ message: 'Sale not found' });
        }
        res.status(204).send(); // No content to send back
    } catch (err) {
        console.error(err);
        res.status(400).send({ message: 'Error deleting sale' });
    }
});


// Products CRUD routes
app.get('/api/products', async (req, res) => {
    console.log('Fetching all products...');
    try {
        const products = await Products.find();
        res.json(products);
    } catch (err) {
        console.error(err);
        res.status(500).send({ message: 'Error fetching products' });
    }
});

app.post('/api/products', async (req, res) => {
    console.log('Creating new product...');
    try {
      const newProduct = new Products(req.body);
      await newProduct.save();
      res.status(201).json(newProduct);
    } catch (err) {
      console.error(err);
      res.status(400).send({ message: 'Error creating product' });
    }
  });
  
  app.put('/api/products/:product_id', async (req, res) => {
    console.log('Updating product with ID:', req.params.product_id);
    try {
      const updatedProduct = await Products.findOneAndUpdate(
        { product_id: req.params.product_id },
        req.body,
        { new: true }
      );
      res.json(updatedProduct);
    } catch (err) {
      console.error(err);
      res.status(400).send({ message: 'Error updating product' });
    }
  });
  
  app.delete('/api/products/:product_id', async (req, res) => {
    console.log('Deleting product with ID:', req.params.product_id);
    try {
      await Products.findOneAndDelete({ product_id: req.params.product_id });
      res.status(204).send();
    } catch (err) {
      console.error(err);
      res.status(400).send({ message: 'Error deleting product' });
    }
  });

// Sales analytics route - Total sales over time
app.get('/api/analytics/sales-over-time', async (req, res) => {
    console.log('Fetching sales analytics over time...');
    try {
        const salesData = await Sales.aggregate([
            {
                $group: {
                    _id: { $dateToString: { format: "%Y-%m-%d", date: "$transaction_date" } },
                    totalSales: { $sum: "$total_price" }
                }
            },
            { $sort: { _id: 1 } } // Sort by date in ascending order
        ]);
        res.json(salesData);
    } catch (err) {
        console.error(err);
        res.status(500).send({ message: 'Error fetching sales analytics over time' });
    }
});

// Product performance route
app.get('/api/analytics/product-performance', async (req, res) => {
    console.log('Fetching product performance...');
    try {
        const productData = await Sales.aggregate([
            {
                $group: {
                    _id: "$product_id",
                    totalSold: { $sum: "$quantity" },
                    totalRevenue: { $sum: "$total_price" }
                }
            },
            {
                $lookup: {
                    from: "products", // Collection name in MongoDB
                    localField: "_id",
                    foreignField: "product_id",
                    as: "productInfo"
                }
            },
            { $unwind: "$productInfo" },
            {
                $project: {
                    product_id: "$_id",
                    totalSold: 1,
                    totalRevenue: 1,
                    productName: "$productInfo.name"
                }
            }
        ]);
        res.json(productData);
    } catch (err) {
        console.error(err);
        res.status(500).send({ message: 'Error fetching product performance' });
    }
});

// Location insights route
// Location insights route
app.get('/api/location-insights', async (req, res) => {
    console.log('Fetching location insights...');
    try {
      const locationInsights = await Sales.aggregate([
        {
          $group: {
            _id: "$location",
            totalSales: { $sum: "$total_price" },
            totalTransactions: { $sum: 1 },
          },
        },
        { $sort: { totalSales: -1 } },
      ]);
      res.json(locationInsights);
    } catch (err) {
      console.error('Error fetching location insights:', err);
      res.status(500).send({ message: 'Error fetching location insights' });
    }
  });
  
  // Location performance route
  app.get('/api/location-performance', async (req, res) => {
    console.log('Fetching location performance...');
    try {
      const locationPerformance = await Sales.aggregate([
        {
          $group: {
            _id: "$location",
            totalRevenue: { $sum: "$total_price" },
            totalQuantitySold: { $sum: "$quantity" },
            numberOfTransactions: { $sum: 1 },
          },
        },
        { $sort: { totalRevenue: -1 } },
      ]);
      res.json(locationPerformance);
    } catch (error) {
      console.error('Error fetching location performance:', error);
      res.status(500).json({ message: 'Error fetching location performance', error });
    }
  });
// Test route for debugging
app.get('/api/sales/test', (req, res) => {
    res.json({ message: 'Test route is working!' });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send({ message: 'Something went wrong!' });
});

// Customer CRUD routes
// Routes
app.use('/api', customerRoutes);

//Other existing routes...

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
