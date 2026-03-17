import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import HomePage from './HomePage';

// Define your application routes
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      // Add more routes as needed
      // {
      //   path: '/about',
      //   element: <AboutPage />,
      // },
      // {
      //   path: '/contact',
      //   element: <ContactPage />,
      // },
    ],
  },
]);

export default router;
