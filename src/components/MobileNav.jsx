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

function MobileNav({ open, setOpen }) {
    const handleClose = () => setOpen(false);

    return (
        <div className={`mobile-menu ${open ? "open" : ""}`} >
            {navData.map((item, index) => (
                <a
                    key={index}
                    href={item.destination}
                    className="mobile-link"
                    onClick={handleClose}
                >
                    {item.name}
                </a>
            ))}
            <a href="#contact" className="mobile-cta" onClick={handleClose}>Hire Me →</a>
        </div>
    );
}

export default MobileNav;