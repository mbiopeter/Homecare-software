import React, { useEffect, useState } from "react";

export const  ConfirmationModal = ({ title, message, onClose, onSave }) => {
    const [visible, setVisible] = useState(true);

    return (
        <div className="fixed inset-0 flex items-center justify-center z-[50000]"
            style={{ pointerEvents: visible ? "auto" : "none" }}>
            <div className={`bg-[#1e1e2e] text-white rounded-lg shadow-2xl w-[400px] border border-gray-600 overflow-hidden transform transition-opacity duration-500 ${visible ? "opacity-100" : "opacity-0"}`}>
                <div className="bg-blue-600 px-3 py-2 font-semibold text-white">
                    {title}
                </div>
                <div className="flex items-start gap-3 p-4">
                    <div className="text-blue-400 text-2xl">ℹ️</div>
                    <p className="text-sm text-gray-200">{message}</p>
                </div>
                <div className="flex justify-end bg-gray-700 px-4 py-2">
                    <div className="flex item-center gap-2">
                        <button onClick={() => { setVisible(false); setTimeout(onClose, 500); }}className="bg-gray-600 px-4 py-1 rounded border border-gray-400 shadow-inner hover:bg-gray-500">
                            Cancel
                        </button>                        
                        <button onClick={() => { setVisible(false); setTimeout(onSave, 500); }}className="bg-gray-600 px-4 py-1 rounded border border-gray-400 shadow-inner hover:bg-gray-500">
                            OK
                        </button>                        
                    </div>

                </div>
            </div>
        </div>
    );
}


export const DeleteConfirmationModal = ({
    title = "Delete Item",
    description = "",
    warnings = [], 
    confirmWord = "DELETE",
    onConfirm,
    onClose,
}) => {
    const [visible, setVisible] = useState(true);
    const [typed, setTyped] = useState("");

    const confirmed = typed === confirmWord;

    const handleClose = () => {
        setVisible(false);
        setTimeout(onClose, 300);
    };

    const handleConfirm = () => {
        if (!confirmed) return;
        setVisible(false);
        setTimeout(onConfirm, 300);
    };

    return (
        <div className="fixed inset-0 z-[50000] flex items-center justify-center">
            <div
                className={`bg-[#1e1e2e] text-white rounded-lg shadow-2xl border border-gray-600 w-[480px] overflow-hidden transform transition-all duration-300 
                ${visible ? "scale-100 opacity-100" : "scale-95 opacity-0"}`}>
                {/* HEADER */}
                <div className="bg-blue-600 px-4 py-3 text-lg font-semibold flex items-center gap-2">
                    <span className="text-xl">⚠️</span>
                    {title}
                </div>

                {/* BODY */}
                <div className="p-5 space-y-4">
                    <p className="text-gray-300 text-sm">{description}</p>

                    {/* Warning Box */}
                    <div className="bg-[#2a2a3f] border border-gray-700 rounded-md p-3 text-sm text-gray-200 space-y-2">
                        {warnings.map((w, index) => (
                            <div key={index} className="flex items-start gap-2">
                                <span className="text-red-400">•</span>
                                {w}
                            </div>
                        ))}
                    </div>

                    {/* Confirm input */}
                    <div>
                        <label className="text-gray-300 text-xs">
                            Type <span className="font-bold text-red-400">{confirmWord}</span> to confirm
                        </label>
                        <input
                            value={typed}
                            onChange={(e) => setTyped(e.target.value)}
                            className="w-full mt-1 h-9 bg-[#11111d] border border-gray-600 rounded px-3 text-sm outline-none focus:border-red-500"
                        />
                    </div>
                </div>

                {/* FOOTER BUTTONS */}
                <div className="bg-[#2a2a3f] px-4 py-3 flex justify-end gap-3">
                    <button
                        onClick={handleClose}
                        className="px-4 py-2 rounded bg-gray-600 hover:bg-gray-500 border border-gray-400"
                    >
                        Cancel
                    </button>

                    <button
                        disabled={!confirmed}
                        onClick={handleConfirm}
                        className={`px-4 py-2 rounded border transition 
                            ${
                                confirmed
                                    ? "bg-red-600 hover:bg-red-500 border-red-400 cursor-pointer"
                                    : "bg-gray-800 border-gray-700 text-gray-500 cursor-not-allowed"
                            }
                        `}
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
};
