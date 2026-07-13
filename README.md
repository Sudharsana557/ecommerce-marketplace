# 🛒 MERN E-Commerce Marketplace

A full-stack E-Commerce Marketplace built using the MERN Stack (MongoDB, Express.js, React.js, and Node.js). The platform supports three user roles—Customer, Vendor, and Admin—with secure JWT authentication, product management, order processing, reviews, and email notifications.

---

## 📌 Features

### 👤 Customer
- User Registration & Login
- JWT Authentication
- Browse Products
- Search & Filter Products
- Add to Cart
- Place Orders
- Order History
- Product Reviews
- Profile Management

### 🏪 Vendor
- Vendor Registration
- Product Management (Add, Edit, Delete)
- View Customer Orders
- Update Order Status

### 👨‍💼 Admin
- Dashboard
- User Management
- Vendor Approval
- Order Management
- Sales & Revenue Reports

---

## 🛠️ Tech Stack

### Frontend
- React.js
- React Router
- Axios
- Bootstrap / CSS

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Authentication
- JWT (JSON Web Token)
- bcrypt

### Other Tools
- Multer (Image Upload)
- Nodemailer
- Ethereal Email (Testing)
- Postman
- Git & GitHub

---

## 📂 Project Structure

```
ecommerce-marketplace/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   ├── uploads/
│   ├── server.js
│   └── package.json
│
├── README.md
└── .gitignore
```

---

## ⚙️ Installation

### 1. Clone Repository

```bash
git clone https://github.com/yourusername/ecommerce-marketplace.git
cd ecommerce-marketplace
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

---

## 🔑 Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/marketplace
JWT_SECRET=your_secret_key
FROM_NAME=e-com Marketplace
FROM_EMAIL=noreply@ecomm.test
```

---

## ▶️ Run Backend

```bash
cd backend
npm start
```

---

## ▶️ Run Frontend

```bash
cd frontend
npm start
```

---

## 🚀 API Modules

- Authentication
- Products
- Orders
- Reviews
- Admin

---

## 📧 Email Service

This project uses **Nodemailer** with **Ethereal Email** for development and testing of order confirmation emails.

---

## 🔒 Security

- JWT Authentication
- Password Encryption (bcrypt)
- Protected Routes
- Role-Based Authorization

---

## 📸 Screenshots

Add screenshots of:

- Home Page
- Login
- Product Page
- Cart
- Checkout
- Vendor Dashboard
- Admin Dashboard

---

## 🌟 Future Enhancements

- Online Payment Gateway (Razorpay/Stripe)
- Wishlist
- AI Product Recommendation
- Real-time Order Tracking
- Multi-language Support
- Dark Mode

---

## 👨‍💻 Author

**Sudharsanam P**

GitHub: https://github.com/yourusername

LinkedIn: https://linkedin.com/in/yourprofile

---

## 📄 License

This project is developed for educational and learning purposes.
