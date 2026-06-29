import { Routes, Route } from "react-router-dom";

import ProtectedRoute from "./ProtectedRoute";
import DashboardLayout from "../layouts/DashboardLayout";

import Login from "../pages/auth/Login";

// Professor Pages
import Dashboard from "../pages/professor/Dashboard";
import Classes from "../pages/professor/Classes";
import CreateClass from "../pages/professor/CreateClass";
import ClassDetails from "../pages/professor/ClassDetails";
import Sessions from "../pages/professor/Sessions";
import SessionDetails from "../pages/professor/SessionDetails";
import Attendance from "../pages/professor/Attendance";
import Analytics from "../pages/professor/Analytics";
import Profile from "../pages/professor/Profile";

function AppRoutes() {

    return (

        <Routes>

            {/* Public */}

            <Route
                path="/"
                element={<Login />}
            />

            {/* Protected */}

            <Route element={<ProtectedRoute />}>

                <Route
                    path="/professor"
                    element={<DashboardLayout />}
                >

                    {/* Dashboard */}

                    <Route
                        path="dashboard"
                        element={<Dashboard />}
                    />

                    {/* Classes */}

                    <Route
                        path="classes"
                        element={<Classes />}
                    />

                    <Route
                        path="classes/create"
                        element={<CreateClass />}
                    />

                    <Route
                        path="classes/:id"
                        element={<ClassDetails />}
                    />

                    <Route
                        path="classes/:id/sessions"
                        element={<Sessions />}
                    />

                    <Route
                        path="classes/:id/sessions/:sessionId"
                        element={<SessionDetails />}
                    />

                    <Route
                        path="classes/:id/attendance"
                        element={<Attendance />}
                    />

                    {/* Analytics */}

                    <Route
                        path="analytics"
                        element={<Analytics />}
                    />

                    {/* Profile */}

                    <Route
                        path="profile"
                        element={<Profile />}
                    />

                </Route>

            </Route>

        </Routes>

    );

}

export default AppRoutes;