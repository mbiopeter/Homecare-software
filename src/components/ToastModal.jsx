import React, { useEffect, useState } from "react";

export const  ToastModal = ({ title, message, onClose }) => {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
        setVisible(false);
        setTimeout(onClose, 500);
        }, 5000);
        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <div className="fixed inset-0 flex items-center justify-center z-50000">
            <div className={`bg-[#1e1e2e] text-white rounded-lg shadow-2xl w-[400px] border border-gray-600 overflow-hidden transform transition-opacity duration-500 ${visible ? "opacity-100" : "opacity-0"}`}>
                <div className="bg-blue-600 px-3 py-2 font-semibold text-white">
                    {title}
                </div>
                <div className="flex items-start gap-3 p-4">
                    <div className="text-blue-400 text-2xl">ℹ️</div>
                    <p className="text-sm text-gray-200">{message}</p>
                </div>
                <div className="flex justify-end bg-gray-700 px-4 py-2">
                    <button onClick={() => { setVisible(false); setTimeout(onClose, 500); }}className="bg-gray-600 px-4 py-1 rounded border border-gray-400 shadow-inner hover:bg-gray-500">
                        OK
                    </button>
                </div>
            </div>
        </div>
    );
}

/* export default function App() {
  const [showPopup, setShowPopup] = useState(true);

  return (
    <div className="h-screen flex items-center justify-center bg-gray-900">
      {showPopup && (
        <Popup
          message="This WinRAR copy has been successfully registered. Thank you!"
          onClose={() => setShowPopup(false)}
        />
      )}
    </div>
  );
} */
