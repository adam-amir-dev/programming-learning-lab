
export default function DisplayUser() {
    const firstName = "Muhammad"
    const lastName = "Adam"
    return (
        <>
            <p>First Name: {firstName}</p>
            <p>Last Name: {lastName}</p>
            <p>Current Year: {new Date().getFullYear()}</p>

        </>
    )
}