
export default function Button({label, variant="primary", onClick}){

    const style = {
        primary: {
            color: "white",
            background: "blue"
        },
        danger: {
            color: "white",
            background: "red"
        },
        success: {
            color: "white",
            background: "green"
        }

    }
    
    return (
        <>
            <div>
                <button style={style[variant]} onClick={onClick}>{label}</button>
            </div>
        </>
    )
}