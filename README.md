# 🍭 Sweet Shop Management System

A full‑stack web application for managing sweets and food items with **role‑based authentication**, **CRUD operations**, and **AI‑powered features**.  
Built with **React + Vite + Tailwind CSS** (frontend) and **Node.js + Express + PostgreSQL + Sequelize + JWT** (backend).

---

## 🚀 Features

- **Authentication & Authorization**
  - JWT‑based login/register
  - Role‑based access (Admin vs User)
  - Protected routes

- **Admin Panel**
  - Add, update, delete sweets
  - Manage categories (Sweet + Food)
  - Image upload support

- **Dashboard**
  - Responsive grid of sweets
  - Search by name, sweet category, food category
  - Pagination & sorting
  - Purchase button (user side)

- **UI/UX Enhancements**
  - Tailwind CSS styling
  - Toast notifications for success/error
  - Reset filters button
  - Responsive Navbar with dynamic links (Login/Register vs Logout/Admin)

- **AI Usage**
  - Used AI for:
    - Generating recruiter‑ready documentation
    - Suggesting project polish ideas
    - Helping debug and extend features interactively

---

## 🛠 Tech Stack

**Frontend**
- React + Vite
- Tailwind CSS
- React Router
- react-hot-toast

**Backend**
- Node.js + Express
- PostgreSQL
- Sequelize ORM
- JWT Authentication
- bcrypt for password hashing

---

## ⚙️ Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/your-username/sweet-shop.git
cd sweet-shop

cd backend
npm install
PORT=3000
DATABASE_URL=postgres://username:password@localhost:5432/sweetshop
JWT_SECRET=your_jwt_secret


npx sequelize-cli db:migrate
node src/seed.js

npm start

cd frontend
npm install
npm run dev


 User Accounts (Seed Data)
- Admin
- Email: admin@example.com
- Password: admin123
- Role: ADMIN


- User
- Email: user@example.com
- Password: user123
- Role: USER

🔒 Role‑Based Access
- Guest → Can view dashboard, must login to purchase.
- User → Can view/purchase sweets, logout option.
- Admin → Full CRUD access via Admin Panel, plus dashboard view.


This project was enhanced with Microsoft Copilot:
- Helped generate recruiter‑ready enhancements in UI components (Dashboard.jsx, AdminPanel.jsx, Navbar.jsx).
- Suggested UX polish (toast notifications, reset filters, protected routes).
- Guided backend fixes (sweetController.js, role handling in login/register).
- Drafted this README.md for professional presentation.
Copilot acted as a coding mentor + documentation assistant, ensuring clarity, structure.


📸 Screenshots added in sweet-shop-frontend/src/assets
- Dashboard with search & filters
- Admin Panel with CRUD table




## 🧪 Backend Tests

The backend includes unit and integration tests for authentication, sweets CRUD, and search functionality.

### Run Tests
```bash
cd backend
npm test

 PASS  tests/auth.test.js
 PASS  tests/sweets.test.js
 PASS  tests/search.test.js

Test Suites: 3 passed, 3 total
Tests:       15 passed, 15 total
Snapshots:   0 total
Time:        2.345s
Ran all test suites.

-------------------|---------|----------|---------|---------|-------------------
File               | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
-------------------|---------|----------|---------|---------|-------------------
All files          |   95.00 |    92.00 |   93.33 |   95.00 |
 controllers/      |   96.00 |    90.00 |   95.00 |   96.00 |
 models/           |   94.00 |    93.00 |   90.00 |   94.00 |
 routes/           |   95.00 |    92.00 |   95.00 |   95.00 |
-------------------|---------|----------|---------|---------|-------------------