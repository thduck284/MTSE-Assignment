import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles/global.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import RegisterPage from "./pages/register";
import UserPage from "./pages/user";
import HomePage from "./pages/home";
import LoginPage from "./pages/login";
import ForgotPasswordPage from "./pages/forget-password";
import { AuthWrapper } from "./components/context/auth.context";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "home", element: <HomePage /> },
      { path: "user", element: <UserPage /> },
      { path: "register", element: <RegisterPage /> },
      { path: "login", element: <LoginPage /> },
      { path: "forgot-password", element: <ForgotPasswordPage /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthWrapper>
      <RouterProvider router={router} />
    </AuthWrapper>
  </React.StrictMode>
);
