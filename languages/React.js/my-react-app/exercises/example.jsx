function StudentCard({ studentName, age, course, grades }) {

    const average = grades.reduce(
        (total, grade) => total + grade, 0
    ) / grades.length;

    return (
        <>
            <p>{studentName}</p>
            <p>{age}</p>
            <p>{course}</p>
            <p>{grades.join(", ")}</p>
            <p>Average: {average}</p>
        </>
    );
}

export default StudentCard;