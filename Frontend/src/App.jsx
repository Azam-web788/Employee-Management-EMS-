import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Dashboard from "./pages/admin section/Dashboard";
import Admin from "./pages/admin section/Admin";
import Login from "./pages/login";
import CreateEmployee from "./pages/admin section/Employees";
import Employee from "./pages/employee section/employee";
import Profile from "./pages/profile";
import Singleemployee from "./pages/admin section/Singleemployee";
import Departemnt from "./pages/admin section/Departemnt";
import Leaves from "./pages/admin section/Leaves";
import Myleaves from "./pages/Myleaves";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Employee />,
    children : [
      {
        path: "profile",
        element: <Profile />,
      },
      {
        path: "myleaves",
        element: <Myleaves />,
      }
    ]
  },
  {
    path: "/admin",
    element: <Admin />,
    children: [
      {
        path: "employees",
        element: <CreateEmployee />,
      },
      {
        path: "dashboard",
        element: <Dashboard />,
      },
      {
        path: "profile",
        element: <Profile />,
      },
      {
        path: "department",
        element: <Departemnt />,
      },
      {
        path: "leaves",
        element: <Leaves />,
      },
      {
        path: "myleaves",
        element: <Myleaves />,
      },
      {
        path: "singleEmployee/:id",
        element: <Singleemployee />,
      },
    ],
  },
  {
    path: "/login",
    element: <Login />,
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
