import { useRef, useEffect } from "react";
import { FaGithub } from "react-icons/fa";
import { CiMail } from "react-icons/ci";

function Contact() {
    const refs = useRef([]);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                }
            });
        }, { threshold: 0.2 });

        refs.current.forEach(el => el && observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return (
        <section id="contact" className="section z1">
            <div className="wrap">

                <div ref={el => refs.current[0] = el} >
                    <div className="sec-label">Contact</div>
                </div>

                <div className="contact-grid">

                    <div ref={el => refs.current[0] = el} className="reveal">
                        <h2 className="contact-h2">
                            Let's build something <em>great</em> together.
                        </h2>

                        <p className="contact-p">
                            Whether you need a landing page, a full website, or just want to
                            know if your current site is losing you business — reach out. I
                            reply within 24 hours.
                        </p>

                        <div className="contact-links">

                            <a href="mailto:codedev.work@proton.me" className="cl">
                                <div
                                    className="cl-icon"
                                    style={{
                                        background: "rgba(79, 124, 255, 0.12)",
                                        border: "1px solid rgba(79, 124, 255, 0.2)"
                                    }}
                                >
                                    <CiMail size={18}/>
                                </div>
                                <div>
                                    <div className="cl-label">Email</div>
                                    <div className="cl-val">codedev.work@proton.me</div>
                                </div>
                            </a>

                            <a
                                href="https://github.com/code-devkmd"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="cl"
                            >
                                <div
                                    className="cl-icon"
                                    style={{
                                        background: "rgba(139, 92, 246, 0.12)",
                                        border: "1px solid rgba(139, 92, 246, 0.2)"
                                    }}
                                >
                                    <FaGithub size={18} />
                                </div>
                                <div>
                                    <div className="cl-label">GitHub</div>
                                    <div className="cl-val">github.com/code-devkmd</div>
                                </div>
                            </a>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Contact;