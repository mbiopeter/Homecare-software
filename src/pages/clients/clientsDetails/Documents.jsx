import React, { useEffect, useMemo, useState } from "react";

export default function Documents() {
    // ---------- Demo data (kept from the original HTML/JS) ----------
    const today = new Date("2025-11-30T00:00:00");

    const initialDocuments = [
        {
            id: 1,
            name: "WA HCA Certificate",
            category: "License",
            required: true,
            expires: "2026-03-15",
            uploadedAt: "2024-03-20",
            uploadedBy: "Emily Davis, RN",
            status: "Current"
        },
        {
            id: 2,
            name: "TB Test / Chest X-ray",
            category: "Medical",
            required: true,
            expires: "2025-12-10",
            uploadedAt: "2025-06-01",
            uploadedBy: "HR Admin",
            status: "ExpiringSoon"
        },
        {
            id: 3,
            name: "CPR / First Aid Card",
            category: "Training",
            required: true,
            expires: "2025-08-01",
            uploadedAt: "2023-08-01",
            uploadedBy: "Training Coordinator",
            status: "Expired"
        },
        {
            id: 4,
            name: "Background Check Clearance",
            category: "Onboarding",
            required: true,
            expires: "2027-04-01",
            uploadedAt: "2023-04-01",
            uploadedBy: "HR Admin",
            status: "Current"
        },
        {
            id: 5,
            name: "COVID-19 Vaccination Card",
            category: "Medical",
            required: true,
            expires: "2026-01-01",
            uploadedAt: "2022-01-15",
            uploadedBy: "Clinic Upload",
            status: "Current"
        },
        {
            id: 6,
            name: "Signed Handbook Acknowledgement",
            category: "Onboarding",
            required: false,
            expires: null,
            uploadedAt: "2023-04-10",
            uploadedBy: "HR Admin",
            status: "Current"
        },
        {
            id: 7,
            name: "HIPAA Training Certificate",
            category: "Training",
            required: true,
            expires: "2025-12-05",
            uploadedAt: "2025-01-15",
            uploadedBy: "Training Coordinator",
            status: "ExpiringSoon"
        },
        {
            id: 8,
            name: "Driver's License",
            category: "License",
            required: false,
            expires: "2025-09-20",
            uploadedAt: "2021-09-20",
            uploadedBy: "Alice Johnson",
            status: "Expired"
        },
        {
            id: 9,
            name: "Auto Insurance Proof",
            category: "Other",
            required: false,
            expires: "2025-12-30",
            uploadedAt: "2025-01-05",
            uploadedBy: "Alice Johnson",
            status: "ExpiringSoon"
        },
        {
            id: 10,
            name: "Annual In-service Training Log",
            category: "Training",
            required: true,
            expires: null,
            uploadedAt: "2025-10-10",
            uploadedBy: "Training Coordinator",
            status: "Current"
        },
        {
            id: 11,
            name: "Proof of Eligibility to Work (I-9)",
            category: "Onboarding",
            required: true,
            expires: null,
            uploadedAt: "2023-04-10",
            uploadedBy: "HR Admin",
            status: "Current"
        },
        {
            id: 12,
            name: "Flu Shot Documentation",
            category: "Medical",
            required: false,
            expires: "2024-12-01",
            uploadedAt: "2023-12-01",
            uploadedBy: "Clinic Upload",
            status: "Expired"
        },
        {
            id: 13,
            name: "Caregiver Code of Conduct",
            category: "Onboarding",
            required: true,
            expires: null,
            uploadedAt: "2023-04-12",
            uploadedBy: "HR Admin",
            status: "Current"
        },
        {
            id: 14,
            name: "Non-disclosure Agreement",
            category: "Onboarding",
            required: true,
            expires: null,
            uploadedAt: "2023-04-12",
            uploadedBy: "HR Admin",
            status: "Current"
        },
        {
            id: 15,
            name: "Hepatitis B Vaccination Declination",
            category: "Medical",
            required: false,
            expires: null,
            uploadedAt: "2023-07-05",
            uploadedBy: "Clinic Upload",
            status: "Current"
        }
    ];

    // ---------- State ----------
    const [documents, setDocuments] = useState(initialDocuments);
    const [filteredDocs, setFilteredDocs] = useState([...initialDocuments]);

    const [filterCategory, setFilterCategory] = useState("all");
    const [filterStatus, setFilterStatus] = useState("all");
    const [filterRequired, setFilterRequired] = useState("all");
    const [filterExpiryWindow, setFilterExpiryWindow] = useState("any");

    const [currentPage, setCurrentPage] = useState(1);
    const [rowsPerPage, setRowsPerPage] = useState(5);

    const [uploadPanelVisible, setUploadPanelVisible] = useState(false);
    const [uploadName, setUploadName] = useState("");
    const [uploadCategory, setUploadCategory] = useState("License");
    const [uploadExpires, setUploadExpires] = useState("");
    const [uploadRequired, setUploadRequired] = useState(false);
    const [uploadMessage, setUploadMessage] = useState("");

    // ---------- Helpers ----------
    function parseDate(str) {
        if (!str) return null;
        return new Date(str + "T00:00:00");
    }

    function daysBetween(a, b) {
        const ms = b - a;
        return Math.round(ms / (1000 * 60 * 60 * 24));
    }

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

    // ---------- Filtering logic ----------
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
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [filterCategory, filterStatus, filterRequired, filterExpiryWindow, documents]);

    // ---------- Pagination helpers ----------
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

    // ---------- Upload (demo only) ----------
    function handleUploadSubmit(e) {
        e.preventDefault();

        if (!uploadName.trim()) {
            setUploadMessage("Please enter a document name.");
            return;
        }

        const newDoc = {
            id: documents.length + 1,
            name: uploadName.trim(),
            category: uploadCategory,
            required: uploadRequired,
            expires: uploadExpires || null,
            uploadedAt: today.toISOString().slice(0, 10),
            uploadedBy: "You (demo)",
            status: uploadExpires
                ? (parseDate(uploadExpires) < today
                    ? "Expired"
                    : daysBetween(today, parseDate(uploadExpires)) <= 30
                        ? "ExpiringSoon"
                        : "Current")
                : "Current"
        };

        setDocuments(prev => [...prev, newDoc]);
        setUploadMessage("Document added locally for demo purposes.");

        // reset form
        setUploadName("");
        setUploadExpires("");
        setUploadRequired(false);
    }

    // ---------- Render ----------
    const { slice, startIndex, endIndex, totalRows, totalPages } = currentPageSlice();

    return (
        <div className="">
            <main className="max mx-auto p-2 space-y-2">

                <section className="grid gap-2 md:grid-cols-4">
                    <div className="bg-white border  shadow-legacy p-2">
                        <div className="text-[11px] text-legacy-muted uppercase tracking-wide mb-1">Total Documents</div>
                        <div className="text-lg font-semibold text-legacy-header">{metrics.totalDocs}</div>
                        <div className="text-[11px] text-legacy-muted mt-1">Includes active & archived files</div>
                    </div>

                    <div className="bg-white border  shadow-legacy px-3 py-2.5">
                        <div className="text-[11px] text-legacy-muted uppercase tracking-wide mb-1">Expiring in 30 Days</div>
                        <div className="text-lg font-semibold text-legacy-header">{metrics.expSoon}</div>
                        <div className="text-[11px] text-legacy-muted mt-1">Licenses & credentials close to expiry</div>
                    </div>

                    <div className="bg-white border  shadow-legacy px-3 py-2.5">
                        <div className="text-[11px] text-legacy-muted uppercase tracking-wide mb-1">Missing Required</div>
                        <div className="text-lg font-semibold text-legacy-header">{metrics.missingRequired}</div>
                        <div className="text-[11px] text-legacy-muted mt-1">Required docs not on file or expired</div>
                    </div>

                    <div className="bg-white border  shadow-legacy px-3 py-2.5">
                        <div className="text-[11px] text-legacy-muted uppercase tracking-wide mb-1">Last Update</div>
                        <div className="text-sm font-semibold text-legacy-header">{metrics.lastUpdate}</div>
                        <div className="text-[11px] text-legacy-muted mt-1">Last document uploaded or modified</div>
                    </div>
                </section>

                <section className="bg-legacy-surface border  shadow-legacy">
                    <div className="p-2 border-b flex flex-col sm:flex-row sm:items-center background-color justify-between gap-3">
                        <div>
                            <h2 className="text-sm font-semibold text-legacy-header tracking-tight">Documents</h2>
                            <p className="text-[11px] text-legacy-muted">Manage licenses, training certificates, onboarding forms, and other compliance documents.</p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                            <button
                                onClick={() => setUploadPanelVisible(v => !v)}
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
                            <label className="block text-[11px] font-semibold text-legacy-muted uppercase tracking-wide">Category</label>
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
                            <label className="block text-[11px] font-semibold text-legacy-muted uppercase tracking-wide">Status</label>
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
                            <label className="block text-[11px] font-semibold text-legacy-muted uppercase tracking-wide">Required / Optional</label>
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
                            <label className="block text-[11px] font-semibold text-legacy-muted uppercase tracking-wide">Expiry Window</label>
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

                    {uploadPanelVisible && (
                        <div className="px-4 py-3 border-b bg-white">
                            <form onSubmit={handleUploadSubmit} className="flex items-start gap-3">
                                <div className="mt-1">
                                    <svg className="w-4 h-4 text-legacy-accent" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8-4-4m0 0L8 8m4-4v12" />
                                    </svg>
                                </div>
                                <div className="flex-1 space-y-2">
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <div className="text-xs font-semibold text-legacy-header">Upload new document</div>
                                        </div>
                                        <button type="button" onClick={() => setUploadPanelVisible(false)} className="text-[11px] text-legacy-muted hover:text-legacy-header">Hide</button>
                                    </div>

                                    <div className="grid gap-2 md:grid-cols-3 text-xs">
                                        <div className="space-y-1">
                                            <label className="block text-[11px] font-semibold text-legacy-muted uppercase tracking-wide">Document Name</label>
                                            <input value={uploadName} onChange={e => setUploadName(e.target.value)} type="text" placeholder="e.g. WA HCA License" className="w-full retro-input text-[12px]" />
                                        </div>

                                        <div className="space-y-1">
                                            <label className="block text-[11px] font-semibold text-legacy-muted uppercase tracking-wide">Category</label>
                                            <select value={uploadCategory} onChange={e => setUploadCategory(e.target.value)} className="w-full retro-input text-[12px]">
                                                <option value="License">Licenses & Credentials</option>
                                                <option value="Training">Training & Education</option>
                                                <option value="Onboarding">Onboarding & HR</option>
                                                <option value="Medical">Medical & Immunizations</option>
                                                <option value="Other">Other</option>
                                            </select>
                                        </div>

                                        <div className="space-y-1">
                                            <label className="block text-[11px] font-semibold text-legacy-muted uppercase tracking-wide">Expiration Date</label>
                                            <input value={uploadExpires} onChange={e => setUploadExpires(e.target.value)} type="date" className="w-full retro-input text-[12px]" />
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                                        <div className="flex items-center gap-2">
                                            <label className="inline-flex items-center gap-1">
                                                <input checked={uploadRequired} onChange={e => setUploadRequired(e.target.checked)} type="checkbox" className="rounded" />
                                                <span className="text-[11px] text-legacy-muted">Required for compliance</span>
                                            </label>
                                            <span className="text-[11px] text-legacy-muted">Accepted formats: PDF, JPG, PNG</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <input type="file" className="text-[11px]" />
                                            <button type="submit" className="retro-btn">Save Document</button>
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                    )}

                    <div className="p-0">
                        <div className="border-t bg-white">
{/*                             <div className="px-4 py-2 flex items-center justify-between text-[11px] text-legacy-muted border-b">
                                <div className="flex items-center gap-2">
                                    <span className="uppercase tracking-wide font-semibold text-legacy-header">Document List</span>
                                    <span className="inline-flex items-center px-2 py-0.5 rounded border bg-gray-50 font-mono">{totalRows} rows</span>
                                </div>
                                <span>Sorted by <span className="font-medium text-legacy-header">Expiry Date</span></span>
                            </div> */}

                            <div className="overflow-x-auto">
                                <table className="min-w-full text-xs">
                                    <thead className="back-color text-white border-b">
                                        <tr className="text-[11px] uppercase tracking-wide text-legacy-muted">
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
                                                <td colSpan={8} className="px-4 py-6 text-center text-xs text-legacy-muted">No documents found for the selected filters.</td>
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
                                                                <span className="text-[11px] text-legacy-muted">ID: DOC-{String(doc.id).padStart(4, "0")}</span>
                                                            </div>
                                                        </td>
                                                        <td className="px-4 py-2 text-[12px]">{doc.category}</td>
                                                        <td className="px-4 py-2 text-[12px]">{requiredBadge}</td>
                                                        <td className="px-4 py-2">{getStatusBadge(doc)}</td>
                                                        <td className="px-4 py-2 text-[12px]">{expDate} {expInfo ? <span className="ml-1 text-[11px] text-legacy-muted">{expInfo}</span> : null}</td>
                                                        <td className="px-4 py-2 text-[12px]">{doc.uploadedAt || "—"}</td>
                                                        <td className="px-4 py-2 text-[12px]">{doc.uploadedBy || "—"}</td>
                                                        <td className="px-4 py-2 text-right">
                                                            <div className="inline-flex items-center gap-1">
                                                                <button className="px-2 py-1 rounded border bg-white text-[10px] text-legacy-muted hover:bg-gray-50">View</button>
                                                                <button className="px-2 py-1 rounded border bg-white text-[10px] text-legacy-muted hover:bg-gray-50">Download</button>
                                                                <button className="px-2 py-1 rounded border bg-white text-[10px] text-legacy-muted hover:bg-gray-50">Replace</button>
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
                                <div className="text-[11px] text-legacy-muted flex items-center gap-2">
{/*                                     <span>Rows per page</span>
                                    <select value={rowsPerPage} onChange={e => setRowsPerPage(Number(e.target.value))} className="border rounded px-2 py-1 bg-white text-[11px] focus:outline-none focus:ring-1 focus:ring-legacy-accent">
                                        <option value={10}>10</option>
                                        <option value={25}>25</option>
                                        <option value={50}>50</option>
                                    </select>
                                    <span className="ml-2">{totalRows === 0 ? "Showing 0–0 of 0" : `Showing ${startIndex + 1}–${endIndex} of ${totalRows}`}</span> */}
                                </div>

                                <div className="flex items-center gap-1 text-[11px]">
{/*                                     <button onClick={() => { setCurrentPage(1); }} disabled={currentPage === 1} className="px-2 py-1 border rounded back-color text-white disabled:opacity-40 disabled:cursor-not-allowed">«</button> */}
                                    <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="px-2 py-1 border rounded back-color text-white disabled:opacity-40 disabled:cursor-not-allowed">Previous</button>
                                    <span className="mx-2 text-legacy-muted">Page <span className="font-semibold text-legacy-header">{currentPage}</span> of <span className="font-semibold text-legacy-header">{totalPages}</span></span>
                                    <button onClick={() => setCurrentPage(p => Math.min(getTotalPages(), p + 1))} disabled={currentPage === totalPages} className="px-2 py-1 border rounded back-color text-white disabled:opacity-40 disabled:cursor-not-allowed">Next</button>
{/*                                     <button onClick={() => setCurrentPage(getTotalPages())} disabled={currentPage === totalPages} className="px-2 py-1 border rounded back-color text-white disabled:opacity-40 disabled:cursor-not-allowed">»</button> */}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
