import React, { useState } from 'react';

const CardContainer = ({ title, headerContent, children, className = "" }) => (
    <div className={`bg-white shadow-md border text-black ${className}`}>
        <div className={`flex justify-between ${title === 'Tax' ? 'back-color text-white': 'background-color text-black'} p-2 items-center border-b`}>
            <h2 className="text-sm font-bold">{title}</h2>
            {headerContent}
        </div>
        {children}
    </div>
);

const PayStubRow = ({ dates, gross, net, showAmounts }) => {
    const formatAmount = (amount, isNet = false) => {
        if (!showAmounts) {
            return '••••'; 
        }
        return `$${parseFloat(amount).toFixed(2)}`;
    };

    return (
        <div className="flex justify-between py-2 border-b p-2 last:border-b-0">
            <span className="text-balck font-medium">{dates}</span>
            <div className="text-right font-semibold">
                <span className="text-black">Gross {formatAmount(gross)}</span>
                <span className="text-black ml-4"> • Net {formatAmount(net)}</span>
            </div>
        </div>
    );
};

const TaxInfoPair = ({ label, value }) => (
    <div className="flex p-2">
        <span className="w-1/3 text-black font-medium">{label}</span>
        <span className={`w-2/3 font-semibold `}>
            {value}
        </span>
    </div>
);

const PayTax = () => {
    const [showAmounts, setShowAmounts] = useState(false);

    const toggleAmounts = () => {
        setShowAmounts(prev => !prev);
    };

    const payStubsData = [
        { id: 1, dates: "2025-10-01 → 2025-10-15", gross: "6,458.33", net: "4,213.90" },
        { id: 2, dates: "2025-09-16 → 2025-09-30", gross: "6,458.33", net: "4,208.10" },
    ];

    const taxBankData = {
        residence: "CA, USA",
        taxId: "•••-••-1234",
        bank: "First Union",
        account: "•••••••5678"
    };

    return (
        <div className="space-y-6">
            
            <CardContainer 
                title="Pay Stubs"
                headerContent={
                    <button 
                        onClick={toggleAmounts}
                        className="retro-btn text-sm">
                        {showAmounts ? 'Hide Amounts' : 'Show Amounts'}
                    </button>
                }>
                <div className="space-y-1">
                    {payStubsData.map(stub => (
                        <PayStubRow 
                            key={stub.id}
                            dates={stub.dates}
                            gross={stub.gross}
                            net={stub.net}
                            showAmounts={showAmounts}
                        />
                    ))}
                </div>
            </CardContainer>

            <CardContainer title="Tax">
                <div className="space-y-1">
                    <TaxInfoPair label="Tax Residence" value={taxBankData.residence} />
                    <TaxInfoPair label="Tax ID" value={taxBankData.taxId} />
                    <TaxInfoPair label="Bank" value={taxBankData.bank} />
                    <TaxInfoPair label="Account" value={taxBankData.account} />
                </div>
            </CardContainer>
        </div>
    );
}

export default PayTax;