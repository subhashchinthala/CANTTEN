# 🏫 College Canteen Management System

A modern web application for managing college canteen operations with real-time inventory tracking and automated order processing.

![College Canteen Management](./mercafefrontend/public/images/1.png)

## ✨ Features

### For Students/Users
- 🔐 User registration and authentication
- 🍽️ Browse canteen menu with real-time stock availability
- 🛒 Easy-to-use shopping cart
- ⏲️ 15-minute order reservation system
- 💳 Secure payment processing
- 📱 Mobile-responsive design
- 📊 Order history tracking

### For Canteen Staff/Admin
- 📦 Real-time inventory management
- 🔄 Automatic stock updates
- 📈 Order tracking dashboard
- 👥 User management
- 🗂️ Category management
- 💰 Sales reporting

### Smart Features
- 🔄 Automatic order cancellation if not paid within 15 minutes
- 📦 Automatic stock restoration for cancelled orders
- 🚨 Low stock alerts
- 📊 Real-time updates

## 🛠️ Built With

### Frontend
- React.js with Vite
- Context API for state management
- Axios for API integration
- Modern CSS with responsive design

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- Node-cron for automated tasks

## � Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- MongoDB
- npm or yarn package manager

### Installation

1. **Clone the Repository**
   ```bash
   git clone https://github.com/subhashchinthala/college-canteen.git
   cd college-canteen
   ```

2. **Backend Setup**
   ```bash
   # Navigate to backend directory
   cd merncafebackend

   # Install dependencies
   npm install

   # Create .env file
   # Add the following:
   # mongoURL=your_mongodb_connection_string
   # JWT_SECRET=your_jwt_secret_key

   # Start the server
   npm start
   ```

3. **Frontend Setup**
   ```bash
   # Navigate to frontend directory
   cd ../mercafefrontend

   # Install dependencies
   npm install

   # Start the development server
   npm run dev
   ```

## 📱 Usage

### Customer Flow
1. Register/Login to your account
2. Browse available food items
3. Add items to cart
4. Place order
5. Complete payment within 15 minutes
6. Track order status

### Admin Flow
1. Login with admin credentials
2. Manage products (add/edit/delete)
3. Update stock levels
4. Monitor orders
5. Manage users and categories

## � Project Structure

```
college-canteen/
├── mercafefrontend/           # Frontend React application
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── assets/           # Static assets
│   │   ├── App.jsx           # Main App component
│   │   └── main.jsx          # Entry point
│   └── public/               # Public assets
│
└── merncafebackend/          # Backend Node.js application
    ├── controllers/          # Route controllers
    ├── models/              # MongoDB models
    ├── routes/              # API routes
    ├── middlewares/         # Custom middlewares
    ├── utils/              # Utility functions
    └── server.js           # Entry point
```

## 🔄 API Endpoints

### User Routes
- POST `/api/users/register` - Register new user
- POST `/api/users/login` - User login
- GET `/api/users/profile` - Get user profile

### Product Routes
- GET `/api/products` - Get all products
- POST `/api/products` - Add new product (Admin)
- PATCH `/api/products/:id` - Update product
- DELETE `/api/products/:id` - Delete product

### Order Routes
- POST `/api/orders` - Create new order
- GET `/api/orders/:id` - Get user orders
- GET `/api/orders` - Get all orders (Admin)
- PATCH `/api/orders/:id` - Update order status

## 👥 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## ✨ Future Enhancements

- [ ] Online payment integration
- [ ] Email notifications
- [ ] QR code-based ordering
- [ ] Feedback system
- [ ] Analytics dashboard
- [ ] Mobile app version
- JWT-based authentication
- Protected API routes
- Secure password hashing
- Input validation
- MongoDB injection prevention
- Transaction-safe operations

## 🎨 UI Features
- Responsive design for all devices
- Intuitive navigation
- Real-time stock indicators
- Order countdown timers
- Status notifications
- Clean and modern interface

## 🔐 Security Features

- JWT-based authentication
- Protected API routes
- Input validation
- MongoDB injection prevention
- Transaction-safe stock updates

## ⚙️ Environment Variables

Backend (.env):
```
mongoURL=mongodb_connection_string
JWT_SECRET=jwt_secret_key
```

Frontend (.env):
```
VITE_API_URL=backend_api_url
```

## 📝 API Documentation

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

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📜 License

This project is licensed under the MIT License - see the LICENSE.md file for details.

## 👨‍💻 Author

Subhash Chinthala

## 🙏 Acknowledgments

- Node.js community
- React.js community
- MongoDB team
- All contributors and testers
