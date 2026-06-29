import { useParams, useNavigate } from "react-router-dom";

const attendees = [
    {
        rollNumber: "23042001",
        name: "Rahul Kumar",
        department: "Computer Science",
        year: 2,
        markedAt: "10:01 AM",
        method: "AUTO",
    },
    {
        rollNumber: "23042002",
        name: "Amit Singh",
        department: "Computer Science",
        year: 2,
        markedAt: "10:02 AM",
        method: "AUTO",
    },
    {
        rollNumber: "23042003",
        name: "Riya Sharma",
        department: "Computer Science",
        year: 2,
        markedAt: "10:04 AM",
        method: "LEAVE",
    },
    {
        rollNumber: "23042004",
        name: "Vivek Patel",
        department: "Computer Science",
        year: 2,
        markedAt: "10:05 AM",
        method: "MANUAL",
    },
];

function SessionDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    return (

        <div className="space-y-8">

            <div className="flex items-start justify-between">

                <div>

                    <h1 className="text-4xl font-bold text-slate-900">
                        Deadlocks
                    </h1>

                    <p className="mt-2 text-slate-500">
                        Operating Systems
                    </p>

                    <p className="text-slate-500">
                        CS301
                    </p>

                    <p className="mt-4 text-slate-700">
                        Lecture Number : 15
                    </p>

                </div>

                <div className="text-right">

                    <p className="font-semibold text-slate-700">
                        28 June 2026 (Thursday)
                    </p>

                    <button
                        onClick={() =>
                            navigate(`/professor/classes/${id}/sessions`)
                        }
                        className="mt-6 rounded-lg border border-slate-300 px-5 py-2 hover:bg-slate-100"
                    >
                        ← Back
                    </button>

                </div>

            </div>

            <div className="rounded-xl bg-white shadow">

                <div className="border-b p-6">

                    <h2 className="text-2xl font-semibold">
                        Attendees
                    </h2>

                </div>

                <div className="overflow-x-auto">

                    <table className="min-w-full">

                        <thead className="bg-slate-100">

                            <tr>

                                <th className="px-6 py-4 text-left">
                                    Roll Number
                                </th>

                                <th className="px-6 py-4 text-left">
                                    Name
                                </th>

                                <th className="px-6 py-4 text-left">
                                    Department
                                </th>

                                <th className="px-6 py-4 text-left">
                                    Year
                                </th>

                                <th className="px-6 py-4 text-left">
                                    Marked At
                                </th>

                                <th className="px-6 py-4 text-left">
                                    Method
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {attendees.map((student) => (

                                <tr
                                    key={student.rollNumber}
                                    className="border-t"
                                >

                                    <td className="px-6 py-4">
                                        {student.rollNumber}
                                    </td>

                                    <td className="px-6 py-4">
                                        {student.name}
                                    </td>

                                    <td className="px-6 py-4">
                                        {student.department}
                                    </td>

                                    <td className="px-6 py-4">
                                        {student.year}
                                    </td>

                                    <td className="px-6 py-4">
                                        {student.markedAt}
                                    </td>

                                    <td className="px-6 py-4">
                                        {student.method}
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            </div>

            <div className="flex justify-end">

                <button
                    className="rounded-lg bg-slate-900 px-6 py-3 text-white hover:bg-slate-800"
                >
                    Export CSV
                </button>

            </div>

        </div>

    );

}

export default SessionDetails;