# Canteen Management System - Backend

The backend server for the canteen management system built with Node.js, Express, and MongoDB.

## 🚀 Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   Create a `.env` file:
   ```
   mongoURL=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   ```

3. **Start the server**
   ```bash
   npm start
   ```

## 📁 Project Structure

```
├── controllers/     # Route controllers
├── models/         # MongoDB models
├── routes/         # API routes
├── middlewares/    # Custom middlewares
├── utils/          # Utility functions
└── server.js       # Entry point
```

## 🔐 Authentication

- JWT-based authentication
- Protected routes
- Role-based access control

## 📦 Models

### User Model
- Authentication details
- User profile information
- Role management

### Product Model
- Product information
- Stock management
- Category classification

### Order Model
- Order details
- Stock locking
- Auto-cancellation
- Payment status

## 🛣️ API Routes

### User Routes
- POST `/api/users/register` - Register new user
- POST `/api/users/login` - User login
- GET `/api/users/profile` - Get user profile

### Product Routes
- GET `/api/products` - Get all products
- POST `/api/products` - Add new product (Admin)
- PATCH `/api/products/:id` - Update product (Admin)
- DELETE `/api/products/:id` - Delete product (Admin)

### Order Routes
- POST `/api/orders` - Create new order
- GET `/api/orders/:id` - Get user orders
- GET `/api/orders` - Get all orders (Admin)
- PATCH `/api/orders/:id` - Update order status

## 🔄 Automated Tasks

- Order auto-cancellation after 15 minutes
- Stock restoration for cancelled orders
- Automated cleanup tasks

## 🔍 Error Handling

- Centralized error handling
- Detailed error messages
- Error logging

## 🛡️ Security Features

- Input validation
- MongoDB injection prevention
- Rate limiting
- CORS configuration

## 📊 Database

### Indexes
- User email
- Product name
- Order status

### Transactions
- Order creation
- Stock updates
- Payment processing

## 🛠️ Development

### Available Scripts

- `npm start` - Start the server
- `npm run dev` - Start with nodemon
- `npm test` - Run tests

### Environment Variables

Required variables in `.env`:
```
mongoURL=mongodb_connection_string
JWT_SECRET=jwt_secret_key
PORT=8080 (optional)
```
