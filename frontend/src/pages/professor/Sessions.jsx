import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getSessionsService } from "../../services/professor.service";

function Sessions() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [sessions, setSessions] = useState([]);
    console.log(sessions);

    useEffect(() => {

        async function load() {

            try {

                const data = await getSessionsService(id);

                setSessions(data);

            }
            catch (err) {

                console.error(err);

            }

        }

        load();

    }, [id]);

    if (!sessions.length)
        return <h2>No Sessions Found</h2>;

    const cls = sessions[0].class;

    return (

        <div className="space-y-8">

            <div className="flex items-center justify-between">

                <div>

                    <h1 className="text-4xl font-bold">

                        Sessions

                    </h1>

                    <p className="text-slate-500">

                        {cls.course.courseName}

                    </p>

                    <p className="text-slate-500">

                        {cls.course.courseCode} • Section {cls.section}

                    </p>

                </div>

                <button
                    className="rounded border px-5 py-3"
                    onClick={() =>
                        navigate(`/professor/classes/${id}`)
                    }
                >

                    ← Back

                </button>

            </div>

            {sessions.map(session => (

                <div
                    key={session.id}
                    className="flex items-center justify-between rounded-xl bg-white p-8 shadow"
                >

                    <div>

                        <h2 className="text-2xl font-semibold">

                            {session.topic}

                        </h2>

                        <p className="text-slate-500">

                            Lecture Number : {session.lectureNumber}

                        </p>

                    </div>

                    <div className="text-right">

                        <p className="mb-6">

                            {new Date(session.lectureDate).toLocaleDateString()}
                        </p>

                        <button
                            className="rounded bg-slate-900 px-5 py-3 text-white"
                            onClick={() =>
                                navigate(
                                    `/professor/classes/${id}/sessions/${session.id}`
                                )
                            }
                        >

                            View Attendees →

                        </button>
                    </div>

                </div>

            ))}

        </div>

    );
}
export default Sessions;