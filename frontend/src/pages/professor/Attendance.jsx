import { useNavigate, useParams } from "react-router-dom";

const students = [
    {
        rollNumber: "23042001",
        name: "Rahul Kumar",
        attendance: ["✔", "✔", "✖", "✔", "✔", "✔", "✔", "✔"],
        percentage: "87.5%",
    },
    {
        rollNumber: "23042002",
        name: "Amit Singh",
        attendance: ["✔", "✔", "✔", "✔", "✖", "✔", "✔", "✔"],
        percentage: "87.5%",
    },
    {
        rollNumber: "23042003",
        name: "Riya Sharma",
        attendance: ["✔", "✔", "✔", "✔", "✔", "✔", "✔", "✔"],
        percentage: "100%",
    },
    {
        rollNumber: "23042004",
        name: "Vivek Patel",
        attendance: ["✔", "✖", "✖", "✔", "✔", "✔", "✖", "✔"],
        percentage: "62.5%",
    },
];

function Attendance() {

    const { id } = useParams();
    const navigate = useNavigate();

    return (

        <div className="space-y-8">

            <div className="flex items-start justify-between">

                <div>

                    <h1 className="text-4xl font-bold text-slate-900">
                        Attendance
                    </h1>

                    <p className="mt-2 text-slate-600">
                        Operating Systems
                    </p>

                    <p className="text-slate-500">
                        CS301 • Section A
                    </p>

                    <div className="mt-5 space-y-1 text-slate-700">

                        <p>
                            Academic Year : <strong>2025</strong>
                        </p>

                        <p>
                            Term : <strong>MONSOON</strong>
                        </p>

                        <p>
                            Started On : <strong>10 June 2025</strong>
                        </p>

                    </div>

                </div>

                <button
                    onClick={() => navigate(`/professor/classes/${id}`)}
                    className="rounded-lg border border-slate-300 px-5 py-3 hover:bg-slate-100"
                >
                    ← Back
                </button>

            </div>

            <div className="overflow-x-auto rounded-xl bg-white shadow">

                <table className="min-w-full">

                    <thead className="bg-slate-100">

                        <tr>

                            <th className="px-4 py-4 text-left">
                                Roll No
                            </th>

                            <th className="px-4 py-4 text-left">
                                Name
                            </th>

                            <th className="px-4 py-4">
                                L1
                            </th>

                            <th className="px-4 py-4">
                                L2
                            </th>

                            <th className="px-4 py-4">
                                L3
                            </th>

                            <th className="px-4 py-4">
                                L4
                            </th>

                            <th className="px-4 py-4">
                                L5
                            </th>

                            <th className="px-4 py-4">
                                L6
                            </th>

                            <th className="px-4 py-4">
                                L7
                            </th>

                            <th className="px-4 py-4">
                                L8
                            </th>

                            <th className="px-4 py-4">
                                Attendance
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {students.map((student) => (

                            <tr
                                key={student.rollNumber}
                                className="border-t text-center"
                            >

                                <td className="px-4 py-4 text-left">
                                    {student.rollNumber}
                                </td>

                                <td className="px-4 py-4 text-left">
                                    {student.name}
                                </td>

                                {student.attendance.map((status, index) => (

                                    <td
                                        key={index}
                                        className="px-4 py-4 font-semibold"
                                    >
                                        {status}
                                    </td>

                                ))}

                                <td className="px-4 py-4 font-semibold">
                                    {student.percentage}
                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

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

export default Attendance;