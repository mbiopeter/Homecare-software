import { useEffect, useRef, useState } from "react";


export const RetroModal = ({ open, onClose, title = "Window",onSave, children }) => {
    const modalRef = useRef(null);
    const dragBarRef = useRef(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [dragging, setDragging] = useState(false);
    const [offset, setOffset] = useState({ x: 0, y: 0 });

    // Center modal on open
    useEffect(() => {
        if (open && modalRef.current) {
            const rect = modalRef.current.getBoundingClientRect();
            const centerX = window.innerWidth / 2 - rect.width / 2;
            const centerY = window.innerHeight * 0.18; 
            setPosition({ x: centerX, y: centerY });
        }
    }, [open]);

    // Close on Escape
    useEffect(() => {
        const handler = (e) => {
            if (e.key === "Escape" && open) onClose();
        };
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, [open, onClose]);

    // Dragging logic
    useEffect(() => {
        const handleMouseMove = (e) => {
            if (!dragging) return;
            setPosition({ x: e.clientX - offset.x, y: e.clientY - offset.y });
        };
        const handleMouseUp = () => setDragging(false);

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mouseup", handleMouseUp);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mouseup", handleMouseUp);
        };
    }, [dragging, offset]);

    const startDrag = (e) => {
        if (!modalRef.current) return;
        const rect = modalRef.current.getBoundingClientRect();
        setDragging(true);
        setOffset({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    const handleOk = () => {
        onSave();
        //onClose();
    }

    if (!open) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 z-40 bg-black/25"
                onClick={onClose}
            />

            {/* Modal */}
            <section
                ref={modalRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="retroTitle"
                style={{ left: position.x, top: position.y }}
                className="z-50 fixed min-w-[min(90vw,640px)] max-w-[min(92vw,720px)]">
                <div className="bg-[#c0c0c0] border border-black shadow-[inset_-1px_-1px_0_0_#000,inset_1px_1px_0_0_#fff,inset_-2px_-2px_0_0_#808080,inset_2px_2px_0_0_#dfdfdf]">
                    <div className="m-1 border border-black shadow-[inset_-1px_-1px_0_0_#000,inset_1px_1px_0_0_#fff,inset_-2px_-2px_0_0_#808080,inset_2px_2px_0_0_#dfdfdf]">
                        {/* Title bar */}
                        <div
                            ref={dragBarRef}
                            onMouseDown={startDrag}
                            className="h-[30px] cursor-move select-none flex items-center gap-2 px-2 text-white bg-gradient-to-r from-[#000080] to-[#1084d0] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)]">
                            <span className="inline-block w-4 h-4 bg-white shadow-[inset_0_0_0_1px_#000]" />
                            <h2 id="retroTitle" className="font-bold text-sm tracking-[0.2px] drop-shadow-[1px_1px_0_rgba(0,0,0,0.35)]">
                                {title}
                            </h2>
                            <button
                                onClick={onClose}
                                className="ml-auto w-[22px] h-5 grid place-items-center bg-[#d4d0c8] border border-black shadow-[inset_-1px_-1px_0_0_#000,inset_1px_1px_0_0_#fff,inset_-2px_-2px_0_0_#808080,inset_2px_2px_0_0_#dfdfdf] active:shadow-[inset_1px_1px_0_0_#000,inset_-1px_-1px_0_0_#fff,inset_2px_2px_0_0_#808080,inset_-2px_-2px_0_0_#dfdfdf] text-black font-bold leading-none">
                                ✕
                            </button>
                        </div>

                        {/* Content wrapper */}
                        <div className="p-3">
                            <div className="bg-[#d4d0c8] border border-black shadow-[inset_-1px_-1px_0_0_#000,inset_1px_1px_0_0_#fff,inset_-2px_-2px_0_0_#808080,inset_2px_2px_0_0_#dfdfdf] max-h-[min(70vh,520px)] h-[400px] overflow-auto p-3 space-y-3">
                                {children}
                            </div>

                            {/* Groove divider */}
                            <div className="my-3 border-t border-white border-b border-[#808080]" />

                            {/* Actions */}
                            <div className="flex items-center justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="min-w-24 px-4 py-1 bg-[#d4d0c8] border border-black shadow-[inset_-1px_-1px_0_0_#000,inset_1px_1px_0_0_#fff,inset_-2px_-2px_0_0_#808080,inset_2px_2px_0_0_#dfdfdf] active:shadow-[inset_1px_1px_0_0_#000,inset_-1px_-1px_0_0_#fff,inset_2px_2px_0_0_#808080,inset_-2px_-2px_0_0_#dfdfdf]">
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    onClick={handleOk}
                                    className="min-w-24 px-4 py-1 bg-[#d4d0c8] border border-black shadow-[inset_-1px_-1px_0_0_#000,inset_1px_1px_0_0_#fff,inset_-2px_-2px_0_0_#808080,inset_2px_2px_0_0_#dfdfdf] active:shadow-[inset_1px_1px_0_0_#000,inset_-1px_-1px_0_0_#fff,inset_2px_2px_0_0_#808080,inset_-2px_-2px_0_0_#dfdfdf]">
                                    {onSave ? 'SAVE': 'OK'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
