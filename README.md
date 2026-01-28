# Pharmacy Management System

A modern, full-featured pharmacy management system built with React, Vite, Tailwind CSS, and shadcn/ui components. All data is stored locally using browser localStorage.

## Features

- 🔐 **Authentication System**
  - User registration and login
  - Protected routes
  - Session management

- 📊 **Dashboard**
  - Real-time statistics (Total Sales, Profit, Today's Sales)
  - Top selling medicines chart
  - Stock reports
  - Best selling medicines pie chart
  - Low stock alerts

- 💊 **Inventory Management**
  - Add, edit, and delete medicines
  - Track quantity, price, expiry dates
  - Supplier information
  - Search and filter functionality
  - Low stock indicators

- 💰 **Sales Management**
  - Create new sales with cart system
  - Select medicines from inventory
  - Automatic inventory updates
  - Sales history tracking
  - Profit calculations

- 🛒 **Purchase Management**
  - Record medicine purchases
  - Track suppliers and costs
  - Purchase history
  - Automatic total calculations

- 📝 **Prescription Management**
  - Create patient prescriptions
  - Doctor information
  - Medicine dosage and duration
  - Prescription history

- 📈 **Reports & Analytics**
  - Total sales and purchases overview
  - Profit analysis
  - Top selling medicines
  - Low stock alerts
  - Revenue tracking

## Tech Stack

- **Frontend Framework:** React 18
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Icons:** Lucide React
- **Routing:** React Router DOM
- **State Management:** React Hooks + localStorage

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

The project is already set up and dependencies are installed. The dev server should be running.

### Running the Application

If the dev server is not running, start it with:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### First Time Setup

1. Navigate to `http://localhost:5173`
2. You'll be redirected to the login page
3. Click "Sign up" to create a new account
4. Fill in your details and click "Create Account"
5. You'll be automatically logged in and redirected to the dashboard

## Usage Guide

### Authentication

- **Register:** Create a new account with name, email, and password
- **Login:** Sign in with your registered credentials
- **Logout:** Click the logout button in the sidebar

### Managing Inventory

1. Navigate to "Inventory" from the sidebar
2. Click "Add Medicine" button
3. Fill in medicine details (name, category, quantity, price, expiry date, supplier)
4. Click "Add Medicine" to save
5. Edit or delete medicines using the action buttons in the table

### Processing Sales

1. Navigate to "Sales" from the sidebar
2. Click "New Sale" button
3. Select a medicine from the dropdown
4. Enter quantity
5. Click "Add to Cart"
6. Repeat for multiple items
7. Review cart and click "Complete Sale"
8. Inventory will be automatically updated

### Recording Purchases

1. Navigate to "Purchase" from the sidebar
2. Click "New Purchase" button
3. Enter medicine details and purchase information
4. The total amount is calculated automatically
5. Click "Record Purchase" to save

### Creating Prescriptions

1. Navigate to "Prescription" from the sidebar
2. Click "New Prescription" button
3. Enter patient and doctor information
4. Add medicines (comma-separated)
5. Specify dosage and duration
6. Click "Create Prescription"

### Viewing Reports

1. Navigate to "Reports" from the sidebar
2. View summary cards for key metrics
3. Check top selling medicines
4. Monitor low stock alerts

## Data Storage

All data is stored in the browser's localStorage:

- `users` - User accounts
- `currentUser` - Active session
- `inventory` - Medicine inventory
- `sales` - Sales transactions
- `purchases` - Purchase records
- `prescriptions` - Patient prescriptions

**Note:** Clearing browser data will reset all information.

## Design Features

- ✨ Modern gradient UI with vibrant colors
- 📱 Fully responsive design
- 🎨 Beautiful shadcn/ui components
- 🌈 Smooth transitions and animations
- 🎯 Intuitive navigation
- 🔍 Search and filter capabilities

## Project Structure

```
d:/pharma/
├── src/
│   ├── components/
│   │   └── ui/          # shadcn/ui components
│   ├── layout/
│   │   └── DashboardLayout.jsx
│   ├── lib/
│   │   └── utils.js     # Utility functions
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Inventory.jsx
│   │   ├── Login.jsx
│   │   ├── Prescription.jsx
│   │   ├── Purchase.jsx
│   │   ├── Register.jsx
│   │   ├── Reports.jsx
│   │   └── Sales.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── jsconfig.json
```

## Building for Production

To create a production build:

```bash
npm run build
```

The build output will be in the `dist` folder.

## License

This project is open source and available for educational purposes.

## Support

For issues or questions, please refer to the documentation or create an issue in the repository.
