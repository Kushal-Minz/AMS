-- AMS (Admission Management System) Database Schema
-- Created for SVWIMT College

-- Create the database
CREATE DATABASE IF NOT EXISTS ams;
USE ams;

-- Create students table
CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone_number VARCHAR(15),
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create faculty table
CREATE TABLE faculty (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(15),
    joining_date DATE NOT NULL,
    experience INT DEFAULT 0,
    department VARCHAR(100) NOT NULL,
    position VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create admission_forms table
CREATE TABLE admission_forms (
    id INT AUTO_INCREMENT PRIMARY KEY,
    applicant_name VARCHAR(100) NOT NULL,
    address TEXT NOT NULL,
    mobile_number VARCHAR(15) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    academic_year VARCHAR(20) NOT NULL,
    date_of_birth DATE NOT NULL,
    gender ENUM('Male', 'Female', 'Other') NOT NULL,
    course_applied VARCHAR(100) NOT NULL,
    previous_education TEXT,
    status ENUM('pending', 'accepted', 'rejected') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create admin table for admin login
CREATE TABLE admin (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert default admin user (password: admin123)
INSERT INTO admin (username, password, email) VALUES 
('admin', '$2b$10$GYvxvOkZMbEgU1OwjW.lOOHvWEKNNLRd0cMRq7FJVmtNwKW2cGWS6', 'admin@svwimt.edu');

-- Insert sample faculty data
INSERT INTO faculty (name, email, phone, joining_date, experience, department, position) VALUES
('Dr. Manoj Kumar Pani', 'manoj.pani@svwimt.edu', '9876543210', '2015-07-01', 8, 'Computer Science', 'Professor'),
('Prof. Reeya Mukherjee', 'reeya.mukherjee@svwimt.edu', '9876543211', '2018-01-15', 6, 'Business Administration', 'Associate Professor'),
('Dr. Subhendra Panda', 'subhendra.panda@svwimt.edu', '9876543212', '2012-03-01', 11, 'Science', 'Head of Department'),
('Ms. Suchismita Rout', 'suchismita.rout@svwimt.edu', '9876543213', '2020-08-10', 3, 'Management', 'Assistant Professor');

-- Insert sample student data
INSERT INTO students (first_name, last_name, email, phone_number, password) VALUES
('Subham', 'Kumar', 'subham.kumar@student.svwimt.edu', '9876543214', '$2b$10$GYvxvOkZMbEgU1OwjW.lOOHvWEKNNLRd0cMRq7FJVmtNwKW2cGWS6'),
('Mandis', 'Singh', 'mandis.singh@student.svwimt.edu', '9876543215', '$2b$10$GYvxvOkZMbEgU1OwjW.lOOHvWEKNNLRd0cMRq7FJVmtNwKW2cGWS6');

-- Insert sample admission forms
INSERT INTO admission_forms (applicant_name, address, mobile_number, email, academic_year, date_of_birth, gender, course_applied, previous_education, status) VALUES
('Rahul Sharma', '123 Main Street, Sundargarh, Odisha', '9876543216', 'rahul.sharma@example.com', '2024-25', '2005-05-15', 'Male', 'BCA', 'Class 12 Science - 85%', 'pending'),
('Priya Patel', '456 Park Avenue, Rourkela, Odisha', '9876543217', 'priya.patel@example.com', '2024-25', '2004-12-20', 'Female', 'BBA', 'Class 12 Commerce - 78%', 'accepted'),
('Amit Singh', '789 College Road, Sundargarh, Odisha', '9876543218', 'amit.singh@example.com', '2024-25', '2005-03-10', 'Male', 'B.Sc', 'Class 12 Science - 82%', 'pending');

-- Display confirmation message
SELECT 'AMS Database schema created successfully!' as Message;
