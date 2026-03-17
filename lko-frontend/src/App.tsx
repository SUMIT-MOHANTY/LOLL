import React from 'react';
import { Routes, Route } from 'react-router-dom';
import routes from './routes';
import NavBar from './components/NavBar';
import NavBarResponsive from './components/NavBarResponsive';

const App: React.FC = () => (
  <>
    <NavBar />
    <NavBarResponsive />
    <Routes>{routes}</Routes>
  </>
);

export default App;
