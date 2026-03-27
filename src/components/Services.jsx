import { useEffect, useRef } from "react";
import { Monitor, Rocket, TrendingUp, Settings } from "lucide-react";

const serviceData = [
    {
        num: "01",
        icon: <Monitor size={20} />,
        name: "Website Design & Development",
        desc: "Custom-built websites from scratch. Fast, mobile-first, and optimized to convert visitors into paying customers. No page builders or generic templates.",
        chips: ["React", "HTML/CSS", "Responsive", "Fast"]
    },
    {
        num: "02",
        icon: <Rocket size={20} />,
        name: "Landing Pages",
        desc: "High-converting, single-page websites for local businesses, service providers, and product launches. Deployed on your own domain within days.",
        chips: ["Fast Delivery", "WhatsApp CTA", "SEO-Ready"]
    },
    {
        num: "03",
        icon: <TrendingUp size={20} />,
        name: "SEO Optimization",
        desc: "On-page SEO, Google Business Profile setup, performance tuning, and meta optimization — so your clients can actually find you on Google.",
        chips: ["On-Page SEO", "Google GMB", "Core Web Vitals"]
    },
    {
        num: "04",
        icon: <Settings size={20} />,
        name: "Maintenance & Hosting",
        desc: "Ongoing updates, hosting management, uptime monitoring, and domain setup.",
        chips: ["Vercel", "Domain Setup", "Monthly Support"]
    }
];

function Services() {
    const revealRef = useRef([]);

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

        revealRef.current.forEach(el => el && observer.observe(el));
        
        return () => observer.disconnect();
        }, []);

    return (
        <section id="services" className="section z1">
            <div className="wrap">
                <div 
                    className="reveal"
                >
                    <div className="sec-label">Services</div>
                    <h2 className="sec-h2">What I <em>Deliver</em></h2>
                    <p className="sec-p">
                        End-to-end web solutions built for real business results — not just
                        pretty screens.
                    </p>
                </div>
                <div className="services-grid">
                    {serviceData.map((svc, i) => (
                        <div
                            key={i}
                            className={`svc reveal`}
                            ref={el => revealRef.current[i + 1] = el}
                        >
                            <div className="svc-num">{svc.num}</div>
                            <div className="svc-icon">{svc.icon}</div>
                            <div className="svc-name">{svc.name}</div>
                            <div className="svc-desc">{svc.desc}</div>

                            <div className="svc-chips">
                                {svc.chips.map((chip, idx) => (
                                    <span key={idx} className="chip">
                                        {chip}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Services;