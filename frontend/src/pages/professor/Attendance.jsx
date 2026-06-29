import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getAttendanceService } from "../../services/professor.service";

function Attendance() {

    const { id, sessionId } = useParams();

    const [attendance, setAttendance] = useState(null);

    useEffect(() => {

        async function load() {

            const data = await getAttendanceService(id, sessionId);

            setAttendance(data);

        }

        load();

    }, [id, sessionId]);

    if (!attendance)
        return <h1>Loading...</h1>;

    return (

        <div>

            <h1>{attendance.topic}</h1>

            <h2>Lecture {attendance.lectureNumber}</h2>

            <table>

                <thead>

                    <tr>

                        <th>Roll No</th>
                        <th>Name</th>
                        <th>Year</th>
                        <th>Marked At</th>

                    </tr>

                </thead>

                <tbody>

                    {attendance.attendances.map(record => (

                        <tr key={record.student.id}>

                            <td>{record.student.rollNumber}</td>

                            <td>{record.student.name}</td>

                            <td>{record.student.year}</td>

                            <td>
                                {new Date(record.markedAt).toLocaleString()}
                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}

export default Attendance;