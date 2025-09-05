//import RetroModal from "../../components/RetroModal";
import { useState } from "react";

export default function TestingComponents() {
  const [open, setOpen] = useState(false);

  return (
    <div className="h-screen flex items-center justify-center bg-slate-100">
      <button
        onClick={() => setOpen(true)}
        className="px-4 py-2 min-w-28 bg-[#d4d0c8] border border-black shadow-[inset_-1px_-1px_0_0_#000,inset_1px_1px_0_0_#fff,inset_-2px_-2px_0_0_#808080,inset_2px_2px_0_0_#dfdfdf]"
      >
        Open Modal
      </button>

{/*<RetroModal open={open} onClose={() => setOpen(false)} title="Task Details">
{/* 
      <RetroModal open={open} onClose={() => setOpen(false)} title="Task Details">
        <div>
            <p>This is a test of the RetroModal component.</p>
            <p>You can drag the modal by its title bar and close it using the 'X' button or the Cancel/OK buttons.</p>
            <input type="text" placeholder="Type something..." className="w-full mt-2 p-1 border border-gray-300" />
            <textarea placeholder="More details..." className="w-full mt-2 p-1 border border-gray-300" rows="4"></textarea>
            <p className="mt-2">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        </div>
      </RetroModal> */}
    </div>
  );
}
