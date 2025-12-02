import React, { useState } from 'react';
import { RetroModal } from '../../components/RetroModal';


const initialCompensationData = {
    baseSalary: "$190,000.00",
    bonusTarget: "15%",
    equity: "RSU 10000/4y",
    paySchedule: "Biweekly",

    taxesEst: "$3,100.00",
    netEst: "$5,200.00",
};

const initialPayrollBankingData = {
    taxResidence: "CA, USA",
    taxID: "••• ••• •••",
    bank: "First Union",
    account: "•••••••",
};

const initialPayStubData = [
    { period: "2025-10-01 → 2025-10-15", gross: "$6,458.33", net: "$4,213.90" },
    { period: "2025-09-16 → 2025-09-30", gross: "$6,458.33", net: "$4,208.10" },
];

const InfoPair = ({ label, value }) => (
    <div className="flex py-1">
        <span className="w-1/3 text-gray-700 font-medium">{label}</span>
        <span className="w-2/3 text-gray-800 font-semibold">{value}</span>
    </div>
);

const PayStubRow = ({ stub }) => (
    <div className="flex justify-between items-center py-1">
        <span className="text-gray-700">{stub.period}</span>
        <span className="text-sm text-gray-600">
            Gross <span className="font-semibold text-gray-800">{stub.gross}</span> • Net{" "}
            <span className="font-semibold text-green-600">{stub.net}</span>
        </span>
    </div>
);

const Compensation = ({ activeEmployee }) => {

    // DATA STATE
    const [compensationData, setCompensationData] = useState(initialCompensationData);
    const [payrollBankingData, setPayrollBankingData] = useState(initialPayrollBankingData);
    const [payStubData] = useState(initialPayStubData);

    // MODAL STATE
    const [isCompModalOpen, setCompModalOpen] = useState(false);
    const [isBankModalOpen, setBankModalOpen] = useState(false);

    // FORM STATES
    const [compForm, setCompForm] = useState(initialCompensationData);
    const [bankForm, setBankForm] = useState(initialPayrollBankingData);

    // OPEN MODALS
    const openCompModal = () => {
        setCompForm(compensationData);
        setCompModalOpen(true);
    };

    const openBankModal = () => {
        setBankForm(payrollBankingData);
        setBankModalOpen(true);
    };

    // CLOSE MODALS
    const closeCompModal = () => setCompModalOpen(false);
    const closeBankModal = () => setBankModalOpen(false);

    // HANDLE FORM CHANGES
    const handleCompChange = (e) => {
        const { name, value } = e.target;
        setCompForm(prev => ({ ...prev, [name]: value }));
    };

    const handleBankChange = (e) => {
        const { name, value } = e.target;
        setBankForm(prev => ({ ...prev, [name]: value }));
    };

    // SAVE HANDLERS
    const saveCompensation = () => {
        setCompensationData(compForm);
        closeCompModal();
    };

    const saveBanking = () => {
        setPayrollBankingData(bankForm);
        closeBankModal();
    };

    return (
        <div className="space-y-6">

            {/* COMPENSATION SECTION */}
            <div className="bg-white shadow-md border text-gray-900">
                <div className={`flex justify-between ${!activeEmployee ? 'back-color text-white': 'background-color text-black'} border-b p-2  items-center`}>
                    <h2 className="text-[18px] font-bold">Compensation</h2>

                    {activeEmployee && (
                        <button onClick={openCompModal} className="retro-btn text-sm">
                            Edit
                        </button>
                    )}
                </div>

                {/* DISPLAY */}
                <div className="space-y-1 p-2">
                    <InfoPair label="Base Salary" value={compensationData.baseSalary} />
                    <InfoPair label="Bonus Target" value={compensationData.bonusTarget} />
                    <InfoPair label="Equity" value={compensationData.equity} />
                    <InfoPair label="Pay Schedule" value={compensationData.paySchedule} />
                </div>
            </div>

            {/* PAYROLL + BANKING SECTION */}
            <div className="bg-white shadow-md border text-gray-900">
                <div className={`flex justify-between ${!activeEmployee ? 'back-color text-white': 'background-color text-black'} border-b p-2  items-center`}>
                    <h2 className="text-[18px] font-bold">Payroll & Banking</h2>

                    {activeEmployee && (
                        <button onClick={openBankModal} className="retro-btn text-sm">
                            Edit
                        </button>
                    )}
                </div>

                {/* SUMMARY */}
                <div className="mb-6 space-y-1 border-b pb-4 p-2">
                    <InfoPair label="Taxes (est.)" value={compensationData.taxesEst} />
                    <InfoPair label="Net (est.)" value={compensationData.netEst} />
                </div>

                {/* PAY STUBS */}
                <div className="mb-6 p-2">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Pay Stubs</h3>
                    <div className="space-y-2">
                        {payStubData.map((stub, index) => (
                            <PayStubRow key={index} stub={stub} />
                        ))}
                    </div>
                </div>

                {/* TAX + BANK */}
                <div className="space-y-1 p-2">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Tax & Bank Details</h3>
                    <InfoPair label="Tax Residence" value={payrollBankingData.taxResidence} />
                    <InfoPair label="Tax ID" value={payrollBankingData.taxID} />
                    <InfoPair label="Bank" value={payrollBankingData.bank} />
                    <InfoPair label="Account" value={payrollBankingData.account} />
                </div>
            </div>

            {/* COMPENSATION EDIT MODAL */}
            <RetroModal
                open={isCompModalOpen}
                onClose={closeCompModal}
                title="Edit Compensation"
                onSave={saveCompensation}>
                <div className="p-2 space-y-3">
                    {Object.keys(compForm).map((key) => (
                        <div key={key}>
                            <label className="text-sm text-gray-700 font-medium mb-1 block">
                                {key.charAt(0).toUpperCase() + key.slice(1)}
                            </label>
                            <input
                                type="text"
                                name={key}
                                value={compForm[key]}
                                onChange={handleCompChange}
                                className="w-full p-2 border border-gray-400 bg-white shadow-inner focus:outline-none focus:border-blue-500"
                            />
                        </div>
                    ))}
                </div>
            </RetroModal>

            {/* PAYROLL + BANKING EDIT MODAL */}
            <RetroModal
                open={isBankModalOpen}
                onClose={closeBankModal}
                title="Edit Payroll & Banking"
                onSave={saveBanking}>
                <div className="p-2 space-y-3">
                    {Object.keys(bankForm).map((key) => (
                        <div key={key}>
                            <label className="text-sm text-gray-700 font-medium mb-1 block">
                                {key.charAt(0).toUpperCase() + key.slice(1)}
                            </label>

                            <input
                                type="text"
                                name={key}
                                value={bankForm[key]}
                                onChange={handleBankChange}
                                className="w-full p-2 border border-gray-400 bg-white shadow-inner focus:outline-none focus:border-blue-500"
                            />
                        </div>
                    ))}
                </div>
            </RetroModal>

        </div>
    );
};

export default Compensation;
