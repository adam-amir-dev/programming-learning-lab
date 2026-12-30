
export default function MangoNestedApi() {
    const response = {
        student : {
            profile: {
                name: "Amir"
            },
            score: [85, 90, 78]
        }
    }

    return (
        <>
            <p>{response.student.profile.name}</p>
            <p>{response.student.score[0]}</p>
        </>
    )
}