import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const ClientDetailsUpBar = () => {
    const { category, clientName } = useParams();
    const decodedName = decodeURIComponent(clientName);
    
    // State for client details - this would typically come from a database or context
    const [clientDetails, setClientDetails] = useState({
        address: '1659 Woodland Avenue W, Worth, TX, 76116-4389',
        phoneNumbers: {
            mobile: '222-555-5555',
            home: '555-555-5555'
        },
        status: 'Active'
    });

    // State for Quick View modal
    const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

    // State for Delete confirmation
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const navLinks = [
        { name: 'PROFILE', link: `/${category}/profile/${clientName}` },
        { name: 'CALENDER', link: `/${category}/calendar/${clientName}` },
        { name: 'SCHEDULE', link: `/${category}/shedule/${clientName}` },
        category !== 'caregiver' &&{ name: 'CARE NOTES', link: `/${category}/care-notes/${clientName}` },
        { name: 'NOTES', link: `/${category}/notesLog/${clientName}` },
        category !== 'caregiver' &&{ name: 'RESPONSIVE PARTIES', link: `/${category}/responsive-parties/${clientName}` },
        category !== 'caregiver' &&{ name: 'BILLING', link: `/${category}/billing/${clientName}` },
        category !== 'caregiver' &&{ name: 'WALLET', link: `/${category}/wallet/${clientName}` },
        { name: 'TRANSACTIONS', link: `/${category}/transactions/${clientName}` },
        { name: 'DOCUMENTS', link: `/${category}/documents/${clientName}` },
        category !== 'caregiver' &&{ name: 'HEALTHCARE', link: `/${category}/healthcare/${clientName}` },
        category !== 'caregiver' &&{ name: 'INCIDENTS', link: `/${category}/incidents/${clientName}` },
        { name: 'ADL', link: `/${category}/adl/${clientName}` },
        category !== 'caregiver' &&{ name: 'ATTRIBUTES FORMS', link: `/${category}/attributes/${clientName}` },
        { name: 'CUSTOM FIELDS', link: `/${category}/customeFields/${clientName}` },
        category !== 'caregiver' &&{ name: 'NOTES LIST', link: `/${category}/notes-list/${clientName}` },
        category !== 'caregiver' &&{ name: 'MY-AXIS', link: `/${category}/my-axis/${clientName}` },

        category === 'caregiver' && { name: 'VISIT CHARTS', link: `/${category}/visitcharts/${clientName}` },
        category === 'caregiver' && { name: 'INVOICES', link: `/${category}/invoice/${clientName}` },
        category === 'caregiver' && { name: 'TASK/TODO', link: `/${category}/tasks/${clientName}` },
        category === 'caregiver' && { name: 'ATTACHMENT', link: `/${category}/attachments/${clientName}` },
        category === 'caregiver' && { 
            name: 'REPORTS', 
            link: `/${category}/reports/monthly/${clientName}`, 
            dropdown: [
                { name: 'MONTHLY', link: `/${category}/reports/monthly/${clientName}` },
                { name: 'PAYROLL', link: `/${category}/reports/payroll/${clientName}` },
                { name: 'MISSED VISITS', link: `/${category}/reports/missed/${clientName}` },
                { name: 'PATIENT SATISFACTION', link: `/${category}/reports/patient/${clientName}` }
            ]
        }
    ];

    const [openDropdown, setOpenDropdown] = useState(null);
    const [activeBar, setActiveBar] = useState('PROFILE');

    // Quick View Handler
    const handleQuickView = () => {
        setIsQuickViewOpen(true);
    };

    // Delete Handler
    const handleDelete = () => {
        setIsDeleteModalOpen(true);
    };

    // Confirm Delete
    const confirmDelete = () => {
        // Implement actual delete logic here
        // This might involve calling an API to delete the client
        console.log(`Deleting client: ${decodedName}`);
        // Close modal and potentially redirect
        setIsDeleteModalOpen(false);
    };

    return (
        <div className="flex flex-col">
            {/* Quick View Modal */}
            {isQuickViewOpen && (
                <div className="fixed inset-0 bg-transparent backdrop-blur-xsm backdrop-brightness-30 z-50 flex justify-center items-center">
                    <div className="bg-white p-6 rounded-lg max-w-md w-full">
                        <h2 className="text-xl font-bold mb-4">Quick View - {decodedName}</h2>
                        <div className="space-y-2">
                            <p><strong>Address:</strong> {clientDetails.address}</p>
                            <p><strong>Mobile:</strong> {clientDetails.phoneNumbers.mobile}</p>
                            <p><strong>Home:</strong> {clientDetails.phoneNumbers.home}</p>
                            {/* Add more details as needed */}
                        </div>
                        <div className="mt-4 flex justify-end">
                            <button 
                                onClick={() => setIsQuickViewOpen(false)}
                                className="bg-red-600 text-white px-4 py-2 rounded"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {isDeleteModalOpen && (
                <div className="fixed inset-0 bg-transparent backdrop-blur-sm backdrop-brightness-30 z-50 flex justify-center items-center">
                    <div className="bg-white p-6 rounded-lg max-w-md w-full">
                        <h2 className="text-xl font-bold mb-4">Confirm Delete</h2>
                        <p>Are you sure you want to delete {decodedName}?</p>
                        <div className="mt-4 flex justify-end space-x-2">
                            <button 
                                onClick={() => setIsDeleteModalOpen(false)}
                                className="bg-gray-300 text-black px-4 py-2 rounded"
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={confirmDelete}
                                className="bg-red-600 text-white px-4 py-2 rounded"
                            >
                                Confirm Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Rest of the component remains the same */}
            <div className="bg-red-600 text-white px-6 py-3">
                <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-4">
                        <h1 className="text-[16px] font-bold">{decodedName}
                            <span className="bg-white ml-2 text-red-600 text-sm px-2 py-0.5 rounded">
                                {clientDetails.status}
                            </span>
                        </h1>
                        <button className="text-white">&lt;</button>
                        <button className="text-white">&gt;</button>
                    </div>
                    <div className="flex space-x-2">
                        <button 
                            onClick={handleQuickView}
                            className="flex items-center bg-white text-red-600 px-3 py-1 text-[11px] rounded"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            Quick View
                        </button>
                        <button 
                            onClick={handleDelete}
                            className="bg-white text-red-600 px-3 py-1 text-sm rounded"
                        >
                            Delete
                        </button>
                    </div>
                </div>
                <div className="mt-2 text-sm">
                    <p>{clientDetails.address}</p>
                    <p>
                        {clientDetails.phoneNumbers.mobile} (mobile) · 
                        {clientDetails.phoneNumbers.home} (home)
                    </p>
                </div>
            </div>
            
            <div className="bg-red-600 text-white px-6 py-0">
                <div className="flex flex-row gap-3 text-[12px]">
                    {navLinks.map((item, index) => (
                        <div key={index} className="relative group">
                            <Link to={item.link} 
                                className="flex gap-[5px] flex-col items-center"
                                onClick={() => setActiveBar(item.name)}>
                                <span className={`text-white-600 text-[10px] font-bold text-nowrap mb-[5px] `}>
                                    {item.name}
                                </span>
                                <span className={`absolute -bottom-[0px] left-0 h-[3px] bg-white rounded-0 ${activeBar === item.name ? 'w-full' : 'w-0 group-hover:w-full transition-all duration-300'}`}></span>
                            </Link>
                            {item.dropdown && (
                                <div className="absolute top-full right-0 mt-0 w-48 bg-white rounded shadow-lg z-100 hidden group-hover:block">
                                    {item.dropdown.map((dropItem, dropIndex) => (
                                        <Link 
                                            to={dropItem.link} 
                                            key={dropIndex} 
                                            className="block px-4 py-2 text-[12px] text-gray-800 hover:bg-gray-100"
                                            onClick={() => setOpenDropdown(null)}>
                                            {dropItem.name}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ClientDetailsUpBar;