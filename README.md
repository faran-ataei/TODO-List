# 📝 Full-Stack MERN To-Do List Application

A comprehensive, responsive, and secure task management application built with the MERN stack (MongoDB, Express, React, Node.js). This project features user authentication, state management, and email integration.

## ✨ Features

- **User Authentication:** Secure signup and login using JWT and Bcrypt.
- **Task Management:** Create, read, update, and delete (CRUD) tasks efficiently.
- **State Management:** Predictable global state management using Redux Toolkit.
- **Email Notifications:** Integrated email services via Nodemailer.
- **Responsive UI:** Clean and mobile-friendly interface built with React Bootstrap.
- **Form Validation:** Seamless form handling using React Hook Form.

## 🛠️ Tech Stack

### Frontend (Client)
- **Core:** [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **State Management:** Redux Toolkit (`react-redux`)
- **Routing:** React Router DOM
- **Styling & UI:** React Bootstrap, Bootstrap Icons, React Icons
- **Data Fetching & Forms:** Axios, React Hook Form

### Backend (Server)
- **Core:** Node.js, Express.js
- **Database:** MongoDB & Mongoose
- **Security & Auth:** JSON Web Tokens (JWT), Bcrypt, Cookie-parser, CORS
- **Utilities:** Nodemailer (Email handling), dotenv

## 🚀 Getting Started

Follow these steps to set up and run the project locally.

### 1. Clone the Repository
```bash
git clone [https://github.com/faran-ataei/TODO-List.git](https://github.com/faran-ataei/TODO-List.git)
cd TODO-List
```

### 2. Backend Setup
Navigate to the server directory and install dependencies:
```bash
cd server
npm install
```

**Environment Variables (Backend):**
Create a `.env` file in the root of your backend directory and add the following keys:
```env
PORT=5000
MONGODB_URI="your_mongodb_connection_string"
BASE_URL="http://localhost:5000"
SECRET_KEY="your_jwt_secret_key"
MAILER_SEND_API_KEY="your_mailer_api_key"
EMAIL="your_sender_email_address"
PASSWORD="your_email_password_or_app_password"
```

**Run the Server:**
```bash
npm run dev
```

### 3. Frontend Setup
Navigate to the client directory and install dependencies:
```bash
cd client
npm install
```

**Environment Variables (Frontend):**
Create a `.env` or `.env.local` file in the root of your frontend directory and add your API URL:
```env
VITE_API_URL="http://localhost:5000"
```

**Run the Client:**
```bash
npm run dev
```

## 📸 Preview

![TODO List Preview](./preview.png)

## 👨‍💻 Author

**Faran Ataei**
- GitHub: [@faran-ataei](https://github.com/faran-ataei)
- LinkedIn: [@faran-ataei](https://www.linkedin.com/in/faran-ataei/)