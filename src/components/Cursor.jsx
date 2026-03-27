import { useEffect, useRef } from "react";

function Cursor() {
    const cursorRef = useRef(null);
    const ringRef = useRef(null);

    useEffect(() => {
        const cursor = cursorRef.current;
        const ring = ringRef.current;

        let mx = 0, my = 0;
        let rx = 0, ry = 0;
        let raf;

        const move = (e) => {
            mx = e.clientX;
            my = e.clientY;
        };

        const tick = () => {
            rx += (mx - rx) * 0.13;
            ry += (my - ry) * 0.13;

            if (cursor && ring) {
                cursor.style.left = mx + "px";
                cursor.style.top = my + "px";
                ring.style.left = rx + "px";
                ring.style.top = ry + "px";
            }

            raf = requestAnimationFrame(tick);
        };

        const handleEnter = () => {
            cursor.style.transform = "translate(-50%,-50%) scale(2.2)";
            ring.style.opacity = "0.4";
        };

        const handleLeave = () => {
            cursor.style.transform = "translate(-50%,-50%) scale(1)";
            ring.style.opacity = "1";
        };

        document.addEventListener("mousemove", move);
        raf = requestAnimationFrame(tick);

        const interactive = document.querySelectorAll("a, button");
        interactive.forEach(el => {
            el.addEventListener("mouseenter", handleEnter);
            el.addEventListener("mouseleave", handleLeave);
        });

        return () => {
            document.removeEventListener("mousemove", move);
            cancelAnimationFrame(raf);

            interactive.forEach(el => {
                el.removeEventListener("mouseenter", handleEnter);
                el.removeEventListener("mouseleave", handleLeave);
            });
        };
    }, []);

    return (
        <>
            <div ref={cursorRef} id="cursor"></div>
            <div ref={ringRef} id="cursor-ring"></div>
            <div className="grid-bg"></div>
        </>
    );
}

export default Cursor;