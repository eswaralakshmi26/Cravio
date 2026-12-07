# Cravio – Online Food Ordering Platform

Cravio is a full-stack online food ordering application developed using the MERN stack. It provides a platform where users can explore food items, manage their shopping carts, place orders, and track their order status.

The application follows a modular client-server architecture with three independent modules: **Frontend, Backend, and Admin Panel**.

It integrates React.js, Node.js, Express.js, and MongoDB to deliver a complete food ordering experience with secure authentication, persistent cart management, order processing, and administrative order management.

---

## ✨ Features

### 👤 User Features
- Browse available food items.
- Add food items to the shopping cart.
- Manage cart items and quantities.
- Persistent cart management using MongoDB.
- User authentication and authorization.
- Place food orders.
- View order status and track order progress.

### 🔐 Authentication & Security
- JWT-based authentication.
- Password hashing using bcrypt.
- Protected API operations.
- Secure handling of authenticated user requests.

### 🛠️ Admin Features
- Dedicated admin interface.
- View and manage customer orders.
- Update order statuses.
- Monitor the order processing workflow.

### 📦 Order Management

Orders progress through the following stages:

`Food Processing → Out for Delivery → Delivered`

### 💳 Payment
- Mock payment integration to demonstrate the payment workflow.

---

## 🏗️ System Architecture

Cravio follows a three-module client-server architecture consisting of a customer frontend, backend server, and admin panel.

The frontend and admin panel communicate with the backend through REST APIs. The backend handles authentication, business logic, database operations, cart management, and order processing.

###  Architecture Diagram

![Cravio System Architecture](images/cravio-architecture.png)

### 🧩 Architecture Components

**1. Customer Frontend**

The frontend is the customer-facing application developed using React.js and Vite.

Responsibilities:
- Provides the user interface and navigation.
- Displays available food items.
- Allows users to add and manage cart items.
- Handles user registration and login interfaces.
- Sends requests to backend REST APIs.
- Supports order placement and order tracking.

**2. Backend Server**

The backend is developed using Node.js and Express.js. It acts as the central processing layer between the frontend, admin panel, and MongoDB database.

Responsibilities:
- Develops and manages REST APIs.
- Handles incoming HTTP requests.
- Implements authentication and authorization.
- Processes application business logic.
- Performs database operations.
- Manages cart and order information.
- Handles communication between the customer frontend, admin panel, and database.

**3. Admin Panel**

The admin panel provides a separate interface for administrative operations.

Responsibilities:
- Displays customer orders.
- Retrieves order information through backend APIs.
- Allows administrators to manage orders.
- Updates order statuses.
- Monitors the order processing workflow.

**4. Authentication and Security**

Cravio uses JWT and bcrypt for authentication and password security.

- **JWT:** Used to authenticate users and authorize protected API operations.
- **bcrypt:** Used to hash passwords before storing them.
- **Authentication Middleware:** Validates authenticated requests before allowing access to protected operations.

**5. Database**

MongoDB is used for persistent storage of application data.

It stores information related to:
- Users.
- Shopping carts.
- Food items.
- Customer orders.

The backend interacts with MongoDB to retrieve, store, and update application data.

---

## 📂 Project Structure

The repository is organized into three main directories.

```text
Cravio/
│
├── admin/
│   └── Admin Panel
│
├── backend/
│   └── Server-side Application
│
├── frontend/
│   └── Customer-facing Application
│
└── README.md
```

### 📁 Directory Responsibilities

| Directory | Description |
|---|---|
| `frontend/` | Contains the customer-facing React application. |
| `backend/` | Contains the Node.js and Express server, APIs, authentication, and database operations. |
| `admin/` | Contains the administrative interface for managing orders. |

Each directory has its own responsibilities, keeping the application modular and easier to maintain.

---

### 📝 Application Workflow Explanation

**1. User Authentication**

Users register or log in through the frontend. The backend validates credentials and handles authentication using JWT.

**2. Food Browsing**

Users explore available food items through the customer-facing interface.

**3. Cart Management**

Users add food items to their cart and manage quantities. Cart information is persisted in MongoDB for authenticated users.

**4. Order Placement**

Users proceed through the ordering workflow. The backend processes the order and stores the relevant information in MongoDB.

**5. Admin Order Management**

The admin panel communicates with the backend to retrieve customer orders and update their statuses.

**6. Order Tracking**

Users can track their orders through the following stages:

- Food Processing
- Out for Delivery
- Delivered

---


## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Authentication | JSON Web Token (JWT) |
| Password Security | bcrypt |
| API Communication | REST APIs |
| Version Control | Git, GitHub |

---

## ⚙️ Installation and Setup

### 📋 Prerequisites

- Node.js
- npm
- MongoDB
- Git

### 1. 📥 Clone the Repository

```bash
git clone https://github.com/eswaralakshmi26/Cravio.git

cd Cravio
```

### 2. 🖥️ Backend Setup

```bash
cd backend

npm install
```

Configure the required environment variables in a `.env` file.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend server:

```bash
npm start
```

### 3. 🌐 Frontend Setup

Open another terminal:

```bash
cd frontend

npm install

npm run dev
```

### 4. 🛠️ Admin Panel Setup

Open another terminal:

```bash
cd admin

npm install

npm run dev
```

Open the local URLs displayed in the respective terminals.

**Note:** The environment variable names and commands above are examples. Use the actual scripts and environment variable names defined in each directory's `package.json` and backend configuration.

---

## 💡 Technical Highlights

- Developed a full-stack food ordering application using the MERN stack.
- Implemented client-server communication using REST APIs.
- Integrated JWT authentication and bcrypt password hashing.
- Implemented persistent cart management using MongoDB.
- Developed order placement and order management functionality.
- Created a separate administrative interface.
- Implemented an order-status workflow.
- Organized the application into independent frontend, backend, and admin modules.

---

## 🚀 Future Enhancements

- Integration with real payment gateways.
- Advanced food search and filtering.
- User profile and order history management.
- Real-time order tracking.
- Enhanced admin dashboard and analytics.

---

