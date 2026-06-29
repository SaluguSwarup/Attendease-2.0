import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getClassesService } from "../../services/professor.service";
function Classes() {
    const navigate = useNavigate();
    const currentYear = new Date().getFullYear();

    const [year, setYear] = useState(currentYear);

    const [classes, setClasses] = useState([]);

    useEffect(() => {

        async function load() {

            try {

                const data = await getClassesService(year);

                setClasses(data);

            }
            catch (err) {

                console.error(err);

            }

        }

        load();

    }, [year]);

    return (

        <div className="space-y-6">

            <div className="flex items-center justify-between">

                <h1 className="text-3xl font-bold">

                    Classes

                </h1>

                <button
                    className="rounded bg-blue-600 px-4 py-2 text-white"
                >
                    + Create Class
                </button>

            </div>

            <div>

                <select
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="rounded border p-2"
                >

                    <option value={2026}>2026</option>
                    <option value={2025}>2025</option>
                    <option value={2024}>2024</option>
                    <option value={2023}>2023</option>

                </select>

            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

                {classes.map(cls => (

                    <div
                        key={cls.id}
                        className="rounded-xl bg-white p-6 shadow"
                    >

                        <h2 className="text-xl font-semibold">

                            {cls.course.courseCode}

                        </h2>

                        <p>

                            {cls.course.courseName}

                        </p>

                        <p>

                            {cls.course.department}

                        </p>

                        <p>

                            {cls.academicYear}

                        </p>

                        <p>

                            {cls.term}

                        </p>

                        <p>

                            Section {cls.section}

                        </p>

                        <button
                            className="mt-4 rounded bg-slate-800 px-4 py-2 text-white"
                            onClick={() =>
                                navigate(`/professor/classes/${cls.id}`)
                            }
                        >
                            View Details
                        </button>
                    </div>

                ))}

            </div>

        </div>

    );

}

export default Classes;