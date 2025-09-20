const express = require('express');
const router = express.Router();
const Products = require('../models/Products'); // Ensure this path is correct
const Sales = require('../models/Sales'); // Ensure this path is correct
const Customer = require('../models/Customer');
// Products API

// GET - Fetch all products
router.get('/products', async (req, res) => {
    try {
        const products = await Products.find();
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching products', error });
    }
});

// GET - Fetch a specific product by ID
router.get('/products/:id', async (req, res) => {
    try {
        const product = await Products.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching product', error });
    }
});

router.post('/products', async (req, res) => {
    try {
      const newProduct = new Products(req.body);
      await newProduct.save();
      res.status(201).json(newProduct);
    } catch (error) {
      if (error.name === 'ValidationError') {
        const validationErrors = {};
        for (const field in error.errors) {
          validationErrors[field] = error.errors[field].message;
        }
        return res.status(400).json({ message: 'Validation error', errors: validationErrors });
      }
      // Handle other error types with specific messages and status codes
      console.error(error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

// PUT - Update a product by ID
router.put('/products/:id', async (req, res) => {
    try {
        const updatedProduct = await Products.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedProduct) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json(updatedProduct);
    } catch (error) {
        console.log('Error updating product:', error);
        res.status(400).json({
            message: 'Error updating product',
            error: error.message || 'An unknown error occurred',
        });
    }
});

// DELETE - Remove a product by ID
router.delete('/products/:id', async (req, res) => {
    try {
        const deletedProduct = await Products.findByIdAndDelete(req.params.id);
        if (!deletedProduct) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json({ message: 'Product deleted', deletedProduct });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting product', error });
    }
});

// Sales API

// GET - Fetch all sales
router.get('/sales', async (req, res) => {
    try {
        const sales = await Sales.find();
        res.json(sales);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching sales', error });
    }
});

// GET - Fetch a specific sale by ID
router.get('/sales/:id', async (req, res) => {
    try {
        const sale = await Sales.findById(req.params.id);
        if (!sale) {
            return res.status(404).json({ message: 'Sale not found' });
        }
        res.json(sale);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching sale', error });
    }
});

// POST - Create a new sale
router.post('/sales', async (req, res) => {
    try {
        const newSale = new Sales(req.body);
        await newSale.save();
        res.status(201).json(newSale);
    } catch (error) {
        res.status(400).json({ message: 'Error saving sale', error });
    }
});

// PUT - Update a sale by ID
router.put('/sales/:transaction_id', async (req, res) => {
    try {
        const updatedSale = await Sales.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedSale) {
            return res.status(404).json({ message: 'Sale not found' });
        }
        res.json(updatedSale);
    } catch (error) {
        res.status(400).json({ message: 'Error updating sale', error });
    }
});

// DELETE - Remove a sale by ID
router.delete('/sales/:transaction_id', async (req, res) => {
    try {
        const deletedSale = await Sales.findByIdAndDelete(req.params.id);
        if (!deletedSale) {
            return res.status(404).json({ message: 'Sale not found' });
        }
        res.json({ message: 'Sale deleted', deletedSale });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting sale', error });
    }
});

// Location Insights API

// GET - Fetch all location insights
// GET location-based insights
router.get('/api/location-insights', async (req, res) => {
    try {
        const locationInsights = await Sales.aggregate([
            // Optional match stage to filter data if needed
            { $match: { location: { $exists: true, $ne: null } } },
            {
                $group: {
                    _id: {
                        city: "$location.city",
                        state: "$location.state",
                        country: "$location.country"
                    },
                    totalSales: { $sum: "$total_price" },
                    totalTransactions: { $sum: 1 }
                }
            }
        ]);

        res.json(locationInsights);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
});
// GET - Fetch a specific location insight by ID
router.get('/location-insights/:id', async (req, res) => {
    try {
        const insight = await LocationInsights.findById(req.params.id);
        if (!insight) {
            return res.status(404).json({ message: 'Location insight not found' });
        }
        res.json(insight);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching location insight', error });
    }
});

// POST - Create a new location insight
router.post('/location-insights', async (req, res) => {
    try {
        const newInsight = new LocationInsights(req.body);
        await newInsight.save();
        res.status(201).json(newInsight);
    } catch (error) {
        res.status(400).json({ message: 'Error saving location insight', error });
    }
});

// PUT - Update a location insight by ID
router.put('/location-insights/:id', async (req, res) => {
    try {
        const updatedInsight = await LocationInsights.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedInsight) {
            return res.status(404).json({ message: 'Location insight not found' });
        }
        res.json(updatedInsight);
    } catch (error) {
        res.status(400).json({ message: 'Error updating location insight', error });
    }
});

// DELETE - Remove a location insight by ID
router.delete('/location-insights/:id', async (req, res) => {
    try {
        const deletedInsight = await LocationInsights.findByIdAndDelete(req.params.id);
        if (!deletedInsight) {
            return res.status(404).json({ message: 'Location insight not found' });
        }
        res.json({ message: 'Location insight deleted', deletedInsight });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting location insight', error });
    }
});

// Location Performance API

// GET - Fetch all location performance data
router.get('/location-performance', async (req, res) => {
    try {
        const performanceData = await LocationPerformance.find();
        res.json(performanceData);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching location performance', error });
    }
});

// GET - Fetch a specific location performance by ID
router.get('/location-performance/:id', async (req, res) => {
    try {
        const performance = await LocationPerformance.findById(req.params.id);
        if (!performance) {
            return res.status(404).json({ message: 'Location performance not found' });
        }
        res.json(performance);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching location performance', error });
    }
});

// POST - Create a new location performance
router.post('/location-performance', async (req, res) => {
    try {
        const newPerformance = new LocationPerformance(req.body);
        await newPerformance.save();
        res.status(201).json(newPerformance);
    } catch (error) {
        res.status(400).json({ message: 'Error saving location performance', error });
    }
});

// PUT - Update a location performance by ID
router.put('/location-performance/:id', async (req, res) => {
    try {
        const updatedPerformance = await LocationPerformance.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedPerformance) {
            return res.status(404).json({ message: 'Location performance not found' });
        }
        res.json(updatedPerformance);
    } catch (error) {
        res.status(400).json({ message: 'Error updating location performance', error });
    }
});

// DELETE - Remove a location performance by ID
router.delete('/location-performance/:id', async (req, res) => {
    try {
        const deletedPerformance = await LocationPerformance.findByIdAndDelete(req.params.id);
        if (!deletedPerformance) {
            return res.status(404).json({ message: 'Location performance not found' });
        }
        res.json({ message: 'Location performance deleted', deletedPerformance });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting location performance', error });
    }
});

// Get all customers
router.get('/api/customers', async (req, res) => {
    try {
        const customers = await Customer.find().sort({ created_at: -1 });
        res.json(customers);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching customers', error: error.message });
    }
});

// Get single customer
router.get('/api/customers/:id', async (req, res) => {
    try {
        const customer = await Customer.findById(req.params.id);
        if (!customer) {
            return res.status(404).json({ message: 'Customer not found' });
        }
        res.json(customer);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching customer', error: error.message });
    }
});

// Create new customer
router.post('/api/customers', async (req, res) => {
    try {
        const customer = new Customer(req.body);
        await customer.save();
        res.status(201).json(customer);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: 'Email already exists' });
        }
        res.status(400).json({ message: 'Error creating customer', error: error.message });
    }
});

// Update customer
router.put('/api/customers/:id', async (req, res) => {
    try {
        const customer = await Customer.findById(req.params.id);
        if (!customer) {
            return res.status(404).json({ message: 'Customer not found' });
        }

        // Update timestamp
        req.body.updated_at = new Date();

        const updatedCustomer = await Customer.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        res.json(updatedCustomer);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: 'Email already exists' });
        }
        res.status(400).json({ message: 'Error updating customer', error: error.message });
    }
});

// Delete customer
router.delete('/api/customers/:id', async (req, res) => {
    try {
        const customer = await Customer.findByIdAndDelete(req.params.id);
        if (!customer) {
            return res.status(404).json({ message: 'Customer not found' });
        }
        res.json({ message: 'Customer deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting customer', error: error.message });
    }
});

module.exports = router;
