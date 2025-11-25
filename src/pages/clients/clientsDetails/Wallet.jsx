import React, { useState, useEffect } from "react";
import { DepositModal, WithdrawModal, SetBalanceModal, SetCreditsModal } from "./popUps/Wallet";

const Wallet = () => {
    const [transactions, setTransactions] = useState(() => {
        const saved = localStorage.getItem("transactions");
        return saved ? JSON.parse(saved) : [];
    });

    const [balance, setBalance] = useState(() => {
        const saved = localStorage.getItem("balance");
        return saved ? parseFloat(saved) : 0;
    });

    const [credits, setCredits] = useState(() => {
        const saved = localStorage.getItem("credits");
        return saved ? parseFloat(saved) : 100; // default 100
    });

    const [isDepositOpen, setIsDepositOpen] = useState(false);
    const [isWithdrawOpen, setIsWithdrawOpen] = useState(false);
    const [isSetBalanceOpen, setIsSetBalanceOpen] = useState(false);
    const [isSetCreditsOpen, setIsSetCreditsOpen] = useState(false);

    useEffect(() => {
        localStorage.setItem("transactions", JSON.stringify(transactions));
        localStorage.setItem("balance", balance.toString());
        localStorage.setItem("credits", credits.toString());
    }, [transactions, balance, credits]);

    useEffect(() => {
        if (balance === 0) setIsSetBalanceOpen(true);
    }, [balance]);

    const handleDeposit = (amount, reason) => {
        const amt = parseFloat(amount);
        if (!isNaN(amt) && amt > 0) {
            const newTransaction = {
                id: Date.now(),
                type: "Deposit",
                amount: amt,
                date: new Date().toLocaleDateString(),
                reason,
            };
            setTransactions([...transactions, newTransaction]);
            setBalance(balance + amt);
        }
        setIsDepositOpen(false);
    };

    const handleWithdraw = (amount, reason) => {
        const amt = parseFloat(amount);
        if (isNaN(amt) || amt <= 0) {
            setIsWithdrawOpen(false);
            return;
        }

        if (amt <= balance) {
            setBalance(balance - amt);
        } else if (amt <= balance + credits) {
            const remaining = amt - balance;
            setBalance(0);
            setCredits(credits - remaining);
        } else {
            alert("Insufficient balance and credits. Transaction failed!");
            setIsWithdrawOpen(false);
            return;
        }

        const newTransaction = {
            id: Date.now(),
            type: "Withdrawal",
            amount: amt,
            date: new Date().toLocaleDateString(),
            reason,
        };
        setTransactions([...transactions, newTransaction]);
        setIsWithdrawOpen(false);
    };

    const handleSetBalance = (amount) => {
        const amt = parseFloat(amount);
        if (!isNaN(amt) && amt >= 0) setBalance(amt);
        setIsSetBalanceOpen(false);
    };

    const handleSetCredits = (amount) => {
        const amt = parseFloat(amount);
        if (!isNaN(amt) && amt >= 0) setCredits(amt);
        setIsSetCreditsOpen(false);
    };

    return (
        <div className="w-full h-screen fixed px-2 p-2 font-sans pb-38">
            <DepositModal
                isOpen={isDepositOpen}
                onClose={() => setIsDepositOpen(false)}
                onDeposit={handleDeposit}
            />
            <WithdrawModal
                isOpen={isWithdrawOpen}
                onClose={() => setIsWithdrawOpen(false)}
                onWithdraw={handleWithdraw}
            />
            <SetBalanceModal
                isOpen={isSetBalanceOpen}
                onClose={() => setIsSetBalanceOpen(false)}
                onSetBalance={handleSetBalance}
            />
            <SetCreditsModal
                isOpen={isSetCreditsOpen}
                onClose={() => setIsSetCreditsOpen(false)}
                onSetCredits={handleSetCredits}
            />

            <div className="h-full overflow-y-auto">
                <div className="flex flex-col gap-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="background-color p-2 border">
                            <h2 className="text-2xl font-bold mb-4">Wallet</h2>
                            <div className="space-y-4">
                                <div className="flex justify-between pb-2 text-[13px]">
                                    <span className="text-black font-medium text-xl">Current Balance:</span>
                                    <span className="text-xl font-semibold text-green-600">
                                        ${balance.toFixed(2)}
                                    </span>
                                </div>
                                <div className="flex justify-between pb-2 text-[13px]">
                                    <span className="text-black font-medium text-xl">Available Credits:</span>
                                    <span className="text-lg font-semibold">
                                        ${credits.toFixed(2)}
                                    </span>
                                </div>
                                <div className="grid grid-cols-2 gap-3 mt-4">
                                    <button
                                        onClick={() => setIsDepositOpen(true)}
                                        className="bg-green-600 retro-btn"
                                    >
                                        Deposit
                                    </button>
                                    <button
                                        onClick={() => setIsWithdrawOpen(true)}
                                        className="bg-blue-600 retro-btn"
                                    >
                                        Withdraw
                                    </button>
                                    <button
                                        onClick={() => setIsSetBalanceOpen(true)}
                                        className="bg-yellow-500 retro-btn"
                                    >
                                        Set Balance
                                    </button>
                                    <button
                                        onClick={() => setIsSetCreditsOpen(true)}
                                        className="bg-purple-600 retro-btn text-white"
                                    >
                                        Set Credits
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="background-color border p-2 w-full">
                            <h3 className="text-xl font-semibold mb-4">Deposits & Withdrawals</h3>
                            <div className="space-y-2 max-h-60 overflow-y-auto pr-2 text-[13px]">
                                {transactions.length === 0 && <div>No transactions yet</div>}
                                {transactions.map((transaction) => (
                                    <div
                                        key={transaction.id}
                                        className="flex flex-col pb-2 border-b"
                                    >
                                        <div className="flex justify-between">
                                            <span className="text-black">{transaction.date}</span>
                                            <span
                                                className={`font-medium ${
                                                    transaction.type === "Deposit"
                                                        ? "text-green-600"
                                                        : "text-red-600"
                                                }`}
                                            >
                                                {transaction.type} ${transaction.amount.toFixed(2)}
                                            </span>
                                        </div>
                                        {transaction.reason && (
                                            <div className="text-gray-700 text-sm">
                                                Reason: {transaction.reason}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Wallet;
