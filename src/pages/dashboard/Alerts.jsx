import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { RetroModal } from '../../components/RetroModal';
import {
    AlertTriangle,
    Info,
    ClipboardList,
    User,
    Calendar,
    Tag,
    FileText,
    Layers
} from "lucide-react";
import axios from 'axios';
import { ToastModal } from '../../components/ToastModal';
const alertTypes = ["Clinical", "Visit", "Payroll", "Compliance", "System"];
const alertSeverities = ["Critical", "High", "Medium", "Low"];
const alertStatuses = ["Open", "In Progress", "Resolved", "Snoozed"];
const rowsPerPageOptions = [5, 10, 20];

// ====================================================================
// 2. HELPER FUNCTIONS
// ====================================================================

const toISODate = (d) => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
};

const formatDateLabel = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr + "T00:00:00");
    return d.toLocaleDateString("en-US", {
        weekday: "short",
        year: "numeric",
        month: "short",
        day: "numeric"
    });
};

const getSeverityBadge = (severity) => {
    const base = "inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold border ";
    switch (severity) {
        case "Critical": return base + "border-red-300 bg-red-50 text-red-800";
        case "High": return base + "border-orange-300 bg-orange-50 text-orange-800";
        case "Medium": return base + "border-yellow-300 bg-yellow-50 text-yellow-800";
        case "Low":
        default: return base + "border-legacy-border bg-legacy-surface text-legacy-muted";
    }
};

const getStatusBadge = (status) => {
    const base = "inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold border ";
    switch (status) {
        case "Open": return base + "border-blue-300 bg-blue-50 text-blue-800";
        case "In Progress": return base + "border-amber-300 bg-amber-50 text-amber-800";
        case "Resolved": return base + "border-emerald-300 bg-emerald-50 text-emerald-800";
        case "Snoozed": return base + "border-slate-300 bg-slate-50 text-slate-800";
        default: return base + "border-legacy-border bg-legacy-surface text-legacy-muted";
    }
};

const fetchAndFormatAlerts = async () => {
    try {
        const response = await axios.get("https://api.clockincare.com/SystemAlert", {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        });

        const data = response.data || [];

        const formatted = data.map((item, index) => ({
            alertId:item.systemAlertId,
            id: `ALRT-${String(index + 1).padStart(3, '0')}`,
            date: item.date || "",
            title: item.title || "",
            type: item.type || "",
            severity: item.severity || "",
            affects: item.affects || "",
            raised: item.raised || "",
            status: item.status || "",
            assignedTo: item.assignedTo || ""
        }));
        return formatted;
    } catch (error) {
        return [];
    }
};

export const resolveAlert = async (alertId) => {
    if (!alertId) return false;
    try {
        await axios.patch(
            `https://api.clockincare.com/SystemAlert/${alertId}`,
            { status: "Resolved" },
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
            }
        );

        return true;
    } catch (error) {
        return false;
    }
};


// ====================================================================
// 3. MAIN COMPONENT
// ====================================================================

export default function DailyAlertsDashboard() {

    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [selectedAlert, setSelectedAlert] = useState(null); 
    const [initialAlerts, setInitialAlerts] = useState([]);

    useEffect(() => {
        const loadAlerts = async () => {
            const formatted = await fetchAndFormatAlerts();
            setInitialAlerts(formatted);
        };
        loadAlerts();
    }, []);

    useEffect(() => {
        console.log("Initial Alerts Loaded:", JSON.stringify(initialAlerts, null, 4));
    },[initialAlerts]);
    
    const handleViewAlert = useCallback((alert) => {
        setSelectedAlert(alert);
        setIsViewModalOpen(true);
    }, []);

    const closeViewModal = useCallback(() => {
        setIsViewModalOpen(false);
        setSelectedAlert(null); 
    }, []);
    const [selectedDate, setSelectedDate] = useState(null);
    const [filters, setFilters] = useState({
        search: '',
        type: '',
        severity: '',
        status: '',
        mineOnly: false
    });
    const [pagination, setPagination] = useState({
        currentPage: 1,
        rowsPerPage: 10,
    });
    const [selectedAlertIds, setSelectedAlertIds] = useState([]);

    useEffect(() => {
        const today = toISODate(new Date());
        const datesInData = [...new Set(initialAlerts.map(a => a.date))].sort();
        const initialDate = datesInData.includes(today) ? today : datesInData[datesInData.length - 1] || today;
        
        setSelectedDate(initialDate);
    }, []);

    const { dayAlerts, filteredAlerts, summaryData } = useMemo(() => {
        if (!selectedDate) return { dayAlerts: [], filteredAlerts: [], summaryData: {} };
        const currentDayAlerts = initialAlerts.filter(a => a.date === selectedDate);
        const term = filters.search.toLowerCase();
        const filtered = currentDayAlerts.filter(alert => {
            if (filters.type && alert.type !== filters.type) return false;
            if (filters.severity && alert.severity !== filters.severity) return false;
            if (filters.status && alert.status !== filters.status) return false;
            if (filters.mineOnly && alert.assignedTo !== "me") return false;

            if (term) {
                const blob = (alert.id + alert.title + alert.type + alert.severity + alert.affects + alert.status).toLowerCase();
                if (!blob.includes(term)) return false;
            }
            return true;
        });

        const totalDay = currentDayAlerts.length;
        const criticalHigh = currentDayAlerts.filter(a => (a.severity === "Critical" || a.severity === "High")).length;
        const active = currentDayAlerts.filter(a => a.status === "Open" || a.status === "In Progress").length;
        const assignedMe = currentDayAlerts.filter(a => a.assignedTo === "me" && (a.status === "Open" || a.status === "In Progress")).length;

        return {
            dayAlerts: currentDayAlerts,
            filteredAlerts: filtered,
            summaryData: { totalDay, criticalHigh, active, assignedMe }
        };
    }, [selectedDate, filters]);

    const totalAlerts = filteredAlerts.length;
    const { currentPage, rowsPerPage } = pagination;
    const totalPages = Math.max(1, Math.ceil(totalAlerts / rowsPerPage));

    useEffect(() => {
        setPagination(prev => ({ 
            ...prev, 
            currentPage: Math.min(prev.currentPage, totalPages) 
        }));
    }, [totalAlerts, totalPages]);


    const startIndex = (currentPage - 1) * rowsPerPage;
    const endIndex = Math.min(startIndex + rowsPerPage, totalAlerts);
    const paginatedAlerts = filteredAlerts.slice(startIndex, endIndex);

    const handleDateChange = useCallback((offset) => {
        if (!selectedDate) return;
        const d = new Date(selectedDate + "T00:00:00");
        d.setDate(d.getDate() + offset);
        setSelectedDate(toISODate(d));
        setPagination(prev => ({ ...prev, currentPage: 1 }));
    }, [selectedDate]);

    const handleFilterChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFilters(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
        setPagination(prev => ({ ...prev, currentPage: 1 }));
    };
    
    const handlePaginationChange = (e) => {
        setPagination(prev => ({ ...prev, rowsPerPage: parseInt(e.target.value, 10), currentPage: 1 }));
    };

    const handlePageNavigation = (direction) => {
        setPagination(prev => ({ 
            ...prev, 
            currentPage: direction === 'prev' ? Math.max(1, prev.currentPage - 1) : Math.min(totalPages, prev.currentPage + 1)
        }));
    };

    const handleSelectAll = (e) => {
        const checked = e.target.checked;
        const ids = checked ? paginatedAlerts.map(a => a.id) : [];
        setSelectedAlertIds(ids);
    };

    const handleRowSelect = (id) => {
        setSelectedAlertIds(prev =>
            prev.includes(id) ? prev.filter(alertId => alertId !== id) : [...prev, id]
        );
    };

    const handleSearchInput = (e) => {
        const { value } = e.target;
        setFilters(prev => ({ ...prev, search: value }));
    };

    const renderAlertRow = (alert) => (
        <tr key={alert.id} className="odd:bg-white even:bg-slate-100">
            <td className="p-1">
                <input
                    type="checkbox"
                    checked={selectedAlertIds.includes(alert.id)}
                    onChange={() => handleRowSelect(alert.id)}
                    className="rowCheckbox rounded border-legacy-border"
                />
            </td>
            <td className="p-1">
                <div className="flex flex-col gap-0.5">
                    <div className="text-[12px] font-semibold text-legacy-header">{alert.title}</div>
                    <div className="text-[10px] text-legacy-muted">{alert.id}</div>
                </div>
            </td>
            <td className="p-1 whitespace-nowrap">
                <span className="text-[11px] text-legacy-text">{alert.type}</span>
            </td>
            <td className="p-1 whitespace-nowrap">
                <span className={getSeverityBadge(alert.severity)}>{alert.severity}</span>
            </td>
            <td className="p-1">
                <div className="text-[11px] text-legacy-text">{alert.affects}</div>
            </td>
            <td className="p-1 whitespace-nowrap">
                <div className="text-[11px] text-legacy-text">{alert.raised}</div>
            </td>
            <td className="p-1 whitespace-nowrap">
                <span className={getStatusBadge(alert.status)}>{alert.status}</span>
            </td>
            <td className="p-1 text-right whitespace-nowrap">
                <button className="p-1 text-white rounded text-[11px] back-color"
                onClick={(e) => {
                    e.stopPropagation(); 
                    handleViewAlert(alert);
                }}>
                    View
                </button>
            </td>
        </tr>
    );

    // --- Component JSX ---

    return (
        <div className="bg-legacy-bg text-legacy-text antialiased">
            <div className="flex items-center justify-center p-2">
                <div className="w-full flex flex-col gap-4">

                    {/* DATE NAVIGATION BAR */}
                    <section className="background-color border p-2 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                        <div>
                            <div className="text-[11px] text-legacy-muted uppercase tracking-wide">Alerts for</div>
                            <div id="selectedDateLabel" className="text-sm font-semibold text-legacy-header">
                                {formatDateLabel(selectedDate)}
                            </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-[11px]">
                            <button onClick={() => handleDateChange(-1)} className="retro-btn">
                                ‹ Previous day
                            </button>
                            <button onClick={() => handleDateChange(1)} className="retro-btn">
                                Next day ›
                            </button>
                            <div className="flex items-center gap-1">
                                <span className="text-legacy-muted">Jump to</span>
                                <input
                                    type="date"
                                    value={selectedDate || ''}
                                    onChange={(e) => setSelectedDate(e.target.value)}
                                    className="border px-2 py-1 text-xs bg-white focus:outline-none focus:ring-1 focus:ring-legacy-accent"
                                />
                            </div>
                        </div>
                    </section>

                    {/* SUMMARY CARDS */}
                    <section className="grid gap-3 md:grid-cols-4">
                        <div className="table-background-color border">
                            <div className="text-[11px] text-legacy-muted uppercase tracking-wide mb-1 p-2 back-color border-b font-semibold text-white">Total Alerts (Day)</div>
                            <div className="text-lg font-semibold text-legacy-header px-2">{summaryData.totalDay || 0}</div>
                            <div className="text-[11px] text-legacy-muted mt-1 px-2 pb-2">All severities · all types</div>
                        </div>
                        <div className="table-background-color border">
                            <div className="text-[11px] text-legacy-muted uppercase tracking-wide mb-1 p-2 back-color border-b font-semibold text-white">Critical / High</div>
                            <div className="text-lg font-semibold text-red-700 px-2">{summaryData.criticalHigh || 0}</div>
                            <div className="text-[11px] text-legacy-muted mt-1 px-2 pb-2">Requires same-day action</div>
                        </div>
                        <div className="table-background-color border">
                            <div className="text-[11px] text-legacy-muted uppercase tracking-wide mb-1 p-2 back-color border-b font-semibold text-white">Open / In Progress</div>
                            <div className="text-lg font-semibold text-legacy-header px-2">{summaryData.active || 0}</div>
                            <div className="text-[11px] text-legacy-muted mt-1 px-2 pb-2">Still unresolved today</div>
                        </div>
                        <div className="table-background-color border">
                            <div className="text-[11px] text-legacy-muted uppercase tracking-wide mb-1 p-2 back-color border-b font-semibold text-white">Assigned to Me</div>
                            <div className="text-lg font-semibold text-legacy-header px-2">{summaryData.assignedMe || 0}</div>
                            <div className="text-[11px] text-legacy-muted mt-1 px-2 pb-2">Where you are the owner</div>
                        </div>
                    </section>

                    {/* FILTER BAR */}
                    <section className="table-background-color border p-2">
                        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                            {/* Left: search */}
                            <div className="flex-1 flex items-center gap-2">
                                <div className="flex-1">
                                    <label className="block text-[11px] font-semibold text-legacy-muted uppercase tracking-wide">
                                        Search alerts
                                    </label>
                                    <div className="flex gap-2 mt-1">
                                        <input
                                            type="text"
                                            name="search"
                                            value={filters.search}
                                            onChange={handleSearchInput}
                                            placeholder="Client, caregiver, alert text, ID..."
                                            className="flex-1 retro-input"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Right: filters */}
                            <div className="flex flex-wrap gap-2 justify-end text-[11px]">
                                <div>
                                    <label className="block text-[10px] font-semibold text-legacy-muted uppercase tracking-wide">Type</label>
                                    <select name="type" value={filters.type} onChange={handleFilterChange} className="mt-1 border outline-none  px-2 py-1.5 text-xs bg-white">
                                        <option value="">All</option>
                                        {alertTypes.map(type => <option key={type}>{type}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-[10px] font-semibold text-legacy-muted uppercase tracking-wide">Severity</label>
                                    <select name="severity" value={filters.severity} onChange={handleFilterChange} className="mt-1 border outline-none  px-2 py-1.5 text-xs bg-white">
                                        <option value="">All</option>
                                        {alertSeverities.map(sev => <option key={sev}>{sev}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-[10px] font-semibold text-legacy-muted uppercase tracking-wide">Status</label>
                                    <select name="status" value={filters.status} onChange={handleFilterChange} className="mt-1 border outline-none  px-2 py-1.5 text-xs bg-white">
                                        <option value="">All</option>
                                        {alertStatuses.map(status => <option key={status}>{status}</option>)}
                                    </select>
                                </div>
                                <label className="mt-5 inline-flex items-center gap-1">
                                    <input type="checkbox" name="mineOnly" checked={filters.mineOnly} onChange={handleFilterChange} className="rounded border-legacy-border"/>
                                    <span className="text-legacy-muted">My alerts only</span>
                                </label>
                            </div>
                        </div>
                    </section>

                    {/* ALERTS TABLE */}
                    <section className="bg-white border overflow-hidden">
                        <div className="px-3 py-2 border-b border-legacy-border flex items-center justify-between text-[11px]">
                            <div className="flex items-center gap-2">
                                <span className="font-semibold text-legacy-header">Alerts</span>
                                <span id="filteredCount" className="px-2 py-0.5 rounded-full border border-legacy-border bg-legacy-surface">
                                    {totalAlerts} matching
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <button disabled={selectedAlertIds.length === 0} className="retro-btn">
                                    Mark selected as Resolved
                                </button>
                                <button disabled={selectedAlertIds.length === 0} className="retro-btn">
                                    Snooze selected
                                </button>
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="min-w-full text-xs">
                                <thead className="back-color border-b border-slate-400 text-white">
                                    <tr className="text-[11px] uppercase tracking-wide text-legacy-muted">
                                        <th className="p-1 text-left">
                                            <input type="checkbox" checked={selectedAlertIds.length > 0 && selectedAlertIds.length === paginatedAlerts.length} onChange={handleSelectAll} className="rounded border-legacy-border"/>
                                        </th>
                                        <th className="p-1 text-left font-semibold">Alert</th>
                                        <th className="p-1 text-left font-semibold">Type</th>
                                        <th className="p-1 text-left font-semibold">Severity</th>
                                        <th className="p-1 text-left font-semibold">Affects</th>
                                        <th className="p-1 text-left font-semibold">Raised</th>
                                        <th className="p-1 text-left font-semibold">Status</th>
                                        <th className="p-1 text-right font-semibold">Actions</th>
                                    </tr>
                                </thead>
                                <tbody id="alertsBody" className="divide-y divide-slate-400">
                                    {paginatedAlerts.length > 0 ? (
                                        paginatedAlerts.map(renderAlertRow)
                                    ) : (
                                        <tr>
                                            <td colSpan="8" className="px-4 py-6 text-center text-xs text-legacy-muted">
                                                No alerts for this day match the current filters.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* TABLE FOOTER / PAGINATION */}
                        <div className="px-3 py-2 border-t border-legacy-border flex flex-col gap-2 md:flex-row md:items-center md:justify-between text-[11px] text-legacy-muted">
                            <div className="flex items-center gap-2">
                                <span>Rows per page</span>
                                <select value={pagination.rowsPerPage} onChange={handlePaginationChange} className="border border-legacy-border rounded px-1.5 py-0.5 text-xs bg-white focus:outline-none focus:ring-1 focus:ring-legacy-accent">
                                    {rowsPerPageOptions.map(num => <option key={num} value={num}>{num}</option>)}
                                </select>
                                <span id="pageInfo" className="ml-2">
                                    {totalAlerts === 0 ? "0–0 of 0" : `${startIndex + 1}–${endIndex} of ${totalAlerts}`}
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <button onClick={() => handlePageNavigation('prev')} disabled={currentPage === 1} className="px-2 py-1 rounded border border-legacy-border bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed">
                                    ‹ Prev
                                </button>
                                <button onClick={() => handlePageNavigation('next')} disabled={currentPage === totalPages || totalAlerts === 0} className="px-2 py-1 rounded border border-legacy-border bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed">
                                    Next ›
                                </button>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
            <AlertViewModal
                open={isViewModalOpen}
                onClose={closeViewModal}
                alert={selectedAlert}
                setInitialAlerts={setInitialAlerts}
            />
        </div>
    );
}

const fieldContainerStyle = "col-span-1 flex flex-col p-2 border";
const labelStyle = "text-[10px] font-semibold text-gray-900 uppercase tracking-wider mb-0.5 flex items-center gap-1";
const valueStyle = "text-sm font-medium text-gray-900 truncate";

const renderField = (label, value, Icon) => (
    <div className={fieldContainerStyle}>
        <span className={labelStyle}>
            {Icon && <Icon className="w-3.5 h-3.5 text-gray-900" />}
            {label}
        </span>
        <span className={valueStyle}>{value || "N/A"}</span>
    </div>
);

export function AlertViewModal({ open, onClose, alert,setInitialAlerts }) {
    if (!alert) return null;
    const [isEditing, setIsEditing] = useState(false);
    useEffect(() => {
        if (open) setIsEditing(false);
    }, [open]);
    const [modalMessage, setModalMessage] = useState("");
    const [modalSuccess, setModalSuccess] = useState(false);
    const [loading, setLoading] = useState(false);


    const handleSave = async () => {
        if (!alert) return;
        setLoading(true);
        try {
            const success = await resolveAlert(alert.alertId);
            if (success) {
                setInitialAlerts(prev =>
                    prev.map(a =>
                        a.alertId === alert.alertId ? { ...a, status: "Resolved" } : a
                    )
                );
                setModalMessage("Alert resolved successfully!");
                setModalSuccess(true);

                setTimeout(() => {
                    setModalMessage("");
                    onClose();
                    setSelectedAlert(null);
                }, 5000);
            } else {
                setModalMessage("Failed to resolve alert. Please try again.");
                setModalSuccess(false);
            }
        } catch (error) {
            console.error("Error resolving alert:", error);
            setModalMessage("An error occurred while resolving the alert.");
            setModalSuccess(false);
        } finally {
            setLoading(false);  
        }
    };


    const handleEditToggle = () => {
        alert("Edit functionality not available for alerts yet.");
    };
    const SectionHeader = ({ icon: Icon, title }) => (
        <h3 className="flex items-center gap-2 text-md font-bold text-gray-900 border-b border-gray-300 pb-1.5 mb-3">
            <Icon className="w-3 h-3 text-black" />
            {title}
        </h3>
    );
    const renderContent = (alertData) => (
        <div className="space-y-2">
            <section>
                <div className="grid grid-cols-2 gap-x-2 gap-y-2">
                    {renderField("Alert ID", alertData.id, Tag)}
                    {renderField("Alert Type", alertData.type, Layers)}
                    {renderField("Title", alertData.title, Info)}
                    {renderField("Severity", alertData.severity, AlertTriangle)}
                </div>
            </section>
            <section>
                <SectionHeader icon={ClipboardList} title="Context & Status" />
                <div className="grid grid-cols-2 gap-x-2 gap-y-2">
                    {renderField("Affected Entity", alertData.affects, User)}
                    {renderField("Raised On", alertData.raised, Calendar)}
                    {renderField("Status", alertData.status, Info)}
                    {renderField(
                        "Assigned To",
                        alertData.assignedTo === "me" ? "ME (User)" : "Team",
                        User
                    )}
                </div>
            </section>
            <section>
                <SectionHeader icon={FileText} title="Detailed Notes" />
                <div className="text-sm border p-2">
                    <p className="whitespace-pre-wrap text-gray-800 leading-relaxed">
                        Detailed context or action notes would load here.
                        Caregiver A. Lopez called and confirmed clock-in was missed due to poor signal.
                        Visit was verified and manually logged in the system.
                        Follow-up required in 24 hours.
                    </p>
                </div>
            </section>
        </div>
    );

    return (
        <>
            {modalSuccess &&<ToastModal
                title="Resolve Alert"
                message={modalMessage}
                onClose={() => setModalSuccess(false)}/>}
            <RetroModal
                open={open}
                loading={loading}
                onClose={onClose}
                {...(alert.status !== 'Resolved' ? { onSaveName: "RESOLVE", onSave: handleSave } : {})}
                title={`Alert Details: ${alert.id}`}>
                {renderContent(alert)}
            </RetroModal>
        </>
    );
}

/* MARK ALL AS READ */
const markAllAsRead = async () => {
    try {
        const unreadIds = notifications
            .flatMap(group => group.items)
            .filter(item => !item.isSeen)
            .map(item => item.id);

        if (unreadIds.length === 0) return;

        await Promise.all(
            unreadIds.map(id =>
                axios.patch(
                    `https://api.clockincare.com/UserNotification/${id}`,
                    { isSeen: true },
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`,
                        }
                    }
                )
            )
        );

        setNotifications(prev =>
            prev.map(group => ({
                ...group,
                items: group.items.map(item =>
                    unreadIds.includes(item.id)
                        ? { ...item, isSeen: true }
                        : item
                )
            }))
        );

        console.log("Marked all as read");
    } catch (error) {
        console.error("Error marking all as read:", error);
    }
};