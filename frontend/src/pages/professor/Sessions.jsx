import { useNavigate, useParams } from "react-router-dom";

const sessions = [
    {
        id: 15,
        lectureNumber: 15,
        topic: "Deadlocks",
        lectureDate: "28 June 2026 (Thursday)",
    },
    {
        id: 14,
        lectureNumber: 14,
        topic: "Process Synchronization",
        lectureDate: "25 June 2026 (Monday)",
    },
    {
        id: 13,
        lectureNumber: 13,
        topic: "CPU Scheduling",
        lectureDate: "22 June 2026 (Friday)",
    },
    {
        id: 12,
        lectureNumber: 12,
        topic: "Process Management",
        lectureDate: "20 June 2026 (Wednesday)",
    },
];

function Sessions() {

    const { id } = useParams();
    const navigate = useNavigate();

    return (

        <div className="space-y-8">

            <div className="flex items-center justify-between">

                <div>

                    <h1 className="text-4xl font-bold text-slate-900">
                        Sessions
                    </h1>

                    <p className="mt-2 text-slate-500">
                        Operating Systems
                    </p>

                    <p className="text-slate-500">
                        CS301 • Section A
                    </p>

                </div>

                <button
                    onClick={() => navigate(`/professor/classes/${id}`)}
                    className="rounded-lg border border-slate-300 px-5 py-3 hover:bg-slate-100"
                >
                    ← Back
                </button>

            </div>

            <div className="space-y-6">

                {sessions.map((session) => (

                    <div
                        key={session.id}
                        className="rounded-xl bg-white p-8 shadow"
                    >

                        <div className="mb-6 flex items-start justify-between">

                            <div>

                                <h2 className="text-2xl font-bold text-slate-900">
                                    {session.topic}
                                </h2>

                                <p className="mt-2 text-slate-500">
                                    Lecture Number : {session.lectureNumber}
                                </p>

                            </div>

                            <div className="text-right">

                                <p className="font-medium text-slate-700">
                                    {session.lectureDate}
                                </p>

                            </div>

                        </div>

                        <div className="flex justify-end">

                            <button
                                onClick={() =>
                                    navigate(
                                        `/professor/classes/${id}/sessions/${session.id}`
                                    )
                                }
                                className="rounded-lg bg-slate-900 px-6 py-3 text-white hover:bg-slate-800"
                            >
                                View Attendees →
                            </button>

                        </div>

                    </div>

                ))}

            </div>

        </div>

    );

}

export default Sessions;