import React, { useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes';
import Hero from './components/Hero';
import './App.css';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <BrowserRouter>
      <div className="app">
        <header className="app-header">
          <h1>React Application</h1>
        </header>

        <main>
          {error && (
            <div className="error-container">
              <p>Error: {error}</p>
              <button onClick={() => setError(null)}>Dismiss</button>
            </div>
          )}

          {isLoading ? (
            <div className="loading">Loading...</div>
          ) : (
            <>
              <Hero title="Welcome to the React App" />
              <AppRoutes />
            </>
          )}
        </main>

        <footer className="app-footer">
          <p>&copy; {new Date().getFullYear()} React App</p>
        </footer>
      </div>
    </BrowserRouter>
  );
};

export default App;
