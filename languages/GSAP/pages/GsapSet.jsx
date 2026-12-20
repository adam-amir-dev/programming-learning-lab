import { useEffect } from "react";
import gsap from "gsap";

function Set() {
    useEffect(() => {
        gsap.set('.set-box', {
            scale: 0.5,
            opacity: 0.5,
            repeat: -1
        })
    });

    return (
        <>
            <div className="set-box">
                <h3>Set</h3>
                <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ducimus repellendus sed maiores error! Natus ipsum veritatis totam laborum mollitia et, ea, similique rerum fugiat deserunt itaque tempore provident aut possimus?</p>
            </div>
        </>
    );
}

export default Set;