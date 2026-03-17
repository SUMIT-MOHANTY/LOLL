import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Wrap rendering in a try-catch to capture and log errors
try {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  console.log(' React app mounted successfully');
} catch (error) {
  console.error(' Error mounting React app:', error);
}
