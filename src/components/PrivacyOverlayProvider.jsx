import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { Eye } from "lucide-react";

const PrivacyContext = createContext();

export function PrivacyOverlayProvider({ children }) {
    const [hidden, setHidden] = useState(false);
    const [manualHide, setManualHide] = useState(false);
    const timerRef = useRef(null);

    const hide = () => {
        setHidden(true);
        setManualHide(true);
    };

    const unhide = () => {
        setHidden(false);
        setManualHide(false);
    };

    const toggle = () => {
        if (hidden) {
            unhide();
        } else {
            hide();
        }
    };

    const resetTimer = () => {
        if (timerRef.current) clearTimeout(timerRef.current);

        if (manualHide) return;

        timerRef.current = setTimeout(() => {
            setHidden(true);
        }, 180000); 
    };

    useEffect(() => {
        const events = ["mousemove", "mousedown", "keydown", "touchstart"];
        const onActivity = () => {
            if (!manualHide && hidden) {
                setHidden(false); 
            }
            resetTimer();
        };

        events.forEach((e) => window.addEventListener(e, onActivity));
        resetTimer();

        return () => {
            events.forEach((e) => window.removeEventListener(e, onActivity));
            if (timerRef.current) clearTimeout(timerRef.current);
        };
    }, [hidden, manualHide]);

    return (
        <PrivacyContext.Provider value={{ hidden, hide, unhide, toggle }}>
            {/* Main content */}
            <div className={`${hidden ? "pointer-events-none select-none" : ""}`}>
                {children}
            </div>

            {/* Overlay */}
            {hidden && (
                <form onSubmit={unhide} className="fixed inset-0 z-[9999] bg-slate-200 flex flex-col items-center justify-center">
                    <p className="text-black text-lg font-semibold mb-4">
                        Screen <span  onClick={unhide} className="cursor-pointer">hidden </span>for Privacy
                    </p>
                    <button type="submit" className="hidden"></button>
                </form>
            )}
        </PrivacyContext.Provider>
    );
}

export function usePrivacyOverlay() {
    return useContext(PrivacyContext);
}
