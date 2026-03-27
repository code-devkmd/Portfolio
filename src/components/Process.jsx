import { useEffect, useRef } from "react";
import { MessageCircle, Pencil, Zap, Rocket } from "lucide-react";

const processData = [
    {
        num: "01",
        icon: <MessageCircle size={18} />,
        title: "Discovery",
        desc: "We talk about your business goals via WhatsApp. No jargon, no pressure — just what you actually need."
    },
    {
        num: "02",
        icon: <Pencil size={18} />,
        title: "Plan & Design",
        desc: "I propose a structure and visual direction. You review and approve before any code is written."
    },
    {
        num: "03",
        icon: <Zap size={18} />,
        title: "Build & Review",
        desc: "Fast development with regular updates. You get a live preview link to review and request changes."
    },
    {
        num: "04",
        icon: <Rocket size={18} />,
        title: "Launch & Support",
        desc: "Site goes live on your domain. I handle DNS, hosting setup, and ongoing support."
    }
];

function Process() {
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
        <section id="process" className="section z1">
            <div className="wrap">

                <div ref={el => refs.current[0] = el} className="reveal">
                    <div className="sec-label">Process</div>
                    <h2 className="sec-h2">How It <em>Works</em></h2>
                    <p className="sec-p">
                        Simple, transparent, and stress-free — from first message to final launch.
                    </p>
                </div>

                <div className="process-steps">
                    {processData.map((step, i) => (
                        <div
                            key={i}
                            ref={el => refs.current[i + 1] = el}
                            className="step reveal"
                        >
                            <div className="step-bg-n">{step.num}</div>
                            <div className="step-icon">{step.icon}</div>
                            <div className="step-title">{step.title}</div>
                            <div className="step-desc">{step.desc}</div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default Process;