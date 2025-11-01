import React from 'react';

const compensationData = {
    baseSalary: "$190,000.00",
    bonusTarget: "15%",
    equity: "RSU 10000/4y",
    paySchedule: "Biweekly",
    
    taxesEst: "$3,100.00",
    netEst: "$5,200.00",
};

const payrollBankingData = {
    taxResidence: "CA, USA",
    taxID: "••• ••• •••", 
    bank: "First Union", 
    account: "•••••••",
};

const payStubData = [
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
            Gross <span className="font-semibold text-gray-800">{stub.gross}</span> • Net <span className="font-semibold text-green-600">{stub.net}</span>
        </span>
    </div>
);


const Compensation = () => {
    
    const handleShowHide = () => alert("Toggling visibility of salary/amounts.");
    
    return (
        <div className="space-y-6">
            
            {/* Compensation Section */}
            <div className="background-color shadow-md border text-gray-900">
                <div className="flex justify-between border-b p-2 table-background-color items-center mb-4">
                    <h2 className="text-[18px] font-bold text-gray-800">Compensation</h2>
                </div>
                
                <div className="space-y-1 p-2">
                    <InfoPair label="Base Salary" value={compensationData.baseSalary} />
                    <InfoPair label="Bonus Target" value={compensationData.bonusTarget} />
                    <InfoPair label="Equity" value={compensationData.equity} />
                    <InfoPair label="Pay Schedule" value={compensationData.paySchedule} />
                </div>
            </div>
            
            {/* Payroll & Banking Section */}
            <div className="background-color shadow-md border text-gray-900">
                <h2 className="text-[18px] border-b p-2 font-bold table-background-color text-gray-800 mb-4">Payroll & Banking</h2>
                <div className="mb-6 space-y-1 border-b pb-4 p-2">
                    <InfoPair label="Taxes (est.)" value={compensationData.taxesEst} />
                    <InfoPair label="Net (est.)" value={compensationData.netEst} />
                </div>

                {/* Pay Stubs List */}
                <div className="mb-6 p-2">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Pay Stubs</h3>
                    <div className="space-y-2">
                        {payStubData.map((stub, index) => (
                            <PayStubRow key={index} stub={stub} />
                        ))}
                    </div>
                </div>

                {/* Tax & Bank Details */}
                <div className="space-y-1 p-2">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Tax & Bank Details</h3>
                    <InfoPair label="Tax Residence" value={payrollBankingData.taxResidence} />
                    <InfoPair label="Tax ID" value={payrollBankingData.taxID} />
                    <InfoPair label="Bank" value={payrollBankingData.bank} />
                    <InfoPair label="Account" value={payrollBankingData.account} />
                </div>
            </div>
            
        </div>
    );
}

export default Compensation;