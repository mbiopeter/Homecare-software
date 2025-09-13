import React, { useState } from 'react';
import { IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import {DepositPopup, WithdrawPopup, CreatePaymentMethodPopup, AutoPaymentPopup} from './popUps/Wallet';

const Wallet = () => {
    const transactions = [
        { id: 1, type: 'Deposit', amount: '$500.00', date: '2024-03-01' },
        { id: 2, type: 'Withdrawal', amount: '$200.00', date: '2024-03-05' },
        { id: 3, type: 'Deposit', amount: '$300.00', date: '2024-03-10' },
    ];

    const cards = [
        { id: 1, name: "Visa", number: "**** 1234" },
        { id: 2, name: "MasterCard", number: "**** 5678" },
    ];

    const [isDepositOpen, setIsDepositOpen] = useState(false);
    const [isWithdrawOpen, setIsWithdrawOpen] = useState(false);
    const [isCreatePaymentMethodOpen, setIsCreatePaymentMethodOpen] = useState(false);
    const [isAutoPaymentOpen, setIsAutoPaymentOpen] = useState(false);

    // Functions to handle opening and closing popups
    const openDepositPopup = () => setIsDepositOpen(true);
    const closeDepositPopup = () => setIsDepositOpen(false);

    const openWithdrawPopup = () => setIsWithdrawOpen(true);
    const closeWithdrawPopup = () => setIsWithdrawOpen(false);

    const openCreatePaymentMethodPopup = () => setIsCreatePaymentMethodOpen(true);
    const closeCreatePaymentMethodPopup = () => setIsCreatePaymentMethodOpen(false);

    const openAutoPaymentPopup = () => setIsAutoPaymentOpen(true);
    const closeAutoPaymentPopup = () => setIsAutoPaymentOpen(false);

    const handleDeposit = (data) => {
        console.log("Deposit data:", data);
    };

    const handleWithdraw = (data) => {
        console.log("Withdraw data:", data);
    };

    const handleCreateCard = (data) => {
        console.log("New Card Created:", data);
    };

    const handleToggleAutoPayment = (data) => {
        console.log("Auto Payment Setting:", data);
    };

    return (
        <div className="w-full h-screen fixed px-10 p-6 font-sans pb-38">
            <DepositPopup
                isOpen={isDepositOpen}
                onClose={closeDepositPopup}
                onDeposit={handleDeposit}
                cards={cards}
            />
            <WithdrawPopup
                isOpen={isWithdrawOpen}
                onClose={closeWithdrawPopup}
                onWithdraw={handleWithdraw}
                cards={cards}
            />
            <CreatePaymentMethodPopup
                isOpen={isCreatePaymentMethodOpen}
                onClose={closeCreatePaymentMethodPopup}
                onCreateCard={handleCreateCard}
            />
            <AutoPaymentPopup
                isOpen={isAutoPaymentOpen}
                onClose={closeAutoPaymentPopup}
                onToggleAutoPayment={handleToggleAutoPayment}
                cards={cards}
            />
            <div className="h-full w-[100vw] overflow-y-auto pr-14">
                <div className='flex flex-col gap-6'>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        <div className="background-color p-2 border">
                            <h2 className="text-2xl font-bold mb-4">Wallet</h2>
                            <div className="space-y-4">
                                <div className="flex justify-between pb-2 text-[13px]">
                                    <span className="text-black font-medium">Current Balance:</span>
                                    <span className="text-xl font-semibold text-green-600">$600.00</span>
                                </div>
                                <div className="flex justify-between pb-2 text-[13px]">
                                    <span className="text-black font-medium">Available Credits:</span>
                                    <span className="text-lg font-semibold">$100.00</span>
                                </div>
                                <div className="pb-2 text-[13px]">
                                    <span className="text-black font-medium">Payment Methods Linked:</span>
                                    <ul className="list-disc list-inside mt-2">
                                        {cards.length > 0 ? (
                                            cards.map((method) => (
                                                <li key={method.id} className="flex justify-between items-center">
                                                    {method.name} {method.number}
                                                    <IconButton aria-label="delete" size="small" className="text-red-500">
                                                        <DeleteIcon fontSize="inherit" className="text-red-500"/>
                                                    </IconButton>
                                                </li>
                                            ))
                                        ) : (
                                            <li>None</li>
                                        )}
                                    </ul>
                                </div>
                                <div className="flex justify-between text-[13px]">
                                    <span className="text-black font-medium">Auto-Payment Setup:</span>
                                    <span className="text-lg">Enabled</span>
                                </div>
                                <div className="grid grid-cols-2 gap-3 mt-4">
                                    <button onClick={openDepositPopup} className="bg-green-600 retro-btn">
                                        Deposit
                                    </button>
                                    <button onClick={openWithdrawPopup} className="bg-blue-600 retro-btn">
                                        Withdraw
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="background-color border p-2 w-full">
                            <h3 className="text-xl font-semibold mb-4">Deposits & Withdrawals</h3>
                            <div className="space-y-2 max-h-60 overflow-y-auto pr-2 text-[13px]">
                                {transactions.map((transaction) => (
                                    <div key={transaction.id} className="flex justify-between pb-2">
                                        <span className="text-black">{transaction.date}</span>
                                        <span className={`font-medium ${transaction.type === 'Deposit' ? 'text-green-600' : 'text-red-600'}`}>{transaction.type} {transaction.amount}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="col-span-2 p-2 w-full border">
                        <h3 className="text-[16px] font-semibold mb-4 text-black">Manage Payment Methods & Auto-Payment</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="background-color p-2 border text-[13px]">
                                <h4 className="text-lg font-medium textblack mb-2">Add/Remove Payment Methods</h4>
                                <p className="text-black mb-3">Manage your linked payment methods securely.</p>
                                <button onClick={openCreatePaymentMethodPopup} className="w-full  retro-btn py-2">Manage</button>
                            </div>
                            <div className="background-color p-2 border text-[13px]">
                                <h4 className="text-lg font-medium textblack mb-2">Auto-Payment Settings</h4>
                                <p className="text-black mb-3">Enable or disable automatic payments with a single click.</p>
                                <button  onClick={openAutoPaymentPopup} className="w-full retro-btn py-2">Enable/Disable</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Wallet;
