import React, { useState } from "react";

export const VisitTypeModal = ({ onClose, onSelectRegular, onSelectStandalone }) => {
    const [visible, setVisible] = useState(true);

    return (
        <div
            className="fixed inset-0 flex items-center justify-center z-[50000]"
            style={{ pointerEvents: visible ? "auto" : "none" }}>
            <div
                className={`bg-[#1e1e2e] text-white rounded-lg shadow-2xl w-[400px] border border-gray-600 overflow-hidden transform transition-opacity duration-500 ${
                    visible ? "opacity-100" : "opacity-0"
                }`}>
                {/* Header */}
                <div className="bg-blue-600 px-3 py-2 font-semibold text-white">
                    Select Visit Type
                </div>

                {/* Message */}
                <div className="flex items-start gap-3 p-4">
                    <div className="text-blue-400 text-2xl">🩺</div>
                    <p className="text-sm text-gray-200">
                        Select the type of visit you want to create:
                    </p>
                </div>

                {/* Options */}
                <div className="flex flex-col gap-3 px-4 pb-4">
                    <button
                        onClick={() => {
                            setVisible(false);
                            setTimeout(onSelectRegular, 400);
                        }}
                        className="w-full bg-gray-700 px-4 py-2 rounded border border-gray-500 shadow-inner hover:bg-gray-600 transition">
                        Regular Visit
                    </button>

                    <button
                        onClick={() => {
                            setVisible(false);
                            setTimeout(onSelectStandalone, 400);
                        }}
                        className="w-full bg-gray-700 px-4 py-2 rounded border border-gray-500 shadow-inner hover:bg-gray-600 transition">
                        Standalone Visit
                    </button>
                </div>

                {/* Footer */}
                <div className="flex justify-end bg-gray-700 px-4 py-2">
                    <button
                        onClick={() => {
                            setVisible(false);
                            setTimeout(onClose, 400);
                        }}
                        className="bg-gray-600 px-4 py-1 rounded border border-gray-400 shadow-inner hover:bg-gray-500"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
};
