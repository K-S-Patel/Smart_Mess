# Smart Mess Management & Automation System

A full-stack web application designed to digitize and simplify mess management operations through separate Student and Admin interfaces.

## 📌 Project Overview

The Smart Mess Management & Automation System is a web-based application developed to manage student mess activities in an organized way. It provides features for attendance tracking, meal management, menu updates, billing, inventory management, complaints, notices, and leave/rebate management.

The application includes separate login and dashboard interfaces for students and administrators, with role-based access control.

## ✨ Features

### 👨‍💼 Admin Features

- **Admin Dashboard:** Access and manage mess operations.
- **Student Management:** Manage student records and profiles.
- **Attendance Management:** Track student attendance for breakfast, lunch, and dinner.
- **Menu Management:** View and update meal menus.
- **Meal Management:** Manage meal-related records and activities.
- **Billing Management:** Manage student bills and billing records.
- **Inventory Management:** Maintain inventory records and track usage.
- **Complaints Management:** View and manage student complaints.
- **Notices:** Publish notices for students.
- **Leave/Rebate Management:** Manage student leave and rebate-related records.

### 🎓 Student Features

- **Student Dashboard:** Access student-related information and services.
- **Attendance:** View meal attendance records.
- **Menu:** Check available meals and menu details.
- **Billing:** View bills and payment-related information.
- **Complaints:** Submit complaints related to mess services.
- **Notices:** View announcements published by the administration.
- **Leave/Rebate:** Access leave and rebate-related functionality.
- **Student Profile:** View and manage profile information.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime for the backend |
| Express.js | Server and routing |
| EJS | Dynamic server-rendered pages |
| HTML, CSS, JavaScript | Frontend structure, styling, and interactions |
| MySQL | Relational database |
| mysql2 | MySQL database connectivity |

## 🏗️ Application Architecture

The application follows a client-server architecture:

1. **Frontend:** EJS templates render the user interface.
2. **Backend:** Node.js and Express.js handle requests, routes, and application logic.
3. **Database:** MySQL stores and retrieves application records.
4. **Authentication:** Separate Student and Admin sessions support role-based access control.

## ⚙️ Installation and Setup

### Prerequisites

Install the following software before running the project:

- **Node.js and npm:** [Download Node.js](https://nodejs.org/en/download)
- **MySQL Server:** [Download MySQL](https://dev.mysql.com/downloads/mysql/)
- **Git:** [Download Git](https://git-scm.com/install/)

### 1. Clone the Repository

```bash
git https://github.com/K-S-Patel/Smart_Mess.git
cd Smart_Mess
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file using `.env.example` as a reference and configure your local MySQL credentials and other required variables.

### 4. Start the Application

```bash
node server.js
```

Follow the application's configured local URL to access the application in your browser.

Open the local URL and port configured by the application in your browser.

## 🗄️ Database Operations

The backend connects to MySQL and supports CRUD operations:

- **Create:** Insert new records.
- **Read:** Retrieve and display records.
- **Update:** Modify existing records.
- **Delete:** Remove records.

Database migrations are used to manage database setup.

## 🔐 Authentication and Access Control

- Separate Student and Admin login interfaces.
- Session-based authentication.
- Role-based access control to separate student and administrative functionality.

## 📸 Screenshots

Screenshots of the Student Dashboard, Admin Dashboard, Attendance Management, Menu Management, and Billing pages can be added here.

*Screenshots will be added in a future update.*

## 🚀 Future Improvements

Potential enhancements may include:

- Deployment for online access.
- Improved reports and analytics.
- Automated notifications for important mess updates.


## Kamal Singh Patel ##

- GitHub: [K-S-Patel](https://github.com/K-S-Patel)

---

*Developed as a full-stack web development project using Node.js, Express.js, EJS, and MySQL.*