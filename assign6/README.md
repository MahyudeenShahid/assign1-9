# Assignment 5: React API Integration with Axios

## Project Title
Public API Data Viewer (React JS)

## Description
This application demonstrates fetching data from a public API using Axios in a React environment. It addresses modern asynchronous data loading, displaying loading states, handling errors seamlessly, and organizing the codebase into distinct logical components.

## Key Features & Learning Outcomes
- **Axios Integration:** Fetches data asynchronously from `https://jsonplaceholder.typicode.com/posts`.
- **Component Lifecycle:** Uses the `useEffect` hook to execute the API call upon component mounting.
- **State Management:** Uses the `useState` hook to control and display different states: Loading, Success, and Error.
- **Error Handling:** Gracefully handles API failures by displaying an error box that includes a 'Retry' functionality.
- **Modular Components:** The logic is broken down into `App`, `DataViewer`, and `PostCard` components for better organization.
- **Dynamic Content:** Renders the fetched list of posts continuously using the `.map()` function.

## Instructions
To run this application locally on your machine:

1. Navigate to the directory and install all node modules:
   ```bash
   npm install
   ```

2. Start the Vite development server:
   ```bash
   npm run dev
   ```

3. Open the link provided in your terminal in the browser.
