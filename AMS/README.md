# 🎓 Academic Management System (AMS)

A comprehensive web-based Academic Management System designed for **SVWIMT College** to streamline student admissions, faculty management, and administrative processes.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Configuration](#configuration)
- [Database Setup](#database-setup)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Frontend Pages](#frontend-pages)
- [Security](#security)
- [Contributing](#contributing)
- [License](#license)
- [Support](#support)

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

## 📁 Project Structure

```
AMS/
├── backend/                    # Backend API server
│   ├── node_modules/          # NPM dependencies
│   ├── index.js               # Main server file
│   ├── package.json           # Project dependencies
│   ├── package-lock.json      # Dependency lock file
│   └── .env                   # Environment configuration
├── database/                  # Database files
│   └── ams_schema.sql         # Database schema and sample data
├── IMAGES/                    # Static image assets
│   ├── Logo.jpg
│   ├── Banner.jpg
│   ├── faculty photos/
│   └── facility images/
├── frontend pages/            # HTML pages
│   ├── INDEX.html             # Homepage
│   ├── About.html             # About page
│   ├── Course.html            # Courses page
│   ├── Faculty.html           # Faculty page
│   ├── Gallery.html           # Gallery page
│   ├── Contact.html           # Contact page
│   ├── login.html             # Student login
│   ├── register.html          # Student registration
│   ├── admission_form.html    # Admission form
│   ├── admin_login.html       # Admin login
│   ├── admin_dashboard.html   # Admin dashboard
│   └── user_dashboard.html    # Student dashboard
├── styles/                    # CSS files
│   ├── Style.css              # Main stylesheet
│   └── styles.css             # Additional styles
└── README.md                  # Project documentation
```

## 🚀 Installation

### Prerequisites
- Node.js (v14.0.0 or higher)
- MySQL (v8.0 or higher)
- npm (v6.0.0 or higher)

### Step-by-Step Installation

1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd AMS
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Set Up Environment Variables**
   ```bash
   # Copy the .env file and update values as needed
   cp .env.example .env
   ```

4. **Configure Database Connection**
   - Update database credentials in `.env` file
   - Ensure MySQL server is running

5. **Set Up Database**
   ```bash
   # Import the database schema
   mysql -u root -p < database/ams_schema.sql
   ```

6. **Start the Backend Server**
   ```bash
   npm start
   # Or for development with auto-restart
   npm run dev
   ```

7. **Access the Application**
   - Backend API: `http://localhost:3000`
   - Frontend: Open `INDEX.html` in your web browser

## ⚙️ Configuration

### Environment Variables

The `.env` file contains all configuration settings:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your-password
DB_NAME=ams

# Security Configuration
BCRYPT_ROUNDS=10
JWT_SECRET=your-jwt-secret

# College Information
COLLEGE_NAME=SVWIMT College
COLLEGE_CODE=SVWIMT
CURRENT_ACADEMIC_YEAR=2024-25
```

### Database Configuration

Update the database connection settings in the `.env` file:

```env
DB_HOST=localhost          # MySQL host
DB_PORT=3306              # MySQL port
DB_USER=root              # MySQL username
DB_PASSWORD=root@2025     # MySQL password
DB_NAME=ams               # Database name
```

## 🗄️ Database Setup

### Database Schema

The system uses four main tables:

1. **students** - Student information and credentials
2. **faculty** - Faculty profiles and details
3. **admission_forms** - Admission applications
4. **admin** - Administrative user accounts

### Setup Instructions

1. **Create Database**
   ```sql
   CREATE DATABASE ams;
   USE ams;
   ```

2. **Import Schema**
   ```bash
   mysql -u root -p ams < database/ams_schema.sql
   ```

3. **Verify Setup**
   ```sql
   SHOW TABLES;
   SELECT * FROM admin;
   ```

### Default Credentials

**Admin Login:**
- Username: `admin`
- Password: `admin123`

**Sample Student Login:**
- Email: `subham.kumar@student.svwimt.edu`
- Password: `admin123`

## 📖 Usage

### For Students

1. **Registration**
   - Visit the registration page
   - Fill in personal details
   - Create secure login credentials

2. **Login**
   - Use email and password to login
   - Access personal dashboard

3. **Admission Application**
   - Fill out the admission form
   - Submit required documents
   - Track application status

### For Faculty

1. **Profile Management**
   - View and update faculty information
   - Manage academic credentials
   - Update contact details

### For Administrators

1. **System Management**
   - Login to admin dashboard
   - Manage student and faculty records
   - Review and process admission applications
   - Generate reports and analytics

## 🔗 API Documentation

### Base URL
```
http://localhost:3000/api
```

### Student Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/students` | Get all students |
| GET | `/students/:id` | Get student by ID |
| POST | `/students` | Create new student |
| POST | `/login` | Student login |

### Faculty Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/faculties` | Get all faculty |
| GET | `/faculties/:id` | Get faculty by ID |
| POST | `/faculties` | Create new faculty |
| PUT | `/faculties/:id` | Update faculty |
| DELETE | `/faculties/:id` | Delete faculty |

### Admission Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admission-forms` | Get all admission forms |
| GET | `/admission-forms/:id` | Get form by ID |
| GET | `/admission-forms/status/:status` | Get forms by status |
| POST | `/admission-forms` | Submit new form |
| PUT | `/admission-forms/:id` | Update admission form |
| PUT | `/admission-forms/:id/status` | Update form status |

### Request/Response Examples

**Student Registration:**
```json
POST /api/students
{
  "first_name": "John",
  "last_name": "Doe",
  "email": "john.doe@example.com",
  "phone_number": "9876543210",
  "password": "securepassword",
  "confirm_password": "securepassword"
}
```

**Admission Form Submission:**
```json
POST /api/admission-forms
{
  "applicant_name": "Jane Smith",
  "address": "123 Main St, City, State",
  "mobile_number": "9876543210",
  "email": "jane.smith@example.com",
  "academic_year": "2024-25",
  "date_of_birth": "2005-05-15",
  "gender": "Female",
  "course_applied": "BCA",
  "previous_education": "Class 12 Science - 85%"
}
```

## 🌐 Frontend Pages

### Public Pages
- **Homepage** (`INDEX.html`) - College information and navigation
- **About** (`About.html`) - College history and mission
- **Courses** (`Course.html`) - Available academic programs
- **Faculty** (`Faculty.html`) - Faculty profiles and departments
- **Gallery** (`Gallery.html`) - Campus and event photos
- **Contact** (`Contact.html`) - Contact information and location

### User Pages
- **Student Login** (`login.html`) - Student authentication
- **Student Registration** (`register.html`) - New student signup
- **Student Dashboard** (`user_dashboard.html`) - Student portal
- **Admission Form** (`admission_form.html`) - Online application

### Admin Pages
- **Admin Login** (`admin_login.html`) - Administrative access
- **Admin Dashboard** (`admin_dashboard.html`) - System management

## 🔒 Security

### Implemented Security Measures

1. **Password Security**
   - bcrypt hashing with configurable rounds
   - Strong password requirements
   - Secure password storage

2. **Input Validation**
   - Server-side validation for all inputs
   - SQL injection prevention
   - XSS protection

3. **CORS Configuration**
   - Configured for specific origins
   - Credential support for authentication

4. **Database Security**
   - Parameterized queries
   - Connection pooling
   - Error handling without information disclosure

### Security Best Practices

1. **Environment Variables**
   - Never commit `.env` files
   - Use strong, unique secrets
   - Rotate credentials regularly

2. **Database**
   - Use least privilege principle
   - Regular security updates
   - Backup encryption

3. **Network**
   - Use HTTPS in production
   - Implement rate limiting
   - Monitor for suspicious activity

## 🤝 Contributing

We welcome contributions to improve the Academic Management System!

### Contribution Guidelines

1. **Fork the Repository**
   ```bash
   git fork <repository-url>
   ```

2. **Create Feature Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make Changes**
   - Follow coding standards
   - Add appropriate comments
   - Update documentation

4. **Test Changes**
   - Test all functionality
   - Ensure no breaking changes
   - Verify database operations

5. **Submit Pull Request**
   - Provide clear description
   - Reference related issues
   - Include screenshots if applicable

### Development Setup

```bash
# Install development dependencies
npm install --dev

# Run in development mode
npm run dev

# Run tests (if available)
npm test

# Lint code
npm run lint
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

### Getting Help

- **Documentation**: Check this README and inline code comments
- **Issues**: Create an issue on the repository
- **Email**: Contact the development team

### College Contact Information

**SVWIMT College**
- **Address**: Sundargarh, Odisha, India
- **Email**: admin@svwimt.edu
- **Phone**: +91-XXXXXXXXXX

### Technical Support

For technical issues and questions:
1. Check the troubleshooting section
2. Search existing issues
3. Create a new issue with detailed information

---

## 🚀 Quick Start Guide

```bash
# 1. Clone the repository
git clone <repository-url>
cd AMS

# 2. Install dependencies
cd backend && npm install

# 3. Setup database
mysql -u root -p < database/ams_schema.sql

# 4. Configure environment
cp backend/.env.example backend/.env
# Edit .env with your database credentials

# 5. Start the server
npm start

# 6. Open frontend
# Open INDEX.html in your browser
```

**🎉 You're ready to go! The Academic Management System is now running.**

---

*Last updated: January 2025*
*Version: 1.0.0*
*Maintained by: AMS Development Team*
