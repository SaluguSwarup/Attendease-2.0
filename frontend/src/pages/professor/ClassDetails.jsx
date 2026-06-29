import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getClassService } from "../../services/professor.service";

function ClassDetails() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [cls, setClass] = useState(null);

    useEffect(() => {

        async function load() {

            try {

                const data = await getClassService(id);

                setClass(data);

            }
            catch (err) {

                console.error(err);

            }

        }

        load();

    }, [id]);

    if (!cls)
        return <h2>Loading...</h2>;

    return (

        <div className="space-y-8">

            <div className="flex items-center justify-between">

                <div>

                    <h1 className="text-4xl font-bold">

                        {cls.course.courseName}

                    </h1>

                    <p className="text-slate-500">

                        Class ID : {cls.id}

                    </p>

                </div>

                <button
                    onClick={() => navigate("/professor/classes")}
                    className="rounded border px-5 py-3"
                >

                    ← Back to Classes

                </button>

            </div>

            <div className="rounded-xl bg-white p-10 shadow">

                <h2 className="mb-8 text-2xl font-semibold">

                    Class Information

                </h2>

                <div className="grid grid-cols-3 gap-y-8">

                    <div>
                        <p className="text-slate-500">Course ID</p>
                        <p>{cls.course.id}</p>
                    </div>

                    <div>
                        <p className="text-slate-500">Course Name</p>
                        <p>{cls.course.courseName}</p>
                    </div>

                    <div>
                        <p className="text-slate-500">Course Code</p>
                        <p>{cls.course.courseCode}</p>
                    </div>

                    <div>
                        <p className="text-slate-500">Professor</p>
                        <p>{cls.professor.name}</p>
                    </div>

                    <div>
                        <p className="text-slate-500">Professor ID</p>
                        <p>{cls.professor.id}</p>
                    </div>

                    <div>
                        <p className="text-slate-500">Academic Year</p>
                        <p>{cls.academicYear}</p>
                    </div>

                    <div>
                        <p className="text-slate-500">Term</p>
                        <p>{cls.term}</p>
                    </div>

                    <div>
                        <p className="text-slate-500">Section</p>
                        <p>{cls.section}</p>
                    </div>

                    <div>
                        <p className="text-slate-500">Credits</p>
                        <p>{cls.course.credits}</p>
                    </div>

                    <div>
                        <p className="text-slate-500">Department</p>
                        <p>{cls.course.department}</p>
                    </div>

                    <div>
                        <p className="text-slate-500">Created At</p>
                        <p>{new Date(cls.createdAt).toLocaleDateString()}</p>
                    </div>

                    <div>
                        <p className="text-slate-500">Updated At</p>
                        <p>{new Date(cls.updatedAt).toLocaleDateString()}</p>
                    </div>

                </div>

            </div>

            <div className="flex gap-4">

                <button className="rounded bg-slate-900 px-6 py-3 text-white">

                    Create Session

                </button>

                <button
                    className="rounded border px-6 py-3"
                    onClick={() =>
                        navigate(`/professor/classes/${id}/sessions`)
                    }
                >

                    View Sessions

                </button>
                <button className="rounded border px-6 py-3">

                    Attendance

                </button>

            </div>

        </div>

    );

}

export default ClassDetails;