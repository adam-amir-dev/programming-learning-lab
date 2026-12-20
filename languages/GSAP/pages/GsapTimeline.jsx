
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

        // 7. Hero image animation
        tl.from(".hero-image", {
            x: 150,
            opacity: 0,
            duration: 1.2,
            ease: "power3.out"
        });

        return () => {
            tl.kill();
        };

    }, []);

    return (
        <div>

            <header className="flex items-center justify-between p-6">

                <h1 className="logo text-2xl font-bold">
                    NextByte
                </h1>

                <nav className="flex gap-8">

                    <a className="nav-link" href="#">
                        Home
                    </a>

                    <a className="nav-link" href="#">
                        Services
                    </a>

                    <a className="nav-link" href="#">
                        About
                    </a>

                </nav>

                <button className="nav-button rounded-lg bg-black px-5 py-3 text-white">
                    Get Started
                </button>

            </header>

            <section className="flex min-h-screen items-center justify-between gap-10 p-10">

                <div className="max-w-xl">

                    <h2 className="hero-title text-6xl font-bold">
                        We build meaningful digital solutions.
                    </h2>

                    <p className="hero-text mt-6 text-lg">
                        We help businesses transform ideas into
                        powerful digital experiences.
                    </p>

                    <div className="hero-buttons mt-8 flex gap-4">

                        <button className="rounded-lg bg-black px-6 py-3 text-white">
                            Explore Services
                        </button>

                        <button className="rounded-lg border px-6 py-3">
                            Our Work
                        </button>

                    </div>

                </div>

                <div className="hero-image h-80 w-96 rounded-2xl bg-gray-300">
                    {/* Put your image here */}
                </div>

            </section>

        </div>
    );
}

export default Hero;
