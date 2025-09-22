import { useState } from "react";
import { motion } from "framer-motion";
import { Trash2, Edit3, Save, X, Plus } from "lucide-react";

// Mock service types and pricing ranges
const SERVICE_TYPES = ["Personal Care", "Nursing", "Housekeeping", "Companionship"];
const PRICE_OPTIONS = ["$20/hr", "$25/hr", "$30/hr", "$35/hr"];
const HOUR_RANGES = ["1-2 hrs", "2-4 hrs", "4-6 hrs", "6+ hrs"];

export default function ServicesPage() {
    const [services, setServices] = useState([]);
    const [newService, setNewService] = useState({ type: "", price: "", hours: "" });
    const [editingId, setEditingId] = useState(null);
    const [editingData, setEditingData] = useState({ type: "", price: "", hours: "" });

    const handleAddService = () => {
        if (newService.type && newService.price && newService.hours) {
            setServices([...services, { id: Date.now(), ...newService }]);
            setNewService({ type: "", price: "", hours: "" });
        }
    };

    const handleDelete = (id) => {
        setServices(services.filter((s) => s.id !== id));
    };

    const handleEdit = (service) => {
        setEditingId(service.id);
        setEditingData({ type: service.type, price: service.price, hours: service.hours });
    };

    const handleSave = (id) => {
        setServices(
            services.map((s) => (s.id === id ? { ...s, ...editingData } : s))
        );
        setEditingId(null);
    };

    const SelectBox = ({ value, onChange, options, placeholder }) => (
        <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full retro-input py-2">
            {placeholder && <option value="">{placeholder}</option>}
            {options.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
            ))}
        </select>
    );

    return (
        <div className="space-y-6 min-h-screen">
            <div className="flex justify-between items-center p-2 background-color border border-black mb-4">
                <h1 className="text-xl  font-bold text-gray-800">Services Management</h1>
            </div>
            
            {/* New Service Selector */}
            <div className="p-6 background-color border">
                <h2 className="text-lg font-semibold mb-4">Create New Service</h2>
                <div className="grid md:grid-cols-3 gap-4">
                    <SelectBox
                        value={newService.type}
                        onChange={(val) => setNewService({ ...newService, type: val })}
                        options={SERVICE_TYPES}
                        placeholder="Select Service Type"
                    />

                    <SelectBox
                        value={newService.price}
                        onChange={(val) => setNewService({ ...newService, price: val })}
                        options={PRICE_OPTIONS}
                        placeholder="Select Pricing"
                    />

                    <SelectBox
                        value={newService.hours}
                        onChange={(val) => setNewService({ ...newService, hours: val })}
                        options={HOUR_RANGES}
                        placeholder="Select Hour Range"
                    />
                </div>

                <div className="mt-4">
                    <button
                        onClick={handleAddService}
                        className="flex items-center gap-2 bg-blue-600 retro-btn text-white"
                    >
                        <Plus size={16} /> Add Service
                    </button>
                </div>
            </div>

            {/* Service List */}
            <div className="grid md:grid-cols-3 gap-6">
                {services.map((service) => (
                    <motion.div
                        key={service.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div className="p-5 border background-color hover:shadow-md transition">
                            {editingId === service.id ? (
                                <div className="space-y-3">
                                    <SelectBox
                                        value={editingData.type}
                                        onChange={(val) => setEditingData({ ...editingData, type: val })}
                                        options={SERVICE_TYPES}
                                    />

                                    <SelectBox
                                        value={editingData.price}
                                        onChange={(val) => setEditingData({ ...editingData, price: val })}
                                        options={PRICE_OPTIONS}
                                    />

                                    <SelectBox
                                        value={editingData.hours}
                                        onChange={(val) => setEditingData({ ...editingData, hours: val })}
                                        options={HOUR_RANGES}
                                    />

                                    <div className="flex gap-2 mt-3">
                                        <button
                                            onClick={() => handleSave(service.id)}
                                            className="flex items-center gap-1 bg-green-600 retro-btn"
                                        >
                                            <Save size={14} /> Save
                                        </button>
                                        <button
                                            onClick={() => setEditingId(null)}
                                            className="flex items-center gap-1 bg-gray-200 retro-btn"
                                        >
                                            <X size={14} /> Cancel
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-2">
                                    <h3 className="text-xl font-semibold text-gray-800">{service.type}</h3>
                                    <p className="text-gray-600">Pricing: {service.price}</p>
                                    <p className="text-gray-600">Hours: {service.hours}</p>

                                    <div className="flex gap-2 mt-3">
                                        <button
                                            onClick={() => handleEdit(service)}
                                            className="flex items-center gap-1 bg-gray-100 retro-btn"
                                        >
                                            <Edit3 size={14} /> Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(service.id)}
                                            className="flex items-center gap-1 bg-red-600 retro-btn"
                                        >
                                            <Trash2 size={14} /> Delete
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
