import { Outlet } from "react-router-dom";

import Navbar from "../components/common/Navbar";
import Sidebar from "../components/common/Sidebar";

function DashboardLayout() {

    return (

        <div className="h-screen bg-slate-100">

            {/* Fixed Sidebar */}
            <div className="fixed left-0 top-0 h-screen w-64">
                <Sidebar />
            </div>

            {/* Fixed Navbar + Main Content */}
            <div className="ml-64">

                <Navbar />

                <main className="mt-16 h-[calc(100vh-4rem)] overflow-y-auto p-8">

                    <Outlet />

                </main>

            </div>

        </div>

    );

}

export default DashboardLayout;