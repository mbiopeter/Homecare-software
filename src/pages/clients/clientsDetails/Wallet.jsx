import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { RetroModal } from "../../../components/RetroModal";
import { Edit, MoreVertical, Trash2 } from 'lucide-react';

// --- Utility Functions (Untouched) ---

const formatCurrency = (amount) => {
    if (amount === null || amount === undefined || isNaN(amount)) return '$0.00';
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
};
const formatDateDisplay = (isoStr) => {
    if (!isoStr) return '—';
    const d = new Date(isoStr + 'T00:00:00');
    if (isNaN(d.getTime())) return isoStr;
    return d.toLocaleDateString('en-US', { year: 'numeric', month: '2-digit', day: '2-digit' });
};
const todayISO = () => {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
};
const getMonthYearLabel = (date = new Date()) => {
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    return `${months[date.getMonth()]} ${date.getFullYear()}`;
};
const txTypeToSign = (type) => {
    if (type === 'Deposit' || type === 'Reimbursement') return 1;
    if (type === 'Purchase' || type === 'Withdrawal') return -1;
    return 1;
};

// --- Initial Data (Untouched) ---

const initialCashLedgerModel = {
    client: { id: "CL-2025-00421", initials: "DJ", fullName: "Johnson, Dorothy Mae", organizationName: "BrightNest Homecare, PNW", adminName: "Admin: Jane Smith", adminRole: "Role: Billing / Scheduler" },
    governance: {
        responsiblePartyName: "Mary Johnson (Daughter)",
        responsiblePartyRole: "DPOA-Finances on file",
        policySummary: "Caregivers may spend from pocket money only for client needs; receipts required for purchases over $20.",
        notes: "Family prefers weekly text summary of pocket money balance."
    },
    ledger: {
        startingBalance: 80.00, lastReconciled: null,
        transactions: [
            { id: "TX-1", date: "2025-11-29", type: "Deposit", description: "Family provided pocket money for November", amount: 100.00, caregiver: "Mary Johnson", receiptRef: "Cash envelope signed. Confirmed amount and source with responsible party.", reconciled: true },
            { id: "TX-2", date: "2025-11-30", type: "Purchase", description: "Groceries at Safeway (milk, eggs, bread, fruit)", amount: -32.45, caregiver: "C. Miller", receiptRef: "Receipt on file in office. Scanned and attached to client file.", reconciled: true },
            { id: "TX-3", date: "2025-12-02", type: "Purchase", description: "Pharmacy co-pay for inhaler", amount: -18.00, caregiver: "C. Miller", receiptRef: "Walgreens RX #8821. Receipt requested but not yet provided by caregiver.", reconciled: false },
            { id: "TX-4", date: "2025-12-03", type: "Withdrawal", description: "Cash given to client for church donation", amount: -10.00, caregiver: "J. Smith", receiptRef: "Client signed petty cash log. $10 given to client for Sunday service.", reconciled: false }
        ]
    },
    activity: [
        { timestamp: "2025-12-03T16:10:00", description: "Recorded withdrawal for church donation.", user: "Jane Smith" },
        { timestamp: "2025-12-02T18:30:00", description: "Added pharmacy co-pay purchase.", user: "Jane Smith" },
        { timestamp: "2025-11-30T09:42:00", description: "Logged grocery purchase and attached receipt.", user: "C. Miller" }
    ]
};

// --- Form Components (Extracted for Stability) ---

const TransactionForm = React.memo(({ txFormData, handleTxChange }) => {
    const getAmountHint = (type) => {
        if (type === "Deposit" || type === "Reimbursement") {
            return "Enter a positive amount; increases balance.";
        } else if (type === "Purchase" || type === "Withdrawal") {
            return "Enter a positive amount; decreases balance.";
        } else {
            return "Positive = increase, negative = decrease.";
        }
    }

    return (
        <form >
            <div className="grid grid-cols-2 gap-4">
                <label className="block">
                    <span className="text-gray-900 text-sm font-semibold">TRANSACTION TYPE</span>
                    <select
                        name="type"
                        value={txFormData.type}
                        onChange={handleTxChange}
                        className="w-full retro-input"
                        required >
                        <option value="Deposit">Deposit</option>
                        <option value="Purchase">Purchase</option>
                        <option value="Withdrawal">Withdrawal</option>
                        <option value="Reimbursement">Reimbursement</option>
                        <option value="Adjustment">Adjustment</option>
                    </select>
                </label>
                <label className="block">
                    <span className="text-gray-900 text-sm font-semibold">DATE</span>
                    <input
                        type="date"
                        name="date"
                        value={txFormData.date || todayISO()}
                        onChange={handleTxChange}
                        className="w-full retro-input"
                        required
                    />
                </label>
                <label className="block">
                    <span className="text-gray-900 text-sm font-semibold">AMOUNT (\$):</span>
                    <input
                        type="number"
                        name="amount"
                        value={txFormData.amount}
                        onChange={handleTxChange}
                        min="0.01"
                        step="0.01"
                        className="w-full retro-input"
                        required
                    />
                    <p className="text-xs text-gray-900 mt-1">{getAmountHint(txFormData.type)}</p>
                </label>
                <label className="block">
                    <span className="text-gray-900 text-sm font-semibold">CAREGIVER / SOURCE</span>
                    <input
                        type="text"
                        name="caregiver"
                        value={txFormData.caregiver}
                        onChange={handleTxChange}
                        className="w-full retro-input"
                        required
                    />
                </label>
                <div className="col-span-2">
                    <label className="block">
                        <span className="text-gray-900 text-sm font-semibold">DESCRIPTION</span>
                        <input
                            type="text"
                            name="description"
                            value={txFormData.description}
                            onChange={handleTxChange}
                            className="w-full retro-input"
                            required
                        />
                    </label>
                </div>
                <div className="col-span-2">
                    <label className="block">
                        <span className="text-gray-900 text-sm font-semibold">RECEIPT REFERENCE / NOTE</span>
                        <input
                            type="text"
                            name="receiptRef"
                            value={txFormData.receiptRef}
                            onChange={handleTxChange}
                            className="w-full retro-input"
                        />
                    </label>
                </div>
                <div className="col-span-2">
                    <label className="flex items-center space-x-2 text-sm text-gray-900">
                        <input
                            type="checkbox"
                            name="reconciled"
                            checked={txFormData.reconciled}
                            onChange={handleTxChange}
                            className="form-checkbox"
                        />
                        <span>Mark as Reconciled with Responsible Party</span>
                    </label>
                </div>
            </div>
        </form>
    );
});

const GovernanceForm = React.memo(({ govFormData, handleGovChange }) => {
    return (
        <form >
            <div className="grid grid-cols-2 gap-4">
                <label className="block">
                    <span className="text-gray-900 text-sm font-semibold">NAME</span>
                    <input
                        type="text"
                        name="responsiblePartyName"
                        value={govFormData.responsiblePartyName}
                        onChange={handleGovChange}
                        className="w-full retro-input"
                        placeholder="e.g., Mary Johnson"
                        required
                    />
                </label>
                <label className="block">
                    <span className="text-gray-900 text-sm font-semibold">RELATIONSHIP / ROLE</span>
                    <input
                        type="text"
                        name="responsiblePartyRole"
                        value={govFormData.responsiblePartyRole}
                        onChange={handleGovChange}
                        className="w-full retro-input"
                        placeholder="e.g., DPOA-Finances"
                        required
                    />
                </label>
                <div className="col-span-2">
                    <label className="block">
                        <span className="text-gray-900 text-sm font-semibold">CASH CUSTODY POLICY</span>
                        <textarea
                            name="policySummary"
                            value={govFormData.policySummary}
                            onChange={handleGovChange}
                            rows="3"
                            className="w-full retro-input"
                        />
                    </label>
                </div>
                <div className="col-span-2">
                    <label className="block">
                        <span className="text-gray-900 text-sm font-semibold">NOTES / FAMILY PREFERENCES</span>
                        <textarea
                            name="notes"
                            value={govFormData.notes}
                            onChange={handleGovChange}
                            rows="2"
                            className="w-full retro-input"
                        />
                    </label>
                </div>
            </div>
        </form>
    );
});


// --- Main Wallet Component ---
const Wallet = () => {
    const [model, setModel] = useState(initialCashLedgerModel);
    const [activeModal, setActiveModal] = useState(null); // 'tx' | 'gov' | 'note'
    const [editTxId, setEditTxId] = useState(null);
    const [initialTxType, setInitialTxType] = useState('Deposit');
    const [filters, setFilters] = useState({ type: '', from: '', to: '' });
    const [govFormData, setGovFormData] = useState({});
    const [txFormData, setTxFormData] = useState({});
    const [noteModalData, setNoteModalData] = useState(null);

    const closeModals = useCallback(() => {
        setActiveModal(null);
        setEditTxId(null);
        setNoteModalData(null);
    }, []);

    const handleGovChange = useCallback((e) => {
        setGovFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    }, []);

    const handleTxChange = useCallback((e) => {
        const { name, value, type, checked } = e.target;
        setTxFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    }, []);

    useEffect(() => {
        if (activeModal === 'gov') {
            setGovFormData(model.governance);
        }
    }, [activeModal, model.governance]);

    useEffect(() => {
        if (activeModal === 'tx') {
            const isEditMode = !!editTxId;
            const existingTx = isEditMode ? model.ledger.transactions.find(t => t.id === editTxId) : null;

            if (isEditMode && existingTx) {
                setTxFormData({
                    type: existingTx.type || 'Deposit',
                    date: existingTx.date || todayISO(),
                    description: existingTx.description || '',
                    // Ensure amount is positive for input field display, regardless of actual stored sign
                    amount: Math.abs(Number(existingTx.amount || 0)).toFixed(2),
                    caregiver: existingTx.caregiver || '',
                    receiptRef: existingTx.receiptRef || '',
                    reconciled: !!existingTx.reconciled,
                });
            } else {
                setTxFormData({
                    type: initialTxType,
                    date: todayISO(),
                    description: '',
                    amount: '',
                    caregiver: '',
                    receiptRef: '',
                    reconciled: false,
                });
            }
        }
    }, [activeModal, editTxId, initialTxType, model.ledger.transactions]);


    const openTxModal = (mode, txId = null, preselectedType = 'Deposit') => {
        setEditTxId(txId);
        setInitialTxType(preselectedType);
        setActiveModal('tx');
    };
    const openGovModal = () => setActiveModal('gov');

    const openNoteModal = useCallback((note) => {
        setNoteModalData(note);
        setActiveModal('note');
    }, []);

    const handleFilterChange = (e) => {
        setFilters(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };
    const clearFilters = () => {
        setFilters({ type: '', from: '', to: '' });
    };

    const handleGovSubmit = (e) => {

        setModel(prev => {
            const newActivity = [
                { timestamp: new Date().toISOString(), description: "Updated responsible party & cash custody policy.", user: "Jane Smith" },
                ...prev.activity
            ];
            return {
                ...prev,
                governance: govFormData,
                activity: newActivity
            };
        });
        closeModals();
    };

    const handleTxSubmit = (e) => {
        const { type, date, description, amount, caregiver, receiptRef, reconciled } = txFormData;
        const amountRaw = Number(amount || 0);

        if (!date || !description || !amountRaw) return;

        let amt = amountRaw;
        const sign = txTypeToSign(type);

        if (type !== "Adjustment") {
            amt = Math.abs(amountRaw) * sign;
        }

        setModel(prev => {
            const txs = [...prev.ledger.transactions];
            let newActivityItem = {};
            const newTx = {
                id: editTxId ? editTxId : "TX-" + Date.now(),
                type,
                date,
                description,
                amount: amt,
                caregiver,
                receiptRef,
                reconciled,
            };

            if (editTxId) {
                const idx = txs.findIndex(t => t.id === editTxId);
                if (idx >= 0) {
                    txs[idx] = newTx;
                    newActivityItem = { timestamp: new Date().toISOString(), description: `Updated ${type.toLowerCase()} transaction (${description}).`, user: "Jane Smith" };
                }
            } else {
                txs.push(newTx);
                newActivityItem = { timestamp: new Date().toISOString(), description: `Added ${type.toLowerCase()} transaction (${description}).`, user: "Jane Smith" };
            }
            return { ...prev, ledger: { ...prev.ledger, transactions: txs }, activity: [newActivityItem, ...prev.activity] };
        });

        closeModals();
    };

    const handleDeleteTransaction = (id) => {
        if (!window.confirm("Are you sure you want to permanently delete this transaction? This action cannot be undone.")) return;

        setModel(prev => {
            const deletedTx = prev.ledger.transactions.find(tx => tx.id === id);
            if (!deletedTx) return prev; 
            
            const newTxs = prev.ledger.transactions.filter(tx => tx.id !== id);
            const newActivityItem = { 
                timestamp: new Date().toISOString(), 
                description: `Deleted ${deletedTx.type.toLowerCase()} transaction (${deletedTx.description}).`, 
                user: "Jane Smith" 
            };
            
            // Crucial: Update transactions and activity log in state
            return { ...prev, ledger: { ...prev.ledger, transactions: newTxs }, activity: [newActivityItem, ...prev.activity] };
        });
    };

    const { currentBalance, totalIn, totalOut, monthlyOverview } = useMemo(() => {
        const base = Number(model.ledger.startingBalance || 0);
        const txs = model.ledger.transactions || [];
        let balance = base;
        let totalIn = 0;
        let totalOut = 0;

        const now = new Date();
        const currentYear = now.getFullYear();
        const currentMonth = now.getMonth();
        let monthInAmt = 0, monthOutAmt = 0, monthInCount = 0, monthOutCount = 0;

        txs.forEach(tx => {
            const amt = Number(tx.amount || 0);
            balance += amt;

            if (amt > 0) totalIn += amt;
            if (amt < 0) totalOut += amt;

            const d = new Date(tx.date);
            if (d.getFullYear() === currentYear && d.getMonth() === currentMonth) {
                if (amt > 0) {
                    monthInAmt += amt;
                    monthInCount++;
                } else if (amt < 0) {
                    monthOutAmt += amt;
                    monthOutCount++;
                }
            }
        });

        return {
            currentBalance: balance,
            totalIn,
            totalOut,
            monthlyOverview: {
                inAmt: monthInAmt,
                outAmt: monthOutAmt,
                inCount: monthInCount,
                outCount: monthOutCount,
            }
        };
    }, [model.ledger.startingBalance, model.ledger.transactions]);

    const filteredTransactions = useMemo(() => {
        return model.ledger.transactions
            .filter(tx => {
                if (filters.type && tx.type !== filters.type) return false;
                if (filters.from && tx.date < filters.from) return false;
                if (filters.to && tx.date > filters.to) return false;
                return true;
            })
            // Transactions should be sorted by date (oldest first) for accurate running balance calculation
            .sort((a, b) => (a.date || "").localeCompare(b.date || ""));
    }, [model.ledger.transactions, filters]);


    const GovernancePanel = ({ governance, onEdit }) => (
        <section className="bg-white shadow border ml-2">
            <div className="flex px-2 relative py-1 border-b justify-between text-white back-color items-center mb-2">
                <h2 className="text-[14px] font-semibold">RESPONSIBLE PARTY & GOVERNANCE</h2>
                <div className='group'>
                    <div className='p-1 absolute top-[1px] right-1 hover:bg-blue-900'>
                        <MoreVertical size={14} className='text-white' />
                    </div>
                    <div className='absolute right-2 top-7 z-10 px-2 py-1 border border-gray-100 bg-white shadow flex flex-col gap-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150'>
                        <button onClick={onEdit} className='text-xs flex text-black flex-row items-center gap-1'>
                            <Edit size={12} />
                            Edit
                        </button>
                    </div>
                </div>
            </div>
            <div className="grid grid-cols-2 gap-2 p-2 text-sm">
                <div>
                    <strong className='text-xs block'>PRIMARY RESPONSIBLE PARTY</strong> {governance.responsiblePartyName}
                </div>
                <div>
                    <strong className='text-xs block'>RELATIONSHIP / ROLE</strong> {governance.responsiblePartyRole}
                </div>
                <div className="col-span-2 mt-2">
                    <strong className='text-xs block'>CASH CUSTODY POLICY</strong> {governance.policySummary}
                </div>
                <div className="col-span-2">
                    <strong className='text-xs block'>NOTES</strong> {governance.notes}
                </div>
            </div>
        </section>
    );

    const LedgerSummary = ({ startingBalance, totalIn, totalOut, currentBalance, monthlyOverview }) => (
        <section className="grid border p-2 md:grid-cols-4 gap-2 ml-2 mb-4">
            <div className="border  shadow-sm bg-white col-span-2">
                <p className="text-sm p-2 font-semibold border-b back-color text-white">CASH BALANCE SUMMARY</p>
                <div className="grid grid-cols-4 p-2">
                    <div className="col-span-1">
                        <p className="text-xs text-gray-900">STARTING BALANCE</p>
                        <p className="text-lg font-mono font-bold">{formatCurrency(startingBalance)}</p>
                    </div>
                    <div className="col-span-1">
                        <p className="text-xs text-gray-900">TOTAL IN</p>
                        <p className="text-lg font-mono text-green-600 font-bold">{formatCurrency(totalIn)}</p>
                    </div>
                    <div className="col-span-1">
                        <p className="text-xs text-gray-900">TOTAL OUT</p>
                        <p className="text-lg font-mono text-red-600 font-bold">{formatCurrency(totalOut)}</p>
                    </div>
                    <div className="col-span-1">
                        <p className="text-xs text-gray-900">CURRENT BALANCE</p>
                        <p className="text-lgl font-mono text-blue-600 font-bold">{formatCurrency(currentBalance)}</p>
                    </div>
                </div>
                <div className="p-2 flex justify-start space-x-2">
                    <button onClick={() => openTxModal('create', null, 'Deposit')} className="retro-btn text-xs">+ Add Deposit</button>
                    <button onClick={() => openTxModal('create', null, 'Purchase')} className="retro-btn text-xs">+ Record Purchase</button>
                    <button onClick={() => openTxModal('create', null, 'Withdrawal')} className="retro-btn text-xs">+ Withdraw Cash</button>
                </div>
            </div>

            <div className="border shadow-sm bg-white col-span-2">
                <p className="text-sm p-2 border-b back-color text-white font-semibold mb-2">MONTHLY OVERVIEW</p>
                <p className="text-sm text-gray-900 px-2">{getMonthYearLabel()}</p>
                <div className='grid grid-cols-2 p-2 gap-2'>
                    <div className='p-2 border'>
                        <p className="text-xs text-gray-900">DEPOSITS & REIMBURSEMENTS (THIS MONTH)</p>
                        <p className="text-xl font-mono text-green-600 font-bold mt-1">{formatCurrency(monthlyOverview.inAmt)}</p>
                        <p className='text-xs text-gray-700 mt-1'>{monthlyOverview.inCount} transactions</p>
                    </div>
                    <div className='p-2 border'>
                        <p className="text-xs text-gray-900">PURCHASES & WITHDRAWALS (THIS MONTH)</p>
                        <p className="text-xl font-mono text-red-600 font-bold mt-1">{formatCurrency(monthlyOverview.outAmt)}</p>
                        <p className='text-xs text-gray-700 mt-1'>{monthlyOverview.outCount} transactions</p>
                    </div>
                </div>
            </div>
        </section>
    );

    const TransactionTable = ({ transactions, openNoteModal, handleDeleteTransaction, openTxModal }) => {
        let runningBalance = Number(model.ledger.startingBalance || 0);

        return (
            <div className="overflow-x-auto border min-h-[30vh]">
                <table className="min-w-full  divide-y divide-gray-200">
                    <thead className="back-color p-2 border-b">
                        <tr>
                            <th className="px-2 py-2 text-left text-xs font-medium text-white">Date</th>
                            <th className="px-2 py-2 text-left text-xs font-medium text-white">Type</th>
                            <th className="px-2 py-2 text-left text-xs font-medium text-white">Description</th>
                            <th className="px-2 py-2 text-right text-xs font-medium text-white">Amount</th>
                            <th className="px-2 py-2 text-left text-xs font-medium text-white">Caregiver / Staff</th>
                            <th className="px-2 py-2 text-right text-xs font-medium text-white">Balance After</th>
                            <th className="px-2 py-2 text-left text-xs font-medium text-white">Receipt</th>
                            <th className="px-2 py-2 text-right text-xs font-medium text-white">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200 text-sm">
                        {transactions.map((tx) => {
                            runningBalance += Number(tx.amount || 0);
                            const isPositive = tx.amount > 0;
                            const typeClass = isPositive ? "bg-green-100 text-green-800 border-green-300" : "bg-red-100 text-red-800 border-red-300";

                            return (
                                <tr key={tx.id} className="even:bg-gray-100 odd:bg-white">
                                    <td className="p-2 whitespace-nowrap">{formatDateDisplay(tx.date)}</td>
                                    <td className="p-2">
                                        <span className={`inline-flex items-center px-1.5 py-0.5 rounded-full border text-[10px] font-semibold ${typeClass}`}>
                                            {tx.type}
                                        </span>
                                    </td>
                                    <td className="p-2 max-w-xs truncate">{tx.description}</td>
                                    <td className={`p-2 text-right font-mono ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                                        {formatCurrency(tx.amount)}
                                    </td>
                                    <td className="p-2 whitespace-nowrap">{tx.caregiver}</td>
                                    <td className="p-2 text-right font-mono">{formatCurrency(runningBalance)}</td>
                                    <td className="p-2">
                                        {tx.receiptRef ? (
                                            <button
                                                onClick={() => openNoteModal(tx.receiptRef)}
                                                className="text-blue-600 underline decoration-dotted cursor-pointer text-xs focus:outline-none hover:text-blue-800">
                                                View note
                                            </button>
                                        ) : (
                                            <span className="text-gray-400 text-xs">—</span>
                                        )}
                                    </td>
                                    <td className="p-2 relative text-right whitespace-nowrap space-x-1">
                                        <div className='group'>
                                            <div className='p-1 absolute top-[1px] right-1 hover:bg-gray-100'>
                                                <MoreVertical size={14} />
                                            </div>
                                            <div className='absolute right-2 top-7 z-10 px-2 py-1 border border-gray-100 bg-white shadow flex flex-col gap-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150'>
                                                <button
                                                    onClick={() => openTxModal('edit', tx.id)} className='text-xs flex flex-row items-center gap-2'>
                                                    <Edit size={12} />
                                                    Edit
                                                </button>
                                                {/* MODIFICATION: Wire up handleDeleteTransaction */}
                                                <button
                                                    onClick={() => handleDeleteTransaction(tx.id)} className='text-xs flex flex-row items-center gap-2'>
                                                    <Trash2 size={12} className='text-red-700' />
                                                    Delete
                                                </button>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        );
    };

    const ActivityLog = ({ activity }) => (
        <section className="bg-white shadow border">
            <h2 className="text-sm border-b back-color text-white p-2 font-semibold mb-2">LEDGER ACTIVITY</h2>
            <p className="text-xs  text-gray-900 p-2">
                Last updated: {activity.length > 0 ? formatDateDisplay(activity[0].timestamp.substring(0, 10)) : '—'}
            </p>
            {/* Display in reverse order (most recent first) for log view */}
            <ul className="space-y-1 text-sm p-2 text-gray-900 max-h-40 overflow-y-auto">
                {activity.map((item, index) => (
                    <li key={index} className="truncate">
                        <span className="text-xs">• {formatDateDisplay(item.timestamp.substring(0, 10))} - {item.description} ({item.user})</span>
                    </li>
                ))}
            </ul>
        </section>
    );

    // --- Main Render ---

    return (
        <div className="p-2 bg-gray-100">
            <div className="space-y-2">
                <div className='grid md:grid-cols-3 gap-2'>
                    <div className='md:col-span-2'>
                        <LedgerSummary
                            startingBalance={model.ledger.startingBalance}
                            totalIn={totalIn}
                            totalOut={totalOut}
                            currentBalance={currentBalance}
                            lastReconciled={model.ledger.lastReconciled}
                            monthlyOverview={monthlyOverview} />
                    </div>

                    <GovernancePanel
                        governance={model.governance}
                        onEdit={openGovModal} />

                    <div className='md:col-span-2 ml-2'>
                        <section className="bg-white  shadow border">
                            <h2 className="text-sm font-semibold p-2 border-b text-white back-color">POCKET MONEY LEDGER</h2>

                            {/* Filters and Utility Row */}
                            <div className="flex justify-start items-center mb-4 space-x-4 p-2">
                                <div className="flex space-x-2 items-center text-sm">
                                    <label htmlFor="filter-type">TYPE:</label>
                                    <select id="filter-type" name="type" value={filters.type} onChange={handleFilterChange} className="retro-input">
                                        <option value="">All</option>
                                        <option value="Deposit">Deposit</option>
                                        <option value="Purchase">Purchase</option>
                                        <option value="Withdrawal">Withdrawal</option>
                                        <option value="Reimbursement">Reimbursement</option>
                                        <option value="Adjustment">Adjustment</option>
                                    </select>

                                    <label htmlFor="filter-from">FROM:</label>
                                    <input type="date" id="filter-from" name="from" value={filters.from} onChange={handleFilterChange} className="retro-input" />
                                    <label htmlFor="filter-to">TO:</label>
                                    <input type="date" id="filter-to" name="to" value={filters.to} onChange={handleFilterChange} className="retro-input" />
                                    <button onClick={clearFilters} className="px-2 py-1 text-xs retro-btn">Clear Filters</button>
                                </div>
                            </div>
                            {/* Pass delete and edit handlers to the table */}
                            <TransactionTable 
                                transactions={filteredTransactions} 
                                openNoteModal={openNoteModal}
                                handleDeleteTransaction={handleDeleteTransaction}
                                openTxModal={openTxModal}
                            />
                        </section>
                    </div>

                    <ActivityLog activity={model.activity} />
                </div>
            </div>

            {/* Transaction Modal (Add/Edit) */}
            <RetroModal
                open={activeModal === 'tx'}
                onSave={handleTxSubmit}
                onClose={closeModals}
                title={editTxId ? 'Edit Transaction' : 'Add Transaction'}>
                {/* Form data and handlers are passed to the memoized component */}
                <TransactionForm txFormData={txFormData} handleTxChange={handleTxChange} />
            </RetroModal>

            {/* Governance Modal */}
            <RetroModal
                open={activeModal === 'gov'}
                onSave={handleGovSubmit}
                onClose={closeModals}
                title="Edit Responsible Party">
                <GovernanceForm govFormData={govFormData} handleGovChange={handleGovChange} />
            </RetroModal>

            {/* Note View Modal */}
            <RetroModal
                open={activeModal === 'note'}
                onSave={closeModals}
                onClose={closeModals}
                title="Transaction Note / Receipt Reference"
                saveLabel="Close">
                <div className="p-2 bg-gray-50 border rounded text-sm whitespace-pre-wrap">
                    {noteModalData || 'No note/reference provided for this transaction.'}
                </div>
            </RetroModal>

        </div>
    );
};

export default Wallet;