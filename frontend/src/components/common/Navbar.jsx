import useAuth from "../../hooks/useAuth";

function Navbar() {

    const { user } = useAuth();

    return (
        <header className="fixed top-0 left-64 right-0 z-50 h-16 border-b border-slate-200 bg-white shadow-sm">

            <div className="flex h-full items-center justify-between px-8">

                <h1 className="text-xl font-semibold text-slate-800">
                    Professor Dashboard
                </h1>

                <div className="flex items-center gap-3">

                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-white font-semibold">
                        {user?.id}
                    </div>

                    <div className="text-right">

                        <p className="font-medium text-slate-800">
                            Dr. Rajesh Sharma
                        </p>

                        <p className="text-sm text-slate-500">
                            Professor
                        </p>

                    </div>

                </div>

            </div>

        </header>
    );

}

export default Navbar;