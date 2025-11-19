import { useEffect, useRef, useState } from "react";
import Loader from "./Loader";


export const RetroModal = ({ open, onClose, title = "Window", large,onSave,onCliear,onEdit,onPrint,isEditing,loading=false, children }) => {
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
                className={`z-50 fixed ${
                large 
                    ? 'min-w-[min(95vw,800px)] max-w-[min(98vw,900px)]' 
                    : 'min-w-[min(90vw,640px)] max-w-[min(92vw,720px)]'
                }`}>
                <div className="background-color border border-black rounded ">
                    
                    <div className="m-1 border border-black">
                        {/* Title bar */}
                        <div
                            ref={dragBarRef}
                            onMouseDown={startDrag}
                            className="h-[30px] cursor-move select-none flex items-center gap-2 px-2 header-color shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)]">
                            <span className="inline-block w-4 h-4 bg-white shadow-[inset_0_0_0_1px_#000]" />
                            <h2 id="retroTitle" className="font-bold text-sm tracking-[0.2px] drop-shadow-[1px_1px_0_rgba(0,0,0,0.35)]">
                                {title}
                            </h2>
                            <button
                                onClick={onClose}
                                className="ml-auto w-[22px] h-5 grid place-items-center bg-[#d4d0c8] border border-black  text-black font-bold leading-none">
                                ✕
                            </button>
                        </div>

                        {/* Content wrapper */}
                        <div className="p-3 relative">
                            {loading &&<div className="w-full h-full absolute top-0 left-0 z-50 bg-[#94a3b8c2] flex justify-center items-center">
                                <Loader type="white"/>
                            </div>}
                            <div className="bg-slate-300 border border-black  max-h-[min(70vh,520px)] h-[400px] overflow-auto p-3 space-y-3">
                                {children}
                            </div>

                            {/* Groove divider */}

                            {/* Actions */}
                            <div className={`flex items-center ${onEdit && onPrint ? 'justify-between':'justify-end'} cursor-move`} onMouseDown={startDrag}>
                                <div className="flex items-center gap-3">
                                    {onPrint &&<button
                                        type="button"
                                        onClick={onPrint}
                                        className="min-w-24 px-4 py-1 schedule-btn">
                                        Print
                                    </button>}

                                    {onEdit &&<button
                                        type="button"
                                        onClick={onEdit}
                                        className="min-w-24 mr-3 px-4 py-1 schedule-btn">
                                        {isEditing ?'Save':'Edit'}
                                    </button>}
                                </div>

                                <div className="flex items-center mt-2 gap-3">
                                    <button
                                        type="button"
                                        onClick={onClose}
                                        className="min-w-24 px-4 py-1 schedule-btn">
                                        Cancel
                                    </button>

                                    {onCliear &&<button
                                        type="button"
                                        onClick={onCliear}
                                        className="min-w-24 px-4 py-1 schedule-btn">
                                        Clear
                                    </button>}
                                    <button
                                        type="button"
                                        disabled={loading}
                                        onClick={handleOk}
                                        className={`min-w-24 px-4 py-1 schedule-btn ${loading ? 'opacity-50' : 'opacity-100'}`}>
                                        {onSave ? 'SAVE':'OK'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}


export const RetroLargeModal = ({open,onClose,title = "Large Window", onPrint,loading, children,}) => {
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
            const centerY = window.innerHeight * 0.12;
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
                className="z-50 fixed min-w-[75vw] max-w-[75vw] min-h-[75vh] max-h-[75vh]">
                <div className="background-color rounded border border-black">
                    <div className="m-1 border border-black">
                        {/* Title bar */}
                        <div
                            ref={dragBarRef}
                            onMouseDown={startDrag}
                            className="h-[30px] cursor-move select-none flex items-center gap-2 px-2 text-white header-color">
                            <span className="inline-block w-4 h-4 bg-white shadow-[inset_0_0_0_1px_#000]" />
                            <h2
                                id="retroTitle"
                                className="font-bold text-sm tracking-[0.2px] drop-shadow-[1px_1px_0_rgba(0,0,0,0.35)]">
                                {title}
                            </h2>
                            <button
                                onClick={onClose}
                                className="ml-auto w-[22px] h-5 grid place-items-center bg-[#d4d0c8] border border-black text-black font-bold leading-none">
                                ✕
                            </button>
                        </div>

                        {/* Content */}
                        <div className="p-3 relative">
                            {loading &&<div className="w-full h-full absolute top-0 left-0 z-50 bg-[#94a3b8c2] flex justify-center items-center">
                                <Loader type="white"/>
                            </div>}                        
                            <div className="bg-slate-300 border border-black max-h-[calc(75vh-140px)] overflow-auto p-3 space-y-3">
                                {children}
                            </div>

                            {/* Actions */}
                            <div
                                className="flex justify-end mt-2 items-center gap-3 cursor-move"
                                onMouseDown={startDrag}>
                                {onPrint && (
                                    <button
                                        type="button"
                                        onClick={onPrint}
                                        className="min-w-24 px-4 py-1 schedule-btn">
                                        Print
                                    </button>
                                )}
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="min-w-24 px-4 py-1 schedule-btn">
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};
