import { useState } from "react";

function StudentData() {
    const initialStudents = [
        { id: 1, name: "Ali", course: "Software Engineering", score: 75},
        { id: 2, name: "John", course: "Computer science", score: 60},
        { id: 3, name: "Mary", course: "Cybersecurity", score: 90}
    ]

    const [students, setStudents] = useState(initialStudents);

    function addPoints(id) {
        setStudents(
            students.map((student) => {
                if(student.id === id) {
                    return {
                        ...student,
                        score: student.score + 5
                    }
                }

                return student
            })
        )
    }

    return (
        <div>
            <>
                {
                    students.map((student) => (
                        <div key={student.id}>
                            <h3>{student.name}</h3>
                            <p>{student.course}</p>
                            <p>{student.score}</p>
                            <button onClick={() => addPoints(student.id)}>Add 5 point</button>
                        </div>
                    ))
                }
            </>
        </div>
    );
}

export default StudentData;