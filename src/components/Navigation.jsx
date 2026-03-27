import { useState } from "react";
import MobileNav from "./MobileNav";

const navData = [
    {
        destination: "#services",
        name: "Services"
    },
    {
        destination: "#stack",
        name: "Stack"
    },
    {
        destination: "#projects",
        name: "Projects"
    },
    {
        destination: "#pricing",
        name: "Pricing"
    }
];

function Nav() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <nav id="nav">
                <div className="nav-inner">
                    <a href="#hero" className="nav-logo">
                        Code<span className="logo-slash">-</span>Dev
                    </a>
                    <ul className={`nav-menu ${open ? "open" : ""}`}>
                        {navData.map((item, index) => (
                            <li key={index}>
                                <a href={item.destination} className="nav-link">
                                    {item.name}
                                </a>
                            </li>
                        ))}
                        <li>
                            <a href="#contact" className="nav-btn">
                                Hire Me →
                            </a>
                        </li>

                    </ul>
                    <div
                        className={`hamburger ${open ? "open" : ""}`}
                        onClick={() => setOpen(!open)}
                    >
                        <span></span><span></span><span></span>
                    </div>
                </div>
            </nav>
            <MobileNav open={open} setOpen={setOpen} />
        </>
    );
}

export default Nav;