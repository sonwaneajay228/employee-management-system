# Employee Management System

A Full Stack Employee Management System built using Spring Boot, REST API, MySQL, HTML, CSS, and JavaScript.
This application allows users to manage employee records by performing CRUD operations (Create, Read, Update, Delete).

---

## Features

* Add new employee
* View employee list
* Update employee details
* Delete employee
* REST API based backend
* MySQL database integration
## Technologies Used

### Frontend

* HTML
* CSS
* JavaScript
* Fetch API

### Backend

* Java
* Spring Boot
* Spring Data JPA
* REST APIs

### Database

* MySQL

### Build Tool

* Maven

### Version Control

* Git & GitHub

## 📂 Project Structure

```
employee-management-system
│
├── src/main/java/com/mkcl/employeemanagement
│
│   ├── controller
│   │       EmployeeController.java
│   │
│   ├── service
│   │       EmployeeService.java
│   │       EmployeeServiceImpl.java
│   │
│   ├── repository
│   │       EmployeeRepository.java
│   │
│   ├── entity
│   │       Employee.java
│   │
│   └── EmployeeManagementApplication.java
│
├── src/main/resources
│       application.properties
│
├── src/main/resources/static
│       index.html
│       style.css
│       script.js
│
└── pom.xml
```

---

## 🗄️ Database Structure

Database: `mkcl_employee_db`

Table: `employees`

| Column     | Type               |
| ---------- | ------------------ |
| id         | Long (Primary Key) |
| name       | String             |
| department | String             |
| salary     | Double             |

---

## ⚙️ Setup and Installation

### 1️⃣ Clone the Repository

```
git clone https://github.com/yourusername/employee-management-system.git
```

### 2️⃣ Open the Project

Open the project in any IDE:

* IntelliJ IDEA
* Eclipse
* Spring Tool Suite (STS)
* VS Code

---

### 3️⃣ Create MySQL Database

```
CREATE DATABASE mkcl_employee_db;
```

---

### 4️⃣ Configure Database

Update `application.properties`

```
spring.datasource.url=jdbc:mysql://localhost:3306/mkcl_employee_db
spring.datasource.username=root
spring.datasource.password=root

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

---

### 5️⃣ Run the Application

Run the main class:

```
EmployeeManagementApplication.java
```

The application will start at:

```
http://localhost:8080
```

---

## 🔗 REST API Endpoints

| Method | Endpoint            | Description       |
| ------ | ------------------- | ----------------- |
| POST   | /api/employees      | Add Employee      |
| GET    | /api/employees      | Get All Employees |
| PUT    | /api/employees/{id} | Update Employee   |
| DELETE | /api/employees/{id} | Delete Employee   |

---

## 🧠 Application Workflow

```
Frontend (HTML, CSS, JS)
        ↓
REST API (Spring Boot Controller)
        ↓
Service Layer (Business Logic)
        ↓
Repository Layer (JPA)
        ↓
MySQL Database
```
## 📌 Future Improvements

* Add authentication using Spring Security
* Implement pagination
* Add search functionality
* Integrate Vue or React frontend
* Docker deployment

---

## 👨‍💻 Author

**Ajay Sonwane**

GitHub: https://github.com/yourusername


