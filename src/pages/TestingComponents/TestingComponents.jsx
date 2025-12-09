import React, { useState} from 'react';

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

const DataFieldInput = ({ label, id, type = 'text', value, onChange, options = [], ...props }) => {
    const inputClasses = "w-full retro-input";
    let InputElement;
    if (options.length > 0 && type === 'select') {
        InputElement = (
            <select
                id={id}
                name={id}
                value={value}
                onChange={onChange}
                className={inputClasses}>
                <option value="">Select...</option>
                {options.map(option => (
                    <option key={option} value={option}>{option}</option>
                ))}
            </select>
        );
    } else {
        InputElement = (
            <input
                id={id}
                name={id}
                type={type}
                value={value || ''}
                onChange={onChange}
                className={inputClasses}
                {...props}
            />
        );
    }

    return (
        <div>
            <label htmlFor={id} className="block uppercase tracking-wide text-legacy-muted font-semibold mb-1">
                {label}
            </label>
            {InputElement}
        </div>
    );
};

const OverviewTab = () => {
    return(
        <div className='w-full h-full flex items-center justify-center'>
            OverviewTab
        </div>
    )
}

const BillingTab = () => {
    return(
        <div className='w-full h-full flex items-center justify-center'>
            BillingTab
        </div>
    )
}

const AuthorizationTab = () => {
    return(
        <div className='w-full h-full flex items-center justify-center'>
            AuthorizationTab
        </div>
    )
}

const DocumentsTab = () => {
    return(
        <div className='w-full h-full flex items-center justify-center'>
            DocumentsTab
        </div>
    )
}

const CareTab = () => {
    return(
        <div className='w-full h-full flex items-center justify-center'>
            CareTab
        </div>
    )
}

const tabComponents = {
    overview: OverviewTab,
    billing: BillingTab,
    authorization: AuthorizationTab,
    documents: DocumentsTab,
    care: CareTab,
};

const ClientProfile = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const ActiveComponent = tabComponents[activeTab];

    const tabs = [
        { id: 'overview', label: 'Overview' },
        { id: 'billing', label: 'Billing' },
        { id: 'authorization', label: 'Authorization' },
        { id: 'documents', label: 'Documents' },
        { id: 'care', label: 'Care Plan' }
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
                    <div className="grid gap-2 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,2fr)]">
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
                                                Mbio peter
                                            </h2>
                                            <span className="px-2 py-0.5 text-[10px] rounded-full border bg-slate-200 font-semibold">
                                                Client · MbioPeter
                                            </span>
                                        </div>
                                        <div className="text-[11px] text-legacy-muted mt-1">
                                            ID: <span className="font-mono">FHGFJ</span> · Hired: 11/12/2025
                                        </div>
                                        <div className="mt-2 grid grid-cols-2 gap-2 text-[11px]">
                                            <DataField label="Primary Branch" value="Yakima — HomeCare" />
                                            <DataField label="Status" value={'Active'} />
                                        </div>
                                    </div>
                                </div>
                            </section>
                            <section className="bg-white border   text-[11px]">
                                <div className="flex items-center px-2 py-1 back-color text-white border-b justify-between mb-2">
                                    <h3 className="text-[11px] font-semibold text-legacy-header uppercase tracking-wide">
                                        Contact & Preferences
                                    </h3>
                                </div>
                                <div className="space-y-2 p-2">
                                    <div className="grid grid-cols-2 gap-2">
                                        <DataField label="Mobile" value="0759595268"/>
                                        <div className="col-span-1">
                                            <DataField label="Email" value="0759595268" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2">
                                        <div>
                                            <DataField label="Home Address" value="0759595268" />
                                        </div>
                                        <div>
                                            <DataField label="Preferred Contact" value="0759595268"/>
                                        </div>
                                    </div>
                                    <div className="grid col-span-3 grid-cols-2 gap-2">
                                        <DataField label="Time Preferences" value="Days · Evenings · No NOC" />
                                        <DataField label="Caregiver Preference" value="Adults · Seniors" />
                                    </div>
                                </div>
                            </section>
                            <section className="bg-white border text-[11px]">
                                <div className="flex px-2 py-1 back-color text-white border-b  items-center justify-between mb-2">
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

export default ClientProfile;