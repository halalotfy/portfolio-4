import { useState, useRef } from "react";
import "./Carousel.css";

function Carousel({ media, projectId }) {
    const [active, setActive] = useState(0);

    const startX = useRef(0);
    const isSwiping = useRef(false);


    const isScrolling = useRef(false);


    const handleStart = (x) => {
        startX.current = x;
        isSwiping.current = true;
    };


    const handleEnd = (x) => {
        if (!isSwiping.current) return;

        const diff = startX.current - x;

        if (diff > 50 && active < media.length - 1) {
            setActive((prev) => prev + 1);
        }

        if (diff < -50 && active > 0) {
            setActive((prev) => prev - 1);
        }

        isSwiping.current = false;
    };


    const handleWheel = (e) => {
        if (isScrolling.current) return;


        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
            isScrolling.current = true;

            if (e.deltaX > 20 && active < media.length - 1) {
                setActive((prev) => prev + 1);
            }

            if (e.deltaX < -20 && active > 0) {
                setActive((prev) => prev - 1);
            }

            setTimeout(() => {
                isScrolling.current = false;
            }, 400);
        }
    };


    const spacing = window.innerWidth < 768 ? 140 : 220;

    return (
        <div
            className="coverflow"
            onMouseDown={(e) => handleStart(e.clientX)}
            onMouseUp={(e) => handleEnd(e.clientX)}
            onTouchStart={(e) => handleStart(e.touches[0].clientX)}
            onTouchEnd={(e) => handleEnd(e.changedTouches[0].clientX)}
            onWheel={handleWheel}
        >


            <div className="track">
                {media.map((item, index) => {
                    const offset = index - active;

                    return (
                        <div
                            key={index}
                            className={`card ${offset === 0 ? "active" : ""} ${projectId === 2 ? "special" : ""}
                                        ${item.type === "video" ? "vid-special" : ""}`}
                            style={{
                                transform: `
                                translateX(${offset * 220}px)
                                scale(${offset === 0 ? 1.1 : 0.8})
                                `,
                                zIndex: offset === 0 ? 10 : 5,
                                opacity: Math.abs(offset) > 2 ? 0 : 1,
                            }}
                            onClick={() => setActive(index)}
                        >
                            {item.type === "image" ? (
                                <img src={item.src} />
                            ) : (
                                <video src={item.src} controls />
                            )}

                        </div>
                    );
                })}
            </div>

        </div>
    );
}

export default Carousel;