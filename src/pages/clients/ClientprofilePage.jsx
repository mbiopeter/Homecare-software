import React, { useEffect, useState} from 'react';
import { useParams } from 'react-router-dom';
import { getGlobalClientDetails } from '../../api/FetchContextApi';
import PatientView from './components/profile/Overview';
import Billing from './components/profile/Billing';
import Documents from './components/profile/Documents';

const DataField = ({ label, value }) => (
    <div>
        <div className="uppercase tracking-wide text-legacy-muted font-semibold mb-0.5">
            {label}
        </div>
        <div className="text-legacy-text">
            {value || 'N/A'}
        </div>
    </div>
);

const tabComponents = {
    overview: PatientView,
    billing: Billing,
    documents: Documents,
};

const ClientProfilePage = () => {
    const {clientName, clientId} = useParams();
    const [activeTab, setActiveTab] = useState('overview');
    const ActiveComponent = tabComponents[activeTab];

    const allClientDetails = getGlobalClientDetails();
    const [selectedClient, setSelectedClient] = useState({});

    useEffect(() => {
        const client = allClientDetails?.find(
            (c) => String(c.clientId) === String(clientId)
        );
        setSelectedClient(client || {});
    }, [clientId, allClientDetails]);

    useEffect(() => {
        console.log('selectedClient', JSON.stringify(selectedClient, null, 4));
    },[selectedClient])

    const tabs = [
        { id: 'overview', label: 'Overview' },
        { id: 'billing', label: 'Billing & Authorization' },
        { id: 'documents', label: 'Documents & Care plan' },
    ];

    const [recentCaregivers, setRecentCaregivers] = useState([
        {
            name:'james doe',
            totalVisits:2,
        },
        {    
            name:'ann cock',
            totalVisits:3
        },
        {
            name:'davis anderson',
            totalVisits:1
        }
    ]);


    return (
        <div className="antialiased">
            <div className="flex items-center justify-center p-2">
                <div className="w-full flex flex-col gap-4">
                    {/* MAIN LAYOUT */}
                    <div className="grid gap-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
                        {/* LEFT COLUMN: PROFILE SUMMARY (UNCHANGED) */}
                        <aside className="space-y-2 border p-1">
                            <section className="bg-white border  p-2">
                                <div className="flex items-start gap-3">
                                    <div className="h-16 w-16 rounded-full bg-legacy-surface border flex items-center justify-center text-xs font-semibold text-legacy-muted">
                                        Photo
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2">
                                            <h2 className="text-sm font-semibold text-legacy-header">
                                                {clientName}
                                            </h2>
                                            <span className="px-2 py-0.5 text-[10px] rounded-full border bg-slate-200 font-semibold">
                                                Client · {selectedClient?.zip}
                                            </span>
                                        </div>
                                        <div className="text-[11px] text-legacy-muted mt-1">
                                            ID: <span className="font-mono">{selectedClient?.id}</span> · DOB: {selectedClient?.dateOfBirth}
                                        </div>
                                        <div className="mt-2 grid grid-cols-2 gap-2 text-[11px]">
                                            <DataField label="Primary Branch" value="Yakima — HomeCare" />
                                            <DataField label="Status" value={selectedClient?.status || 'Disabled'} />
                                        </div>
                                    </div>
                                </div>
                            </section>
                            <section className="bg-white border   text-[11px]">
                                <div className="flex items-center p-2 back-color text-white border-b justify-between mb-2">
                                    <h3 className="text-[11px] font-semibold text-legacy-header uppercase tracking-wide">
                                        Contact & Preferences
                                    </h3>
                                </div>
                                <div className="space-y-2 p-2">
                                    <div className="grid grid-cols-2 gap-2">
                                        <DataField label="Mobile" value={selectedClient?.phone || '-'}/>
                                        <div className="col-span-1">
                                            <DataField label="Email" value={selectedClient?.email || '-'} />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2">
                                        <div>
                                            <DataField label="Home Address" value={selectedClient?.street || '-'} />
                                        </div>
                                        <div>
                                            <DataField label="Preferred Contact" value={selectedClient?.phone && 'Phone' || selectedClient?.email && 'Email' }/>
                                        </div>
                                    </div>
                                </div>
                            </section>
                            <section className="bg-white border text-[11px]">
                                <div className="flex p-2 back-color text-white border-b  items-center justify-between mb-2">
                                    <h3 className="text-[11px] font-semibold text-legacy-header uppercase tracking-wide">
                                        Workload Snapshot
                                    </h3>
                                </div>
                                <div className="grid p-2 grid-cols-3 gap-3">
                                    <div>
                                        <div className="text-[10px] text-legacy-muted uppercase tracking-wide">
                                            Visits This Week
                                        </div>
                                        <div className="mt-1 text-lg font-semibold text-legacy-header">
                                            8
                                        </div>
                                    </div>
                                    <div>
                                        <div className="text-[10px] text-legacy-muted uppercase tracking-wide">
                                            Hours Scheduled
                                        </div>
                                        <div className="mt-1 text-lg font-semibold text-legacy-header">
                                            68
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-3 border-t px-2 pt-2">
                                    <div className="text-[10px] text-legacy-muted mb-1">
                                        Last 3 Caregivers Served
                                    </div>
                                    <ul className="space-y-0.5">
                                        {recentCaregivers.map((caregiver, index) => (
                                            <li key={index}>
                                                • {caregiver.name} · {caregiver.totalVisits} visits
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </section>
                        </aside>

                        {/* RIGHT COLUMN: TABBED DETAILS */}
                        <main className="bg-white border  flex flex-col">

                            {/* Tabs header */}
                            <div className="border-b px-2 table-background-color">
                                <nav className="flex flex-wrap gap-1 text-[11px]" aria-label="Profile sections">
                                    {tabs.map((tab) => (
                                        <button
                                            key={tab.id}
                                            data-tab={tab.id}
                                            onClick={() => setActiveTab(tab.id)}
                                            className={`
                                                tab-btn px-3 py-2 text-black font-bold border-b-2 border-black
                                                ${activeTab === tab.id
                                                    ? 'border-legacy-accent font-semibold'
                                                    : 'border-transparent hover:text-blue'
                                                }
                                            `}>
                                            {tab.label}
                                        </button>
                                    ))}
                                </nav>
                            </div>

                            {/* Tab content wrapper */}
                            <div className="flex-1 overflow-y-auto p-2 text-[11px] max-h-[70vh]">
                                <ActiveComponent/>
                            </div>
                        </main>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ClientProfilePage;