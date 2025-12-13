import React, { useState, useEffect, useRef } from "react";
import { RetroModal } from "../../../../components/RetroModal"
import { MoreVertical, Edit, Trash2, FileText, CheckCircle } from 'lucide-react';

// --- Utility Components ---

const ActionSmallBtn = ({ children, onClick, danger }) => (
    <button
        onClick={onClick}
        className={`retro-btn text-[12px] ${danger ? 'bg-red-700 hover:bg-red-800' : ''}`}>
        {children}
    </button>
);

const Badge = ({ status }) => {
    const styles = {
        Active: "bg-green-50 text-green-700 border-green-200",
        Superseded: "bg-red-50 text-red-700 border-red-200",
        Signed: "bg-green-50 text-green-700 border-green-200",
        'Pending Signature': "bg-orange-50 text-orange-700 border-orange-200"
    };
    return (
        <span className={`px-2 py-0.5 rounded-full text-[12px] font-bold border ${styles[status] || "bg-gray-100 border-gray-200 text-gray-500"}`}>
            {status}
        </span>
    );
};


const ActionMenu = ({ actions, size = 16, btnClass = 'p-1' }) => (
    <div className='relative group inline-block'>
        <button className={`hover:bg-gray-200 `}>
            <MoreVertical size={16} />
        </button>
        <div className='absolute right-0 top-full z-20 w-36 py-1 border border-gray-300 bg-white shadow-lg flex flex-col gap-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 rounded'>
            {actions.map((action, index) => (
                <button
                    key={index}
                    onClick={action.onClick}
                    className={`text-xs flex items-center gap-2 px-2 py-1 text-left whitespace-nowrap hover:bg-gray-100 
                        ${action.danger ? 'text-red-700 hover:text-red-900' : 'text-gray-700 hover:text-blue-700'}`}>
                    {action.icon}
                    {action.label}
                </button>
            ))}
        </div>
    </div>
);


const Section = ({ title, action, headerContent, children }) => (
    <section className="border bg-white shadow-sm">
        <div className={`flex items-center justify-between px-2 py-1 border-b back-color text-white`}>
            <h3 className="text-[11px] font-bold uppercase tracking-wide">{title}</h3>
            <div className="flex items-center gap-2">
                {headerContent}
                {action}
            </div>
        </div>
        <div className="p-2 max-h-[40vh] overflow-y-auto">
            {children}
        </div>
    </section>
);

// --- START OF DOCUMENTS COMPONENT ---
export default function ClientDocuments() {
    // --- 1. State Management ---
    const [carePlans, setCarePlans] = useState([
        { id: 1, version: "CP-2025-02", effectiveFrom: "2025-11-15", effectiveTo: "2026-02-14", author: "RN: Sarah Mitchell", review: "2026-02-01", status: "Superseded", summary: "Updated care plan after CHF exacerbation; focus on fall prevention and medication adherence.", goals: ["Prevent falls and maintain safe mobility with walker inside home.", "Maintain medication adherence for CHF / HTN with 0 missed doses.", "Support ADLs (bathing, grooming, light meal prep) 3x/week."], isActive: false },
        { id: 2, version: "CP-2025-01", effectiveFrom: "2025-01-08", effectiveTo: "2025-11-14", author: "RN: Sarah Mitchell", review: "2025-10-30", status: "Active", summary: "Initial home care plan at admission.", goals: ["Establish safe transfer techniques with walker.", "Build rapport and routine for ADLs 2x/week."], isActive: true },
    ]);

    const [documents, setDocuments] = useState([
        { id: 101, name: "Service Agreement 2025", type: "Agreement", category: "Intake", added: "2025-10-30", status: "Signed", addedBy: "Jane Smith", tags: "intake, agreement", notes: "Signed at admission; stored in e-sign vault." },
        { id: 102, name: "HIPAA Authorization", type: "Compliance", category: "Compliance", added: "2025-10-30", status: "Signed", addedBy: "Jane Smith", tags: "hipaa, release", notes: "" },
        { id: 103, name: "Family Portal Access Form", type: "Other", category: "Family Portal", added: "2025-11-05", status: "Pending Signature", addedBy: "Jane Smith", tags: "family, portal", notes: "Mary Johnson to sign at next visit." },
        { id: 104, name: "Care Plan CP-2025-02 (Signed)", type: "Care Plan", category: "Clinical", added: "2025-11-15", status: "Signed", addedBy: "Sarah Mitchell", tags: "care plan, clinical", notes: "Signed by RN and responsible party." }
    ]);

    const [modal, setModal] = useState({ type: null, data: null });
    const [docFilter, setDocFilter] = useState({ status: 'All', search: '' });

    const tempFormState = useRef(null)
    const openModal = (type, data = null) => {
        setModal({ type, data });
        if (type.includes('CarePlan') && data) {
            tempFormState.current = {
                ...data,
                goals: Array.isArray(data.goals) ? data.goals.join('\n') : data.goals
            };
        } else {
            tempFormState.current = data;
        }
    };

    const closeModal = () => {
        setModal({ type: null, data: null });
        tempFormState.current = null;
    };

    const handleSetCarePlanActive = (idToSetActive) => {
        setCarePlans(prevPlans =>
            prevPlans.map(plan => ({
                ...plan,
                isActive: plan.id === idToSetActive,
                status: (plan.id === idToSetActive) ? 'Active' : (plan.isActive ? 'Superseded' : plan.status)
            }))
        );
    };

    const handleViewCarePlan = (plan) => {
        openModal('editCarePlan', plan);
    };
    
    const handleViewDocument = (doc) => {
        openModal('editDocument', doc);
    };

    const handleMarkDocumentSigned = (id) => {
        setDocuments(prevDocs =>
            prevDocs.map(doc =>
                doc.id === id ? { ...doc, status: 'Signed' } : doc
            )
        );
    };

    const handleDeleteDocument = (id) => {
        if (window.confirm("Are you sure you want to delete this document?")) {
            setDocuments(prevDocs => prevDocs.filter(doc => doc.id !== id));
        }
    };

    const handleDeleteCarePlan = (id) => {
        if (window.confirm("Are you sure you want to delete this care plan version?")) {
            setCarePlans(prevPlans => prevPlans.filter(plan => plan.id !== id));
        }
    };

    const handleSave = () => {
        const newData = tempFormState.current;
        if (!newData) {
            closeModal();
            return;
        }

        const processCarePlanData = (data) => ({
            ...data,
            goals: typeof data.goals === 'string' ? data.goals.split('\n').filter(line => line.trim() !== '') : data.goals
        });


        if (modal.type === 'editDocument' || modal.type === 'addDocument') {
            setDocuments(prevDocs => {
                if (modal.data && modal.data.id) {
                    return prevDocs.map(item => item.id === newData.id ? newData : item);
                }
                return [...prevDocs, { ...newData, id: Date.now(), added: new Date().toLocaleDateString('en-US') }];
            });
        }
        else if (modal.type === 'editCarePlan' || modal.type === 'newCarePlan') {
            const finalData = processCarePlanData(newData);
            
            setCarePlans(prevPlans => {
                let updatedPlans;
                if (modal.data && modal.data.id) {
                    updatedPlans = prevPlans.map(item => item.id === finalData.id ? finalData : item);
                } else {
                    updatedPlans = [...prevPlans, { ...finalData, id: Date.now() }];
                }
                
                if (finalData.isActive) {
                    return updatedPlans.map(plan => ({
                        ...plan,
                        isActive: plan.id === finalData.id,
                        status: (plan.id === finalData.id) ? 'Active' : (plan.isActive ? 'Superseded' : plan.status)
                    }));
                }
                
                return updatedPlans;
            });
        }
        closeModal();
    };

    const filteredDocuments = documents.filter(doc => {
        const matchesStatus = docFilter.status === 'All' || doc.status === docFilter.status;
        const searchLower = docFilter.search.toLowerCase();
        const matchesSearch = !docFilter.search ||
            doc.name.toLowerCase().includes(searchLower) ||
            doc.type.toLowerCase().includes(searchLower) ||
            doc.category.toLowerCase().includes(searchLower);

        return matchesStatus && matchesSearch;
    });

    const activeCarePlan = carePlans.find(p => p.isActive);


    const ActivePlanHeaderAction = () => {
        const actions = [
            { label: 'View Details', icon: <FileText className="text-white" size={12} />, onClick: () => handleViewCarePlan(activeCarePlan) },
            { label: 'Create New Version', icon: <Edit className="text-white" size={12} />, onClick: () => openModal('newCarePlan') },
        ];
        
        return (
            <div className="flex items-center gap-2">
                <ActionMenu actions={actions} size={14} btnClass="p-0.5 " />
            </div>
        )
    }

    const DocumentTable = ({ documents, handleViewDocument, handleMarkDocumentSigned, handleDeleteDocument }) => {
        return (
            <div className="overflow-x-auto border">
                <table className="w-full text-left table-fixed">
                    <thead className="text-white back-color font-semibold border-b">
                        <tr>
                            {["Name", "Category", "Added", "Status", ""].map(h => (
                                <th key={h} className="p-2 text-[12px] whitespace-nowrap w-1/4 last:w-1/12">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                        {documents.map(doc => {
                            const docActions = [
                                { label: 'View/Edit', icon: <Edit size={12} />, onClick: () => handleViewDocument(doc) },
                                ...((doc.status !== 'Signed') ? [{ 
                                    label: 'Mark Signed', 
                                    icon: <CheckCircle size={12} />, 
                                    onClick: () => handleMarkDocumentSigned(doc.id) 
                                }] : []),
                                { label: 'Delete', icon: <Trash2 size={12} />, onClick: () => handleDeleteDocument(doc.id), danger: true },
                            ];

                            return (
                                <tr key={doc.id} className="hover:bg-gray-50">
                                    <td className="p-2 text-[12px] whitespace-nowrap font-medium text-gray-800 truncate">{doc.name}</td>
                                    <td className="p-2 text-[12px] whitespace-nowrap">{doc.category}</td>
                                    <td className="p-2 text-[12px] whitespace-nowrap">{doc.added}</td>
                                    <td className="p-2 text-[12px] whitespace-nowrap"><Badge status={doc.status} /></td>
                                    <td className="p-2 text-[12px] text-right">
                                        <ActionMenu actions={docActions} size={14} />
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        );
    };

    const CarePlanVersionList = ({ carePlans, handleViewCarePlan, handleSetCarePlanActive, handleDeleteCarePlan }) => {
        return (
            <div className="space-y-2">
                {carePlans
                    .sort((a, b) => new Date(b.effectiveFrom) - new Date(a.effectiveFrom))
                    .map(plan => {
                        const planActions = [
                            { label: 'View/Edit', icon: <Edit size={12} />, onClick: () => handleViewCarePlan(plan) },
                            ...((!plan.isActive) ? [{ 
                                label: 'Set Active', 
                                icon: <CheckCircle size={12} />, 
                                onClick: () => handleSetCarePlanActive(plan.id) 
                            }] : []),
                            { label: 'Delete', icon: <Trash2 size={12} />, onClick: () => handleDeleteCarePlan(plan.id), danger: true },
                        ];

                        return (
                            <div key={plan.id} className="border border-gray-200 rounded p-2 bg-white">
                                <div className="flex items-center justify-between mb-1">
                                    <div className="flex items-center gap-2">
                                        <span className="font-bold text-sm text-black">{plan.version}</span>
                                        <Badge status={plan.status} />
                                    </div>
                                    {/* MODIFICATION: Replaced buttons with ActionMenu */}
                                    <ActionMenu actions={planActions} size={14} />
                                </div>
                                <div className="text-[12px] text-gray-500 mb-2">
                                    {plan.effectiveFrom} – {plan.effectiveTo} | {plan.author}
                                </div>
                                <p className="text-xs text-gray-600 italic truncate">{plan.summary}</p>
                            </div>
                        )
                    })}
            </div>
        );
    };

    return (
        <main className="flex-1 overflow-y-auto p-2 bg-gray-100 text-[12px] font-sans text-black">
            <div className="grid grid-cols-2 gap-2">
                {/* ACTIVE CARE PLAN (Top Left) */}
                <Section
                    title="ACTIVE CARE PLAN"
                    action={<ActivePlanHeaderAction />} >
                    {activeCarePlan ? (
                        <div className="space-y-2">
                            <div className="grid grid-cols-2 gap-2">
                                <div>
                                    <div className="text-[12px] font-bold text-black uppercase">PLAN VERSION</div>
                                    <div className="flex items-center gap-2 text-sm">
                                        {activeCarePlan.version}
                                        <Badge status="Active" />
                                    </div>
                                </div>
                                <div>
                                    <div className="text-[12px] font-bold text-black uppercase">EFFECTIVE DATES</div>
                                    <div className="text-sm">{activeCarePlan.effectiveFrom} – {activeCarePlan.effectiveTo}</div>
                                </div>
                                <div>
                                    <div className="text-[12px] font-bold text-black uppercase">AUTHOR</div>
                                    <div className="text-sm">{activeCarePlan.author}</div>
                                </div>
                                <div>
                                    <div className="text-[12px] font-bold text-black uppercase">NEXT REVIEW</div>
                                    <div className="text-sm">{activeCarePlan.review}</div>
                                </div>
                            </div>
                            <hr className="my-2 border-gray-100" />
                            <div>
                                <div className="text-[12px] font-bold text-black uppercase mb-1">Summary</div>
                                <p className="text-xs text-black">{activeCarePlan.summary}</p>
                            </div>
                            <div>
                                <div className="text-[12px] font-bold text-black uppercase mb-1">Key Goals</div>
                                <ul className="list-disc list-inside space-y-1 text-xs text-black">
                                    {Array.isArray(activeCarePlan.goals) ? activeCarePlan.goals.map((goal, i) => <li key={i}>{goal}</li>) : <li className="italic text-gray-400">No goals defined.</li>}
                                </ul>
                            </div>
                        </div>
                    ) : (
                        <p className="text-gray-500 italic">No Active Care Plan set.</p>
                    )}
                </Section>

                {/* DOCUMENT LIBRARY (Top Right) */}
                <Section
                    title="DOCUMENT LIBRARY"
                    action={<ActionSmallBtn onClick={() => openModal('addDocument')}>+ Add Document</ActionSmallBtn>}>
                    {/* Filtering Bar */}
                    <div className="flex items-center gap-2 mb-2 pb-2 border-b border-gray-100">
                        <select
                            value={docFilter.status}
                            onChange={e => setDocFilter(p => ({ ...p, status: e.target.value }))}
                            className="retro-input">
                            <option value="All">Status: All</option>
                            <option>Signed</option>
                            <option>Pending Signature</option>
                        </select>
                        <input
                            type="text"
                            placeholder="Search: Document name, type, added by..."
                            value={docFilter.search}
                            onChange={e => setDocFilter(p => ({ ...p, search: e.target.value }))}
                            className="retro-input flex-grow"
                        />
                        <ActionSmallBtn onClick={() => setDocFilter({ status: 'All', search: '' })}>Clear</ActionSmallBtn>
                    </div>

                    {/* Document Table (Uses ActionMenu) */}
                    <DocumentTable
                        documents={filteredDocuments}
                        handleViewDocument={handleViewDocument}
                        handleMarkDocumentSigned={handleMarkDocumentSigned}
                        handleDeleteDocument={handleDeleteDocument}
                    />

                </Section>

                {/* CARE PLAN VERSIONS / HISTORY (Bottom Left) */}
                <Section
                    title="CARE PLAN VERSIONS / HISTORY"
                    headerContent={<span className="text-[12px] text-white normal-case font-normal">Track version changes over time.</span>}>
                    {/* Care Plan List (Uses ActionMenu) */}
                    <CarePlanVersionList
                        carePlans={carePlans}
                        handleViewCarePlan={handleViewCarePlan}
                        handleSetCarePlanActive={handleSetCarePlanActive}
                        handleDeleteCarePlan={handleDeleteCarePlan}
                    />
                </Section>


                {/* DOCUMENT ACTIVITY (Bottom Right) */}
                <Section
                    title="DOCUMENT ACTIVITY"
                    headerContent={<span className="text-[12px] text-white normal-case font-normal">Last updated by Sarah Mitchell on 12/06/2025 · 10:27</span>}>
                    <ul className="space-y-2 text-[11px] text-black">
                        <li><span className="text-black mr-2">•</span> 12/06/2025 – Updated Active Care Plan to CP-2025-02. (Sarah Mitchell)</li>
                        <li><span className="text-black mr-2">•</span> 11/15/2025 – Care Plan CP-2025-02 activated and uploaded. (Sarah Mitchell)</li>
                        <li><span className="text-black mr-2">•</span> 11/05/2025 – Family Portal Access Form uploaded pending signature. (Sarah Mitchell)</li>
                        <li><span className="text-black mr-2">•</span> 10/30/2025 – Service Agreement and HIPAA Authorization signed and archived. (Jane Smith)</li>
                    </ul>
                </Section>
            </div>

            {/* --- RENDERING MODALS (Unchanged logic for the forms) --- */}

            {/* 1. Add/Edit Document */}
            <RetroModal
                open={modal.type === 'addDocument' || modal.type === 'editDocument'}
                onClose={closeModal}
                title={modal.type === 'addDocument' ? "Add Document" : "Edit Document"}
                onSave={handleSave}
                large >
                <DocumentForm
                    initialData={modal.data}
                    onChange={data => tempFormState.current = data}
                    isEdit={modal.type === 'editDocument'}
                />
            </RetroModal>

            {/* 2. New/Edit Care Plan */}
            <RetroModal
                open={modal.type === 'newCarePlan' || modal.type === 'editCarePlan'}
                onClose={closeModal}
                title={modal.type === 'newCarePlan' ? "New Care Plan" : "Edit Care Plan"}
                onSave={handleSave}
                large
            >
                <CarePlanForm
                    initialData={modal.data}
                    onChange={data => tempFormState.current = data}
                    isNew={modal.type === 'newCarePlan'}
                />
            </RetroModal>

        </main>
    );
}

// --- 2. MODAL FORM COMPONENTS (Extracted for brevity, unchanged) ---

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
        className={`w-full retro-input h-20 ${props.className || ''}`}
    />
);

// --- DOCUMENT FORM (Matches ADD/EDIT DOCUMENTS MODAL) ---
const DocumentForm = ({ initialData, onChange, isEdit }) => {
    const initialFormState = initialData || {
        name: "", type: "Agreement", category: "", status: "Pending Signature", added: "", addedBy: "", tags: "", notes: ""
    };
    // Format date for date input if necessary
    if (initialFormState.added && initialFormState.added.includes('/')) {
        initialFormState.added = initialFormState.added.split('/').reverse().join('-');
    }

    const [form, setForm] = useState(initialFormState);

    const update = (key, value) => {
        const newData = { ...form, [key]: value };
        setForm(newData);
        onChange(newData);
    };

    useEffect(() => { onChange(form) }, [form]);

    return (
        <div className="grid grid-cols-2 gap-x-4 gap-y-4 font-sans text-xs">
            {/* Row 1 */}
            <div>
                <Label>DOCUMENT NAME</Label>
                <Input value={form.name} onChange={e => update('name', e.target.value)} />
            </div>
            <div>
                <Label>TYPE</Label>
                <Select value={form.type} onChange={e => update('type', e.target.value)}>
                    <option>Agreement</option>
                    <option>Compliance</option>
                    <option>Care Plan</option>
                    <option>Other</option>
                </Select>
            </div>

            {/* Row 2 */}
            <div>
                <Label>CATEGORY</Label>
                <Input value={form.category} onChange={e => update('category', e.target.value)} />
            </div>
            <div>
                <Label>STATUS</Label>
                <Select value={form.status} onChange={e => update('status', e.target.value)}>
                    <option>Signed</option>
                    <option>Pending Signature</option>
                    <option>Draft</option>
                    <option>Archived</option>
                </Select>
            </div>

            {/* Row 3  */}
            <div>
                <Label>ADDED DATE</Label>
                <Input type="date" value={form.added} onChange={e => update('added', e.target.value)} disabled={isEdit && initialData?.added} />
            </div>
            <div>
                <Label>ADDED BY</Label>
                <Input value={form.addedBy} onChange={e => update('addedBy', e.target.value)} disabled={isEdit && initialData?.addedBy} />
            </div>

            {/* Row 4 */}
            <div className="col-span-2">
                <Label>TAGS (COMMA SEPARATED)</Label>
                <Input placeholder="intake, hipaa, e-sign..." value={form.tags} onChange={e => update('tags', e.target.value)} />
            </div>

            {/* Row 5 */}
            <div className="col-span-2">
                <Label>NOTES</Label>
                <TextArea value={form.notes} onChange={e => update('notes', e.target.value)} />
            </div>
        </div>
    );
};

// --- CARE PLAN FORM (Matches NEW/EDIT CARE PLAN MODAL) ---
const CarePlanForm = ({ initialData, onChange, isNew }) => {
    const initialFormState = initialData ? {
        ...initialData,
        // Ensure effectiveFrom, effectiveTo, review are in YYYY-MM-DD format for date inputs
        effectiveFrom: initialData.effectiveFrom?.includes('/') ? initialData.effectiveFrom.split('/').reverse().join('-') : initialData.effectiveFrom,
        effectiveTo: initialData.effectiveTo?.includes('/') ? initialData.effectiveTo.split('/').reverse().join('-') : initialData.effectiveTo,
        review: initialData.review?.includes('/') ? initialData.review.split('/').reverse().join('-') : initialData.review,
        // Join goals array into string for textarea
        goals: Array.isArray(initialData.goals) ? initialData.goals.join('\n') : initialData.goals || "",
    } : {
        version: "CP-202X-0X", effectiveFrom: "", effectiveTo: "", author: "RN: Jane Doe", review: "", status: "Draft", summary: "", goals: "", isActive: false
    };

    const [form, setForm] = useState(initialFormState);

    const update = (key, value) => {
        let newData = { ...form, [key]: value };
        if (key === 'isActive' && value) {
            newData.status = 'Active';
        }
        setForm(newData);
        onChange(newData);
    };

    const handleGoalChange = (e) => {
        const goalsString = e.target.value;
        update('goals', goalsString);
    };

    useEffect(() => { onChange(form) }, [form]);

    return (
        <div className="grid grid-cols-2 gap-x-4 gap-y-4 font-sans text-xs">
            {/* Row 1 */}
            <div className="col-span-2 flex items-center gap-4">
                <div className="flex-grow">
                    <Label>PLAN VERSION</Label>
                    <Input value={form.version} onChange={e => update('version', e.target.value)} />
                </div>
                <div className="h-[34px] mt-4 flex items-center">
                    <label className="flex items-center gap-2 cursor-pointer text-gray-600">
                        <input
                            type="checkbox"
                            className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                            checked={form.isActive}
                            onChange={e => update('isActive', e.target.checked)} />
                            Set as Active Care Plan
                    </label>
                </div>
            </div>

            {/* Row 2 */}
            <div>
                <Label>EFFECTIVE FROM</Label>
                <Input type="date" value={form.effectiveFrom} onChange={e => update('effectiveFrom', e.target.value)} />
            </div>
            <div>
                <Label>EFFECTIVE TO</Label>
                <Input type="date" value={form.effectiveTo} onChange={e => update('effectiveTo', e.target.value)} />
            </div>

            {/* Row 3 */}
            <div>
                <Label>AUTHOR (RN)</Label>
                <Input value={form.author} onChange={e => update('author', e.target.value)} />
            </div>
            <div>
                <Label>NEXT REVIEW</Label>
                <Input type="date" value={form.review} onChange={e => update('review', e.target.value)} />
            </div>

            {/* Row 4 */}
            <div className="col-span-2">
                <Label>STATUS</Label>
                <Select value={form.status} onChange={e => update('status', e.target.value)}>
                    <option>Active</option>
                    <option>Draft</option>
                    <option>Superseded</option>
                </Select>
            </div>

            {/* Row 5 */}
            <div className="col-span-2">
                <Label>SUMMARY</Label>
                <TextArea value={form.summary} onChange={e => update('summary', e.target.value)} />
            </div>

            {/* Row 6 */}
            <div className="col-span-2">
                <Label>KEY GOALS (ONE PER LINE)</Label>
                <TextArea
                    placeholder="Prevent falls and maintain safe mobility..."
                    value={form.goals}
                    onChange={handleGoalChange}
                />
            </div>
        </div>
    );
};