
export default function Progress({course, progress}) {
    let status = "";

    if(progress < 25){
        status = "Just getting started"
    }
    else if(progress < 50){
        status = "Making progress"
    }
    else if(progress < 100){
        status = "Almost there"
    }
    else {
        status = "Completed"
    }

    return (
        <>
            <div>
                <h2>MANGO LEARNING</h2>

                <h2>Course: {course}</h2>
                <h3>Your learning progress</h3>

                <div style={{
                    width: "300px",
                    height: "12px",
                    backgroundColor: "#ddd",
                    borderRadius: "10px"
                }}>
                    <div style={{
                        width: `${progress}%`,
                        height: "10px",
                        backgroundColor: "green"
                    }}>
                    </div>

                </div>

                

                <p>Progress: {progress}%</p>
                <p>Status: {status}</p>
            </div>
        </>
    )
}