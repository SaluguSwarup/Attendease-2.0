import { useNavigate, useParams } from "react-router-dom";

const classData = {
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
};

function ClassDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    return (

        <div className="space-y-8">

            <div className="flex items-center justify-between">

                <div>

                    <h1 className="text-4xl font-bold text-slate-900">
                        {classData.courseName}
                    </h1>

                    <p className="mt-2 text-slate-500">
                        Class ID : {id}
                    </p>

                </div>

                <button
                    onClick={() => navigate("/professor/classes")}
                    className="rounded-lg border border-slate-300 px-5 py-3 hover:bg-slate-100"
                >
                    ← Back to Classes
                </button>

            </div>

            <div className="rounded-xl bg-white p-8 shadow">

                <h2 className="mb-8 text-2xl font-semibold">
                    Class Information
                </h2>

                <div className="grid grid-cols-2 gap-y-6 lg:grid-cols-3">

                    <div>
                        <p className="text-sm text-slate-500">Course ID</p>
                        <p>{classData.courseId}</p>
                    </div>

                    <div>
                        <p className="text-sm text-slate-500">Course Name</p>
                        <p>{classData.courseName}</p>
                    </div>

                    <div>
                        <p className="text-sm text-slate-500">Course Code</p>
                        <p>{classData.courseCode}</p>
                    </div>

                    <div>
                        <p className="text-sm text-slate-500">Professor</p>
                        <p>{classData.professorName}</p>
                    </div>

                    <div>
                        <p className="text-sm text-slate-500">Professor ID</p>
                        <p>{classData.professorId}</p>
                    </div>

                    <div>
                        <p className="text-sm text-slate-500">Academic Year</p>
                        <p>{classData.academicYear}</p>
                    </div>

                    <div>
                        <p className="text-sm text-slate-500">Term</p>
                        <p>{classData.term}</p>
                    </div>

                    <div>
                        <p className="text-sm text-slate-500">Section</p>
                        <p>{classData.section}</p>
                    </div>

                    <div>
                        <p className="text-sm text-slate-500">Credits</p>
                        <p>{classData.credits}</p>
                    </div>

                    <div>
                        <p className="text-sm text-slate-500">Department</p>
                        <p>{classData.department}</p>
                    </div>

                    <div>
                        <p className="text-sm text-slate-500">Created At</p>
                        <p>{classData.createdAt}</p>
                    </div>

                    <div>
                        <p className="text-sm text-slate-500">Updated At</p>
                        <p>{classData.updatedAt}</p>
                    </div>

                </div>

            </div>

            <div className="flex gap-4">

                <button
                    className="rounded-lg bg-slate-900 px-6 py-3 text-white hover:bg-slate-800"
                >
                    Create Session
                </button>


                <button
                    onClick={() => navigate(`/professor/classes/${id}/sessions`)}
                >
                    View Sessions
                </button>

                <button
                    onClick={() => navigate(`/professor/classes/${id}/attendance`)}
                >
                    Attendance
                </button>
            </div>

        </div>

    );

}

export default ClassDetails;