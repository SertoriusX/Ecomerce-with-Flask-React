🛒 E-Commerce Web Application

A full-stack E-Commerce web application built with Flask (Backend) and React (Frontend).
This project was developed to practice building a real-world e-commerce platform with authentication, role management, product stock control, shopping features, and secure online payments.

📌 Project Overview

This application allows users to browse products, manage their shopping cart and wishlist, and securely complete purchases. It includes a role-based system where administrators can manage users and products.

The platform integrates secure payments using Stripe and authentication with Google OAuth.

🚀 Features
🔐 Authentication & Role Management

User registration and login system

Google OAuth login

JWT-based authentication

Role-based access control:

Admin

Customer

Normal User

Admin can update user roles

📦 Product & Stock Management

Create, update, and delete products

Product fields:

Name

Description

Price

Stock quantity

Automatic stock status (In Stock / Out of Stock)

Prevent checkout when product is out of stock

🛍️ Shopping Experience

Add/remove items from shopping cart

Wishlist feature

Real-time cart updates

Order validation before payment

💳 Secure Payment Integration

Stripe Checkout session

Secure payment processing

Order confirmation after successful payment

🛠️ Tech Stack
Frontend

React

Axios

React Router

Context API / State Management

Backend

Flask

Flask RESTful API

JWT Authentication

SQL Database (e.g., PostgreSQL / SQLite)

Integrations

Stripe API

Google OAuth