import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Trash2, Edit3, Save, X, Plus } from "lucide-react";
import axios from "axios";
import { RetroModal } from "../../components/RetroModal";
import Loader from "../../components/Loader";

// Mock service types and pricing ranges
const SERVICE_TYPES = ["Personal Care", "Nursing", "Housekeeping", "Companionship"];
const PRICE_OPTIONS = ["$20/hr", "$25/hr", "$30/hr", "$35/hr"];
const HOUR_RANGES = ["1-2 hrs", "2-4 hrs", "4-6 hrs", "6+ hrs"];

export default function ServicesPage() {
    const [loading, setLoading] = useState(false);
    const [services, setServices] = useState([]);
    const [createOpen, setCreateOpen] = useState(false);
    const [editOpen, setEditOpen] = useState(false);

    const [newService, setNewService] = useState({
        type: "",
        price: "",
        overtime: "",
        hours: ""
    });

    const [saving, setSaving] = useState(false);

    const [editingService, setEditingService] = useState(null);
    const [editingData, setEditingData] = useState({
        type: "",
        price: "",
        overtime: "",
        hours: ""
    });

    const [toast, setToast] = useState(null); // simple feedback

    const authHeaders = () => ({
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json"
        }
    });

    const handleFetch = async () => {
        try {
            setLoading(true);
            const response = await axios.get(
                "https://api.clockincare.com/VService/Size1/list",
                authHeaders()
            );

            if (response?.data) {
                const formattedServices = response.data.map((item) => ({
                    id: item.vserviceId,
                    type: item.type,
                    price: item.price,
                    overtime: item.overtime,
                    hours: item.hours,
                    createdDate: item.createdDate,
                    lastModifiedDate: item.lastModifiedDate,
                    createdBy: item.createdBy,
                    lastModifiedBy: item.lastModifiedBy
                }));

                setServices(formattedServices);
            }
        } catch (error) {
            console.error("Error fetching services:", error);
            setToast({ type: "error", message: "Failed to load services." });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        handleFetch();
    }, []);

    const resetNewService = () => {
        setNewService({ type: "", price: "", overtime: "", hours: "" });
    };

    const openCreateModal = () => {
        resetNewService();
        setCreateOpen(true);
    };

    const handleCreateSave = async () => {
        // Basic validation
        if (!newService.type || !newService.price || !newService.hours) {
            setToast({ type: "error", message: "Please fill required fields." });
            return;
        }

        try {
            setSaving(true);
            const response = await axios.post(
                "https://api.clockincare.com/VService",
                newService,
                authHeaders()
            );

            if (response?.data) {
                const created = {
                    id: response.data.vserviceId || response.data.id || Date.now(),
                    ...newService
                };
                setServices((prev) => [...prev, created]);
                setToast({ type: "success", message: "Service created." });
                setCreateOpen(false);
                resetNewService();
            } else {
                setToast({ type: "error", message: "Failed to create service." });
            }
        } catch (error) {
            console.error("error saving service", error);
            setToast({ type: "error", message: "Error saving service." });
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm("Delete this service?")) return;

        try {
            setSaving(true);
            // Prefer DELETE if backend supports it; fallback to POST would be similar to original
            await axios.delete(`https://api.clockincare.com/VService/${id}`, authHeaders());
            setServices((prev) => prev.filter((s) => s.id !== id));
            setToast({ type: "success", message: "Service deleted." });
        } catch (error) {
            console.error("error deleting service", error);
            setToast({ type: "error", message: "Failed to delete service." });
        } finally {
            setSaving(false);
        }
    };

    const openEdit = (service) => {
        setEditingService(service);
        setEditingData({
            type: service.type || "",
            price: service.price || "",
            overtime: service.overtime || "",
            hours: service.hours || ""
        });
        setEditOpen(true);
    };

    const handleEditSave = async () => {
        if (!editingService) return;
        if (!editingData.type || !editingData.price || !editingData.hours) {
            setToast({ type: "error", message: "Please fill required fields." });
            return;
        }

        try {
            setSaving(true);
            const response = await axios.patch(
                `https://api.clockincare.com/VService/${editingService.id}`,
                editingData,
                authHeaders()
            );

            if (response) {
                setServices((prev) =>
                    prev.map((s) => (s.id === editingService.id ? { ...s, ...editingData } : s))
                );
                setToast({ type: "success", message: "Service updated." });
                setEditOpen(false);
                setEditingService(null);
            } else {
                setToast({ type: "error", message: "Failed to update service." });
            }
        } catch (error) {
            console.error("error saving service edits", error);
            setToast({ type: "error", message: "Error saving edits." });
        } finally {
            setSaving(false);
        }
    };

    const SelectBox = ({ value, onChange, options, placeholder }) => (
        <select value={value} onChange={(e) => onChange(e.target.value)} className="w-full retro-input py-2">
            {placeholder && <option value="">{placeholder}</option>}
            {options.map((opt) => (
                <option key={opt} value={opt}>
                    {opt}
                </option>
            ))}
        </select>
    );

    return (
        <div className="min-h-screen p-2">
            {/* Header */}
            <div className="flex justify-between items-center p-2 background-color border border-black mb-2">
                <h1 className="text-lg font-bold text-gray-800">Services Management</h1>

                <div className="flex items-center gap-3">
                    <button onClick={openCreateModal} className="flex items-center text-sm gap-2 bg-blue-600 retro-btn text-white">
                        <Plus size={16} /> Add Service
                    </button>
                </div>
            </div>

            {/* Toast */}
            {toast && (
                <div
                    className={`px-4 py-2 rounded ${
                        toast.type === "success" ? "bg-green-50 text-green-700" : "bg-rose-50 text-rose-700"
                    }`}
                >
                    {toast.message}
                </div>
            )}

            {/* Service Cards */}
            <div className="grid md:grid-cols-2 gap-2">
                {loading ? (
                    <div className="w-[95vw] min-h-[80vh] flex items-center justify-center">
                        <Loader />
                    </div>
                ) : services.length === 0 ? (
                    <div className="col-span-3 p-6 background-color border rounded text-center text-gray-900">
                        No services found.
                    </div>
                ) : (
                    services.map((service) => (
                        <motion.div key={service.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                            <div className="border table-background-color  hover:shadow-md transition">
                                <div className="flex flex-col">
                                    <div className="w-full flex justify-between items-center py-1 px-2 background-color border-b">
                                        <h3 className="text-[16px] text-black font-semibold">{service.type}</h3>
                                        <div className="flex flex-row items-end gap-2">
                                            <button
                                                onClick={() => openEdit(service)}
                                                className="flex text-[12px] items-center gap-2  retro-btn">
                                                <Edit3 size={12} /> Edit
                                            </button>

                                            <button
                                                onClick={() => handleDelete(service.id)}
                                                className="flex text-[12px] items-center gap-2 bg-red-600 retro-btn text-white">
                                                <Trash2 size={12} /> Delete
                                            </button>
                                        </div>
                                    </div>
                                    <p className="text-gray-900 px-2 py-[1px]">Pricing: {service.price}</p>
                                    <p className="text-gray-900 px-2 py-[1px]">Overtime: {service.overtime}</p>
                                    <p className="text-gray-900 px-2 py-[1px]">Hours: {service.hours}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))
                )}
            </div>

            {/* Create Modal */}
            <RetroModal
                open={createOpen}
                onClose={() => setCreateOpen(false)}
                title="Create Service"
                onSave={handleCreateSave}
                loading={saving}>
                <div className="grid md:grid-cols-1 gap-4">
                    <div>
                        <label className="block text-sm text-gray-900 mb-1">Service Type</label>
                        <SelectBox
                            value={newService.type}
                            onChange={(val) => setNewService((p) => ({ ...p, type: val }))}
                            options={SERVICE_TYPES}
                            placeholder="Select Service Type"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-900 mb-1">Pricing</label>
                        <SelectBox
                            value={newService.price}
                            onChange={(val) => setNewService((p) => ({ ...p, price: val }))}
                            options={PRICE_OPTIONS}
                            placeholder="Select Pricing"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-900 mb-1">Overtime Pricing</label>
                        <SelectBox
                            value={newService.overtime}
                            onChange={(val) => setNewService((p) => ({ ...p, overtime: val }))}
                            options={PRICE_OPTIONS}
                            placeholder="Select Overtime Pricing"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-900 mb-1">Hour Range</label>
                        <SelectBox
                            value={newService.hours}
                            onChange={(val) => setNewService((p) => ({ ...p, hours: val }))}
                            options={HOUR_RANGES}
                            placeholder="Select Hour Range"
                        />
                    </div>
                </div>
            </RetroModal>

            {/* Edit Modal */}
            <RetroModal
                open={editOpen}
                onClose={() => {
                    setEditOpen(false);
                    setEditingService(null);
                }}
                title={`Edit Service — ${editingService?.type || ""}`}
                onSave={handleEditSave}
                loading={saving}>
                <div className="grid md:grid-cols-1 gap-4">
                    <div>
                        <label className="block text-sm text-gray-900 mb-1">Service Type</label>
                        <SelectBox
                            value={editingData.type}
                            onChange={(val) => setEditingData((p) => ({ ...p, type: val }))}
                            options={SERVICE_TYPES}
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-900 mb-1">Pricing</label>
                        <SelectBox
                            value={editingData.price}
                            onChange={(val) => setEditingData((p) => ({ ...p, price: val }))}
                            options={PRICE_OPTIONS}
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-900 mb-1">Overtime Pricing</label>
                        <SelectBox
                            value={editingData.overtime}
                            onChange={(val) => setEditingData((p) => ({ ...p, overtime: val }))}
                            options={PRICE_OPTIONS}
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-900 mb-1">Hour Range</label>
                        <SelectBox
                            value={editingData.hours}
                            onChange={(val) => setEditingData((p) => ({ ...p, hours: val }))}
                            options={HOUR_RANGES}
                        />
                    </div>
                </div>
            </RetroModal>
        </div>
    );
}
