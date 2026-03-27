import { useEffect, useRef } from "react";
import { FaHtml5, FaJs, FaReact, FaNodeJs, FaPython, FaGithub, FaSearch } from "react-icons/fa"
import { SiNextdotjs, SiMongodb, SiExpress, SiTailwindcss, SiVercel } from "react-icons/si";
import { FaServer } from "react-icons/fa";

const stackData = [
    {
        icon: <FaHtml5 size={26} />,
        name: "HTML / CSS",
        type: "Foundation",
        level: 95
    },
    {
        icon: <FaJs size={26} />,
        name: "JavaScript",
        type: "Core Language",
        level: 88
    },
    {
        icon: <FaReact size={26} />,
        name: "React / Vite",
        type: "Frontend",
        level: 83
    },
    {
        icon: <SiNextdotjs size={26} />,
        name: "Next.js",
        type: "Full Stack",
        level: 89
    },
    {
        icon: <SiTailwindcss size={26} />,
        name: "Tailwind CSS",
        type: "Styling",
        level: 85
    },
    {
        icon: <FaNodeJs size={26} />,
        name: "Node.js",
        type: "Backend",
        level: 76
    },
    {
        icon: <SiExpress size={26} />,
        name: "Express.js",
        type: "Backend Framework",
        level: 78
    },
    {
        icon: <SiMongodb size={26} />,
        name: "MongoDB",
        type: "Database",
        level: 75
    },
    {
        icon: <FaServer size={26} />,
        name: "REST API",
        type: "API Integration",
        level: 80
    },
    {
        icon: <SiVercel size={26} />,
        name: "Vercel",
        type: "Deployment",
        level: 93
    },
    {
        icon: <FaGithub size={26} />,
        name: "Git / GitHub",
        type: "Version Control",
        level: 87
    },
    {
        icon: <FaPython size={26} />,
        name: "Python",
        type: "Scripting / API",
        level: 72
    }
];

function Stack() {
    const refs = useRef([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("show");

                        // animate progress bar
                        const fill = entry.target.querySelector(".sk-fill");
                        if (fill) {
                            const width = fill.getAttribute("data-width");
                            fill.style.width = width + "%";
                        }
                    }
                });
            },
            { threshold: 0.2 }
        );

        refs.current.forEach(el => el && observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return (
        <section id="stack" className="section z1">
            <div className="wrap">
                <div ref={el => refs.current[0] = el} className="reveal">
                    <div className="sec-label">Tech Stack</div>
                    <h2 className="sec-h2">Tools I <em>Master</em></h2>
                    <p className="sec-p">
                        A focused, modern stack — chosen for speed, scalability, and real-world results.
                    </p>
                </div>

                <div className="stack-grid">
                    {stackData.map((item, i) => (
                        <div
                            key={i}
                            ref={el => refs.current[i + 1] = el}
                            className="sk reveal"
                        >
                            <div className="sk-icon">{item.icon}</div>
                            <div className="sk-name">{item.name}</div>
                            <div className="sk-type">{item.type}</div>

                            <div className="sk-bar">
                                <div
                                    className="sk-fill"
                                    data-width={item.level}
                                ></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Stack;