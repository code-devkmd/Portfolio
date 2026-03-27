import { useEffect, useRef } from "react";

const projectsData = [
    {
        num: "02",
        name: "Nimbus — Weather App",
        desc: "Minimalist weather app. Real-time data, 7-day forecast, dark/light mode.",
        tags: ["React", "Vite", "Open-Meteo API"],
        link: "https://nimbus-weather-nine.vercel.app/"
    },
    {
        num: "03",
        name: "Developer Portfolio",
        desc: "This site. Built with pure HTML/CSS/JS — animated UI and scroll effects.",
        tags: ["HTML/CSS/JS", "Vanilla", "Responsive"],
        link: "https://github.com/code-devkmd"
    },
    {
        num: "04",
        name: "More on GitHub",
        desc: "Additional projects and experiments — github.com/code-devkmd",
        tags: ["See All →"],
        link: "https://github.com/code-devkmd"
    }
];

function Projects() {
    const refs = useRef([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("show");
                    }
                });
            },
            { threshold: 0.2 }
        );

        refs.current.forEach(el => el && observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return (
        <section id="projects" className="section z1">
            <div className="wrap">

                <div ref={el => refs.current[0] = el} className="reveal">
                    <div className="sec-label">Work</div>
                    <h2 className="sec-h2">Recent <em>Projects</em></h2>
                    <p className="sec-p">
                        Real websites built for real clients — designed with intent.
                    </p>
                </div>

                {/* Featured Project */}
                <div ref={el => refs.current[1] = el} className="featured-project reveal">

                    <div className="browser-bar">
                        <div className="b-dots">
                            <div className="b-dot" style={{ background: "#ff5f57" }}></div>
                            <div className="b-dot" style={{ background: "#febc2e" }}></div>
                            <div className="b-dot" style={{ background: "#28c840" }}></div>
                        </div>

                        <div className="b-url">
                            dental-care-pi-seven.vercel.app
                        </div>

                        <a
                            href="https://dental-care-pi-seven.vercel.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="b-ext"
                        >
                            View Live ↗
                        </a>
                    </div>

                    <div className="project-preview">
                        <img src="/screenshot-1774359465681.png" alt="Project preview" />
                    </div>
                </div>

                {/* Project List */}
                <div
                    ref={el => refs.current[2] = el}
                    className="proj-list reveal"
                    style={{ marginTop: "16px" }}
                >
                    {projectsData.map((proj, i) => (
                        <a
                            key={i}
                            href={proj.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="proj-item"
                        >
                            <div className="proj-n">{proj.num}</div>

                            <div>
                                <div className="proj-name">{proj.name}</div>
                                <div className="proj-desc">{proj.desc}</div>

                                <div className="proj-tags">
                                    {proj.tags.map((tag, idx) => (
                                        <span key={idx} className="ptag">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="proj-arrow">↗</div>
                        </a>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default Projects;