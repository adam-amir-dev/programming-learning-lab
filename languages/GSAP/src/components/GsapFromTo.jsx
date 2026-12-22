import { useEffect } from "react";
import gsap from "gsap";

function FromTo() {

    useEffect(() => {
        gsap.fromTo(".box", 
            {
                y: 0,
                opacity: 0,
            },
            {
                y: 100,
                opacity: 1,
                duration: 2,
            }
        )
    })
    

    return (
        <>
            <div className="box">
                <h1>Hello</h1>
                <p>Welcome to new experiment</p>
            </div>
        </>
    )
}

export default FromTo;