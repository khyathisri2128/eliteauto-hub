import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Home from "./components/Home";
import About from "./components/About";
import Register from "./components/Register";
import Login from "./components/Login";
import CarDetails from "./components/CarDetails";
import Dashboard from "./components/Dashboard";
import Inventory from "./components/Inventory";
import CustomersSales from "./components/CustomersSales";
import Models from "./components/Models";
import MyBookings from "./components/MyBookings";
import ProtectedRoute from "./components/ProtectedRoute";
import Help from "./components/Help";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            { index: true, element: <Home /> },
            { path: "about", element: <About /> },
            { path: "register/:role", element: <Register /> },
            { path: "login", element: <Login /> },

            {
                path: "cars/:id",
                element: (
                    <ProtectedRoute>
                        <CarDetails />
                    </ProtectedRoute>
                ),
            },

            {
                path: "dashboard",
                element: (
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                ),
            },
            {
                path: "inventory",
                element: (
                    <ProtectedRoute>
                        <Inventory />
                    </ProtectedRoute>
                ),
            },
            {
                path: "customers-sales",
                element: (
                    <ProtectedRoute>
                        <CustomersSales />
                    </ProtectedRoute>
                ),
            },

            { path: "models", element: <Models /> },

            {
                path: "my-bookings",
                element: (
                    <ProtectedRoute>
                        <MyBookings />
                    </ProtectedRoute>
                ),
            },

            { path: "help", element: <Help /> }
        ],
    },
]);
