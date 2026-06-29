import { useNavigate } from "react-router-dom";

const classes = [
    {
        id: 1,
        courseId: 101,
        courseName: "Operating Systems",
        courseCode: "CS301",
        professorId: 2,
        professorName: "Dr. Rajesh Sharma",
        academicYear: 2025,
        term: "MONSOON",
        section: "A",
        credits: 4,
        department: "Computer Science",
        createdAt: "10 Jun 2025",
        updatedAt: "28 Jun 2025",
    },
    {
        id: 2,
        courseId: 102,
        courseName: "Database Systems",
        courseCode: "CS302",
        professorId: 2,
        professorName: "Dr. Rajesh Sharma",
        academicYear: 2025,
        term: "MONSOON",
        section: "B",
        credits: 3,
        department: "Computer Science",
        createdAt: "12 Jun 2025",
        updatedAt: "28 Jun 2025",
    },
];

function Classes() {

    const navigate = useNavigate();

    return (

        <div className="space-y-8">

            <div className="flex items-center justify-between">

                <div>

                    <h1 className="text-4xl font-bold text-slate-900">
                        Classes
                    </h1>

                    <p className="mt-2 text-slate-500">
                        Browse all classes taught by you.
                    </p>

                </div>

                <button
                    onClick={() => navigate("/professor/classes/create")}
                    className="rounded-lg bg-slate-900 px-6 py-3 font-medium text-white hover:bg-slate-800"
                >
                    + Create Class
                </button>

            </div>

            <div className="flex items-center gap-4">

                <label className="font-medium text-slate-700">
                    Academic Year
                </label>

                <select className="rounded-lg border border-slate-300 bg-white px-4 py-2">

                    <option>2025</option>
                    <option>2024</option>
                    <option>2023</option>

                </select>

            </div>

            <div className="space-y-6">

                {classes.map((cls) => (

                    <div
                        key={cls.id}
                        className="rounded-xl bg-white p-8 shadow"
                    >

                        <div className="mb-6 flex items-start justify-between">

                            <div>

                                <h2 className="text-2xl font-bold text-slate-900">
                                    {cls.courseName}
                                </h2>

                                <p className="text-slate-500">
                                    {cls.courseCode}
                                </p>

                            </div>

                            <button
                                onClick={() =>
                                    navigate(`/professor/classes/${cls.id}`)
                                }
                                className="rounded-lg border border-slate-300 px-5 py-2 hover:bg-slate-100"
                            >
                                View Details →
                            </button>

                        </div>

                        <div className="grid grid-cols-2 gap-y-4 lg:grid-cols-4">

                            <div>
                                <p className="text-sm text-slate-500">
                                    Course ID
                                </p>
                                <p>{cls.courseId}</p>
                            </div>

                            <div>
                                <p className="text-sm text-slate-500">
                                    Professor
                                </p>
                                <p>{cls.professorName}</p>
                            </div>

                            <div>
                                <p className="text-sm text-slate-500">
                                    Professor ID
                                </p>
                                <p>{cls.professorId}</p>
                            </div>

                            <div>
                                <p className="text-sm text-slate-500">
                                    Academic Year
                                </p>
                                <p>{cls.academicYear}</p>
                            </div>

                            <div>
                                <p className="text-sm text-slate-500">
                                    Term
                                </p>
                                <p>{cls.term}</p>
                            </div>

                            <div>
                                <p className="text-sm text-slate-500">
                                    Section
                                </p>
                                <p>{cls.section}</p>
                            </div>

                            <div>
                                <p className="text-sm text-slate-500">
                                    Credits
                                </p>
                                <p>{cls.credits}</p>
                            </div>

                            <div>
                                <p className="text-sm text-slate-500">
                                    Department
                                </p>
                                <p>{cls.department}</p>
                            </div>

                            <div>
                                <p className="text-sm text-slate-500">
                                    Created At
                                </p>
                                <p>{cls.createdAt}</p>
                            </div>

                            <div>
                                <p className="text-sm text-slate-500">
                                    Updated At
                                </p>
                                <p>{cls.updatedAt}</p>
                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </div>

    );

}

export default Classes;