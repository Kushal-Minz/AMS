## 🌟 Overview

The Academic Management System (AMS) is a modern, full-stack web application built to manage the academic and administrative operations of SVWIMT College. The system provides separate interfaces for students, faculty, and administrators with role-based access control.

### Key Objectives
- Streamline student admission processes
- Manage faculty information and profiles
- Provide secure authentication and authorization
- Offer intuitive user interfaces for all stakeholders
- Ensure data integrity and security

## ✨ Features

### 🎯 Core Features
- **Student Management**
  - Student registration and profile management
  - Secure login and authentication
  - Personal dashboard for students

- **Faculty Management**
  - Faculty profile creation and updates
  - Department and position management
  - Experience tracking

- **Admission Management**
  - Online admission form submission
  - Application status tracking (Pending/Accepted/Rejected)
  - Administrative review and approval workflow

- **Administrative Features**
  - Admin dashboard for system oversight
  - User management and monitoring
  - Data analytics and reporting

### 🔐 Security Features
- Password hashing with bcrypt
- SQL injection prevention
- CORS protection
- Input validation and sanitization
- Role-based access control

## 🛠 Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL
- **Authentication**: bcrypt for password hashing
- **Middleware**: 
  - body-parser for request parsing
  - cors for cross-origin requests

### Frontend
- **Markup**: HTML5
- **Styling**: CSS3
- **Interactive Elements**: JavaScript (ES6+)
- **Responsive Design**: CSS Grid and Flexbox

### Database
- **RDBMS**: MySQL 8.0+
- **Tables**: students, faculty, admission_forms, admin
- **Features**: Auto-increment IDs, timestamps, foreign key constraints
