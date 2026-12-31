
export default function MangoNestedApi() {
    const response = {
        student : {
            profile: {
                name: "Amir"
            },
            scores: [85, 90, 78]
        }
    }

    const name = response?.student?.profile?.name ?? "Unknown User"
    const firstScore = response?.student?.scores?.[0] ?? 0 


    return (
        <>
            <div>
                <p>name:{name}</p>
                <p>First score: {firstScore}</p>
            </div>
        </>
    )
}