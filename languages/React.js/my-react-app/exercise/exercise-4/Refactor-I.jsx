
export default function StudentCard({
    name = "Unkown Student",
    course = "Undeclared",
    level = "Beginner"
}) {
    return (
        <>
            <p>{name}</p>
            <p>{course}</p>
            <p>{level}</p>
        </>
    )
}