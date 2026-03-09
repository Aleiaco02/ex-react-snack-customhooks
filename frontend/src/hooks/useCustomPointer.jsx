import { useEffect, useState } from "react";

function useCustomPointer(pointer) {

    const [position, setPosition] = useState({ x: 0, y: 0 });

    useEffect(() => {

        function handleMouseMove(e) {
            setPosition({
                x: e.clientX,
                y: e.clientY
            });
        }

        window.addEventListener("mousemove", handleMouseMove);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
        };

    }, []);

    return (
        <div
            style={{
                position: "fixed",
                left: position.x,
                top: position.y,
                transform: "translate(-50%, -50%)",
                pointerEvents: "none",
                fontSize: "28px",
                zIndex: 9999
            }}
        >
            {pointer}
        </div>
    );

}

export default useCustomPointer;