import React, { useState } from 'react';
import { RetroModal } from '../../components/RetroModal';
const assignedAssetsData = [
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


const ReportIssueContent = ({ assetName, formData, handleChange }) => (
    <div className="p-4">
        <p className="text-gray-900 mb-4">
            Reporting issue for: <span className="font-[500] text-gray-800">{assetName}</span>
        </p>

        {/* Issue Subject */}
        <div className="flex flex-col mb-4">
            <label htmlFor="subject" className="text-sm font-medium text-gray-700 mb-1">
                Subject
            </label>
            <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="e.g., Screen won't turn on, Keyboard sticking"
                className="retro-input py-2 w-full"/>
        </div>

        {/* Issue Details */}
        <div className="flex flex-col mb-4">
            <label htmlFor="details" className="text-sm font-medium text-gray-700 mb-1">
                Details
            </label>
            <textarea
                id="details"
                name="details"
                value={formData.details}
                onChange={handleChange}
                rows="4"
                placeholder="Please describe the problem in detail."
                className="retro-input py-2 w-full"/>
        </div>
    </div>
);

const AssetRow = ({ asset, onReportIssue }) => (
    <div className="grid grid-cols-4 py-3 px-2 items-center border-b last:border-b-0 text-sm">
        <div>
            <p className="font-semibold text-gray-800">{asset.name}</p>
            <p className="text-xs text-gray-500">{asset.model}</p>
        </div>
        <div className="text-gray-800">{asset.serial}</div>
        <div className="text-gray-900">{asset.assignedDate}</div>

        {/* Actions */}
        <div>
            <button
                onClick={() => onReportIssue(asset)}
                className="text-red-600 font-medium hover:text-red-800 transition duration-150 text-sm">
                Report Issue
            </button>
        </div>
    </div>
);

const Equipments = () => {
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedAsset, setSelectedAsset] = useState(null);
    const [formData, setFormData] = useState({ subject: '', details: '' });

    const handleReportIssue = (asset) => {
        setSelectedAsset(asset);
        setIsModalOpen(true);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleIssueSubmit = () => {
        if (!formData.subject || !formData.details) {
            alert("Please fill out both the subject and details fields.");
            return;
        }

        console.log(`Issue Reported for ${selectedAsset.name}:`, formData);
        alert(`Issue for ${selectedAsset.name} has been reported! IT support will contact you shortly.`);
        handleModalClose();
    };
    const handleModalClose = () => {
        setIsModalOpen(false);
        setSelectedAsset(null);
        setFormData({ subject: '', details: '' });
    };

    return (
        <>
            <div className="background-color shadow-md  border text-gray-900">
                
                <h2 className="text-[18px] font-bold text-gray-800 border-b p-2">Assigned Assets</h2>

                {assignedAssetsData.length > 0 ? (
                    <div>
                        <div className="grid grid-cols-4 pb-2 py-3 px-2 border-b-2 table-background-color text-sm font-semibold text-gray-500">
                            <div>Asset</div>
                            <div>Serial</div>
                            <div>Assigned Date</div>
                            <div>Action</div>
                        </div>

                        <div className="mt-2 space-y-1">
                            {assignedAssetsData.map(asset => (
                                <AssetRow 
                                    key={asset.id} 
                                    asset={asset} 
                                    onReportIssue={handleReportIssue}/>
                            ))}
                        </div>
                    </div>
                ) : (
                    <p className="text-center py-8 text-gray-500 italic">No assets are currently assigned to this employee.</p>
                )}

            </div>

            <RetroModal
                open={isModalOpen}
                onClose={handleModalClose}
                title="Report Asset Issue"
                onSave={handleIssueSubmit}
                saveButtonLabel="Submit Report">
                {selectedAsset && (
                    <ReportIssueContent
                        assetName={selectedAsset.name}
                        formData={formData}
                        handleChange={handleChange}/>
                )}
            </RetroModal>
        </>
    );
}

export default Equipments;