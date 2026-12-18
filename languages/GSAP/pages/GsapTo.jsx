import { useEffect } from "react"
import gsap from "gsap"

function Header() {

    useEffect(() => {
        gsap.to(".header", {
            x: 250,
            repeat: -1,
            yoyo: true,
            opacity: 0,
            duration: 1.5,
        });
    }, []);

    return (
        <header className="header">
            <h1>Nextbyte</h1>

            <nav>
                <a href="/">Home</a>
                <a href="/">About</a>
                <a href="/">Service</a>
                <a href="/">Contact</a>
            </nav>
        </header>
    )
}


export default Header;