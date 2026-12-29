
export default function SchoolDashBoard({}) {

    const students = [
        { id: 1, name: "Adams", score: 85 },
        { id: 2, name: "Musa", score: 72 },
        { id: 3, name: "Aisha", score: 91 }
    ];

    function ClassSection({ students }) {
        return (
            <div>
                <h2>Students</h2>

                {students.map((student) => (
                    <StudentRow
                        key={student.id}
                        student={student}
                    />    
                ))}
            </div>
        )
    }

    function StudentRow({ student }) {
        return (
            <div>
                <h3>{student.name}</h3>
                <p>Score: {student.score}</p>
            </div>
        )
    }

    return (
        <ClassSection students={students} />
    )

}