import useAuth from "../../hooks/useAuth";

function Dashboard() {

    const { user } = useAuth();

    return (

        <div className="space-y-8">

            <div>

                <h1 className="text-4xl font-bold text-slate-900">
                    Dashboard
                </h1>

                <p className="mt-3 text-xl text-slate-700">
                    Good Morning, {user?.name} 👋
                </p>

                <p className="text-slate-500">
                    {user?.department} • Year {user?.year}
                </p>

            </div>

            <div className="grid grid-cols-1 overflow-hidden rounded-xl bg-white shadow-lg lg:grid-cols-3">

                {/* Profile Picture */}

                <div className="flex items-center justify-center border-b p-10 lg:border-b-0 lg:border-r">

                    <div className="flex h-56 w-56 items-center justify-center rounded-full bg-slate-200 text-7xl font-bold text-slate-600">

                        {user?.name?.charAt(0)}

                    </div>

                </div>

                {/* Student Information */}

                <div className="p-10 lg:col-span-2">

                    <h2 className="mb-8 text-2xl font-semibold text-slate-800">
                        Student Information
                    </h2>

                    <div className="grid grid-cols-[180px_1fr] gap-y-6">

                        <span className="font-medium text-slate-500">
                            ID
                        </span>

                        <span>{user?.id}</span>

                        <span className="font-medium text-slate-500">
                            Roll Number
                        </span>

                        <span>{user?.rollNumber}</span>

                        <span className="font-medium text-slate-500">
                            Name
                        </span>

                        <span>{user?.name}</span>

                        <span className="font-medium text-slate-500">
                            Email
                        </span>

                        <span>{user?.email}</span>

                        <span className="font-medium text-slate-500">
                            Department
                        </span>

                        <span>{user?.department}</span>

                        <span className="font-medium text-slate-500">
                            Year
                        </span>

                        <span>{user?.year}</span>

                        <span className="font-medium text-slate-500">
                            Created At
                        </span>

                        <span>{user?.createdAt}</span>

                        <span className="font-medium text-slate-500">
                            Updated At
                        </span>

                        <span>{user?.updatedAt}</span>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;