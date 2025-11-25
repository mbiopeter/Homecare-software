import { useState } from "react";
import { RetroMultiStepModal } from "../../components/RetroModal";
export default function MultiStepFormDemo() {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    address: "",
    city: "",
    country: ""
  });

  const steps = ["Personal Info", "Contact Info", "Address"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    console.log("Form Submitted:", formData);
    setOpen(false);
  };

  const handleSkip = (step) => {
    console.log(`Skipped step ${step + 1}`);
  };

  const stepContents = [
    // Step 1
    <div key={0} className="flex flex-col gap-2">
      <label>Name:</label>
      <input
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
        className="border border-black px-2 py-1"
      />
      <label>Email:</label>
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        className="border border-black px-2 py-1"
      />
    </div>,

    // Step 2
    <div key={1} className="flex flex-col gap-2">
      <label>Age:</label>
      <input
        type="number"
        name="age"
        value={formData.age}
        onChange={handleChange}
        className="border border-black px-2 py-1"
      />
      <label>Phone:</label>
      <input
        type="text"
        name="phone"
        value={formData.phone || ""}
        onChange={handleChange}
        className="border border-black px-2 py-1"
      />
    </div>,

    // Step 3
    <div key={2} className="flex flex-col gap-2">
      <label>Address:</label>
      <input
        type="text"
        name="address"
        value={formData.address}
        onChange={handleChange}
        className="border border-black px-2 py-1"
      />
      <label>City:</label>
      <input
        type="text"
        name="city"
        value={formData.city}
        onChange={handleChange}
        className="border border-black px-2 py-1"
      />
      <label>Country:</label>
      <input
        type="text"
        name="country"
        value={formData.country}
        onChange={handleChange}
        className="border border-black px-2 py-1"
      />
    </div>
  ];

  return (
    <div className="p-4">
      <button
        onClick={() => setOpen(true)}
        className="px-4 py-2 border border-black bg-[#c0c0c0] font-bold"
      >
        Open Multi-Step Form
      </button>

      <RetroMultiStepModal
        open={open}
        onClose={() => setOpen(false)}
        steps={steps}
        title="User Registration"
        large
        onSave={handleSave}
        onSkip={handleSkip}
        children={stepContents}
      />
    </div>
  );
}
