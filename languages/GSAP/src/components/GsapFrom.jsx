import { useEffect } from "react";
import gsap from "gsap";

export default function GsapFrom() {

    useEffect(() => {
        gsap.from(".section", {
            x: -100,
            rotate: 360,
            yoyo: true,
            repeat: -1
        })

    })

    return (
        <>
            <div className="section">
                <h1>Hello</h1>
                <p>You are welcome to my project let explore together</p>
            </div>
        </>
    )
}
