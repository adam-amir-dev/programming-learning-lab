import { useState } from "react";

function StudentData() {
    const initialStudents = [
        { id: 1, name: "Ali", course: "Software Engineering", score: 75},
        { id: 2, name: "John", course: "Computer science", score: 60},
        { id: 3, name: "Mary", course: "Cybersecurity", score: 90}
    ]

    const [students, setStudents] = useState(initialStudents);

    function addPoint() {
        setStudents(
            ...students,
            
        )
        console.log(setStudents())
    } 

    addPoint();
    return (
        <>
            {
                students.map((student) =>(
                    <div key={student.id}>
                        <p>{student.name}</p>
                        <p>{student.course}</p>
                        <p>{student.score}</p>
                        <button>Add point</button>
                    </div>
                ))
            }
        </>
    );
}

export default StudentData;