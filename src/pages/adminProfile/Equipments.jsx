import React, { useState } from "react";
import { RetroModal } from "../../components/RetroModal";

const initialAssignedAssets = [
    {
        id: 1,
        name: "Laptop",
        model: "MacBook Pro 14 (M2)",
        serial: "C02G2021AXYZ",
        assignedDate: "2023-09-15"
    },
    {
        id: 2,
        name: "Monitor",
        model: "Dell Ultrasharp U2723QE",
        serial: "CN-03D45R-52118",
        assignedDate: "2023-09-15"
    },
];

// Modal content for reporting an issue
const ReportIssueContent = ({ assetName, formData, handleChange }) => (
    <div className="p-4">
        <p className="text-gray-900 mb-4">
            Reporting issue for: <span className="font-medium">{assetName}</span>
        </p>

        <div className="flex flex-col mb-4">
            <label className="text-sm font-medium text-gray-700 mb-1">Subject</label>
            <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="e.g., Screen won't turn on"
                className="retro-input py-2 w-full"
            />
        </div>

        <div className="flex flex-col mb-4">
            <label className="text-sm font-medium text-gray-700 mb-1">Details</label>
            <textarea
                name="details"
                value={formData.details}
                onChange={handleChange}
                rows="4"
                placeholder="Describe the problem in detail."
                className="retro-input py-2 w-full"
            />
        </div>
    </div>
);

// Modal content for adding/editing an asset
const AddAssetContent = ({ formData, handleChange }) => (
    <div className="p-4 space-y-4">
        {["name", "model", "serial", "assignedDate"].map((field) => (
            <div key={field} className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">
                    {field.charAt(0).toUpperCase() + field.slice(1)}
                </label>
                <input
                    type={field === "assignedDate" ? "date" : "text"}
                    name={field}
                    value={formData[field]}
                    onChange={handleChange}
                    className="retro-input py-2 w-full"
                />
            </div>
        ))}
    </div>
);

const AssetRow = ({ asset, onAction, actionLabel }) => (
    <div className="grid grid-cols-4 py-3 px-2 items-center border-b last:border-b-0 text-sm">
        <div>
            <p className="font-semibold text-gray-800">{asset.name}</p>
            <p className="text-xs text-gray-500">{asset.model}</p>
        </div>
        <div className="text-gray-800">{asset.serial}</div>
        <div className="text-gray-900">{asset.assignedDate}</div>
        <div>
            <button
                onClick={() => onAction(asset)}
                className="text-blue-600 font-medium hover:text-blue-800 transition duration-150 text-sm">
                {actionLabel}
            </button>
        </div>
    </div>
);

const Equipments = ({ activeEmployee }) => {
    const [assets, setAssets] = useState(initialAssignedAssets);

    // Modal state
    const [isModalOpen, setModalOpen] = useState(false);
    const [modalType, setModalType] = useState(null); // "report" or "add"
    const [selectedAsset, setSelectedAsset] = useState(null);

    const [formData, setFormData] = useState({
        subject: "",
        details: "",
        name: "",
        model: "",
        serial: "",
        assignedDate: "",
    });

    // Open modals
    const handleReportIssue = (asset) => {
        setSelectedAsset(asset);
        setFormData({ subject: "", details: "" });
        setModalType("report");
        setModalOpen(true);
    };

    const handleAddAsset = () => {
        setFormData({ name: "", model: "", serial: "", assignedDate: "" });
        setModalType("add");
        setModalOpen(true);
    };

    // Handle form changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    // Handle modal save
    const handleSave = () => {
        if (modalType === "report") {
            if (!formData.subject || !formData.details) {
                alert("Please fill both Subject and Details.");
                return;
            }
            alert(`Issue reported for ${selectedAsset.name}`);
            console.log("Reported Issue:", selectedAsset, formData);
        } else if (modalType === "add") {
            if (!formData.name || !formData.model || !formData.serial || !formData.assignedDate) {
                alert("Please fill all fields for the asset.");
                return;
            }
            console.log("Added Asset:", JSON.stringify(formData, null, 4));
            const newAsset = { id: Date.now(), ...formData };
            setAssets((prev) => [...prev, newAsset]);
        }
        handleModalClose();
    };

    const handleRemoveAsset = (assetId) => {
        if (window.confirm("Are you sure you want to remove this asset?")) {
            setAssets((prev) => prev.filter((a) => a.id !== assetId));
        }
    };

    const handleModalClose = () => {
        setModalOpen(false);
        setSelectedAsset(null);
    };

    return (
        <>
            <div className="bg-white shadow-md border text-gray-900">
                <div className={`p-2 ${!activeEmployee ? 'back-color text-white': 'background-color text-black'} flex items-center justify-between`}>
                    <h2 className="text-lg font-bold">
                        Assigned Assets
                    </h2>
                    {activeEmployee && (
                        <div className="p-2  flex justify-end">
                            <button onClick={handleAddAsset} className="retro-btn text-sm">
                                Add Asset
                            </button>
                        </div>
                    )}                    
                </div>

                {assets.length > 0 ? (
                    <div>
                        <div className="grid grid-cols-4 pb-2 py-3 px-2 border-b-2 table-background-color text-sm font-semibold text-gray-500">
                            <div>Asset</div>
                            <div>Serial</div>
                            <div>Assigned Date</div>
                            <div>Action</div>
                        </div>

                        <div className="mt-2 space-y-1">
                            {assets.map((asset) => (
                                <AssetRow
                                    key={asset.id}
                                    asset={asset}
                                    onAction={
                                        activeEmployee
                                            ? () => handleRemoveAsset(asset.id)
                                            : handleReportIssue
                                    }
                                    actionLabel={activeEmployee ? "Remove" : "Report Issue"}
                                />
                            ))}
                        </div>
                    </div>
                ) : (
                    <p className="text-center py-8 text-gray-500 italic">
                        No assets are currently assigned.
                    </p>
                )}
            </div>

            <RetroModal
                open={isModalOpen}
                onClose={handleModalClose}
                title={modalType === "report" ? "Report Asset Issue" : "Add Asset"}
                onSave={handleSave}>
                {modalType === "report" && selectedAsset && (
                    <ReportIssueContent
                        assetName={selectedAsset.name}
                        formData={formData}
                        handleChange={handleChange}
                    />
                )}

                {modalType === "add" && <AddAssetContent formData={formData} handleChange={handleChange} />}
            </RetroModal>
        </>
    );
};

export default Equipments;
