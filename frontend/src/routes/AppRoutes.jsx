import { Routes, Route } from "react-router-dom";
import LandingPage from "../pages/website/LandingPage";
import Dashboard from "../pages/admin/Dashboard";
import AdminRoute from "./AdminRoute";

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route
                path="/admin/*"
                element={
                    <AdminRoute>
                        <Dashboard />
                    </AdminRoute>
                }
            />
        </Routes>
    );
}

export default AppRoutes;
