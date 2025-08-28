# 🍴 College Canteen Management System (MERN Stack)

A **College Canteen Management System** built using the **MERN stack** (MongoDB, Express.js, React, Node.js).  
This project helps students and staff order food online, manage menus, track inventory, and handle payments efficiently.

---

## 🚀 Features
- 🔐 **User Authentication** (Students & Admins)
- 📋 **Menu Management** (Add, Update, Delete items with stock)
- 🛒 **Online Ordering System**
- ⏳ **Auto Order Cancellation** if payment/pickup not done within 15 mins
- 📦 **Inventory Locking & Stock Restore** on cancellation
- 💳 **Payment Gateway Integration** (Stripe/Razorpay)
- 📊 **Admin Dashboard** (Orders, Sales, Inventory Insights)
- 📱 **Responsive UI** with modern design

---

## 🛠️ Tech Stack
**Frontend**
- React.js
- Redux / Context API (State Management)
- Axios (API calls)
- Tailwind CSS / Material UI (Styling)

**Backend**
- Node.js
- Express.js
- MongoDB (Database, Mongoose for ODM)
- JWT Authentication
- Nodemailer (Email Notifications)

---

## 📂 Project Structure
college-canteen/
│── mercafefrontend/ # React Frontend
│── merncafebackend/ # Node.js + Express Backend
│── README.md # Documentation

yaml
Copy code

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/your-username/college-canteen.git
cd college-canteen
2️⃣ Setup Backend
bash
Copy code
cd merncafebackend
npm install
Create a .env file and add:

ini
Copy code
MONGO_URI=your-mongodb-connection-string
JWT_SECRET=your-secret-key
PORT=5000
Run the backend:

bash
Copy code
npm run dev
3️⃣ Setup Frontend
bash
Copy code
cd ../mercafefrontend
npm install
Create a .env file and add:

ini
Copy code
VITE_API_URL=http://localhost:5000
Run the frontend:

bash
Copy code
npm run dev
📸 Screenshots
(Add your project screenshots here)

🏠 Home Page

📋 Menu Page

🛒 Cart & Checkout

📊 Admin Dashboard

🤝 Contributing
Pull requests are welcome!
For major changes, please open an issue first to discuss what you would like to change.

📜 License
This project is licensed under the MIT License.

👨‍💻 Author
Developed by Subhash Chinthala
📧 [Your Email] | 🌐 [LinkedIn/GitHub Profile]













ChatGPT can 
