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

        if (manualHide) return; // don’t override manual hide

        timerRef.current = setTimeout(() => {
            setHidden(true);
        }, 60000); // 1 min
    };

    useEffect(() => {
        const events = ["mousemove", "mousedown", "keydown", "touchstart"];
        const onActivity = () => {
            if (!manualHide && hidden) {
                setHidden(false); // auto-unhide only if auto-hidden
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
            <div className={`${hidden ? "blur-sm pointer-events-none select-none" : ""}`}>
                {children}
            </div>

            {/* Overlay */}
            {hidden && (
                <div className="fixed inset-0 z-[9999] bg-[#00000000] flex flex-col items-center justify-center">
                    <p className="text-black text-lg font-semibold mb-4">
                        Screen hidden for security
                    </p>
                    <button
                        onClick={unhide}
                        className="flex items-center px-4 py-2 retro-btn">
                        <Eye className="w-5 h-5 mr-2 text-green-900" />
                        Unhide
                    </button>
                </div>
            )}
        </PrivacyContext.Provider>
    );
}

export function usePrivacyOverlay() {
    return useContext(PrivacyContext);
}
