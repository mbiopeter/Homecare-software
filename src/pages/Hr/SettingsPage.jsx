import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Building2, Users, CreditCard, Mail, CalendarClock, Shield, Smartphone, Link, ScrollText, Menu, Settings, Briefcase, DollarSign, Upload, X, Pencil, Send } from 'lucide-react';

const initialOrganization = {
    name: "BrightNest Homecare, LLC",
    contactEmail: "admin@brightnest.com",
    phone: "(509) 555-0199",
    address: "123 Main St, Yakima, WA 98901",
    timezone: "America/Los_Angeles",
};

const initialNotifications = {
    smtpEnabled: false,
    smtpHost: "smtp.mailserver.com",
    smtpPort: 587,
    smtpUser: "notifications@brightnest.com",
    emailBranding: 'BrightNest Email System',
};

const initialScheduling = {
    lateClockInThresholdMinutes: 10,
    earlyClockOutThresholdMinutes: 5,
    maxDailyHours: 12,
    payrollExportFormat: 'quickbooks',
};

const initialSecurity = {
    passwordComplexity: 'medium',
    mfaRequired: false,
    sessionTimeoutMinutes: 60,
};

const initialAgencies = [
    {
        id: "BRIGHT-PNW", name: "BrightNest Homecare — Yakima", domain: "brightnest.clockincare.app", region: "Washington (PNW)",
        status: "active", caregivers: 43, clients: 27, workspaces: 1, url: "https://brightnest.clockincare.app",
        allowCrossLogin: true, shareCaregivers: true,
        setupChecklist: [
            { key: "branding", label: "Branding & logo configured", done: true },
            { key: "timezone", label: "Timezone & region set", done: true },
            { key: "billing", label: "Billing contact set", done: true },
            { key: "import", label: "Caregivers imported", done: true },
        ],
    },
    {
        id: "BRIGHT-TRI", name: "BrightNest Homecare — Tri-Cities", domain: "tri.brightnest.clockincare.app", region: "Washington (Tri-Cities)",
        status: "pending", caregivers: 0, clients: 0, workspaces: 1, url: "https://tri.brightnest.clockincare.app",
        allowCrossLogin: true, shareCaregivers: false,
        setupChecklist: [
            { key: "branding", label: "Branding & logo configured", done: false },
            { key: "timezone", label: "Timezone & region set", done: true },
            { key: "billing", label: "Billing contact set", done: false },
            { key: "import", label: "Caregivers imported", done: false },
        ],
    },
];

const planMeta = {
    starter: { name: "Starter", currentLabel: "Starter · Up to 25 active caregivers", price: 199.00, desc: "Essential features for small agencies." },
    pro: { name: "Pro", currentLabel: "Pro · Up to 75 active caregivers", price: 399.00, desc: "Advanced scheduling and compliance tools." },
    enterprise: { name: "Enterprise", currentLabel: "Enterprise · 150+ caregivers & multi-agency", price: 799.00, desc: "Full feature suite with multi-agency support." },
};


const addonMeta = {
    reports: { label: "Advanced Reports & Analytics", price: 49.00, desc: "Deep operational insights and custom reports." },
    payroll: { label: "Payroll Sync Integration", price: 79.00, desc: "Automated data sync with your payroll provider." },
    training: { label: "On-demand Training Modules", price: 29.00, desc: "Access to the full caregiver training library." },
    extra_pack: { label: 'Additional 25 caregiver pack', price: 99.00, desc: 'For fast growth agencies needing more than plan base limits.' },
    family: { label: 'Family Portal & Messaging', price: 39.00, desc: 'Share visit summaries and secure messages with family contacts.' },
    priority_support: { label: 'Priority Support (8/5 business hours)', price: 79.00, desc: 'Faster response SLAs and dedicated implementation check-ins.' },
};


const initialBillingConfig = {
    plan: "pro",
    addons: ["reports", "payroll", "extra_pack"],
};

const initialIntegrations = {
    googleCalendar: {
        isConnected: false, account: '', lastSync: 'Not yet synced', audience: 'management-only',
    },
    alerts: {
        isEnabled: false, provider: 'slack', scope: 'missed-only', channel: '', webhookUrl: '',
    }
};

const initialCaregiverApp = {
    requireGPS: true,
    viewAddressAfterStart: false,
    showUpcomingWeek: true,
};

const StatusTag = ({ status, className = "" }) => {
    let style = {};
    let text = "";
    if (status === "active" || status === "connected" || status === "Active") {
        style = { border: '1px solid #6ee7b7', backgroundColor: '#ecfdf5', color: '#047857' }; // Emerald
        text = status === "active" ? "Active" : "Connected";
    } else if (status === "pending" || status === "Not Configured") {
        style = { border: '1px solid #fcd34d', backgroundColor: '#fffdf0', color: '#b45309' }; // Amber
        text = status;
    } else {
        style = { border: '1px solid #d1d5db', backgroundColor: '#f9fafb', color: '#6b7280' }; // Gray (muted)
        text = status;
    }
    return (
        <span style={style} className={`inline-flex items-center px-2 py-0.5 rounded-full text-[12px] font-semibold ${className}`}>
            {text}
        </span>
    );
};


//PANEL COMPONENTS
//Organization Profile
const OrganizationProfilePanel = ({ organization, setOrganization, setUnsaved }) => {
    const [logoPreview, setLogoPreview] = useState(organization.logoUrl || null);
    const handleChange = useCallback((key, value) => {
        setOrganization(prev => ({ ...prev, [key]: value }));
        setUnsaved(true);
    }, [setOrganization, setUnsaved]);

    const handleLogoUpload = (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const newLogoUrl = reader.result;
                setLogoPreview(newLogoUrl);
                handleChange('logoUrl', newLogoUrl);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRemoveLogo = () => {
        setLogoPreview(null);
        handleChange('logoUrl', null);
    };

    const timezoneOptions = [
        { value: 'US/Pacific (America/Los_Angeles)', label: 'US/Pacific (America/Los_Angeles)' },
        { value: 'US/Eastern (America/New_York)', label: 'US/Eastern (America/New_York)' },
        { value: 'US/Central (America/Chicago)', label: 'US/Central (America/Chicago)' },
        { value: 'US/Mountain (America/Denver)', label: 'US/Mountain (America/Denver)' },
    ];


    return (
        <section id="panel-org" className="space-y-2">
            <header className="mb-2 p-2 back-color border">
                <div className="text-[16px] font-semibold text-white">Organization Profile</div>
                <div className="text-[12px] text-white">Legal identity, contact details, branding, and timezone for this agency.</div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                <div className="lg:col-span-2 bg-white border shadow space-y-4">
                    <h3 className="text-xs font-semibold p-2 back-color text-white uppercase tracking-wide border-b">ORGANIZATION DETAILS</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 p-2 gap-2 text-[12px]">
                        <div>
                            <label className="block text-xs font-semibold text-gray-900 mb-1">LEGAL NAME</label>
                            <input type="text" value={organization.name || ''} onChange={(e) => handleChange('name', e.target.value)}
                                className="w-full retro-input"
                            />
                        </div>
                        {/* Doing Business As */}
                        <div>
                            <label className="block text-xs font-semibold text-gray-900 mb-1">DOING BUSINESS AS</label>
                            <input type="text" value={organization.doingBusinessAs || ''} onChange={(e) => handleChange('doingBusinessAs', e.target.value)}
                                className="w-full retro-input"
                            />
                        </div>
                        {/* Primary Timezone */}
                        <div>
                            <label className="block text-xs font-semibold text-gray-900 mb-1">PRIMARY TIMEZONE</label>
                            <select value={organization.timezone} onChange={(e) => handleChange('timezone', e.target.value)}
                                className="w-full retro-input bg-white"
                            >
                                {timezoneOptions.map(tz => (
                                    <option key={tz.value} value={tz.value}>{tz.label}</option>
                                ))}
                            </select>
                        </div>
                        {/* Agency NPI */}
                        <div>
                            <label className="block text-xs font-semibold text-gray-900 mb-1">AGENCY NPI (OPTIONAL)</label>
                            <input type="text" value={organization.npi || ''} onChange={(e) => handleChange('npi', e.target.value)}
                                placeholder="10-digit NPI"
                                className="w-full retro-input"
                            />
                        </div>
                        {/* Main Phone */}
                        <div>
                            <label className="block text-xs font-semibold text-gray-900 mb-1">MAIN PHONE</label>
                            <input type="tel" value={organization.phone || ''} onChange={(e) => handleChange('phone', e.target.value)}
                                className="w-full retro-input"
                            />
                        </div>
                        {/* Support Email */}
                        <div>
                            <label className="block text-xs font-semibold text-gray-900 mb-1">SUPPORT EMAIL</label>
                            <input type="email" value={organization.supportEmail || ''} onChange={(e) => handleChange('supportEmail', e.target.value)}
                                className="w-full retro-input"
                            />
                        </div>
                        {/* Address (Full width) */}
                        <div className="md:col-span-2">
                            <label className="block text-xs font-semibold text-gray-900 mb-1">ADDRESS</label>
                            <textarea rows="2" value={organization.address || ''} onChange={(e) => handleChange('address', e.target.value)}
                                placeholder="Street, City, State, ZIP"
                                className="w-full retro-input resize-none"
                            />
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-1 bg-white border shadow space-y-4">
                    <h3 className="text-xs p-2 back-color font-semibold text-white uppercase tracking-wide border-b">BRANDING</h3>

                    <div className="space-y-2 p-2">
                        <label className="block text-xs font-semibold text-gray-900 mb-1">LOGO</label>
                        <div className="flex items-center space-x-2">
                            <div className="w-40 h-40 border border-gray-300 rounded flex items-center justify-center bg-gray-50 flex-shrink-0 relative overflow-hidden">
                                {logoPreview ? (
                                    <img src={logoPreview} alt="Organization Logo Preview" className="max-w-full max-h-full object-contain" />
                                ) : (
                                    <span className="text-gray-400 text-xs">No Logo</span>
                                )}
                                {logoPreview && (
                                    <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 hover:opacity-50 transition-opacity duration-200 space-x-2">
                                        <button onClick={handleRemoveLogo} className="text-white p-1 rounded-xs bg-red-600 hover:bg-red-700">
                                            <X size={16} />
                                        </button>
                                        <label className="text-white p-1 rounded-xs bg-blue-600 hover:bg-blue-700 cursor-pointer">
                                            <Pencil size={16} />
                                            <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                                        </label>
                                    </div>
                                )}
                            </div>

                            {/* Upload Button */}
                            {!logoPreview && (
                                <label className="retro-btn text-white flex items-center space-x-2 px-3 py-1.5 border border-gray-300 rounded bg-white hover:bg-gray-50 cursor-pointer text-[12px] font-medium">
                                    <Upload size={18} />
                                    <span>Upload Logo</span>
                                    <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                                </label>
                            )}
                        </div>

                        <p className="text-xs text-gray-900 mt-2 pt-2 border-t border-gray-100">
                            Branding is used across caregiver app, statements, and family portal.
                        </p>
                    </div>

                </div>
            </div>
        </section>
    );
};

//Billing & Plans
const BillingPanel = React.memo(({ setUnsaved }) => {
    const [currentPlanConfig] = useState(initialBillingConfig);
    const [currentPlanMeta] = useState(planMeta[initialBillingConfig.plan]);
    const [stagingPlan, setStagingPlan] = useState(initialBillingConfig.plan);
    const [stagingAddons, setStagingAddons] = useState(initialBillingConfig.addons);
    const [showManagePanel, setShowManagePanel] = useState(false);
    const allAddonMeta = useMemo(() => {
        return {
            'extra_pack': addonMeta.extra_pack,
            'reports': addonMeta.reports,
            'family': addonMeta.family,
            'priority_support': addonMeta.priority_support,
            'payroll': addonMeta.payroll,
        };
    }, []);


    const calculateEstimate = useMemo(() => {
        const basePrice = planMeta[stagingPlan].price;
        const addonTotal = stagingAddons.reduce((sum, key) => {
            if (addonMeta[key] && addonMeta[key].price) {
                return sum + addonMeta[key].price;
            }
            return sum;
        }, 0);

        return {
            total: basePrice + addonTotal,
            planName: planMeta[stagingPlan].name,
            addonNames: stagingAddons.map(key => addonMeta[key] ? addonMeta[key].label : key)
        };
    }, [stagingPlan, stagingAddons]);

    const handlePlanChange = (e) => {
        setStagingPlan(e.target.value);
        setUnsaved(true);
    };

    const handleAddonChange = (key) => {
        setStagingAddons(prev => {
            const isSelected = prev.includes(key);
            const newState = isSelected ? prev.filter(k => k !== key) : [...prev, key];
            return newState;
        });
        setUnsaved(true);
    };

    const handleSaveBillingChanges = () => {
        setShowManagePanel(false);
        setUnsaved(true);
    };

    const currentAmount = useMemo(() => {
        return (planMeta[currentPlanConfig.plan].price + currentPlanConfig.addons.reduce((sum, key) => {
            if (addonMeta[key] && addonMeta[key].price) {
                return sum + addonMeta[key].price;
            }
            return sum;
        }, 0)).toFixed(2);
    }, [currentPlanConfig]);


    return (
        <section id="panel-billing" className="space-y-2">
            <header className="mb-2 p-2 border back-color">
                <div className="text-[16px] font-semibold text-white">Billing & Plans</div>
                <div className="text-[12px] text-white">Subscription, invoicing, and payment details for your ClockInCare account.</div>
            </header>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* 1. Subscription Plan Card */}
                <div className="bg-white border shadow  space-y-2">
                    <h3 className="text-xs font-semibold text-white uppercase tracking-wide border-b p-2 back-color ">Subscription Plan</h3>

                    <div className="space-y-3 p-2 text-[12px]">
                        <div className="flex justify-between items-center">
                            <div className="text-gray-900 uppercase text-xs font-medium">Current Plan</div>
                            <div className="font-semibold text-gray-800">{currentPlanMeta.name} - Up to 75 active caregivers</div>
                        </div>
                        <div className="flex justify-between items-center">
                            <div className="text-gray-900 uppercase text-xs font-medium">Billing Cycle</div>
                            <div className="text-gray-800">Monthly - next on 12/15/2025</div>
                        </div>
                        <div className="flex justify-between items-center">
                            <div className="text-gray-900 uppercase text-xs font-medium">Amount</div>
                            <div className="font-bold text-gray-800">${currentAmount} / month</div>
                        </div>
                    </div>

                    <button
                        onClick={() => setShowManagePanel(true)}
                        className="flex items-center mx-2 retro-btn flex-row text-xs gap-2">
                        <Settings size={14} />Manage Plan & Add-ons
                    </button>
                </div>

                <div className="bg-white border shadow  space-y-2 text-[12px]">
                    <h3 className="text-xs font-semibold text-white uppercase tracking-wide border-b back-color p-2">Billing Contact & Invoicing</h3>
                    <p className="text-gray-800 px-2 text-xs">Contact and PO information. These fields are managed externally.</p>
                    <div className="p-2">
                        <label className="block text-xs font-semibold text-gray-800 mb-1">Billing Contact Name</label>
                        <input type="text" defaultValue="CFO / Billing contact" className="w-full retro-input" />
                    </div>
                    <div className="p-2">
                        <label className="block text-xs font-semibold text-gray-800 mb-1">Billing Email</label>
                        <input type="email" defaultValue="billing@brightnest-homecare.com" className="w-full retro-input" />
                    </div>
                </div>
            </div>


            {showManagePanel && (
                <div className="border  max-h-[50vh] overflow-x-auto bg-white shadow-xl space-y-2 mt-2">
                    <div className="flex p-2 justify-between items-center border-b pb-3 background-color">
                        <div>
                            <h3 className="text-[16px] font-bold text-gray-800">Manage Subscription Plan & Add-ons</h3>
                            <div className="text-[12px] text-gray-800">Subscription, invoicing, and payment details for your ClockInCare account.</div>
                        </div>

                        <button
                            onClick={() => setShowManagePanel(false)}
                            className="text-xs text-white retro-btn">
                            Close
                        </button>
                    </div>

                    <p className="text-[12px] text-gray-800 px-2">Changes here will apply from your next billing cycle. You can confirm on the right before saving.</p>

                    <div className="grid gap-2 p-2 lg:grid-cols-5">
                        {/*Plan Selection */}
                        <div className="lg:col-span-3 space-y-4">
                            <h4 className="text-xs font-semibold text-gray-800 uppercase tracking-wide">Select Plan</h4>
                            <div className="grid grid-cols-3 gap-3">
                                {Object.entries(planMeta).map(([key, meta]) => (
                                    <label key={key} className={`block p-3 border  cursor-pointer transition-all ${stagingPlan === key ? 'border-blue-w-full retro-input bg-blue-50 shadow-md relative' : 'border-gray-300 hover:border-blue-300'}`}>
                                        {key === 'pro' && (
                                            <span className="absolute top-0 right-0 transform translate-x-1/8 -translate-y-1/2 bg-[#5c83bf] text-white text-xs px-2 py-0.5 rounded-full font-semibold shadow-lg">Recommended</span>
                                        )}
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="font-semibold text-gray-800 capitalize text-lg">{meta.name}</div>
                                            <input type="radio" name="plan" value={key} checked={stagingPlan === key} onChange={handlePlanChange} className="rounded-full text-blue-600 border-gray-300 focus:ring-blue-w-full retro-input" />
                                        </div>
                                        <div className="font-bold text-lg text-gray-800">${meta.price.toFixed(2)} / month</div>
                                        <p className="text-xs text-gray-800 mt-1">{meta.desc}</p>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/*Add-ons and Estimate*/}
                        <div className="lg:col-span-2 space-y-4">
                            <h4 className="text-xs font-semibold text-gray-800 uppercase tracking-wide">Add-ons</h4>
                            <div className="space-y-2">
                                {/* Use the refined allAddonMeta structure for consistent rendering */}
                                {Object.entries(allAddonMeta).map(([key, meta]) => (
                                    <label key={key} className={`p-2 border  cursor-pointer transition-all flex items-center justify-between ${stagingAddons.includes(key) ? 'border-green-w-full retro-input bg-green-50' : 'border-gray-300 hover:border-green-300'}`}>
                                        <div className="space-y-0.5">
                                            <div className="font-semibold text-gray-800 text-[12px]">{meta.label}</div>
                                            <p className="text-xs text-gray-800">{meta.desc}</p>
                                        </div>
                                        <div className="flex items-center gap-3 ml-4 flex-shrink-0">
                                            <div className="font-bold text-[12px] text-gray-800">
                                                +${meta.price.toFixed(2)} / month
                                            </div>
                                            <input type="checkbox" checked={stagingAddons.includes(key)} onChange={() => handleAddonChange(key)} className="rounded text-green-600 border-gray-300 focus:ring-green-w-full retro-input" />
                                        </div>
                                    </label>
                                ))}
                            </div>

                            {/* Estimate Summary */}
                            <div className="p-4 border border-gray-300  bg-gray-50 space-y-3 mt-4">
                                <div className="text-xs uppercase font-bold text-gray-800">Selected Plan</div>
                                <div className="text-[12px] text-gray-800">
                                    <span className="font-semibold">{calculateEstimate.planName}</span>
                                    {/* Display addons clearly */}
                                    <p className="text-xs text-gray-800 mt-1">Add-ons: {calculateEstimate.addonNames.join(', ') || 'None'}</p>
                                </div>

                                <div className="text-lg font-bold text-blue-700 pt-2 border-t border-gray-200 flex justify-between items-center">
                                    <span className="text-[12px] uppercase text-gray-700">New Estimated Total (Monthly)</span>
                                    <span>${calculateEstimate.total.toFixed(2)}</span>
                                </div>
                                <p className="text-xs text-gray-800">Final totals are confirmed on your next invoice. Prorating may apply if you change mid-cycle.</p>
                                <button
                                    onClick={handleSaveBillingChanges}
                                    className="w-full text-white retro-btn">
                                    Save Billing Changes
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
});

// Notifications & SMTP
const NotificationsSmtpPanel = ({ notifications, setNotifications, setUnsaved }) => {
    const handleChange = (key, value) => {
        setNotifications(prev => ({ ...prev, [key]: value }));
        setUnsaved(true);
    };
    const notificationRules = [
        { key: 'notifySmsAssignment', label: 'Notify caregivers by SMS for new shift assignments', initial: true },
        { key: 'notifyPushApp', label: 'Notify caregivers by push in ClockInCare app', initial: false },
        { key: 'notifySchedulerLate', label: 'Notify schedulers if caregiver is late by more than 15 minutes', initial: false },
        { key: 'notifyFamilyMissed', label: 'Notify family contacts for missed visits', initial: false },
    ];


    const getMockRuleState = (key) => notifications[key] !== undefined ? notifications[key] : (key === 'notifySmsAssignment');


    return (
        <section id="panel-notifications" className="space-y-2">
            <header className="mb-2 border p-2 back-color">
                <div className="text-[16px] font-semibold text-white">Notifications & SMTP</div>
                <div className="text-[12px] text-white">Configure email and SMS notifications for caregivers, staff, and clients.</div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">

                <div className="bg-white border  shadow  space-y-2">
                    <h3 className="text-xs font-semibold text-white uppercase tracking-wide border-b p-2 back-color">NOTIFICATION RULES</h3>

                    <div className="space-y-3 p-2">
                        {notificationRules.map(rule => (
                            <div key={rule.key} className="flex items-start gap-2 text-sm">
                                <input
                                    type="checkbox"
                                    checked={getMockRuleState(rule.key)}
                                    onChange={(e) => handleChange(rule.key, e.target.checked)}
                                    className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-w-full retro-input"
                                />
                                <label className="text-gray-700 cursor-pointer flex-1">{rule.label}</label>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white border  shadow  space-y-2">
                    <h3 className="text-xs font-semibold text-white uppercase tracking-wide border-b back-color p-2">SMTP / EMAIL SENDER</h3>
                    <div className="grid grid-cols-2 gap-2 p-2 text-sm">
                        <div>
                            <label className="block text-xs font-semibold text-balck mb-1">FROM NAME</label>
                            <input
                                type="text"
                                value={notifications.fromName || 'BrightNest Homecare: Notifications'}
                                onChange={(e) => handleChange('fromName', e.target.value)}
                                className="w-full retro-input"
                            />
                        </div>
                        {/* From Email */}
                        <div>
                            <label className="block text-xs font-semibold text-balck mb-1">FROM EMAIL</label>
                            <input
                                type="email"
                                value={notifications.fromEmail || 'noreply@brighthomesmtp.com'}
                                onChange={(e) => handleChange('fromEmail', e.target.value)}
                                className="w-full retro-input"
                            />
                        </div>
                        {/* SMTP Host */}
                        <div>
                            <label className="block text-xs font-semibold text-balck mb-1">SMTP HOST</label>
                            <input
                                type="text"
                                value={notifications.smtpHost || 'smtp.mailtrap.io'}
                                onChange={(e) => handleChange('smtpHost', e.target.value)}
                                className="w-full retro-input"
                            />
                        </div>
                        {/* Port */}
                        <div>
                            <label className="block text-xs font-semibold text-balck mb-1">PORT</label>
                            <input
                                type="number"
                                value={notifications.smtpPort || 587}
                                onChange={(e) => handleChange('smtpPort', Number(e.target.value))}
                                className="w-full retro-input"
                            />
                        </div>
                        {/* Username */}
                        <div>
                            <label className="block text-xs font-semibold text-balck mb-1">USERNAME</label>
                            <input
                                type="text"
                                value={notifications.smtpUser || ''}
                                onChange={(e) => handleChange('smtpUser', e.target.value)}
                                className="w-full retro-input"
                            />
                        </div>
                        {/* Password */}
                        <div>
                            <label className="block text-xs font-semibold text-balck mb-1">PASSWORD</label>
                            <input
                                type="password"
                                defaultValue="********"
                                readOnly
                                className="w-full retro-input border border-gray-300 rounded px-2 py-1.5 bg-gray-50/50"
                            />
                        </div>

                    </div>

                    <p className="text-xs text-balck p-2 border-t border-gray-100">
                        SMTP details are encrypted at rest. Use a dedicated sender for ClockInCare.
                    </p>

                    <div className="flex justify-end p-2">
                        <button
                            onClick={() =>{}}
                            className="retro-btn flex items-center gap-1 px-3 py-1.5 rounded bg-white border border-gray-300 text-sm font-semibold text-white hover:bg-gray-50 transition-colors">
                            <Send size={16} />
                            Test Email
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
};

//Scheduling & Payroll
const SchedulingPayrollPanel = ({ scheduling, setScheduling, setUnsaved }) => {
    const handleChange = (key, value) => {
        setScheduling(prev => ({ ...prev, [key]: value }));
        setUnsaved(true);
    };
    
    const visitLengths = ['30 minutes', '1 hour', '1.5 hours', '2 hours', '3 hours', '4 hours', 'Full day'];
    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const exportFormats = ['Generic CSV', 'QuickBooks Desktop (IIF)', 'ADP Workforce Now (Custom CSV)'];

    return (
        <section id="panel-scheduling" className="space-y-2">
            <header className="mb-2 back-color p-2">
                <div className="text-[16px] font-semibold text-white">Scheduling & Payroll</div>
                <div className="text-[12px] text-white">Configure scheduling defaults, overtime, and payroll integration.</div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">

                {/* 1. SCHEDULING DEFAULTS (Left Column) */}
                <div className="bg-white border shadow space-y-2">
                    <h3 className="text-xs font-semibold text-white uppercase tracking-wide border-b p-2 back-color">SCHEDULING DEFAULTS</h3>
                    <div className="grid grid-cols-2 p-2 gap-2 text-sm">
                        <div>
                            <label className="block text-xs font-semibold text-balck mb-1">DEFAULT VISIT LENGTH</label>
                            <select 
                                value={scheduling.defaultVisitLength || '3 hours'} 
                                onChange={(e) => handleChange('defaultVisitLength', e.target.value)} 
                                className="w-full retro-input bg-white">
                                {visitLengths.map(length => (
                                    <option key={length} value={length}>{length}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-balck mb-1">LATE THRESHOLD (MINUTES)</label>
                            <input 
                                type="number" 
                                min="1" 
                                value={scheduling.lateThresholdMinutes || 15} 
                                onChange={(e) => handleChange('lateThresholdMinutes', Number(e.target.value))} 
                                className="w-full retro-input" 
                            />
                        </div>
                    </div>

                    {/* Checkboxes */}
                    <div className="space-y-2 p-2">
                        {/* Auto-Flag missed visits */}
                        <div className="flex items-start gap-2 text-sm">
                            <input 
                                type="checkbox" 
                                checked={scheduling.autoFlagMissedVisits || true} 
                                onChange={(e) => handleChange('autoFlagMissedVisits', e.target.checked)} 
                                className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-w-full retro-input" 
                            />
                            <label className="text-gray-700 cursor-pointer flex-1">Auto-Flag missed visits when caregiver never clocks in</label>
                        </div>
                        {/* Allow schedulers to override */}
                        <div className="flex items-start gap-2 text-sm">
                            <input 
                                type="checkbox" 
                                checked={scheduling.allowOverrideExceptions || true} 
                                onChange={(e) => handleChange('allowOverrideExceptions', e.target.checked)} 
                                className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-w-full retro-input" 
                            />
                            <label className="text-gray-700 cursor-pointer flex-1">Allow schedulers to override clock-in exceptions</label>
                        </div>
                    </div>
                </div>

                {/* 2. PAYROLL RULES (Right Column) */}
                <div className="bg-white border shadow  space-y-2">
                    <h3 className="text-xs font-semibold text-white uppercase tracking-wide border-b p-2 back-color">PAYROLL RULES</h3>

                    <div className="grid grid-cols-2 gap-2 p-2 text-sm">
                        <div >
                            <label className="block text-xs font-semibold text-balck mb-1">STANDARD WORK WEEK START</label>
                            <select 
                                value={scheduling.workWeekStart || 'Sunday'} 
                                onChange={(e) => handleChange('workWeekStart', e.target.value)} 
                                className="w-full retro-input bg-white">
                                {daysOfWeek.map(day => (
                                    <option key={day} value={day}>{day}</option>
                                ))}
                            </select>
                        </div>
                        {/* Overtime Threshold */}
                        <div className=''>
                            <label className="block text-xs font-semibold text-balck mb-1">OVERTIME THRESHOLD (HRS/WEEK)</label>
                            <input 
                                type="number" 
                                min="1" 
                                value={scheduling.overtimeThresholdHours || 40} 
                                onChange={(e) => handleChange('overtimeThresholdHours', Number(e.target.value))} 
                                className="w-full retro-input" 
                            />
                        </div>
                    </div>

                    {/* Checkbox for Payroll Export */}
                    <div className="space-y-2 p-2">
                        <div className="flex items-start gap-2 text-sm">
                            <input 
                                type="checkbox" 
                                checked={scheduling.exportTimesheets || true} 
                                onChange={(e) => handleChange('exportTimesheets', e.target.checked)} 
                                className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-w-full retro-input" 
                            />
                            <label className="text-gray-700 cursor-pointer flex-1">Export payroll-ready timesheets (CSV) for QuickBooks / ADP</label>
                        </div>
                    </div>

                    {/* Payroll Export Format */}
                    <div className="space-y-1 p-2">
                        <label className="block text-xs font-semibold text-balck mb-1">PAYROLL EXPORT FORMAT</label>
                        <select 
                            value={scheduling.payrollExportFormat || 'Generic CSV'} 
                            onChange={(e) => handleChange('payrollExportFormat', e.target.value)} 
                            className="w-full retro-input bg-white">
                            {exportFormats.map(format => (
                                <option key={format} value={format}>{format}</option>
                            ))}
                        </select>
                    </div>
                </div>

            </div>
        </section>
    );
};

//Security & Access
const SecurityAccessPanel = ({ security, setSecurity, setUnsaved }) => {
    const handleChange = (key, value) => {
        setSecurity(prev => ({ ...prev, [key]: value }));
        setUnsaved(true);
    };

    const roles = [
        { role: 'Super Admin', permissions: 'Full access to all settings, billing, caregivers, clients, and data exports.' },
        { role: 'Scheduler', permissions: 'Manage visits, caregivers, timekeeping, schedule-related alerts.' },
        { role: 'Clinical Lead', permissions: 'Manage clinical notes, care plans, and compliance documents.' },
        { role: 'Payroll / Billing', permissions: 'View timesheets, generate payroll exports, view billing data.' },
    ];

    return (
        <section id="panel-security" className="space-y-2">
            <header className="mb-2 p-2 back-color border">
                <div className="text-[16px] text-white font-semibold white">Security & Access</div>
                <div className="text-[12px] text-white">Control admin access, password policies, and session settings.</div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">

                {/* 1. PASSWORD & SESSION (Left Column) */}
                <div className="bg-white border shadow  space-y-2">
                    <h3 className="text-xs font-semibold text-white p-2 back-color uppercase tracking-wide border-b pb-2">PASSWORD & SESSION</h3>
                    <div className="grid grid-cols-2 gap-2 p-2 text-sm">
                        <div>
                            <label className="block text-xs font-semibold text-gray-w-full retro-input mb-1">MINIMUM PASSWORD LENGTH</label>
                            <input 
                                type="number" 
                                min="6" 
                                value={security.minPasswordLength || 10} 
                                onChange={(e) => handleChange('minPasswordLength', Number(e.target.value))} 
                                className="w-full retro-input" 
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-gray-w-full retro-input mb-1">SESSION TIMEOUT (MINUTES)</label>
                            <input 
                                type="number" 
                                min="10" 
                                value={security.sessionTimeoutMinutes || 30} 
                                onChange={(e) => handleChange('sessionTimeoutMinutes', Number(e.target.value))} 
                                className="w-full retro-input" 
                            />
                        </div>
                    </div>

                    {/* Checkboxes */}
                    <div className="space-y-3 p-2">
                        {/* Require 2FA */}
                        <div className="flex items-start gap-2 text-sm">
                            <input 
                                type="checkbox" 
                                checked={security.require2FA || true} 
                                onChange={(e) => handleChange('require2FA', e.target.checked)} 
                                className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-w-full retro-input" 
                            />
                            <label className="text-gray-700 cursor-pointer flex-1">Require 2FA for all admin users</label>
                        </div>
                        {/* Lock account on failure */}
                        <div className="flex items-start gap-2 text-sm">
                            <input 
                                type="checkbox" 
                                checked={security.lockAccountOnFailure || false} 
                                onChange={(e) => handleChange('lockAccountOnFailure', e.target.checked)} 
                                className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-w-full retro-input" 
                            />
                            <label className="text-gray-700 cursor-pointer flex-1">Lock account after 5 failed login attempts</label>
                        </div>
                    </div>
                </div>

                {/* 2. ROLE OVERVIEW (Right Column) */}
                <div className="bg-white border shadow space-y-2">
                    <h3 className="text-xs font-semibold text-white back-color uppercase tracking-wide p-2 border-b">ROLE OVERVIEW (READ-ONLY)</h3>

                    {/* Roles Table */}
                    <div className="overflow-x-auto text-sm p-2">
                        <table className="min-w-full divide-y divide-gray-300 border">
                            <thead className='back-color text-white'>
                                <tr className="text-left text-xs font-medium w-full uppercase tracking-wider">
                                    <th className="p-2 pr-3">Role</th>
                                    <th className="p-2">Key Permissions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {roles.map((role, index) => (
                                    <tr key={index} className="even:bg-gray-100 odd:bg-white">
                                        <td className="p-2 pr-3 font-semibold text-gray-800">{role.role}</td>
                                        <td className="p-2 text-gray-600">{role.permissions}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </section>
    );
};
// 3.6 Agencies & Workspaces
const AgenciesPanel = ({ agencies, setAgencies, setUnsaved }) => {
    const [selectedAgencyId, setSelectedAgencyId] = useState(null);
    const selectedAgency = agencies.find(a => a.id === selectedAgencyId);

    const handleChecklistChange = (key) => {
        if (!selectedAgency) return;
        const newAgencies = agencies.map(agency => {
            if (agency.id === selectedAgency.id) {
                const newChecklist = agency.setupChecklist.map(item =>
                    item.key === key ? { ...item, done: !item.done } : item
                );
                return { ...agency, setupChecklist: newChecklist };
            }
            return agency;
        });

        setAgencies(newAgencies);
        setUnsaved(true);
    };

    const handleAgencyUpdate = (key, value) => {
        if (!selectedAgency) return;
        const newAgencies = agencies.map(agency =>
            agency.id === selectedAgency.id ? { ...agency, [key]: value } : agency
        );
        setAgencies(newAgencies);
        setUnsaved(true);
    };

    const handleMarkActive = () => {
        if (!selectedAgency) return;
        const newAgencies = agencies.map(a =>
            a.id === selectedAgency.id ? { ...a, status: 'active' } : a
        );
        setAgencies(newAgencies);
        setUnsaved(true);
        setSelectedAgencyId(null);
    };

    const setupStatus = selectedAgency ? selectedAgency.setupChecklist.filter(i => i.done).length : 0;
    const setupTotal = selectedAgency ? selectedAgency.setupChecklist.length : 0;
    const isSetupComplete = selectedAgency && setupStatus === setupTotal;
    const isSetupDimmed = selectedAgency && selectedAgency.status === 'active' && setupTotal > 0;

    return (
        <section id="panel-agencies" className="space-y-2">
            <header>
                <div className="text-xl font-semibold text-black">Agencies & Workspaces</div>
                <div className="text-[12px] text-black">Manage all agency instances under your organization.</div>
            </header>
            <div className=" border shadow overflow-hidden">
                <table className="min-w-full text-left text-[12px] text-black">
                    <thead className=" uppercase text-xs text-black tracking-wider">
                        <tr>
                            <th className="px-4 py-2">Agency Name</th><th className="px-4 py-2">ID / Domain</th><th className="px-4 py-2">Region</th>
                            <th className="px-4 py-2">Status</th><th className="px-4 py-2 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {agencies.map((agency) => (
                            <tr key={agency.id} className="border-t hover:">
                                <td className="px-4 py-2 font-medium text-black">{agency.name}</td>
                                <td className="px-4 py-2 font-mono text-xs">{agency.id} · {agency.domain}</td>
                                <td className="px-4 py-2 text-xs">{agency.region}</td>
                                <td className="px-4 py-2"><StatusTag status={agency.status} /></td>
                                <td className="px-4 py-2 text-right">
                                    <button onClick={() => setSelectedAgencyId(agency.id)} className="px-2 py-1 text-xs rounded border  hover:bg-gray-100">
                                        {agency.status === 'active' ? 'Open Workspace' : 'Complete Setup'}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {selectedAgency && (
                <div className="border  p-2  shadow-xl space-y-2">
                    <div className="flex justify-between items-start">
                        <h2 className="text-lg font-bold text-black">{selectedAgency.name}</h2>
                        <button onClick={() => setSelectedAgencyId(null)} className="text-black hover:text-black text-2xl leading-none">&times;</button>
                    </div>
                    <div className="flex items-center space-x-3">
                        <StatusTag status={selectedAgency.status} className="text-[11px]" />
                        <div className="text-[12px] text-black">ID: <span className="font-mono">{selectedAgency.id}</span> | Region: {selectedAgency.region}</div>
                    </div>
                    <div className="grid grid-cols-4 gap-2 text-[12px] text-black border-b pb-4">
                        <div><div className="text-xs uppercase font-semibold text-gray-400">Caregivers</div>{selectedAgency.caregivers}</div>
                        <div><div className="text-xs uppercase font-semibold text-gray-400">Clients</div>{selectedAgency.clients}</div>
                        <div><div className="text-xs uppercase font-semibold text-gray-400">Workspaces</div>{selectedAgency.workspaces}</div>
                        <div><div className="text-xs uppercase font-semibold text-gray-400">URL</div><a href={selectedAgency.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-xs">{selectedAgency.domain}</a></div>
                    </div>
                    <div className={`border  px-2 py-2 space-y-2 ${isSetupDimmed ? 'opacity-70 pointer-events-none' : ''}`}>
                        <div className="flex items-center justify-between">
                            <div className="text-xs text-black uppercase font-semibold">Setup Checklist</div>
                            <span className="text-xs text-black">{setupStatus} of {setupTotal} steps completed</span>
                        </div>
                        <div className="space-y-1.5 text-[12px]">
                            {selectedAgency.setupChecklist.map(item => (
                                <label key={item.key} className="flex items-center gap-2">
                                    <input type="checkbox" checked={item.done} onChange={() => handleChecklistChange(item.key)} className="rounded border-gray-300" />
                                    <span>{item.label}</span>
                                </label>
                            ))}
                        </div>
                        {selectedAgency.status === 'pending' && isSetupComplete && (
                            <button onClick={handleMarkActive} className="mt-2 px-2.5 py-1.5 rounded border border-emerald-600 bg-emerald-600 text-white text-[12px] font-semibold hover:bg-emerald-700">
                                Mark Setup Complete & Activate
                            </button>
                        )}
                    </div>
                    <div className="border  px-2 py-2 space-y-2">
                        <div className="text-xs text-black uppercase font-semibold">Cross-Agency Access</div>
                        <label className="flex items-center gap-2 text-[12px]">
                            <input type="checkbox" checked={selectedAgency.allowCrossLogin} onChange={(e) => handleAgencyUpdate('allowCrossLogin', e.target.checked)} className="rounded border-gray-300" />
                            <span>Allow super admins to log in directly to this agency.</span>
                        </label>
                        <label className="flex items-center gap-2 text-[12px]">
                            <input type="checkbox" checked={selectedAgency.shareCaregivers} onChange={(e) => handleAgencyUpdate('shareCaregivers', e.target.checked)} className="rounded border-gray-300" />
                            <span>Allow caregivers to be scheduled across this and other agencies.</span>
                        </label>
                    </div>
                </div>
            )}
        </section>
    );
};

// Caregiver App & Integrations 
const CaregiverAppPanel = ({ integrations, caregiverApp, setCaregiverApp, setUnsaved, setActivePanel }) => {

    const handleAppToggle = (key) => {
        setCaregiverApp(prev => ({ ...prev, [key]: !prev[key] }));
        setUnsaved(true);
    };

    const getAlertsStatus = useCallback(() => {
        if (integrations.alerts.isEnabled && integrations.alerts.webhookUrl.trim()) {
            return "Active";
        } else if (integrations.alerts.webhookUrl.trim()) {
            return "Configured (Disabled)";
        } else {
            return "Not Configured";
        }
    }, [integrations.alerts]);

    return (
        <section id="panel-caregiverApp" className="space-y-2">
            <header className="p-2 border back-color">
                <div className="text-[16px] font-semibold text-white">Caregiver App & Integrations</div>
                <div className="text-[12px] text-white">Configure ClockInCare mobile app behavior and view integration summary.</div>
            </header>

            <div className="grid gap-2 lg:grid-cols-2">
                <div className=" border shadow  space-y-2">
                    <h3 className="text-xs font-semibold text-white uppercase tracking-wide p-2 back-color">Caregiver App Behavior</h3>
                    <div className="space-y-2 text-[12px] p-2">
                        <label className="flex items-center gap-2">
                            <input type="checkbox" checked={caregiverApp.requireGPS} onChange={() => handleAppToggle('requireGPS')} className="rounded border-gray-300" />
                            <span>Require GPS on clock-in / clock-out</span>
                        </label>
                        <label className="flex items-center gap-2">
                            <input type="checkbox" checked={caregiverApp.viewAddressAfterStart} onChange={() => handleAppToggle('viewAddressAfterStart')} className="rounded border-gray-300" />
                            <span>Allow caregivers to view client address only after shift starts</span>
                        </label>
                        <label className="flex items-center gap-2">
                            <input type="checkbox" checked={caregiverApp.showUpcomingWeek} onChange={() => handleAppToggle('showUpcomingWeek')} className="rounded border-gray-300" />
                            <span>Show upcoming week schedule in app</span>
                        </label>
                    </div>
                </div>

                <div className=" border shadow space-y-2">
                    <h3 className="text-xs font-semibold text-white uppercase tracking-wide p-2 back-color">Integrations Summary</h3>
                    <div className="space-y-2 text-[12px] p-2">
                        <div className="flex items-center justify-between border-b pb-2">
                            <div>
                                <div className="flex items-center gap-2"><div className="font-semibold text-black">Google Calendar</div><StatusTag status={integrations.googleCalendar.isConnected ? "Connected" : "Not Connected"} className="text-[9px]" /></div>
                                <div className="text-xs text-black">Read-only schedule push.</div>
                            </div>
                            <button onClick={() => setActivePanel('integrations')} className="text-[12px] retro-btn">Configure</button>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="flex items-center gap-2">
                                    <div className="font-semibold text-black">Slack / Teams Alerts</div>
                                    <StatusTag status={getAlertsStatus()} className="text-[9px]" />
                                </div>
                                <div className="text-xs text-black">Missed visit & critical event alerts.</div>
                            </div>
                            <button onClick={() => setActivePanel('integrations')} className="text-[12px] retro-btn">Configure</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

// Integrations (Detailed)
const IntegrationsPanel = ({ integrations, setIntegrations, setUnsaved }) => {
    const handleGCConnect = () => {
        setIntegrations(prev => ({ ...prev, googleCalendar: { ...prev.googleCalendar, isConnected: true, account: 'admin@brightnest-homecare.com', lastSync: 'Synced just now (demo)' } }));
        setUnsaved(true);
        alert("Google Calendar connected (demo).");
    };

    const handleGCDisconnect = () => {
        setIntegrations(prev => ({ ...prev, googleCalendar: { ...prev.googleCalendar, isConnected: false, account: '', lastSync: 'Not yet synced' } }));
        setUnsaved(true);
        alert("Google Calendar disconnected (demo).");
    };

    const handleGCAudienceChange = (e) => {
        setIntegrations(prev => ({ ...prev, googleCalendar: { ...prev.googleCalendar, audience: e.target.value } }));
        setUnsaved(true);
    };

    const handleAlertsChange = (key, value) => {
        setIntegrations(prev => ({ ...prev, alerts: { ...prev.alerts, [key]: value } }));
        setUnsaved(true);
    };

    const handleAlertsTest = () => {
        if (!integrations.alerts.webhookUrl.trim()) {
            alert("Please enter a webhook URL first.");
            return;
        }
        alert("Test alert sent (demo only).");
    };

    const getAlertsStatus = useCallback(() => {
        if (integrations.alerts.isEnabled && integrations.alerts.webhookUrl.trim()) {
            return "Active";
        } else if (integrations.alerts.webhookUrl.trim()) {
            return "Configured (Disabled)";
        } else {
            return "Not Configured";
        }
    }, [integrations.alerts]);

    const isWebhookConfigured = integrations.alerts.webhookUrl.trim().length > 0;

    return (
        <section id="panel-integrations" className="space-y-2 border">
            <header className='p-2 back-color'>
                <div className="text-[16px] font-semibold text-white">Integrations</div>
                <div className="text-[12px] text-white">Connect ClockInCare with tools you already use for scheduling and alerts.</div>
            </header>

            <div className="grid gap-2 lg:grid-cols-2 p-2">
                <div className=" border shadow space-y-2">
                    <div className="flex items-center back-color justify-between p-2 gap-2">
                        <div><h3 className="text-xs font-semibold text-white uppercase tracking-wide">Google Calendar</h3><p className="mt-1 text-[12px] text-white">Push visit schedule to a read-only calendar.</p></div>
                        <StatusTag status={integrations.googleCalendar.isConnected ? "Connected" : "Not Connected"} className="text-[11px]" />
                    </div>

                    <div className="border m-2  p-2 py-2 space-y-2 text-[12px]">
                        <div className="grid gap-2 md:grid-cols-2">
                            <div><div className="text-xs text-black uppercase font-semibold">Connected Account</div><div className="mt-0.5 text-black">{integrations.googleCalendar.account || '—'}</div></div>
                            <div><div className="text-xs text-black uppercase font-semibold">Last Sync</div><div className="mt-0.5 text-black">{integrations.googleCalendar.lastSync}</div></div>
                        </div>
                        <label className="block text-xs text-black uppercase font-semibold mb-1 pt-1">Audience</label>
                        <select value={integrations.googleCalendar.audience} onChange={handleGCAudienceChange} className="w-full retro-input text-[12px] ">
                            <option value="management-only">Management users only</option>
                            <option value="office-and-management">Office & management users</option>
                        </select>
                    </div>

                    <div className="flex p-2 flex-wrap items-center justify-between gap-2 text-[12px]">
                        <div className="flex items-center gap-2">
                            <button onClick={integrations.googleCalendar.isConnected ? handleGCDisconnect : handleGCConnect}
                                className={`px-2 py-1.5 rounded border font-semibold text-xs ${integrations.googleCalendar.isConnected ? 'border-gray-300  text-black hover:' : 'border-blue-600 bg-blue-600 text-white hover:bg-blue-700'} retro-btn`}>
                                {integrations.googleCalendar.isConnected ? 'Disconnect' : 'Connect Google'}
                            </button>
                        </div>
                    </div>
                </div>

                <div className=" border shadow space-y-2">
                    <div className="flex p-2 items-center back-color justify-between gap-2">
                        <div><h3 className="text-xs font-semibold text-white uppercase tracking-wide">Slack / Teams Alerts</h3><p className="mt-1 text-[12px] text-white">Send alerts via webhook.</p></div>
                        <StatusTag status={getAlertsStatus()} className="text-[11px]" />
                    </div>

                    <div className="space-y-2 text-[12px] p-2">
                        <div className="grid gap-2 md:grid-cols-2">
                            <div>
                                <label className="block text-xs text-black uppercase font-semibold mb-1">Provider</label>
                                <select value={integrations.alerts.provider} onChange={(e) => handleAlertsChange('provider', e.target.value)} className="w-full retro-input text-[12px] ">
                                    <option value="slack">Slack</option><option value="teams">Microsoft Teams</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs text-black uppercase font-semibold mb-1">Alert Scope</label>
                                <select value={integrations.alerts.scope} onChange={(e) => handleAlertsChange('scope', e.target.value)} className="w-full retro-input text-[12px] ">
                                    <option value="missed-only">Missed visits only</option><option value="all-critical">All critical alerts</option>
                                </select>
                            </div>
                        </div>

                        <label className="flex items-center gap-2 pt-1">
                            <input type="checkbox" checked={integrations.alerts.isEnabled} onChange={(e) => handleAlertsChange('isEnabled', e.target.checked)} className="rounded border-gray-300" />
                            <span>Enable real-time alerts to messaging channel.</span>
                        </label>

                        {isWebhookConfigured && (
                            <div className="mt-2 border   px-2 py-2 space-y-2">
                                <div className="grid gap-2 md:grid-cols-2">
                                    <div><label className="block text-xs font-semibold text-black mb-1">Channel</label><input type="text" value={integrations.alerts.channel} onChange={(e) => handleAlertsChange('channel', e.target.value)} className="w-full retro-input text-[12px]" placeholder="#care-alerts" /></div>
                                    <div><label className="block text-xs font-semibold text-black mb-1">Webhook URL</label><input type="text" value={integrations.alerts.webhookUrl} onChange={(e) => handleAlertsChange('webhookUrl', e.target.value)} className="w-full retro-input text-[12px]" placeholder="https://hooks.slack.com/services/..." /></div>
                                </div>
                                <div className="flex flex-wrap items-center justify-end text-xs pt-1">
                                    <button onClick={handleAlertsTest} className="px-2 py-1.5 rounded border border-gray-300  text-black hover: font-semibold">Send Test Alert</button>
                                </div>
                            </div>
                        )}
                        <button onClick={() => handleAlertsChange('webhookUrl', isWebhookConfigured ? '' : 'https://dummy.webhook.url')} className={`px-2 py-1.5 rounded border border-gray-300  text-black hover: font-semibold text-xs ${isWebhookConfigured ? '' : 'hidden'}`}>
                            {isWebhookConfigured ? 'Hide Webhook Config' : 'Configure Webhook'}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

// Audit & System Logs
const AuditPanel = () => {
    
    const retentionOptions = ['1 year', '3 years', '7 years'];
    const exportFormats = ['CSV', 'JSON', 'PDF (summary)'];

    const recentChanges = [
        { 
            timestamp: '12/02/2025 08:42 AM', 
            user: 'Jane Smith', 
            role: 'Super Admin', 
            action: 'updated SMTP settings.' 
        },
        { 
            timestamp: '12/01/2025 04:10 PM', 
            user: 'Scheduler Team', 
            role: 'Scheduler', 
            action: 'changed late threshold from 10 to 15 mins.' 
        },
        { 
            timestamp: '11/28/2025 11:05 AM', 
            user: 'Clinical Lead', 
            role: 'Clinical Lead', 
            action: 'updated audit retention to 3 years.' 
        },
        { 
            timestamp: '11/25/2025 09:30 AM', 
            user: 'Jane Smith', 
            role: 'Super Admin', 
            action: 'added new agency workspace BRIGHT-TX.' 
        },
    ];

    const handleExport = () => {
        
    };

    return (
        <section id="panel-audit" className="space-y-4">
            <header className="mb-2 border p-2 back-color">
                <div className="text-[16px] font-semibold text-white">Audit & System Logs</div>
                <div className="text-[12px] text-white">High-level audit settings and quick review of recent configuration changes.</div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
                <div className="bg-white border shadow space-y-2">
                    <h3 className="text-xs font-semibold text-white uppercase tracking-wide border-b back-color p-2">AUDIT RETENTION</h3>

                    <div className="grid gap-4 md:grid-cols-2 text-sm p-2">
                        <div>
                            <label className="block text-xs font-semibold text-gray-500 mb-1">AUDIT LOG RETENTION</label>
                            <select 
                                defaultValue="3 years" 
                                className="w-full retro-input">
                                {retentionOptions.map(option => (
                                    <option key={option} value={option}>{option}</option>
                                ))}
                            </select>
                        </div>
                        {/* Export Format Dropdown */}
                        <div>
                            <label className="block text-xs font-semibold text-gray-500 mb-1">EXPORT FORMAT</label>
                            <select 
                                defaultValue="CSV" 
                                className="w-full retro-input">
                                {exportFormats.map(option => (
                                    <option key={option} value={option}>{option}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                    
                    <button 
                        type="button" 
                        onClick={handleExport}
                        className="px-3 py-1.5 rounded mx-2 bg-white border border-gray-300 text-sm font-semibold text-white hover:bg-gray-50 transition-colors retro-btn">
                        Export Audit Log (last 30 Days)
                    </button>
                </div>

                {/* 2. RECENT CONFIGURATION CHANGES */}
                <div className="bg-white border shadow space-y-2">
                    <h3 className="text-xs font-semibold text-white uppercase tracking-wide border-b back-color p-2">RECENT CONFIGURATION CHANGES</h3>
                    
                    <ul className="space-y-2 text-sm p-2">
                        {recentChanges.map((change, index) => (
                            <li key={index} className="text-black">
                                <span className="text-xs text-black mr-2">{change.timestamp}</span> 
                                <span className="font-semibold text-black">{change.user} </span>
                                <span className="text-blue-600 font-medium">({change.role}) </span> 
                                <span className="text-black">{change.action}</span>
                            </li>
                        ))}
                    </ul>
                    
                    <p className="text-xs text-gray-500 border-t p-2 border-gray-100 pt-3">
                        For full details, use the dedicated Audit Log export or advanced report.
                    </p>
                </div>

            </div>
        </section>
    );
};

//CONTAINER COMPONENT

const SettingsPage = () => {
    const [activePanel, setActivePanel] = useState('organization');
    const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const [organization, setOrganization] = useState(initialOrganization);
    const [notifications, setNotifications] = useState(initialNotifications);
    const [scheduling, setScheduling] = useState(initialScheduling);
    const [security, setSecurity] = useState(initialSecurity);
    const [agencies, setAgencies] = useState(initialAgencies);
    const [integrations, setIntegrations] = useState(initialIntegrations);
    const [caregiverApp, setCaregiverApp] = useState(initialCaregiverApp);

    useEffect(() => {
        setActivePanel('organization');
    }, []);

    const setUnsaved = useCallback((isUnsaved) => {
        setHasUnsavedChanges(isUnsaved);
    }, []);

    const handleNavigationClick = (panelName) => {
        setActivePanel(panelName);
        setIsSidebarOpen(false);
    };

    const handleSaveAll = () => {
        console.log('ORGANIZATION SETTINGS REQUEST', JSON.stringify(organization, null, 4));
        console.log('NOTIFICTION SETTINGS REQUEST', JSON.stringify(notifications, null, 4));
        console.log('SCHEDULING SETTINGS REQUEST', JSON.stringify(scheduling, null, 4));
        console.log('SECURITY SETTINGS REQUEST', JSON.stringify(security, null, 4));
        console.log('INTERGRATION SETTINGS REQUEST', JSON.stringify(integrations, null, 4));
        console.log('CAREGIVER APP SETTINGS REQUEST', JSON.stringify(caregiverApp, null, 4));
        setHasUnsavedChanges(false);
    };

    const handleDiscardChanges = () => {
        setOrganization(initialOrganization);
        setNotifications(initialNotifications);
        setScheduling(initialScheduling);
        setSecurity(initialSecurity);
        setAgencies(initialAgencies);
        setIntegrations(initialIntegrations);
        setCaregiverApp(initialCaregiverApp);

        setHasUnsavedChanges(false);
    };

    const renderPanel = () => {
        switch (activePanel) {
            case 'organization':
                return <OrganizationProfilePanel organization={organization} setOrganization={setOrganization} setUnsaved={setUnsaved} />;
            case 'agencies':
                return <AgenciesPanel agencies={agencies} setAgencies={setAgencies} setUnsaved={setUnsaved} />;
            case 'billing':
                return <BillingPanel setUnsaved={setUnsaved} />;
            case 'notifications':
                return <NotificationsSmtpPanel notifications={notifications} setNotifications={setNotifications} setUnsaved={setUnsaved} />;
            case 'scheduling':
                return <SchedulingPayrollPanel scheduling={scheduling} setScheduling={setScheduling} setUnsaved={setUnsaved} />;
            case 'security':
                return <SecurityAccessPanel security={security} setSecurity={setSecurity} setUnsaved={setUnsaved} />;
            case 'caregiverApp':
                return <CaregiverAppPanel integrations={integrations} setCaregiverApp={setCaregiverApp} caregiverApp={caregiverApp} setUnsaved={setUnsaved} setActivePanel={setActivePanel} />;
            case 'integrations':
                return <IntegrationsPanel integrations={integrations} setIntegrations={setIntegrations} setUnsaved={setUnsaved} />;
            case 'audit':
                return <AuditPanel />;
            default:
                return <div className="p-2 text-center text-gray-800">Select a settings category from the menu.</div>;
        }
    };


    const navItemClass = (panelName) => `flex items-center gap-2 p-2 text-[14px]  cursor-pointer transition-all duration-150 ${activePanel === panelName ? 'back-color text-white font-semibold shadow-md' : 'text-gray-700 hover:bg-gray-100'}`;


    const navItems = [
        { id: 'organization', label: 'Organization Profile', icon: Building2 },
        { id: 'billing', label: 'Billing & Plans', icon: CreditCard },
        { id: 'notifications', label: 'Notifications & SMTP', icon: Mail },
        { id: 'scheduling', label: 'Scheduling & Payroll', icon: CalendarClock },
        { id: 'security', label: 'Security & Access', icon: Shield },
        { id: 'caregiverApp', label: 'Caregiver App & Integrations', icon: Smartphone },
        { id: 'audit', label: 'Audit & System Logs', icon: ScrollText },
    ];

    return (
        <div className="">
            <div className={`flex flex-col lg:flex-row mx-auto `}>

                <div className="p-4 bg-white border-b lg:hidden flex justify-between items-center sticky top-0 z-40">
                    <h1 className="text-lg font-bold text-gray-800 flex items-center gap-2"><Settings size={20} /> Admin Settings</h1>
                    <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="retro-btn">
                        {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* --- Sidebar Navigation (Desktop and Mobile Overlay) --- */}
                <aside className={`w-64 bg-white border m-1 lg:block ${isSidebarOpen ? 'fixed inset-0 z-50 overflow-y-auto' : 'hidden'} lg:relative`}>
                    <div className="flex justify-between items-center mb-6 lg:hidden">
                        <h2 className="text-lg font-bold text-gray-800">Settings Menu</h2>
                        <button onClick={() => setIsSidebarOpen(false)} className="p-2 rounded-md text-gray-800 hover:bg-gray-100">
                            <X size={20} />
                        </button>
                    </div>

                    <nav className="text-[12px] ">
                        {navItems.map(item => {
                            const IconComponent = item.icon;
                            return (
                                <div
                                    key={item.id}
                                    onClick={() => handleNavigationClick(item.id)}
                                    className={navItemClass(item.id)}>
                                    <IconComponent size={20} />
                                    <span>{item.label}</span>
                                </div>
                            );
                        })}
                    </nav>
                </aside>

                {/* --- Content Area --- */}
                <main className="flex-1 min-h-[80vh] p-2 border m-1">
                    
                    {hasUnsavedChanges && (
                        <div className="border background-color mb-2 p-2 flex justify-between items-center space-x-4">
                            <p className="text-[14px] text-black">You have unsaved changes. Please save or discard.</p>
                            <div className="space-x-2">
                                <button onClick={handleDiscardChanges} className="retro-btn text-xs text-white">Discard</button>
                                <button onClick={handleSaveAll} className="retro-btn text-xs text-white">Save All Settings</button>
                            </div>
                        </div>
                    )}

                    {renderPanel()}
                </main>
            </div>

            {/* Overlay for mobile view when sidebar is open */}
            {isSidebarOpen && <div className="fixed inset-0 bg-black opacity-30 z-40 lg:hidden" onClick={() => setIsSidebarOpen(false)}></div>}
        </div>
    );
};

export default SettingsPage;