import { createRouter, createWebHistory } from 'vue-router';
import StarbucksDashboard from '../views/StarbucksDashboard.vue'; // Adjust this path as needed
import LocationInsights from '../views/LocationInsights.vue'; // Adjust this path as needed
import SalesPage from '../views/SalesPage.vue'; // Add the path for SalesPage
import ProductsPage from '../views/ProductsPage.vue'; // Add the path for ProductsPage
import SalesAnalysisPage from '../views/SalesAnalysisPage.vue'; // Add the path for SalesAnalysisPage
import ProductAnalysisPage from '../views/ProductAnalysisPage.vue'; // Add the path for ProductAnalysisPage
import CustomerDetailsPage from '../views/CustomerDetailsPage.vue'; // Add the path for CustomerDetailsPage

const routes = [
  {
    path: '/',
    name: 'StarbucksDashboard',
    component: StarbucksDashboard,
  },
  {
    path: '/location-insights',
    name: 'LocationInsights',
    component: LocationInsights,
  },
  {
    path: '/sales',
    name: 'Sales',
    component: SalesPage, // Reference your SalesPage component
  },
  {
    path: '/products',
    name: 'Products',
    component: ProductsPage, // Reference your ProductsPage component
  },
  {
    path: '/sales-analysis',
    name: 'SalesAnalysis',
    component: SalesAnalysisPage, // Reference your SalesAnalysisPage component
  },
  {
    path: '/product-analysis',
    name: 'ProductAnalysis',
    component: ProductAnalysisPage, // Reference your ProductAnalysisPage component
  },
  {
    path: '/customer-details',
    name: 'CustomerDetails',
    component: CustomerDetailsPage, // Reference your CustomerDetailsPage component
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

export default router;
