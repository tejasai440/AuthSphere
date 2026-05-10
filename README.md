# 🚀 AuthSphere

AuthSphere is a modern full-stack authentication dashboard built using the MERN stack with secure authentication, user management, dynamic dashboard analytics, profile editing, password updates, and theme customization.

---

## 🌟 Features

### 🔐 Authentication
- User Registration
- User Login
- JWT Authentication
- Password Hashing using bcrypt

### 👤 User Management
- Fetch all users from MongoDB
- Live user search
- Editable user profile
- Delete account functionality
- Change password system

### 📊 Dashboard
- Dynamic user analytics
- Recent users table
- Theme switching
- Responsive admin dashboard

### 🎨 UI/UX
- Modern Neon UI
- Dark / Light Mode
- Glassmorphism Design
- Responsive Layout

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- Axios

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT
- bcryptjs

---

## 📂 Project Structure

```bash
AuthSphere
├── client
│   ├── src
│   └── public
│
├── server
│   ├── controllers
│   ├── routes
│   ├── models
│   ├── config
│   └── server.js
```

---

## ⚙️ Installation

### 1️⃣ Clone Repository

```bash
git clone https://github.com/tejasai440/AuthSphere.git
```

---

### 2️⃣ Install Dependencies

#### Frontend

```bash
cd client
npm install
```

#### Backend

```bash
cd server
npm install
```

---

## 🔑 Environment Variables

Create `.env` inside `server`

```env
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

---

## ▶️ Run Project

### Start Backend

```bash
cd server
npm run dev
```

### Start Frontend

```bash
cd client
npm run dev
```

---

## 🌐 Deployment

### Frontend
- Vercel

### Backend
- Render

### Database
- MongoDB Atlas

---

## 📸 Screenshots

Add your project screenshots here.

---

## 👨‍💻 Author

### Sai Teja
- GitHub: https://github.com/tejasai440

---

## ⭐ Future Improvements

- MFA Authentication
- OTP Verification
- Email Verification
- Role-based Access
- Activity Logs
- Admin Panel
- Profile Image Upload
- Real-time Notifications

---

## 📄 License

This project is licensed under the MIT License.
