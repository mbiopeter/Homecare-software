import React, { useState, useEffect, useRef } from "react";
import {RetroModal} from "../../../../components/RetroModal"

export default function Billing() {
    const [primaryPayer, setPrimaryPayer] = useState({
        payer: "Medicare",
        plan: "Plan G",
        memberId: "MCR-4421-993A",
        responsible: "Mary Johnson",
        totalAuthorized: 240,
        used: 72.5,
        remaining: 167.5
    });

    const [privatePay, setPrivatePay] = useState({
        rate: 34.0,
        frequency: "Bi-weekly",
        balance: 142.5,
        responsible: "Mary Johnson"
    });

    const [authorizations, setAuthorizations] = useState([
        { id: 1, payer: "Medicare · Plan G", authNumber: "AUTH-2025-1187", startDate: "2025-11-01", endDate: "2026-01-31", authorized: 240.0, used: 72.5, remaining: 167.5, rate: "", status: "Active", notes: "" },
        { id: 2, payer: "United HealthCare", authNumber: "AUTH-2025-2201", startDate: "2025-11-01", endDate: "2026-01-31", authorized: 60.0, used: 18.0, remaining: 42.0, rate: "", status: "Active", notes: "" }
    ]);

    const [payers, setPayers] = useState([
        { id: 1, name: "Medicare", plan: "Plan G", type: "Medicare", memberId: "MCR-4421-993A", isPrimary: true, notes: "Primary payer." },
        { id: 2, name: "United HealthCare", plan: "Supplemental", type: "Private Insurance", memberId: "UHC-9987-441B", isPrimary: false, notes: "Secondary, covers co-pays." }
    ]);

    const [statements, setStatements] = useState([
        { id: 1, period: "10/15/2025 – 10/31/2025", amount: 142.50, due: "2025-12-13", status: "Open", sent: "2025-11-29", notes: "" },
        { id: 2, period: "10/01/2025 – 10/14/2025", amount: 98.00, due: "2025-11-01", status: "Paid", sent: "2025-10-20", notes: "" }
    ]);

    const [billingActivity] = useState([
        "Last updated by Jane Smith on 12/02/2025 · 14:32",
        "11/29/2025 – Statement STMT-1 generated. (Jane Smith)"
    ]);

    // --- Modal Logic ---
    const [modal, setModal] = useState({ type: null, data: null });
    
    // We use a ref to store the current state of the form inside the modal
    // This allows the "Save" button (which is in the parent RetroModal) to access child form data
    const tempFormState = useRef(null);

    const openModal = (type, data = null) => {
        setModal({ type, data });
        tempFormState.current = data; // Initialize temp state
    };

    const closeModal = () => {
        setModal({ type: null, data: null });
        tempFormState.current = null;
    };

    const handleSave = () => {
        const newData = tempFormState.current;
        if (!newData) {
            closeModal();
            return;
        }

        if (modal.type === 'auth') {
            setAuthorizations(prev => {
                if (modal.data && modal.data.id) {
                    return prev.map(item => item.id === newData.id ? newData : item);
                }
                return [...prev, { ...newData, id: Date.now() }];
            });
        } 
        else if (modal.type === 'payer') {
            setPayers(prev => {
                if (modal.data && modal.data.id) {
                    return prev.map(item => item.id === newData.id ? newData : item);
                }
                return [...prev, { ...newData, id: Date.now() }];
            });
        }
        else if (modal.type === 'statement') {
            setStatements(prev => {
                if (modal.data && modal.data.id) {
                    return prev.map(item => item.id === newData.id ? newData : item);
                }
                return [...prev, { ...newData, id: Date.now() }];
            });
        }
        else if (modal.type === 'privatepay') {
            setPrivatePay(newData);
        }

        closeModal();
    };

    const handleSetPrimary = (idToSetPrimary) => {
        setPayers(prevPayers =>
            prevPayers.map(payer => ({
                ...payer,
                isPrimary: payer.id === idToSetPrimary
            }))
        );
    };

    useEffect(() => {
        const newPrimary = payers.find(p => p.isPrimary);
        if (newPrimary) {
            setPrimaryPayer(prevSummary => ({
                ...prevSummary,
                payer: newPrimary.name,
                plan: newPrimary.plan,
                memberId: newPrimary.memberId,

            }));
        }
    }, [payers]);

    return (
        <main className="flex-1 overflow-y-auto bg-gray-50 text-xs font-sans text-black">
            <div className="grid grid-cols-2 gap-2">
                    {/* Primary Payer Summary */}
                    <Section title="Primary Payer Summary" action={<ActionBtn onClick={() => openModal('payer', payers.find(p => p.isPrimary))}>Manage Payers</ActionBtn>}>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <InfoField label="Payer" value={primaryPayer.payer} />
                            <InfoField label="Plan" value={primaryPayer.plan} />
                            <InfoField label="Member ID" value={primaryPayer.memberId} />
                            <InfoField label="Responsible Party" value={primaryPayer.responsible} />
                            <InfoField label="Total Authorized (Hrs)" value={primaryPayer.totalAuthorized.toFixed(1)} />
                            <InfoField label="Used (Hrs)" value={primaryPayer.used.toFixed(1)} />
                            <InfoField label="Remaining (Hrs)" value={primaryPayer.remaining.toFixed(1)} sub="Est. 9.3 weeks at current usage" />
                        </div>
                    </Section>

                    {/* Authorizations */}
                    <Section title="Authorizations" action={<PrimaryBtn onClick={() => openModal('auth')}>+ Add Authorization</PrimaryBtn>}>
                        <div className="overflow-x-auto border ">
                            <table className="w-full text-left">
                                <thead className="text-black font-semibold border-b border-slate-400">
                                    <tr>
                                        {["Payer", "Auth #", "Period", "Authorized", "Used", "Remaining", "Rate", "Status", ""].map(h => (
                                            <th key={h} className="px-2 py-1 text-[12px] text-nowrap whitespace-nowrap">{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200 ">
                                    {authorizations.map(auth => (
                                        <tr key={auth.id} className="hover:bg-gray-50">
                                            <td className="px-2 py-1 text-[12px] text-nowrap font-medium text-gray-800">{auth.payer}</td>
                                            <td className="px-2 py-1 text-[12px] text-nowrap">{auth.authNumber}</td>
                                            <td className="px-2 py-1 text-[12px] text-nowrap whitespace-nowrap">{auth.startDate} – {auth.endDate}</td>
                                            <td className="px-2 py-1 text-[12px] text-nowrap">{Number(auth.authorized).toFixed(1)}</td>
                                            <td className="px-2 py-1 text-[12px] text-nowrap">{Number(auth.used).toFixed(1)}</td>
                                            <td className="px-2 py-1 text-[12px] text-nowrap">{Number(auth.remaining).toFixed(1)}</td>
                                            <td className="px-2 py-1 text-[12px] text-nowrap">{auth.rate || "—"}</td>
                                            <td className="px-2 py-1 text-[12px] text-nowrap"><Badge status={auth.status} /></td>
                                            <td className="px-2 py-1 text-[12px] text-nowrap text-right space-x-2">
                                                <ActionSmallBtn onClick={() => openModal('auth', auth)}>Edit</ActionSmallBtn>
                                                <ActionSmallBtn danger>Delete</ActionSmallBtn>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Section>

                    {/* Payers */}
                    <Section title="Payers" action={<ActionBtn onClick={() => openModal('payer')}>+ Add Payer</ActionBtn>}>
                        <div className="space-y-3">
                            {payers.map(payer => (
                                <div key={payer.id} className="border p-2 flex justify-between items-start">
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="font-bold text-sm text-black">{payer.name}</span>
                                            <span className="text-black text-xs">· {payer.plan}</span>
                                            {payer.isPrimary && <span className="text-[12px] bg-green-50 text-green-600 px-1.5 py-0.5 rounded border border-green-200 font-bold uppercase">Primary</span>}
                                        </div>
                                        <div className="text-xs text-black">Member ID: {payer.memberId}</div>
                                        <div className="text-xs text-black mt-1">{payer.notes}</div>
                                    </div>
                                    <div className="flex gap-2">
                                        <ActionSmallBtn onClick={() => openModal('payer', payer)}>Edit</ActionSmallBtn>

                                        {!payer.isPrimary && (
                                            <ActionSmallBtn onClick={() => handleSetPrimary(payer.id)}>
                                                Set Primary
                                            </ActionSmallBtn>
                                        )}
                                        <ActionSmallBtn danger>Delete</ActionSmallBtn>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Section>

                    {/*Private pay */}
                    <Section title="Private Pay & Rates" action={<ActionBtn onClick={() => openModal('privatepay', privatePay)}>Edit Private Pay</ActionBtn>}>
                        <div className="grid grid-cols-2 gap-4 mb-2">
                            <InfoField label="Private Pay Rate" value={`$${privatePay.rate.toFixed(2)} / hr`} />
                            <InfoField label="Billing Frequency" value={privatePay.frequency} />
                            <InfoField label="Outstanding Balance" value={`$${privatePay.balance.toFixed(2)}`} />
                            <InfoField label="Responsible Party" value={privatePay.responsible} />
                        </div>
                    </Section>

                    {/* Statements */}
                    <Section title="Statements" action={<div className="flex gap-2"><ActionBtn onClick={() => openModal('statement')}>+ New Statement</ActionBtn><ActionBtn>Export CSV</ActionBtn></div>}>
                        <div className="overflow-x-auto border border-gray-200 rounded">
                            <table className="w-full text-left">
                                <thead className="bg-gray-50 text-black font-semibold border-b border-gray-200">
                                    <tr>
                                        {["Period", "Amount", "Due", "Status", "Sent", ""].map(h => (
                                            <th key={h} className="px-3 py-2 whitespace-nowrap">{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 bg-white">
                                    {statements.map(stmt => (
                                        <tr key={stmt.id} className="hover:bg-gray-50">
                                            <td className="px-2 py-1 text-[12px] whitespace-nowrap">{stmt.period.split('–')[0]}...</td>
                                            <td className="px-2 py-1 text-[12px] whitespace-nowrap">${stmt.amount}</td>
                                            <td className="px-2 py-1 text-[12px] whitespace-nowrap">{stmt.due}</td>
                                            <td className="px-2 py-1 text-[12px] whitespace-nowrap"><Badge status={stmt.status} /></td>
                                            <td className="px-2 py-1 text-[12px] whitespace-nowrap">{stmt.sent}</td>
                                            <td className="px-2 py-1 text-[12px] whitespace-nowrap text-right">
                                                <div className="flex justify-end gap-1">
                                                    <ActionSmallBtn onClick={() => openModal('statement', stmt)}>Edit</ActionSmallBtn>
                                                    <ActionSmallBtn>Paid</ActionSmallBtn>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Section>

                    {/* Billing Activity */}
                    <Section title="Billing Activity" headerContent={<span className="text-[12px] text-white normal-case font-normal">Last updated by Jane Smith on 12/02/2025 · 14:32</span>}>
                        <ul className="space-y-2 text-[11px] text-black">
                            {billingActivity.map((act, i) => (
                                <li key={i} className="flex  gap-2">
                                    <span className="block w-1 h-1 mt-1.5 bg-black rounded-full shrink-0"></span>
                                    {act}
                                </li>
                            ))}
                        </ul>
                    </Section>
                </div>

            {/* --- RENDERING MODALS --- */}
            
            {/* 1. Add/Edit Authorization */}
            <RetroModal
                open={modal.type === 'auth'}
                onClose={closeModal}
                title={modal.data ? "Edit Authorization" : "Add Authorization"}
                onSave={handleSave}
            >
                <AuthForm 
                    initialData={modal.data} 
                    onChange={data => tempFormState.current = data} 
                />
            </RetroModal>

            {/* 2. Add/Edit Payer */}
            <RetroModal
                open={modal.type === 'payer'}
                onClose={closeModal}
                title={modal.data ? "Edit Payer" : "Add Payer"}
                onSave={handleSave}
            >
                <PayerForm 
                    initialData={modal.data} 
                    onChange={data => tempFormState.current = data} 
                />
            </RetroModal>

            {/* 3. New/Edit Statement */}
            <RetroModal
                open={modal.type === 'statement'}
                onClose={closeModal}
                title={modal.data ? "Edit Statement" : "New Statement"}
                onSave={handleSave}
            >
                <StatementForm 
                    initialData={modal.data} 
                    onChange={data => tempFormState.current = data} 
                />
            </RetroModal>

            {/* 4. Private Pay */}
            <RetroModal
                open={modal.type === 'privatepay'}
                onClose={closeModal}
                title="Edit Private Pay"
                onSave={handleSave}
            >
                <PrivatePayForm 
                    initialData={modal.data} 
                    onChange={data => tempFormState.current = data} 
                />
            </RetroModal>

        </main>
    );
}


// --- 3. FORM COMPONENTS (MATCHING UPLOADED SCREENSHOTS) ---

const AuthForm = ({ initialData, onChange }) => {
    const [form, setForm] = useState(initialData || {
        payer: "Medicare · Plan G",
        authNumber: "",
        startDate: "",
        endDate: "",
        authorized: "",
        used: "",
        rate: "",
        status: "Active",
        notes: ""
    });

    const update = (key, value) => {
        const newData = { ...form, [key]: value };
        setForm(newData);
        onChange(newData);
    };

    // Trigger initial change to ensure parent has data if saving immediately
    useEffect(() => { onChange(form) }, []);

    return (
        <div className="grid grid-cols-2 gap-x-4 gap-y-4 font-sans text-xs">
            {/* Row 1 */}
            <div>
                <Label>PAYER</Label>
                <Select value={form.payer} onChange={e => update('payer', e.target.value)}>
                    <option>Medicare · Plan G</option>
                    <option>United HealthCare</option>
                    <option>Private Pay</option>
                </Select>
            </div>
            <div>
                <Label>AUTHORIZATION #</Label>
                <Input value={form.authNumber} onChange={e => update('authNumber', e.target.value)} />
            </div>

            {/* Row 2 */}
            <div>
                <Label>START DATE</Label>
                <Input type="date" value={form.startDate} onChange={e => update('startDate', e.target.value)} />
            </div>
            <div>
                <Label>END DATE</Label>
                <Input type="date" value={form.endDate} onChange={e => update('endDate', e.target.value)} />
            </div>

            {/* Row 3 - 3 cols span full width inside grid? No, design shows separate layout. 
               We need to break the 2-col grid for this row or nest it.
            */}
            <div className="col-span-2 grid grid-cols-3 gap-4">
                <div>
                    <Label>AUTHORIZED HRS</Label>
                    <Input value={form.authorized} onChange={e => update('authorized', e.target.value)} />
                </div>
                <div>
                    <Label>USED HRS</Label>
                    <Input value={form.used} onChange={e => update('used', e.target.value)} />
                </div>
                <div>
                    <Label>RATE / HR</Label>
                    <Input value={form.rate} onChange={e => update('rate', e.target.value)} />
                </div>
            </div>

            {/* Row 4 */}
            <div>
                <Label>STATUS</Label>
                <Select value={form.status} onChange={e => update('status', e.target.value)}>
                    <option>Active</option>
                    <option>Expired</option>
                    <option>Depleted</option>
                </Select>
            </div>
            <div>
                <Label>NOTES</Label>
                <Input placeholder="e.g., Weekly 24 hrs capped" value={form.notes} onChange={e => update('notes', e.target.value)} />
            </div>
        </div>
    );
};

const PayerForm = ({ initialData, onChange }) => {
    const [form, setForm] = useState(initialData || {
        name: "",
        plan: "",
        type: "Medicare",
        memberId: "",
        isPrimary: false,
        notes: ""
    });

    const update = (key, value) => {
        const newData = { ...form, [key]: value };
        setForm(newData);
        onChange(newData);
    };

    useEffect(() => { onChange(form) }, []);

    return (
        <div className="flex flex-col gap-4 font-sans text-xs">
            {/* Row 1 */}
            <div>
                <Label>PAYER NAME</Label>
                <Input value={form.name} onChange={e => update('name', e.target.value)} />
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <Label>PLAN</Label>
                    <Input value={form.plan} onChange={e => update('plan', e.target.value)} />
                </div>
                <div>
                    <Label>PAYER TYPE</Label>
                    <Select value={form.type} onChange={e => update('type', e.target.value)}>
                        <option>Medicare</option>
                        <option>Private Insurance</option>
                        <option>Medicaid</option>
                    </Select>
                </div>
            </div>

            {/* Row 3 */}
            <div className="grid grid-cols-2 gap-4 items-end">
                <div>
                    <Label>MEMBER ID</Label>
                    <Input value={form.memberId} onChange={e => update('memberId', e.target.value)} />
                </div>
                <div className="h-[34px] flex items-center">
                    <label className="flex items-center gap-2 cursor-pointer text-gray-600">
                        <input 
                            type="checkbox" 
                            className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                            checked={form.isPrimary} 
                            onChange={e => update('isPrimary', e.target.checked)} 
                        />
                        Set as Primary Payer
                    </label>
                </div>
            </div>

            {/* Row 4 */}
            <div>
                <Label>NOTES</Label>
                <TextArea className="h-20" value={form.notes} onChange={e => update('notes', e.target.value)} />
            </div>
        </div>
    );
};

const StatementForm = ({ initialData, onChange }) => {
    const [form, setForm] = useState(initialData || {
        period: "",
        amount: "",
        due: "",
        status: "Open",
        sent: "",
        notes: ""
    });

    const update = (key, value) => {
        const newData = { ...form, [key]: value };
        setForm(newData);
        onChange(newData);
    };

    useEffect(() => { onChange(form) }, []);

    return (
        <div className="flex flex-col gap-4 font-sans text-xs">
            {/* Row 1 */}
            <div>
                <Label>PERIOD LABEL</Label>
                <Input placeholder="11/01/2025 – 11/15/2025" value={form.period} onChange={e => update('period', e.target.value)} />
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <Label>AMOUNT</Label>
                    <Input value={form.amount} onChange={e => update('amount', e.target.value)} />
                </div>
                <div>
                    <Label>DUE DATE</Label>
                    <Input type="date" value={form.due} onChange={e => update('due', e.target.value)} />
                </div>
            </div>

            {/* Row 3 */}
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <Label>STATUS</Label>
                    <Select value={form.status} onChange={e => update('status', e.target.value)}>
                        <option>Open</option>
                        <option>Paid</option>
                        <option>Overdue</option>
                    </Select>
                </div>
                <div>
                    <Label>SENT DATE</Label>
                    <Input type="date" value={form.sent} onChange={e => update('sent', e.target.value)} />
                </div>
            </div>

            {/* Row 4 */}
            <div>
                <Label>NOTES</Label>
                <TextArea className="h-24" value={form.notes} onChange={e => update('notes', e.target.value)} />
            </div>
        </div>
    );
};

const PrivatePayForm = ({ initialData, onChange }) => {
    const [form, setForm] = useState(initialData || { rate: 0, frequency: "Bi-weekly", balance: 0, responsible: "" });
    const update = (key, value) => {
        const newData = { ...form, [key]: value };
        setForm(newData);
        onChange(newData);
    };
    useEffect(() => { onChange(form) }, []);

    return (
        <div className="grid grid-cols-2 gap-4 font-sans text-xs">
            <div>
                <Label>HOURLY RATE</Label>
                <Input type="number" value={form.rate} onChange={e => update('rate', parseFloat(e.target.value))} />
            </div>
            <div>
                <Label>BILLING FREQUENCY</Label>
                <Select value={form.frequency} onChange={e => update('frequency', e.target.value)}>
                    <option>Weekly</option>
                    <option>Bi-weekly</option>
                    <option>Monthly</option>
                </Select>
            </div>
            <div>
                <Label>RESPONSIBLE PARTY</Label>
                <Input value={form.responsible} onChange={e => update('responsible', e.target.value)} />
            </div>
        </div>
    )
}



const Label = ({ children }) => (
    <label className="block text-[12px] font-bold text-black uppercase tracking-wide mb-1.5">
        {children}
    </label>
);

const Input = (props) => (
    <input 
        {...props}
        className={`w-full retro-input ${props.className || ''}`}
    />
);

const Select = (props) => (
    <select 
        {...props}
        className="w-full retro-input">
        {props.children}
    </select>
);

const TextArea = (props) => (
    <textarea 
        {...props}
        className={`w-full retro-input ${props.className || ''}`}
    />
);

const Section = ({ title, action, headerContent, children }) => (
    <section className="border">
        <div className={`flex items-center justify-between px-2 py-1 border-b ${action ? 'background-color text-black': 'back-color text-white'}`}>
            <h3 className="text-[11px] font-bold  uppercase tracking-wide">{title}</h3>
            <div className="flex items-center gap-2">
                {headerContent}
                {action}
            </div>
        </div>
        <div className="p-2">
            {children}
        </div>
    </section>
);

const InfoField = ({ label, value, valueClass, sub }) => (
    <div>
        <div className="text-[12px] font-bold text-black uppercase tracking-wider mb-1">{label}</div>
        <div className={` text-black ${valueClass || 'text-[12px]'}`}>{value}</div>
        {sub && <div className="text-[12px] text-black mt-1">{sub}</div>}
    </div>
);

const ActionBtn = ({ children, onClick }) => (
    <button onClick={onClick} className="text-[12px] retro-btn">
        {children}
    </button>
);

const PrimaryBtn = ({ children, onClick }) => (
    <button onClick={onClick} className="w-full retro-btn text-[12px]">
        {children}
    </button>
);

const ActionSmallBtn = ({ children, onClick, danger }) => (
    <button 
        onClick={onClick} 
        className={`retro-btn text-[12px] font-medium text-white `}>
        {children}
    </button>
);

const Badge = ({ status }) => {
    const styles = {
        Active: "bg-green-50 text-green-700 border-green-200",
        Paid: "bg-green-50 text-green-700 border-green-200",
        Open: "bg-orange-50 text-orange-700 border-orange-200"
    };
    return (
        <span className={`px-2 py-0.5 rounded-full text-[12px] font-bold border ${styles[status] || "bg-gray-100 border-gray-200 text-black"}`}>
            {status}
        </span>
    );
};