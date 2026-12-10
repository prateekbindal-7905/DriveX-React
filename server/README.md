# DriveX Spring Boot API

This is the existing Maven/Spring Initializr project, extended with REST controllers, services, repositories, DTOs, JPA entities, CORS, and initial vehicle data.

## Requirements

- Java 21
- MySQL running locally
- Database `drivex_db` created in MySQL Workbench or with `CREATE DATABASE drivex_db;`

## Configure and run

Set `DRIVEX_DB_USERNAME` and `DRIVEX_DB_PASSWORD` to your local MySQL credentials. Defaults in `application.properties` are `root` / `root`; override them if your MySQL installation differs.

```powershell
.\mvnw.cmd test
.\mvnw.cmd spring-boot:run
```

The API listens on port 8080. Hibernate uses `ddl-auto=update` for local development. The backend inserts the original 21 cars when the `cars` table is empty. Set `DRIVEX_ADMIN_USERNAME`, `DRIVEX_ADMIN_EMAIL`, and `DRIVEX_ADMIN_PASSWORD` to configure the admin login; the development defaults are `admin`, `admin@drivex.com`, and `drivex123`.

See the repository [README](../README.md) for all REST endpoints, frontend startup commands, MySQL setup, and the module overview.

Customer registration stores the required full name, unique username, email, BCrypt password hash, phone number, date of birth, and gender in the existing `users` table. Passwords must contain at least 8 characters. Profile details use `GET /api/auth/profile/{userId}` and `PUT /api/auth/profile/{userId}`; the update request does not accept an email or password. `GET /api/auth/users/count` returns the number of registered customer rows for the admin dashboard. Admin credentials are configured separately and are not stored in the `users` table.
