import { useEffect, useRef, useState } from "react";
import Loader from "./Loader";


export const RetroModal = ({ open, onClose, title = "Window", large, onSave, onCliear, onEdit, onPrint, isEditing, loading=false, children, onSaveName = "SAVE", type , onDraft}) => {
    const modalRef = useRef(null);
    const dragBarRef = useRef(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [dragging, setDragging] = useState(false);
    const [offset, setOffset] = useState({ x: 0, y: 0 });

    const [isFullScreen, setIsFullScreen] = useState(false);
    const [prevPosition, setPrevPosition] = useState({ x: 0, y: 0 });
    const [prevSize, setPrevSize] = useState({ width: 0, height: 0 });

    // Center modal on open
    useEffect(() => {
        if (open && modalRef.current) {
            const rect = modalRef.current.getBoundingClientRect();
            const centerX = window.innerWidth / 2 - rect.width / 2;
            const centerY = window.innerHeight * 0.18; 
            setPosition({ x: centerX, y: centerY });
        }
    }, [open]);

    useEffect(() => {
        if (open && modalRef.current) {

            // 👉 If type is "New", open full width
            if (type === "New") {
                setIsFullScreen(true);
                setPosition({ x: 0, y: 0 });
                return;
            }

            // Default centered position
            const rect = modalRef.current.getBoundingClientRect();
            const centerX = window.innerWidth / 2 - rect.width / 2;
            const centerY = window.innerHeight * 0.18; 
            setPosition({ x: centerX, y: centerY });
            setIsFullScreen(false);
        }
    }, [open, type]);

    const toggleFullScreen = () => {
        if (!modalRef.current) return;
        if (!isFullScreen) {
            const rect = modalRef.current.getBoundingClientRect();
            setPrevPosition(position);
            setPrevSize({ width: rect.width, height: rect.height });
            setPosition({ x: 0, y: 0 });
        } else {
            setPosition(prevPosition);
        }
        setIsFullScreen(!isFullScreen);
    };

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
        //if (!dragging || isFullScreen) return; 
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
                style={{ 
                    left: position.x, 
                    top: position.y,
                    width: isFullScreen ? "100vw" : "75vw",
                    height: isFullScreen ? "100vh" : "75vh",
                }}
                className={`z-50 fixed ${
                    isFullScreen
                        ? "" 
                        : large 
                            ? 'min-w-[min(95vw,800px)] max-w-[min(98vw,900px)]' 
                            : 'min-w-[min(90vw,640px)] max-w-[min(92vw,720px)]'
                }`}>
                <div className="background-color border border-black rounded ">
                    
                    <div className="m-1 border border-black">
                        {/* Title bar */}
                        <div
                            ref={dragBarRef}
                            onMouseDown={startDrag}
                            className="h-[30px] relative cursor-move select-none flex items-center gap-2 px-2 header-color shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)]">
                            <span className="inline-block w-4 h-4 bg-white shadow-[inset_0_0_0_1px_#000]" />
                            <h2 id="retroTitle" className="font-bold text-sm tracking-[0.2px] drop-shadow-[1px_1px_0_rgba(0,0,0,0.35)]">
                                {title}
                            </h2>
                            <div className="flex flex-row absolute top-[4px] right-2 gap-2 items-center">
                                <button
                                    onClick={toggleFullScreen}
                                    className="ml-auto w-[22px] h-5 grid place-items-center bg-[#ffffff] border border-black text-black font-bold leading-none">
                                    {isFullScreen ? "🗗" : "🗖"} 
                                </button>
                                <button
                                    onClick={onClose}
                                    className="ml-auto w-[22px] h-5 grid place-items-center bg-[#ffffff] border border-black text-black font-bold leading-none">
                                    ✕
                                </button>                                
                            </div>
                        </div>

                        {/* Content wrapper */}
                        <div className={` relative`}>
                            {loading &&<div className="w-full h-full absolute top-0 left-0 z-50 bg-[#94a3b8c2] flex justify-center items-center">
                                <Loader type="white"/>
                            </div>}
                            <div className={`bg-slate-300 border border-black ${type !== 'file' ? 'p-3 space-y-3': 'p-0'} ${isFullScreen ? "max-h-[96vh] h-[calc(96vh-60px)]" : "max-h-[min(70vh,520px)] h-[400px]"} overflow-auto `}>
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
                                    {onDraft &&<button
                                        type="button"
                                        onClick={onEdit}
                                        className="min-w-24 mr-3 px-4 py-1 schedule-btn">
                                        Save Draft
                                    </button>}
                                </div>

                                <div className="flex items-center m-2 gap-3">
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
                                        {onSave ?onSaveName:'OK'}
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


export const RetroMultiStepModal = ({
    open,
    onClose,
    steps = [],
    title = "Window",
    large = false,
    onSave,
    onSkip,
    loading = false,
    children ,
    type
}) => {
    const modalRef = useRef(null);
    const dragBarRef = useRef(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [dragging, setDragging] = useState(false);
    const [offset, setOffset] = useState({ x: 0, y: 0 });
    const [currentStep, setCurrentStep] = useState(0);

    const [isFullScreen, setIsFullScreen] = useState(false);
    const [prevPosition, setPrevPosition] = useState({ x: 0, y: 0 });
    const [prevSize, setPrevSize] = useState({ width: 0, height: 0 });

    // Center modal on open
useEffect(() => {
    if (!open || !modalRef.current) return;

    requestAnimationFrame(() => {
        const rect = modalRef.current.getBoundingClientRect();

        // Ensure modal never exceeds viewport
        const safeWidth = Math.min(rect.width, window.innerWidth);
        const safeHeight = Math.min(rect.height, window.innerHeight);

        const x = (window.innerWidth - safeWidth) / 2;
        const y = (window.innerHeight - safeHeight) / 2;

        // Always fits inside the viewport
        setPosition({
            x: Math.max(0, x),
            y: Math.max(0, y),
        });
    });
}, [open]);

    useEffect(() => {
        if (open && modalRef.current) {

            // 👉 If type is "New", open full width
            if (type === "New") {
                setIsFullScreen(true);
                setPosition({ x: 0, y: 0 });
                return;
            }

            // Default centered position
            const rect = modalRef.current.getBoundingClientRect();
            const centerX = window.innerWidth / 2 - rect.width / 2;
            const centerY = window.innerHeight * 0.18; 
            setPosition({ x: centerX, y: centerY });
            setIsFullScreen(false);
        }
    }, [open, type]);

    const toggleFullScreen = () => {
        if (!modalRef.current) return;
        if (!isFullScreen) {
            const rect = modalRef.current.getBoundingClientRect();
            setPrevPosition(position);
            setPrevSize({ width: rect.width, height: rect.height });
            setPosition({ x: 0, y: 0 });
        } else {
            setPosition(prevPosition);
        }
        setIsFullScreen(!isFullScreen);
    };

    // Close on Escape
    useEffect(() => {
        const handler = (e) => {
            if (e.key === "Escape" && open) onClose();
        };
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, [open, onClose]);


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

    const nextStep = () => {
        if (currentStep < steps.length - 1) setCurrentStep((prev) => prev + 1);
    };

    const prevStep = () => {
        if (currentStep > 0) setCurrentStep((prev) => prev - 1);
    };

    const skipStep = () => {
        if (onSkip) onSkip(currentStep);
        nextStep();
    };

    const handleSave = () => {
        if (onSave) onSave();
    };

    if (!open) return null;


    return (
        <>
            {/* Backdrop */}
            <div className="fixed inset-0 z-40 bg-black/25" onClick={onClose} />

            {/* Modal */}
            <section
                ref={modalRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="retroTitle"
                style={{ 
                    left: position.x, 
                    top: position.y,
                    width: isFullScreen ? "100vw" : "75vw",
                    height: isFullScreen ? "100vh" : "75vh",
                    maxWidth: "100vw",
                    maxHeight: "100vh",
                }}
                className={`z-50 fixed ${isFullScreen ? "" :large ? 'min-w-[min(95vw,800px)] max-w-[min(98vw,900px)]': 'min-w-[min(90vw,640px)] max-w-[min(92vw,720px)]'}`}>
                <div className="background-color border border-black rounded">
                    <div className="m-1 border border-black">
                        {/* Title bar */}
                        <div
                            ref={dragBarRef}
                            onMouseDown={startDrag}
                            className="h-[30px] cursor-move select-none flex items-center justify-between gap-2 px-2 header-color shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)]">

                            <div className={`flex flex-row gap-2 items-center ${isFullScreen ?"": "max-w-[90%]"}`}>
                                <span className="inline-block w-4 h-4 bg-white shadow-[inset_0_0_0_1px_#000]" />
                                <h2
                                    id="retroTitle"
                                    className="font-bold text-sm text-nowrap tracking-[0.2px] drop-shadow-[1px_1px_0_rgba(0,0,0,0.35)]">
                                    {title}
                                </h2>
                                <div className={`sm:flex hidden  items-center ml-4 overflow-x-hidden gap-2`}>
                                    {steps.map((step, index) => {
                                        const isActive = index === currentStep;
                                        const isDone = index < currentStep;

                                        // COLORS
                                        const borderColor = isActive 
                                            ? "border-[#12B1B1]" 
                                            : isDone 
                                            ? "border-[#4EAA74FF]" 
                                            : "border-slate-500";

                                        const circleBg = isActive 
                                            ? "bg-[#0FA7A7]" 
                                            : isDone 
                                            ? "bg-[#4EAA74FF]" 
                                            : "bg-slate-400";

                                        const textColor = isActive || isDone 
                                            ? "text-white" 
                                            : "text-slate-500";

                                        const labelColor = isActive 
                                            ? "text-[#0FA7A7]" 
                                            : isDone 
                                            ? "text-[#4EAA74FF]" 
                                            : "text-slate-500";

                                        const connectorColor = isActive || isDone 
                                            ? "bg-[#0FA7A7]" 
                                            : "bg-slate-300";

                                        return (
                                            <div
                                                key={step}
                                                className={`relative max-w-22  flex flex-row p-[1px] items-center rounded-full border ${borderColor} bg-white`}>
                                                <div
                                                    className={`min-h-6 min-w-6 font-semibold rounded-full ${circleBg} ${textColor} text-[10px] flex items-center justify-center`}>
                                                    {index + 1}
                                                </div>
                                                <span className={`text-[11px] text-nowrap truncate font-semibold px-1 ${labelColor}`}>
                                                    {step}
                                                </span>
                                                {index !== steps.length - 1 && (
                                                    <div
                                                        className={`absolute top-3 -right-2.5 w-2.5 h-1 ${connectorColor}`}
                                                    ></div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                            <div className="flex flex-row gap-2 items-center">
                                <button
                                    onClick={toggleFullScreen}
                                    className="ml-auto w-[22px] h-5 grid place-items-center bg-[#ffffff] border border-black text-black font-bold leading-none">
                                    {isFullScreen ? "🗗" : "🗖"} 
                                </button>
                                <button
                                    onClick={onClose}
                                    className="ml-auto w-[22px] h-5 grid place-items-center bg-[#ffffff] border border-black text-black font-bold leading-none">
                                    ✕
                                </button>                                
                            </div>

                        </div>


                        {/* Content wrapper */}
                        <div className="p-3 relative">
                            {loading && (
                                <div className="w-full h-full absolute top-0 left-0 z-50 bg-[#94a3b8c2] flex justify-center items-center">
                                    Loading...
                                </div>
                            )}
                            <div 
                                className={`bg-slate-300 border border-black overflow-auto p-3 space-y-3 ${isFullScreen ? "max-h-[96vh] h-[calc(96vh-60px)]" : "max-h-[min(70vh,520px)] h-[400px]"}`}>
                                {children[currentStep]}
                            </div>

                            {/* Actions */}
                            <div className="flex justify-end gap-3 mt-3">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="min-w-24 px-4 py-1 schedule-btn">
                                    Cancel
                                </button>

                                {/* New previous button */}
                                {currentStep > 0 && (
                                    <button
                                        type="button"
                                        onClick={prevStep}
                                        className="min-w-24 px-4 py-1 schedule-btn">
                                        Previous
                                    </button>
                                )}

                                {currentStep < steps.length - 1 && (
                                    <>
{/*                                         <button
                                            type="button"
                                            onClick={skipStep}
                                            className="min-w-24 px-4 py-1 schedule-btn">
                                            Skip
                                        </button> */}
                                        <button
                                            type="button"
                                            onClick={nextStep}
                                            className="min-w-24 px-4 py-1 schedule-btn">
                                            Next
                                        </button>
                                    </>
                                )}

                                {currentStep === steps.length - 1 && (
                                    <button
                                        type="button"
                                        onClick={handleSave}
                                        disabled={loading}
                                        className={`min-w-24 px-4 py-1 schedule-btn ${
                                            loading ? "opacity-50" : "opacity-100"
                                        }`}>
                                        Save
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

