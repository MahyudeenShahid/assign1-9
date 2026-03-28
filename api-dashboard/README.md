# Assignment 7: React Hooks & useEffect
## API Dashboard in React

This project is a React-based API Dashboard built to fulfill the requirements for Assignment 7. It demonstrates the fundamental concepts of component lifecycles combined with external API integrations.

### 🛠️ Technologies
- **React JS**
- **JavaScript (ES6)**
- **CSS**
- **Axios** (for HTTP requests)

### 📋 Features Implemented (Requirements)
- **API Fetching:** Used the `useEffect` hook to trigger an asynchronous side effect on the component mount. Data is fetched using `Axios` from a placeholder REST API (`jsonplaceholder.typicode.com/users`).
- **Data Display:** Effectively parsed the JSON array response and dynamically rendered the information using a clean responsive card grid layout.
- **Handling Loading & Errors:** Handled UI feedback conditionally via React state. It initializes with a loading spinner, displays the cards upon a successful network call, and robustly handles/displays any network errors or request failures.

### 🎯 Learning Outcomes Achieved
- Applying side-effect fetching via **`useEffect`**.
- Handling React component **Lifecycle handling** asynchronously.
- Practical **API integration in React** with third-party libraries (`Axios`) and conditional rendering logic.

### 🚀 How to Run Locally

1. Open a terminal and navigate to the newly created project directory:
   ```bash
   cd api-dashboard
   ```

2. Make sure your dependencies are installed (including `axios`):
   ```bash
   npm install
   ```

3. Start the Vite development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit the local port (usually `http://localhost:5173`) to view the application.