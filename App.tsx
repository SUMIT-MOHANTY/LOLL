import React from 'react';
import { Outlet } from 'react-router-dom';
import './global.css';

const App: React.FC = () => {
  return (
    <div className="app">
      <header>
        <h1>My Application</h1>
      </header>
      <main>
        {/* Router outlet - child routes will render here */}
        <Outlet />
      </main>
    </div>
  );
};

export default App;
