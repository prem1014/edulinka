import React from 'react';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppNavbar from '../Layout/Navbar.component';
import routesConfig from './routes.config';


const router = createBrowserRouter([
  {
    path: "/",
    element: <AppNavbar />,
    children: [...routesConfig]
  },
],{
    basename: import.meta.env.BASE_URL,
  });

const AppRoutes = () => {

    return (
        <>
            <RouterProvider router={router} />
        </>
    )
}

export default AppRoutes;