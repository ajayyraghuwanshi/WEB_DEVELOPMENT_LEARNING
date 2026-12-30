 
import React from "react";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router";

import LoginPageDesign from "../components/LoginPageDesign";
import RegisterPage from "../pages/RegisterPage";
import AuthLayout from "../layouts/AuthLayout";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import Shop from "../pages/Shop";
import About from "../pages/About";
import CartDesign from "../components/CartDesign";

const AppRoute = () => {
  const routess = createBrowserRouter([
    {
      path: "/",
      element: <AuthLayout />,
      children: [
        {
          index: true,
          element: <Navigate to="/login" replace />,
        },
        {
          path: "login",
          element: <LoginPageDesign />,
        },
        {
          path: "register",
          element: <RegisterPage />,
        },
      ],
    },

    {
      path: "/main",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <Navigate to="/main/home" replace />,
        },
        {
          path: "home",
          element: <Home />,
        },
         {
          path: "shop",
          element:<Shop/>,
        },
        {
            path:"about",
            element:<About/>
        },
       
      ],
    },
  ]);

  return <RouterProvider router={routess} />;
};

export default AppRoute;
