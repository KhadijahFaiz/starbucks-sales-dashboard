# ☕ Starbucks Sales Dashboard

A comprehensive full-stack web application for Starbucks sales management and business analytics. This project provides a complete solution for managing sales transactions, product inventory, customer relationships, and generating detailed business insights.

![Starbucks Dashboard](https://img.shields.io/badge/Starbucks-Dashboard-green?style=for-the-badge&logo=starbucks)
![Vue.js](https://img.shields.io/badge/Vue.js-3.x-4FC08D?style=for-the-badge&logo=vue.js)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb)

## 🚀 Features

### 📊 **Sales Management**
- Complete CRUD operations for sales transactions
- Real-time sales tracking and monitoring
- Transaction history with detailed analytics
- Payment method tracking and analysis

### 🛍️ **Product Management**
- Comprehensive product catalog management
- Price tracking with historical changes
- Stock quantity monitoring
- Product performance analytics

### 👥 **Customer Management**
- Customer relationship management (CRM)
- Customer details and contact information
- Address management system
- Customer analytics and insights

### 📈 **Analytics Dashboard**
- Interactive sales charts and visualizations
- Product performance metrics
- Location-based insights and analytics
- Revenue tracking over time
- Custom date range filtering

### 🏪 **Location Insights**
- Store performance comparison
- Location-based sales analysis
- Regional revenue insights
- Performance metrics by location

## 🛠️ Tech Stack

### **Backend**
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing
- **RESTful API** - API architecture

### **Frontend**
- **Vue.js 3** - Progressive JavaScript framework
- **Vue Router** - Client-side routing
- **Vuex** - State management
- **Tailwind CSS** - Utility-first CSS framework
- **Chart.js** - Data visualization library
- **Axios** - HTTP client

## 📁 Project Structure

```
starbucks-sales-dashboard/
├── starbucks-backend/                 # Backend API
│   ├── models/                        # Database models
│   │   ├── Customer.js               # Customer schema
│   │   ├── Products.js               # Product schema
│   │   └── Sales.js                  # Sales schema
│   ├── routes/                        # API routes
│   │   ├── api.js                    # General API routes
│   │   └── customers.js              # Customer routes
│   ├── package.json                  # Backend dependencies
│   └── server.js                     # Main server file
├── starbucks-frontend/                # Frontend application
│   ├── src/
│   │   ├── components/               # Vue components
│   │   │   ├── SalesForm.vue         # Sales input form
│   │   │   ├── SalesList.vue         # Sales display
│   │   │   ├── ProductForm.vue       # Product input form
│   │   │   ├── ProductList.vue       # Product display
│   │   │   ├── CustomerForm.vue      # Customer input form
│   │   │   ├── CustomerList.vue      # Customer display
│   │   │   ├── SalesAnalysis.vue    # Sales analytics
│   │   │   ├── ProductAnalysis.vue   # Product analytics
│   │   │   └── LocationInsights*.vue # Location analytics
│   │   ├── views/                    # Page views
│   │   │   ├── StarbucksDashboard.vue # Main dashboard
│   │   │   ├── SalesPage.vue         # Sales management
│   │   │   ├── ProductsPage.vue      # Product management
│   │   │   ├── SalesAnalysisPage.vue # Sales analytics
│   │   │   ├── ProductAnalysisPage.vue # Product analytics
│   │   │   ├── CustomerDetailsPage.vue # Customer management
│   │   │   └── LocationInsights.vue  # Location analytics
│   │   ├── assets/                   # Static assets
│   │   │   ├── starbucks_logo.png    # Starbucks logo
│   │   │   ├── background_image.jpg  # Background image
│   │   │   └── tailwind.css          # Custom styles
│   │   ├── router/                   # Vue Router configuration
│   │   ├── store/                    # Vuex store
│   │   └── main.js                   # Application entry point
│   ├── public/                       # Public assets
│   └── package.json                  # Frontend dependencies
└── README.md                         # Project documentation
```

## 🚀 Installation & Setup

### **Prerequisites**
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- Git

### **Backend Setup**

1. **Navigate to backend directory:**
   ```bash
   cd starbucks-backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   Create a `.env` file in the backend directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/starbucks-dashboard
   PORT=5000
   ```

4. **Start the backend server:**
   ```bash
   npm start
   ```
   The backend will run on `http://localhost:5000`

### **Frontend Setup**

1. **Navigate to frontend directory:**
   ```bash
   cd starbucks-frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run serve
   ```
   The frontend will run on `http://localhost:8080`

## 📡 API Endpoints

### **Sales Management**
- `GET /api/sales` - Fetch all sales
- `POST /api/sales` - Create new sale
- `PUT /api/sales/:id` - Update sale
- `DELETE /api/sales/:id` - Delete sale

### **Product Management**
- `GET /api/products` - Fetch all products
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### **Customer Management**
- `GET /api/customers` - Fetch all customers
- `POST /api/customers` - Create new customer
- `PUT /api/customers/:id` - Update customer
- `DELETE /api/customers/:id` - Delete customer

### **Analytics**
- `GET /api/analytics/sales-over-time` - Sales analytics over time
- `GET /api/analytics/product-performance` - Product performance metrics
- `GET /api/location-insights` - Location-based insights
- `GET /api/location-performance` - Location performance data

## 🎯 Usage

1. **Start both servers** (backend and frontend)
2. **Open your browser** and navigate to `http://localhost:8080`
3. **Navigate through the dashboard** using the top navigation menu:
   - **Sales** - Manage sales transactions
   - **Products** - Manage product catalog
   - **Sales Analysis** - View sales analytics
   - **Product Analysis** - View product performance
   - **Customer Details** - Manage customers
   - **Location Insights** - View location analytics

## 📊 Database Schema

### **Sales Collection**
```javascript
{
  transaction_id: String,      // Unique transaction ID
  product_id: String,         // Product reference
  customer_id: String,        // Customer reference
  quantity: Number,            // Quantity sold
  price_per_unit_dollar: Number, // Price per unit
  total_price: Number,         // Total transaction value
  transaction_date: Date,     // Transaction timestamp
  payment_method: String,     // Payment method used
  location: String            // Store location
}
```

### **Products Collection**
```javascript
{
  product_id: String,         // Unique product ID
  name: String,              // Product name
  category: String,          // Product category
  base_price: Number,        // Base price
  price_changes: [{          // Price history
    date: Date,
    old_price: Number,
    new_price: Number
  }],
  stock_quantity: Number     // Current stock
}
```

### **Customers Collection**
```javascript
{
  name: String,              // Customer name
  email: String,             // Email address
  phone: String,             // Phone number
  address: {                 // Address object
    street: String,
    city: String,
    state: String,
    zip_code: String
  },
  created_at: Date,          // Registration date
  updated_at: Date           // Last update
}
```

## 🎨 Features Overview

### **Dashboard Interface**
- Modern, responsive design with Starbucks branding
- Interactive navigation menu
- Real-time data updates
- Mobile-friendly interface

### **Data Visualization**
- Interactive charts using Chart.js
- Sales trends over time
- Product performance metrics
- Location-based analytics
- Revenue tracking

### **Business Intelligence**
- Comprehensive analytics dashboard
- Performance metrics by location
- Product profitability analysis
- Customer insights and trends

## 🔧 Development

### **Available Scripts**

**Backend:**
```bash
npm start          # Start the server
npm test           # Run tests
```

**Frontend:**
```bash
npm run serve      # Start development server
npm run build      # Build for production
npm run lint       # Run ESLint
```

### **Contributing**
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📝 License

This project is created for educational purposes as part of a Data Analytics assignment.

## 👨‍💻 Author

**Khadijah Faiz**
- GitHub: [@KhadijahFaiz](https://github.com/KhadijahFaiz)
- Project: [Starbucks Sales Dashboard](https://github.com/KhadijahFaiz/starbucks-sales-dashboard)

## 🙏 Acknowledgments

- Starbucks Corporation for inspiration
- Vue.js and Node.js communities
- MongoDB for database solutions
- Chart.js for data visualization

---

⭐ **Star this repository** if you found it helpful!

🔗 **Live Demo**: [View Project](https://github.com/KhadijahFaiz/starbucks-sales-dashboard)

📧 **Contact**: For questions or suggestions, please open an issue on GitHub.
