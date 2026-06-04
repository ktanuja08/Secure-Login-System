# Secure Login System

A secure web application that allows users to register, log in, and manage authenticated sessions. The project implements password hashing, session management, password strength validation, and protection against SQL injection attacks.

Built using Node.js, Express.js, SQLite, and bcrypt.

## Features

* User Registration
* User Login Authentication
* Secure Password Hashing using bcrypt
* Password Strength Indicator
* Session Management
* Logout Functionality
* SQL Injection Protection
* Responsive User Interface

## Tech Stack

### Frontend

* HTML
* CSS
* JavaScript

### Backend

* Node.js
* Express.js

### Database

* SQLite

### Security

* bcrypt
* express-session

## Installation

Clone the repository:

```bash
git clone https://github.com/ktanuja08/secure-login-system.git
```

Navigate to the project directory:

```bash
cd secure-login-system
```

Install dependencies:

```bash
npm install
```

## Running the Application

Start the server:

```bash
node server.js
```

Open your browser and visit:

```text
http://localhost:3000
```

## Security Features

* Passwords are stored as bcrypt hashes
* Session-based authentication
* SQL injection prevention using parameterized queries
* Real-time password strength validation
