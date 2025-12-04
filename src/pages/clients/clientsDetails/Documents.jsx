import React, { useEffect, useMemo, useState } from "react";
import { RetroModal } from "../../../components/RetroModal";
import { ToastModal } from "../../../components/ToastModal";
import axios from "axios";
import { useParams } from "react-router-dom";

export default function Documents() {
    // --- EXISTING DEMO DATA (Unchanged) ---
    const today = new Date("2025-11-30T00:00:00");
    const initialDocuments = [
        // ... (Your original 15 document objects) ...
        { id: 1, name: "WA HCA Certificate", category: "License", required: true, expires: "2026-03-15", uploadedAt: "2024-03-20", uploadedBy: "Emily Davis, RN", status: "Current" },
        { id: 2, name: "TB Test / Chest X-ray", category: "Medical", required: true, expires: "2025-12-10", uploadedAt: "2025-06-01", uploadedBy: "HR Admin", status: "ExpiringSoon" },
        { id: 3, name: "CPR / First Aid Card", category: "Training", required: true, expires: "2025-08-01", uploadedAt: "2023-08-01", uploadedBy: "Training Coordinator", status: "Expired" },
        { id: 4, name: "Background Check Clearance", category: "Onboarding", required: true, expires: "2027-04-01", uploadedAt: "2023-04-01", uploadedBy: "HR Admin", status: "Current" },
        { id: 5, name: "COVID-19 Vaccination Card", category: "Medical", required: true, expires: "2026-01-01", uploadedAt: "2022-01-15", uploadedBy: "Clinic Upload", status: "Current" },
        { id: 6, name: "Signed Handbook Acknowledgement", category: "Onboarding", required: false, expires: null, uploadedAt: "2023-04-10", uploadedBy: "HR Admin", status: "Current" },
        { id: 7, name: "HIPAA Training Certificate", category: "Training", required: true, expires: "2025-12-05", uploadedAt: "2025-01-15", uploadedBy: "Training Coordinator", status: "ExpiringSoon" },
        { id: 8, name: "Driver's License", category: "License", required: false, expires: "2025-09-20", uploadedAt: "2021-09-20", uploadedBy: "Alice Johnson", status: "Expired" },
        { id: 9, name: "Auto Insurance Proof", category: "Other", required: false, expires: "2025-12-30", uploadedAt: "2025-01-05", uploadedBy: "Alice Johnson", status: "ExpiringSoon" },
        { id: 10, name: "Annual In-service Training Log", category: "Training", required: true, expires: null, uploadedAt: "2025-10-10", uploadedBy: "Training Coordinator", status: "Current" },
        { id: 11, name: "Proof of Eligibility to Work (I-9)", category: "Onboarding", required: true, expires: null, uploadedAt: "2023-04-10", uploadedBy: "HR Admin", status: "Current" },
        { id: 12, name: "Flu Shot Documentation", category: "Medical", required: false, expires: "2024-12-01", uploadedAt: "2023-12-01", uploadedBy: "Clinic Upload", status: "Expired" },
        { id: 13, name: "Caregiver Code of Conduct", category: "Onboarding", required: true, expires: null, uploadedAt: "2023-04-12", uploadedBy: "HR Admin", status: "Current" },
        { id: 14, name: "Non-disclosure Agreement", category: "Onboarding", required: true, expires: null, uploadedAt: "2023-04-12", uploadedBy: "HR Admin", status: "Current" },
        { id: 15, name: "Hepatitis B Vaccination Declination", category: "Medical", required: false, expires: null, uploadedAt: "2023-07-05", uploadedBy: "Clinic Upload", status: "Current" }
    ];

    // --- STATE CHANGES ---
    const [documents, setDocuments] = useState(initialDocuments);
    const [filteredDocs, setFilteredDocs] = useState([...initialDocuments]);

    const [filterCategory, setFilterCategory] = useState("all");
    const [filterStatus, setFilterStatus] = useState("all");
    const [filterRequired, setFilterRequired] = useState("all");
    const [filterExpiryWindow, setFilterExpiryWindow] = useState("any");

    const [currentPage, setCurrentPage] = useState(1);
    const [rowsPerPage] = useState(5);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [docToReplace, setDocToReplace] = useState(null);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [selectedDocument, setSelectedDocument] = useState(null);

    const handleOpenCreateModal = () => {
        setDocToReplace(null);
        setIsModalOpen(true);
    };

    const handleOpenReplaceModal = (doc) => {
        setDocToReplace(doc);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setDocToReplace(null);
    };

    const handleOpenViewModal = (doc) => {
        setSelectedDocument(doc);
        setIsViewModalOpen(true);
    };

    const handleCloseViewModal = () => {
        setIsViewModalOpen(false);
        setSelectedDocument(null);
    };


    function handleModalSubmit(formData, originalDoc) {
        const newDocDetails = {
            name: formData.name.trim(),
            category: formData.category,
            required: formData.required,
            expires: formData.expires || null,
            uploadedAt: today.toISOString().slice(0, 10),
            uploadedBy: originalDoc ? "You (Replaced)" : "You (New)",
            // Recompute status based on the new expiration date
            status: formData.expires
                ? (parseDate(formData.expires) < today
                    ? "Expired"
                    : daysBetween(today, parseDate(formData.expires)) <= 30
                        ? "ExpiringSoon"
                        : "Current")
                : "Current"
        };

        let nextDocuments;

        if (originalDoc) {
            // REPLACE LOGIC
            nextDocuments = documents.map(doc =>
                doc.id === originalDoc.id
                    ? { ...doc, ...newDocDetails, id: doc.id }
                    : doc
            );
            
        } else {
            // CREATE LOGIC
            const newId = documents.length > 0 ? Math.max(...documents.map(d => d.id)) + 1 : 1;
            nextDocuments = [...documents, { ...newDocDetails, id: newId }];
            console.log('newDocDetails', JSON.stringify(newDocDetails, null, 4));
        }

        setDocuments(nextDocuments);
        handleCloseModal();
    }

    // --- EXISTING HELPERS (Unchanged) ---
    function parseDate(str) {
        if (!str) return null;
        return new Date(str + "T00:00:00");
    }

    function daysBetween(a, b) {
        const ms = b - a;
        return Math.round(ms / (1000 * 60 * 60 * 24));
    }

    // ... (rest of getStatusBadge, computeMetrics, applyFilters, useEffect, pagination helpers - Unchanged) ...
    function getStatusBadge(doc) {
        const status = doc.status;
        const base = "inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold ";
        if (status === "Current") {
            return (
                <span className={base + "bg-green-50 text-green-800 border border-green-300"}>
                    Current
                </span>
            );
        } else if (status === "ExpiringSoon") {
            return (
                <span className={base + "bg-yellow-50 text-yellow-800 border border-yellow-300"}>
                    Expiring soon
                </span>
            );
        } else if (status === "Expired") {
            return (
                <span className={base + "bg-red-50 text-red-800 border border-red-300"}>
                    Expired
                </span>
            );
        } else if (status === "Missing") {
            return (
                <span className={base + "bg-gray-50 text-gray-700 border border-gray-300"}>
                    Missing
                </span>
            );
        }
        return null;
    }

    function computeMetrics(docs) {
        const totalDocs = docs.length;
        const expSoon = docs.filter(d => d.status === "ExpiringSoon").length;
        const missingRequired = docs.filter(d => d.required && (d.status === "Missing" || d.status === "Expired")).length;

        let lastUpdate = null;
        documents.forEach(d => {
            const dt = parseDate(d.uploadedAt);
            if (dt && (!lastUpdate || dt > lastUpdate)) lastUpdate = dt;
        });

        return {
            totalDocs,
            expSoon,
            missingRequired,
            lastUpdate: lastUpdate ? lastUpdate.toISOString().slice(0, 10) : "—"
        };
    }

    const metrics = useMemo(() => computeMetrics(filteredDocs), [filteredDocs]);

    function applyFilters() {
        const cat = filterCategory;
        const status = filterStatus;
        const req = filterRequired;
        const expiryWindow = filterExpiryWindow;
        const next = documents.filter(doc => {
            let ok = true;
            if (cat !== "all" && doc.category !== cat) ok = false;
            if (status !== "all" && doc.status !== status) ok = false;
            if (req === "required" && !doc.required) ok = false;
            if (req === "optional" && doc.required) ok = false;
            const exp = parseDate(doc.expires);
            if (expiryWindow === "30") {
                if (!exp) ok = false;
                else {
                    const diff = daysBetween(today, exp);
                    if (diff < 0 || diff > 30) ok = false;
                }
            } else if (expiryWindow === "60") {
                if (!exp) ok = false;
                else {
                    const diff = daysBetween(today, exp);
                    if (diff < 0 || diff > 60) ok = false;
                }
            } else if (expiryWindow === "expired") {
                if (!exp || exp >= today) ok = false;
            }
            return ok;
        });

        setFilteredDocs(next);
        setCurrentPage(1);
    }

    useEffect(() => {
        applyFilters();
    }, [filterCategory, filterStatus, filterRequired, filterExpiryWindow, documents]);

    function getTotalPages() {
        return Math.max(1, Math.ceil(filteredDocs.length / rowsPerPage));
    }

    function currentPageSlice() {
        const totalRows = filteredDocs.length;
        const totalPages = getTotalPages();
        let page = currentPage;
        if (page > totalPages) page = totalPages;
        if (page < 1) page = 1;

        const startIndex = (page - 1) * rowsPerPage;
        const endIndex = Math.min(startIndex + rowsPerPage, totalRows);
        const slice = filteredDocs.slice(startIndex, endIndex);

        return { slice, startIndex, endIndex, totalRows, totalPages };
    }
    const { slice, startIndex, endIndex, totalRows, totalPages } = currentPageSlice();

    return (
        <div className="">
            <main className="max mx-auto p-2 space-y-2">
                <section className="grid gap-2 md:grid-cols-4">
                    <div className="bg-white border  shadow-legacy p-2">
                        <div className="text-[11px] uppercase tracking-wide mb-1">Total Documents</div>
                        <div className="text-lg font-semibold text-legacy-header">{metrics.totalDocs}</div>
                        <div className="text-[11px] mt-1">Includes active & archived files</div>
                    </div>

                    <div className="bg-white border  shadow-legacy px-3 py-2.5">
                        <div className="text-[11px] uppercase tracking-wide mb-1">Expiring in 30 Days</div>
                        <div className="text-lg font-semibold text-legacy-header">{metrics.expSoon}</div>
                        <div className="text-[11px] mt-1">Licenses & credentials close to expiry</div>
                    </div>

                    <div className="bg-white border  shadow-legacy px-3 py-2.5">
                        <div className="text-[11px] uppercase tracking-wide mb-1">Missing Required</div>
                        <div className="text-lg font-semibold text-legacy-header">{metrics.missingRequired}</div>
                        <div className="text-[11px] mt-1">Required docs not on file or expired</div>
                    </div>

                    <div className="bg-white border  shadow-legacy px-3 py-2.5">
                        <div className="text-[11px] uppercase tracking-wide mb-1">Last Update</div>
                        <div className="text-sm font-semibold text-legacy-header">{metrics.lastUpdate}</div>
                        <div className="text-[11px] mt-1">Last document uploaded or modified</div>
                    </div>
                </section>

                <section className="bg-legacy-surface border  shadow-legacy">
                    <div className="p-2 border-b flex flex-col sm:flex-row sm:items-center background-color justify-between gap-3">
                        <div>
                            <h2 className="text-sm font-semibold text-legacy-header tracking-tight">Documents</h2>
                            <p className="text-[11px]">Manage licenses, training certificates, onboarding forms, and other compliance documents.</p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                            <button
                                onClick={handleOpenCreateModal}
                                className="inline-flex items-center gap-1 retro-btn">
                                <svg className="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                                </svg>
                                Upload Document
                            </button>
                            <button className="retro-btn">Print Summary</button>
                        </div>
                    </div>

                    <div className="px-4 py-3 border-b grid gap-3 md:grid-cols-4">
                        <div className="space-y-1">
                            <label className="block text-[11px] font-semibold uppercase tracking-wide">Category</label>
                            <select
                                value={filterCategory}
                                onChange={e => setFilterCategory(e.target.value)}
                                className="w-full retro-input text-[12px]">
                                <option value="all">All categories</option>
                                <option value="License">Licenses & Credentials</option>
                                <option value="Training">Training & Education</option>
                                <option value="Onboarding">Onboarding & HR</option>
                                <option value="Medical">Medical & Immunizations</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div className="space-y-1">
                            <label className="block text-[11px] font-semibold uppercase tracking-wide">Status</label>
                            <select
                                value={filterStatus}
                                onChange={e => setFilterStatus(e.target.value)}
                                className="w-full retro-input text-[12px]">
                                <option value="all">All statuses</option>
                                <option value="Current">Current</option>
                                <option value="ExpiringSoon">Expiring soon</option>
                                <option value="Expired">Expired</option>
                                <option value="Missing">Missing</option>
                            </select>
                        </div>

                        <div className="space-y-1">
                            <label className="block text-[11px] font-semibold uppercase tracking-wide">Required / Optional</label>
                            <select
                                value={filterRequired}
                                onChange={e => setFilterRequired(e.target.value)}
                                className="w-full retro-input text-[12px]">
                                <option value="all">All</option>
                                <option value="required">Required only</option>
                                <option value="optional">Optional only</option>
                            </select>
                        </div>

                        <div className="space-y-1">
                            <label className="block text-[11px] font-semibold uppercase tracking-wide">Expiry Window</label>
                            <select
                                value={filterExpiryWindow}
                                onChange={e => setFilterExpiryWindow(e.target.value)}
                                className="w-full retro-input text-[12px]">
                                <option value="any">Any time</option>
                                <option value="30">Expires in 30 days</option>
                                <option value="60">Expires in 60 days</option>
                                <option value="expired">Already expired</option>
                            </select>
                        </div>
                    </div>

                    <div className="p-0">
                        <div className="border-t bg-white">
                            <div className="overflow-x-auto">
                                <table className="min-w-full text-xs">
                                    <thead className="back-color text-white border-b">
                                        <tr className="text-[11px] uppercase tracking-wide">
                                            <th className="px-4 py-2 text-left font-semibold">Document</th>
                                            <th className="px-4 py-2 text-left font-semibold">Category</th>
                                            <th className="px-4 py-2 text-left font-semibold">Required</th>
                                            <th className="px-4 py-2 text-left font-semibold">Status</th>
                                            <th className="px-4 py-2 text-left font-semibold">Expires</th>
                                            <th className="px-4 py-2 text-left font-semibold">Uploaded</th>
                                            <th className="px-4 py-2 text-left font-semibold">Uploaded By</th>
                                            <th className="px-4 py-2 text-right font-semibold">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-400">
                                        {slice.length === 0 ? (
                                            <tr>
                                                <td colSpan={8} className="px-4 py-6 text-center text-xs">No documents found for the selected filters.</td>
                                            </tr>
                                        ) : (
                                            slice.map(doc => {
                                                const expDate = doc.expires ? doc.expires : "N/A";
                                                const expObj = parseDate(doc.expires);
                                                const expInfo = expObj ? `(${daysBetween(today, expObj)} days)` : "";

                                                const requiredBadge = doc.required
                                                    ? <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-blue-50 text-blue-800 border border-blue-300">Required</span>
                                                    : <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-gray-50 text-gray-700 border border-gray-300">Optional</span>;

                                                return (
                                                    <tr key={doc.id} className="odd:bg-white even:bg-slate-100">
                                                        <td className="px-4 py-2">
                                                            <div className="flex flex-col">
                                                                <span className="text-[13px] font-medium">{doc.name}</span>
                                                                <span className="text-[11px]">ID: DOC-{String(doc.id).padStart(4, "0")}</span>
                                                            </div>
                                                        </td>
                                                        <td className="px-4 py-2 text-[12px]">{doc.category}</td>
                                                        <td className="px-4 py-2 text-[12px]">{requiredBadge}</td>
                                                        <td className="px-4 py-2">{getStatusBadge(doc)}</td>
                                                        <td className="px-4 py-2 text-[12px]">{expDate} {expInfo ? <span className="ml-1 text-[11px]">{expInfo}</span> : null}</td>
                                                        <td className="px-4 py-2 text-[12px]">{doc.uploadedAt || "—"}</td>
                                                        <td className="px-4 py-2 text-[12px]">{doc.uploadedBy || "—"}</td>
                                                        <td className="px-4 py-2 text-right">
                                                            <div className="inline-flex items-center gap-1">
                                                                <button
                                                                    onClick={() => handleOpenViewModal(doc)}
                                                                    className="px-2 py-1 rounded border  text-[10px] back-color text-white">
                                                                    View
                                                                </button>
                                                                <a
                                                                    href={doc.fileUrl || '#'}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="px-2 py-1 rounded border  text-[10px] back-color text-white">
                                                                    Download
                                                                </a>
                                                                <button
                                                                    onClick={() => handleOpenReplaceModal(doc)}
                                                                    className="px-2 py-1 rounded border  text-[10px] back-color text-white">
                                                                    Replace
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                );
                                            })
                                        )}
                                    </tbody>
                                </table>
                            </div>

                            <div className="px-4 py-2 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                <div className="text-[11px] flex items-center gap-2">
                                </div>
                                <div className="flex items-center gap-1 text-[11px]">
                                    <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="px-2 py-1 border rounded back-color text-white disabled:opacity-40 disabled:cursor-not-allowed">Previous</button>
                                    <span className="mx-2">Page <span className="font-semibold text-legacy-header">{currentPage}</span> of <span className="font-semibold text-legacy-header">{totalPages}</span></span>
                                    <button onClick={() => setCurrentPage(p => Math.min(getTotalPages(), p + 1))} disabled={currentPage === totalPages} className="px-2 py-1 border rounded back-color text-white disabled:opacity-40 disabled:cursor-not-allowed">Next</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <DocumentViewModal
                open={isViewModalOpen}
                onClose={handleCloseViewModal}
                documentToView={selectedDocument}
            />
            <DocumentUploadModal
                open={isModalOpen}
                onClose={handleCloseModal}
                onSubmit={handleModalSubmit}
                documentToReplace={docToReplace}
            />
        </div>
    );
}

const initialFormState = {
    name: "",
    category: "License",
    expires: "",
    required: false,
    file: null,
};

function DocumentUploadModal({ open, onClose, onSubmit, documentToReplace }) {
    const [formData, setFormData] = useState(initialFormState);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [fileName, setFileName] = useState("");

    const[showPopUp, setShowPopUp] = useState(false);
    const[popUpTitle, setPopUpTitle] = useState('');
    const[popUpMessage, setPopUpMessage] = useState('');

    const {clientId} = useParams();

    const caregiverId = clientId;

    useEffect(() => {
        if (open) {
            setMessage("");
            setFileName("");
            if (documentToReplace) {
                setFormData({
                    name: documentToReplace.name,
                    category: documentToReplace.category,
                    expires: documentToReplace.expires || "",
                    required: documentToReplace.required,
                    file: null,
                });
            } else {
                setFormData(initialFormState);
            }
        }
    }, [open, documentToReplace]);

    const isReplaceMode = !!documentToReplace;

    const handleFormChange = (e) => {
        const { name, value, type, checked, files } = e.target;

        if (type === 'checkbox') {
            setFormData(prev => ({ ...prev, [name]: checked }));
        } else if (type === 'file') {
            const selectedFile = files[0];
            if (selectedFile) {
                const acceptedTypes = ['image/png', 'image/jpeg', 'application/pdf'];
                if (!acceptedTypes.includes(selectedFile.type)) {
                    setMessage("Only PDF, JPG, and PNG files are accepted.");
                    setFormData(prev => ({ ...prev, file: null }));
                    setFileName("");
                    return;
                }
                setFileName(selectedFile.name); // Store file name for display
            } else {
                setFileName("");
            }
            setFormData(prev => ({ ...prev, file: selectedFile }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleClearFile = () => {
        setFormData(prev => ({ ...prev, file: null }));
        setFileName("");
    };

    const apiBaseUrl = "https://api.clockincare.com";
    const handleSubmit = async () => {
        if (!formData.name || !formData.category || !formData.file) {
            setShowPopUp(true);
            setPopUpMessage("Please provide Document Name, Category, and upload a file.");
            setPopUpTitle("Document Upload Error");
            return;
        }

        setLoading(true);
        setMessage("");

        try {
            const token = localStorage.getItem("token");
            if (!token) throw new Error("Authorization token not found.");

            // Convert file to base64
            const fileBase64 = await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.readAsDataURL(formData.file);
                reader.onload = () => resolve(reader.result.split(",")[1]);
                reader.onerror = reject;
            });

            // --------------------------
            // Upload Attachment
            // --------------------------
            const filePayload = {
                fileName: formData.file.name,
                fileExtension: formData.file.name.split(".").pop(),
                fileData: fileBase64,
                fileType: formData.file.type,
                fileSizeInBytes: formData.file.size.toString(),
                tag: "document",
                description: formData.note || "",
                caregiver: { caregiverId }
            };

            const uploadResponse = await axios.post(
                `${apiBaseUrl}/CaregiverAttachment`,
                filePayload,
                { headers: { Authorization: `Bearer ${token}` } }
            );

            const caregiverAttachmentId = uploadResponse.data?.caregiverAttachmentId;
            if (!caregiverAttachmentId)
                throw new Error("File upload failed: No attachment ID returned.");


            // --------------------------
            // Create payload for CaregiverDocument
            // --------------------------
            const documentPayload = {
                name: formData.name,
                category: formData.category,
                required: formData.required,
                expires: formData.expires || null,
                uploadedAt: new Date().toISOString(),
                uploadedBy: "ME",
                status: "Active",
                caregiver: { caregiverId },
                fileUrl: `/attachmentBytes/CaregiverAttachment/${caregiverAttachmentId}`
            };


            // --------------------------
            // POST (new) or PATCH (replace)
            // --------------------------
            let savedDocResponse;

            if (isReplaceMode && documentToReplace?.id) {
                savedDocResponse = await axios.patch(
                    `${apiBaseUrl}/CaregiverDocument/${documentToReplace.id}`,
                    documentPayload,
                    { headers: { Authorization: `Bearer ${token}` } }
                );
            } else {
                savedDocResponse = await axios.post(
                    `${apiBaseUrl}/CaregiverDocument`,
                    documentPayload,
                    { headers: { Authorization: `Bearer ${token}` } }
                );
            }

            const savedDoc = savedDocResponse.data;


            // --------------------------
            // Send formatted object back to parent
            // --------------------------
            const today = new Date();
            const parsedExpire = formData.expires ? new Date(formData.expires) : null;

            const submitPayload = {
                name: formData.name.trim(),
                category: formData.category,
                required: formData.required,
                expires: formData.expires || null,
                uploadedAt: today.toISOString().slice(0, 10),
                uploadedBy: isReplaceMode ? "You (Replaced)" : "You (New)",
                status: !parsedExpire
                    ? "Current"
                    : parsedExpire < today
                    ? "Expired"
                    : (parsedExpire - today) / (1000 * 60 * 60 * 24) <= 30
                    ? "ExpiringSoon"
                    : "Current",
                fileUrls: [`/attachmentBytes/CaregiverAttachment/${caregiverAttachmentId}`],
                id: savedDoc?.caregiverDocumentId ?? documentToReplace?.id
            };

            onSubmit(submitPayload, documentToReplace);


            // --------------------------
            // UI cleanup + success popup
            // --------------------------
            setShowPopUp(true);
            setPopUpMessage("Document uploaded successfully!");
            setPopUpTitle("Success");

            setFormData(initialFormState);
            setFileName("");
            onClose();

        } catch (err) {
            console.error(err);

            setShowPopUp(true);
            setPopUpMessage("Failed to upload document. Please try again.");
            setPopUpTitle("Upload Error");

        } finally {
            setLoading(false);
        }
    };



    const modalTitle = isReplaceMode ? `Replace Document: ${documentToReplace.name}` : "Upload New Document";

    return (
        <>
            {showPopUp && <ToastModal
                title={popUpTitle}
                message={popUpMessage}
                onClose={() => setShowPopUp(false)}
            />}
            <RetroModal
                open={open}
                loading={loading}
                onClose={onClose}
                title={modalTitle}
                large={false}
                showPrint={false}
                showEdit={false}
                onSave={handleSubmit}
                saveLabel={isReplaceMode ? "Replace File" : "Upload & Save"}>
                <div className="p-2 space-y-2">
                    <div className="flex items-start gap-3">
                        <div className="flex-1 space-y-3">
                            <div className="grid gap-4 md:grid-cols-2 text-sm">
                                <div className="space-y-1 col-span-2">
                                    <label className="block text-[11px] font-semibold uppercase tracking-wide">Document Name</label>
                                    <input
                                        name="name"
                                        value={formData.name}
                                        onChange={handleFormChange}
                                        type="text"
                                        placeholder="e.g. WA HCA License"
                                        className="w-full retro-input text-sm"
                                        disabled={isReplaceMode}
                                    />
                                </div>

                                <div className="space-y-1 col-span-2">
                                    <label className="block text-[11px] font-semibold uppercase tracking-wide">Category</label>
                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleFormChange}
                                        className="w-full retro-input text-sm"
                                        disabled={isReplaceMode}>
                                        <option value="License">Licenses & Credentials</option>
                                        <option value="Training">Training & Education</option>
                                        <option value="Onboarding">Onboarding & HR</option>
                                        <option value="Medical">Medical & Immunizations</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                                <div className="space-y-1 col-span-2">
                                    <label className="block text-[11px] font-semibold uppercase tracking-wide">Expiration Date(Where applicable)</label>
                                    <input
                                        name="expires"
                                        value={formData.expires}
                                        onChange={handleFormChange}
                                        type="date"
                                        className="w-full retro-input text-sm" />
                                </div>
                                <div className="space-y-1 col-span-2 pt-2">
                                    <label className="block text-[11px] font-semibold uppercase tracking-wide">Document File</label>

                                    <div className="flex items-center gap-2 border border-dashed p-2">
                                        <label className="flex-shrink-0 cursor-pointer bg-legacy-accent text-white hover:bg-legacy-accent-dark py-1 px-3 rounded-full text-xs font-semibold transition-colors">
                                            <input
                                                name="file"
                                                onChange={handleFormChange}
                                                type="file"
                                                accept=".pdf, .jpg, .jpeg, .png"
                                                className="hidden"
                                                key={fileName} />
                                            <div className="flex items-center text-black gap-1">
                                                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                                                </svg>
                                                {fileName ? 'Change File' : 'Select File'}
                                            </div>
                                        </label>
                                        <div className="flex-1 text-xs truncate">
                                            {fileName ? (
                                                <span className="font-medium text-slate-800 flex items-center gap-2">
                                                    <svg className="w-4 h-4 text-green-500 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                    </svg>
                                                    {fileName}
                                                </span>
                                            ) : (
                                                <span className="text-slate-500">
                                                    No file selected. (PDF, JPG, PNG)
                                                </span>
                                            )}
                                        </div>
                                        {fileName && (
                                            <button
                                                type="button"
                                                onClick={handleClearFile}
                                                className="text-red-500 hover:text-red-700 p-1 rounded-full flex-shrink-0 transition-colors"
                                                title="Clear selected file">
                                                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                                </svg>
                                            </button>
                                        )}
                                    </div>
                                </div>

                                <div className="space-y-1 col-span-2">
                                </div>
                            </div>

                            <div className="pt-2 flex flex-wrap items-center justify-start gap-4 text-xs border-t border-slate-300">
                                <label className="inline-flex items-center gap-1">
                                    <input
                                        name="required"
                                        checked={formData.required}
                                        onChange={handleFormChange}
                                        type="checkbox"
                                        className="rounded"
                                        disabled={isReplaceMode} />
                                    <span className="text-[11px]">Required for compliance</span>
                                </label>
                            </div>
                            {message && (
                                <p className="text-red-500 text-xs font-medium mt-2">{message}</p>
                            )}
                        </div>
                    </div>
                </div>
            </RetroModal>
        </>
    );
}

function DocumentViewModal({ open, onClose, documentToView }) {

    const MULTIPAGE_PDF_URL =
        "https://filesamples.com/samples/document/pdf/sample2.pdf";

    const DUMMY_IMAGE_URL =
        "https://placehold.co/1000x800?text=Placeholder+Image";

    if (!documentToView) return null;

    const { name, fileUrl } = documentToView;

    const isMissing = !fileUrl;
    const urlToCheck = fileUrl || MULTIPAGE_PDF_URL;
    const fileExtension = urlToCheck.split(".").pop().toLowerCase();

    const isImage = ["jpg", "jpeg", "png"].includes(fileExtension);
    const isPDF = fileExtension === "pdf";

    const finalFileUrl = fileUrl
        ? fileUrl
        : isImage
            ? DUMMY_IMAGE_URL
            : MULTIPAGE_PDF_URL;

    const DocumentViewer = () => {
        return (
            <div className="relative h-full">

                {/* IMAGE VIEW */}
                {isImage && (
                    <div className="flex justify-center items-center bg-slate-100 ">
                        <img
                            src={finalFileUrl}
                            alt={`${name} document`}
                            className="max-w-full max-h-full object-contain shadow-xl"
                            onError={() => console.error("Error loading image file.")}
                        />
                    </div>
                )}

                {/* PDF VIEW */}
                {!isImage && isPDF && (
                    <embed
                        src={finalFileUrl}
                        type="application/pdf"
                        width="100%"
                        height="100%"
                        className="border border-slate-300 "
                    />
                )}

                {/* UNSUPPORTED */}
                {!isImage && !isPDF && (
                    <div className="flex flex-col justify-center items-center h-full p-4 bg-red-100 border border-red-500 rounded-lg">
                        <p className="text-red-700 font-medium">
                            Cannot preview file type:
                            <strong> .{fileExtension}</strong>
                        </p>
                    </div>
                )}
            </div>
        );
    };

    return (
        <RetroModal
            open={open}
            onClose={onClose}
            large
            type="file"
            title={`Preview: ${name || "N/A"}`}>
            <div className="p-3 h-full">
                <DocumentViewer />
            </div>
        </RetroModal>
    );
}
