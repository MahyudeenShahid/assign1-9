# Assignment 8: Backend Development (Node + Express)

## Project Title
REST API for User Management

## Description
This project is a functional, structured RESTful API developed using Node.js and Express.js. It manages an in-memory collection of users while demonstrating foundational backend routing, Express middleware management, and the `Controller-Route` separation pattern.

## Technologies
- Node.js
- Express.js

## Architecture & Principles Addressed
- **RESTful Endpoints:** Endpoints are correctly separated by HTTP verbs (GET, POST, PUT, DELETE) and operate on the `/api/users` resource.
- **Express Router:** Modular route handlers are employed via `express.Router()`.
- **Controller Pattern:** Business logic is decoupled from routing using a dedicated `controllers` directory.
- **JSON Body Parsing:** Standard Express `express.json()` middleware is used to handle incoming request payloads.

## API Endpoints Overview
| HTTP Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/users` | Fetch all users |
| `GET` | `/api/users/:id` | Fetch a single user by ID |
| `POST` | `/api/users` | Create a new user (Requires `name` and `email` in body) |
| `PUT` | `/api/users/:id` | Update an existing user's details |
| `DELETE` | `/api/users/:id` | Drop a given user from the data store |

## Setup & Running Instructions

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Start the Server:**
   ```bash
   node index.js
   ```

3. The server will run on `http://localhost:5000`. You can test the endpoints using a tool like [Postman](https://www.postman.com/), [Insomnia](https://insomnia.rest/), or `curl`.
