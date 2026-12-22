import { useEffect } from "react";
import gsap from "gsap";

function SectionOne() {

    useEffect(() => {
        gsap.from(".section", {
            y: -100,
            repeat: -1,
            yoyo: true,
            opacity: 0,
            duration: 2,
            ease: "power3.out"
        });
    }, []);

    return (
        <>
            <div className="section">
                <h1>Hello</h1>
                <p>You are welcome to my project let explore together</p>
            </div>
        </>
    )
}

export default SectionOne;