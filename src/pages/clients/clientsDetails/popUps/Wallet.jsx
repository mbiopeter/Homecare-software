import React, { useState } from "react";
import { RetroModal } from "../../../../components/RetroModal";

export const DepositModal = ({ isOpen, onClose, onDeposit }) => {
    const [amount, setAmount] = useState("");
    const [reason, setReason] = useState("");

    const handleSave = () => {
        onDeposit(amount, reason);
        setAmount("");
        setReason("");
    };

    return (
        <RetroModal open={isOpen} onClose={onClose} title="Deposit Funds" onSave={handleSave}>
            <div className="space-y-3">
                <label className="block">
                    Amount:
                    <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full retro-input"
                    />
                </label>
                <label className="block">
                    Reason:
                    <textarea
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        className="w-full retro-input"
                    />
                </label>
            </div>
        </RetroModal>
    );
};

export const WithdrawModal = ({ isOpen, onClose, onWithdraw }) => {
    const [amount, setAmount] = useState("");
    const [reason, setReason] = useState("");

    const handleSave = () => {
        onWithdraw(amount, reason);
        setAmount("");
        setReason("");
    };

    return (
        <RetroModal open={isOpen} onClose={onClose} title="Withdraw Funds" onSave={handleSave}>
            <div className="space-y-3">
                <label className="block">
                    Amount:
                    <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full retro-input"
                    />
                </label>
                <label className="block">
                    Reason:
                    <textarea
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        className="w-full retro-input"
                    />
                </label>
            </div>
        </RetroModal>
    );
};

export const SetBalanceModal = ({ isOpen, onClose, onSetBalance }) => {
    const [amount, setAmount] = useState("");

    const handleSave = () => {
        onSetBalance(amount);
        setAmount("");
    };

    return (
        <RetroModal open={isOpen} onClose={onClose} title="Set Balance" onSave={handleSave}>
            <div className="space-y-3">
                <label className="block">
                    Amount:
                    <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full retro-input"
                    />
                </label>
            </div>
        </RetroModal>
    );
};

export const SetCreditsModal = ({ isOpen, onClose, onSetCredits }) => {
    const [amount, setAmount] = useState("");

    const handleSave = () => {
        onSetCredits(amount);
        setAmount("");
    };

    return (
        <RetroModal open={isOpen} onClose={onClose} title="Set Credits" onSave={handleSave}>
            <div className="space-y-3">
                <label className="block">
                    Credits:
                    <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full retro-input"
                    />
                </label>
            </div>
        </RetroModal>
    );
};
