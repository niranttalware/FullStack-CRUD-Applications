# Full Stack CRUD Applications

A collection of full stack CRUD applications built with Angular and React on the frontend, and Spring Boot or Node.js on the backend.

| Project | Description | Stack |
|---|---|---|
| [Employee_Management](./Employee_Management) | **StaffDesk** – employee management system | Angular, Spring Boot, MySQL |
| [BookVault](./BookVault) | Book collection manager | React, Node.js, MongoDB |
| [Cars_Management](./Cars_Management) | **GarageHub** – car inventory with image upload | Angular, Node.js, MySQL |
| [Movie_Management](./Movie_Management) | **MovieDock** – movie library with search and generated posters | Angular, Node.js, MongoDB |

Each project folder has its own run instructions. Credentials are never committed:
- Spring Boot / MySQL apps read `DB_USERNAME` and `DB_PASSWORD` from environment variables.
- Node.js apps read a local `.env` file (copy `.env.example` and fill in the values).

## Structure
Every project uses the same layout:

```
<Project>/
├── backend/    API server (Spring Boot or Node.js)
└── frontend/   UI (Angular or React)
```
