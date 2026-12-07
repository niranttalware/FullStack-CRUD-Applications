# StaffDesk – Employee Management System

StaffDesk is a full stack CRUD app: Angular frontend + Spring Boot backend + MySQL.

```
backend/    Spring Boot 3 (Java 21, Maven) – REST API on http://localhost:8080/api/v1/employees
frontend/   Angular app – UI on http://localhost:4200
```

## Prerequisites
- Java 21, Node.js + Angular CLI, MySQL 8
- A MySQL database named `emp_manag_system` (tables are created automatically)
- Database credentials are read from environment variables (never stored in the repo):
  - `DB_PASSWORD` (required)
  - `DB_USERNAME` (optional, defaults to `root`)

## Run (two terminals)

Set the DB password once (then open a new terminal):
```powershell
setx DB_PASSWORD "your-mysql-password"
```

Backend:
```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

Frontend:
```powershell
cd frontend
npm install     # first time only
ng serve
```

Open http://localhost:4200
