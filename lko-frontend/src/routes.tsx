import React from 'react';
import { RouteObject } from 'react-router-dom';
import HomePage from './pages/HomePage';

const routes: RouteObject[] = [
  { path: '/', element: <HomePage /> },
  { path: '*', element: <div>404 Not Found</div> },
];

export default routes;
