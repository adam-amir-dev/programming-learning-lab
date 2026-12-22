import { useEffect } from "react";
import gsap from "gsap";

function Hero() {

    useEffect(() => {

        const tl = gsap.timeline();

        // 1. Logo animation
        tl.from(".logo", {
            x: -100,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });

        // 2. Navigation animation
        tl.from(".nav-link", {
            y: -30,
            opacity: 0,
            duration: 0.7,
            stagger: 0.2,
            ease: "power2.out"
        });

        // 3. CTA button animation
        tl.from(".nav-button", {
            scale: 0,
            opacity: 0,
            duration: 0.6,
            ease: "back.out(1.7)"
        });

        // 4. Hero heading animation
        tl.from(".hero-title", {
            y: 100,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });

        // 5. Hero paragraph animation
        tl.from(".hero-text", {
            y: 40,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out"
        });

        // 6. Hero buttons animation
        tl.from(".hero-buttons", {
            y: 30,
            opacity: 0,
            duration: 0.7,
            ease: "power2.out"
        });

        return () => {
            tl.kill();
        };

    }, []);

    return (
        <div>

            <header>

                <h2 className="logo">NextGeneration</h2>

                <nav>
                    <a className="nav-link" href="">Home</a>
                    <a className="nav-link" href="">About</a>
                    <a className="nav-link" href="">Service</a>
                </nav>

                <button className="nav-button">
                    Get Started
                </button>

            </header>

            <section>

                <div>
                    <h2 className="hero-title">
                        We build meaningful digital solutions.
                    </h2>
                    <p className="hero-text">
                        We help businesses transform ideas into
                        powerful digital experiences.
                    </p>
                    <div>
                        <button className="hero-buttons">
                            Explore Services
                        </button>
                        <button className="hero-buttons">
                            Our Work
                        </button>
                    </div>
                </div>

            </section>

        </div>
    );
}

export default Hero;
