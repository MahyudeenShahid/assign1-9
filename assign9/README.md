# Assignment 9: User Database API (MongoDB & Mongoose Integration)

## 📌 Project Overview
This project is a RESTful API built to manage a User Database. It demonstrates the integration of a Node.js & Express.js server with a MongoDB database using Mongoose.

## 🛠️ Technologies Used
- **Node.js**: JavaScript runtime environment.
- **Express.js**: Web framework for Node.js API development.
- **MongoDB**: NoSQL database for flexible data storage.
- **Mongoose**: Object Data Modeling (ODM) library for MongoDB and Node.js.

## 📋 Requirements Fulfilled
- ✅ **Create schemas & models**: Implemented a `User` schema with fields for `name`, `email` (unique), and `age`.
- ✅ **Connect MongoDB**: Successfully established a connection to a local MongoDB instance.
- ✅ **Perform CRUD operations**: Set up complete Create, Read, Update, and Delete routes.

## 🚀 How to Run the Project

1. **Install Dependencies**:
   ```bash
   npm install
   ```
2. **Ensure MongoDB is Running**:
   Make sure your local MongoDB server is active on `mongodb://127.0.0.1:27017`.

3. **Start the Server**:
   ```bash
   npm start
   ```
   The server will run on `http://localhost:3000`.

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/users` | Create a new user (Requires `name`, `email`, `age` in JSON body). |
| GET | `/api/users` | Retrieve all users from the database. |
| GET | `/api/users/:id` | Retrieve a specific user by their MongoDB `_id`. |
| PUT | `/api/users/:id` | Update an existing user's details. |
| DELETE | `/api/users/:id` | Delete a user by their MongoDB `_id`. |

## 🎯 Learning Outcomes Achieved
- Understood fundamental **NoSQL concepts** for flexible data storage.
- Created and validated **Mongoose schemas**.
- Successfully accomplished backend to **Database integration**.
