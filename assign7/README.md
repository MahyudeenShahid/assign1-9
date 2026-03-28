# Assignment 6: React CRUD Application
## Task Management App (React)

This project is a React-based CRUD application designed to function as a Task Manager. It fulfills the requirements for Assignment 6, focusing on state management, functional components, and building a strongly component-based architecture.

### 🛠️ Technologies
- **React JS** (using Vite)
- **JavaScript (ES6)**
- **CSS**

### 📋 Features Implemented (Requirements)
- **Component-based Structure:** Splitting logic into reusable partials: `App`, `TaskForm`, `TaskList`, and `TaskItem`.
- **State Management:** Effectively controlling a list of properties using React's `useState` hook.
- **Add Tasks:** Creating objects tied to unique IDs and dynamically pushing them into the state array.
- **Edit Tasks:** Filling up the form interface dynamically based on a state ID match, updating object parameters within an array map function, and switching standard buttons out.
- **Delete Tasks:** Managing clean un-mounts removing matching items via standard Javascript array filtering logic.

### 🎯 Learning Outcomes Achieved
- Core **React basics**.
- Mastered robust **State management** logic.
- Building for maintainability through **Component reusability**.

### 🚀 How to Run Locally

1. Open your terminal and change directories into `assign7`:
   ```bash
   cd assign7
   ```

2. Assure all required standard Javascript module Node packages are updated:
   ```bash
   npm install
   ```

3. Fire up the Vite development server:
   ```bash
   npm run dev
   ```

4. Go hit your application endpoint (usually mapped default to `http://localhost:5173`).