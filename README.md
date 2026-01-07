# Supa Smoothies

**Supa Smoothies** is a web application for managing and sharing smoothie recipes. Built with React and powered by Supabase, it allows users to create, view, update, and delete smoothie recipes in real-time.

## Features

- **Browse Smoothies**: View a grid of available smoothie recipes.
- **Create Recipe**: Add new smoothie recipes with a title, method, and rating.
- **Update Recipe**: Edit existing smoothie details.
- **Delete Recipe**: Remove recipes you no longer want.
- **Sort/Order**: dynamically order smoothies by Created Time, Title, or Rating.
- **Responsive Design**: Works on desktop and mobile.

## Tech Stack

- **Frontend**: React.js (Create React App)
- **Routing**: React Router Dom
- **Backend/Database**: Supabase (PostgreSQL)
- **Styling**: CSS Modules / Standard CSS

## Getting Started

### Prerequisites

- Node.js installed on your machine.
- A Supabase project set up with a `smoothies` table.

### Installation

1.  **Clone the repository** (if applicable) or download the source code.
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Configure Supabase**:
    - Ensure you have a `src/config/supabaseClient.js` file configured with your Supabase URL and Anon Key.
4.  **Run the application**:
    ```bash
    npm start
    ```
    Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Scripts

- `npm start`: Runs the app in development mode.
- `npm run build`: Builds the app for production to the `build` folder.

## License

This project was created for educational purposes.
