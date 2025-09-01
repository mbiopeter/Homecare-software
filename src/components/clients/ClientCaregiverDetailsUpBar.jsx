import React, { useContext, useEffect, useState, useRef } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { DeleteCaregiverApi } from '../../api/DeleteUsersApi';
import { ToastContainer, toast } from 'react-toastify';
import { ItemsContext } from '../../api/FetchContextApi';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

const ClientCaregiverDetailsUpBar = () => {
    const { category, clientName, clientId } = useParams();
    const decodedName = decodeURIComponent(clientName);

    const { allClientDetails, allCaregiverDetails } = useContext(ItemsContext);

    const [selectedClient, setSelectedClient] = useState({});
    const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState(null);
    const [activeBar, setActiveBar] = useState('PROFILE');
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [deleteLoading, setDeleteLoading] = useState(false);

    const navDropdownRef = useRef(null);
    const mobileMenuRef = useRef(null);
    const location = useLocation();

    useEffect(() => {
        const client = allClientDetails?.find(
            (c) => String(c.clientId) === String(clientId)
        );

        const caregiver = allCaregiverDetails?.find(
            (c) => String(c.caregiverId) === String(clientId)
        );
        setSelectedClient(client || {});
        category === 'caregiver' ? setSelectedClient(caregiver || {}) : setSelectedClient(client || {});
    }, [clientId, allClientDetails, allCaregiverDetails, category]);

    useEffect(() => {
        const pathSegments = location.pathname.split('/');
        const currentActiveLink = pathSegments[pathSegments.length - 2].toUpperCase();
        const fullPath = location.pathname;

        const navLinks = category === 'caregiver' ? caregiverNavLinks : clientNavLinks;

        let foundLink = navLinks.find(
            (item) => item.link === fullPath || item.link.endsWith(`/${currentActiveLink}/${clientName}/${clientId}`)
        );

        if (!foundLink) {
            navLinks.forEach(item => {
                if (item.dropdown) {
                    const dropdownItem = item.dropdown.find(dropItem => dropItem.link === fullPath);
                    if (dropdownItem) {
                        foundLink = item;
                    }
                }
            });
        }
        
        if (foundLink) {
            setActiveBar(foundLink.name);
        } else {
            setActiveBar('PROFILE');
        }

    }, [location.pathname, category, clientName, clientId]);


    const clientNavLinks = [
        { name: 'PROFILE', link: `/${category}/profile/${clientName}/${clientId}` },
        { name: 'CALENDER', link: `/${category}/calendar/${clientName}/${clientId}` },
        { name: 'SCHEDULE', link: `/${category}/shedule/${clientName}/${clientId}` },
        { name: 'POC', link: `/${category}/care-notes/${clientName}/${clientId}` },
        { name: 'ALERTS', link: `/${category}/alerts/${clientName}/${clientId}` },
        { name: 'NOTES', link: `/${category}/notesLog/${clientName}/${clientId}` },
        { name: 'RESPONSIVE PARTIES', link: `/${category}/responsive-parties/${clientName}/${clientId}` },
        { name: 'BILLING', link: `/${category}/billing/${clientName}/${clientId}` },
        { name: 'WALLET', link: `/${category}/wallet/${clientName}/${clientId}` },
        { name: 'TRANSACTIONS', link: `/${category}/transactions/${clientName}/${clientId}` },
        { name: 'DOCUMENTS', link: `/${category}/documents/${clientName}/${clientId}` },
        { name: 'HEALTHCARE', link: `/${category}/healthcare/${clientName}/${clientId}` },
        { name: 'INCIDENTS', link: `/${category}/incidents/${clientName}/${clientId}` },
        { name: 'ADL', link: `/${category}/adl/${clientName}/${clientId}` },
        { name: 'SERVICES', link: `/${category}/service/${clientName}/${clientId}` },
/*         { name: 'ATTRIBUTES FORMS', link: `/${category}/attributes/${clientName}/${clientId}` },
        { name: 'CUSTOM FIELDS', link: `/${category}/customeFields/${clientName}/${clientId}` },
        { name: 'NOTES LIST', link: `/${category}/notes-list/${clientName}/${clientId}` }, */
    ];

    const caregiverNavLinks = [
        { name: 'PROFILE', link: `/caregiver/profile/${clientName}/${clientId}` },
        { name: 'CALENDER', link: `/caregiver/calendar/${clientName}/${clientId}` },
        { name: 'CERTIFICATIONS & EVALUATIONS', link: `/caregiver/certifications/${clientName}/${clientId}` },
        { name: 'AVAILABILITY BLOCKS', link: `/caregiver/availability/${clientName}/${clientId}` },
        { name: 'PAY DETAILS', link: `/caregiver/payDetails/${clientName}/${clientId}` },
        { name: 'DOCUMENTS', link: `/caregiver/documents/${clientName}/${clientId}` },
        { name: 'FORMS', link: `/caregiver/form/${clientName}/${clientId}` },
        {
            name: 'REPORTS',
            link: `/${category}/reports/monthly/${clientName}/${clientId}`,
            dropdown: [
                { name: 'MONTHLY', link: `/${category}/reports/monthly/${clientName}/${clientId}` },
                { name: 'PAYROLL', link: `/${category}/reports/payroll/${clientName}/${clientId}` },
                { name: 'MISSED VISITS', link: `/${category}/reports/missed/${clientName}/${clientId}` },
                { name: 'PATIENT SATISFACTION', link: `/${category}/reports/patient/${clientName}/${clientId}` }
            ]
        }
    ];

    const navLinks = category === 'caregiver' ? caregiverNavLinks : clientNavLinks;

    const handleQuickView = () => setIsQuickViewOpen(true);
    const handleDelete = () => setIsDeleteModalOpen(true);
    const toggleMenu = () => setIsMenuOpen(prev => !prev);


    const datatype = category === 'allClients' ? 'Client' : 'Caregiver';
    const rootRoute = category === 'allClients' ? 'clients' : 'caregivers';

    /*     const handleDeleteUser = async () => {
            setDeleteLoading(true)
            try{
                const response = await DeleteCaregiverApi(clientId,datatype);
    
                if(response){
                    if (category === 'allClients') {
                        setAllClients(prev => prev.filter(client => client.clientId !== clientId));
                    } else {
                        setAllCaregivers(prev => prev.filter(caregiver => caregiver.caregiverId !== clientId));
                    }
    
                    toast.success(`${decodedName} successfully deleted`, {
                        position: "top-left",
                    });
    
                    navigate(`/${rootRoute}`)
                }
            }catch(error){
                toast.error(`unable to delete ${decodedName} at the moment`, {
                    position: "top-left",
                });
            }finally{
                setDeleteLoading(false);
            }
        }
     */

    return (
        <div className="flex flex-col">
            {isQuickViewOpen && (
                <div className="fixed inset-0 bg-transparent backdrop-blur-xsm backdrop-brightness-30 z-50 flex justify-center items-center">
                    <div className="bg-white p-6 rounded-lg max-w-md w-full">
                        <h2 className="text-xl font-bold mb-4">Quick View - {decodedName}</h2>
                        <div className="space-y-2">
                            <p><strong>Address:</strong> {selectedClient?.street}</p>
                            <p><strong>Mobile:</strong> {selectedClient?.phone}</p>
                        </div>
                        <div className="mt-4 flex justify-end">
                            <button onClick={() => setIsQuickViewOpen(false)} className="bg-red-600 text-white px-4 py-2 rounded">
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {isDeleteModalOpen && (
                <div className="fixed inset-0 bg-[#0000002f] z-50 flex justify-center items-center">
                    <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full overflow-hidden">
                        <div className="flex items-center px-6 py-4 border-b border-gray-200">
                            <div className="flex-shrink-0 bg-red-100 p-2 rounded-full">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-6 w-6 text-red-600"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.662 1.732-3L13.732 4c-.77-1.338-2.694-1.338-3.464 0L4.34 16c-.77 1.338.192 3 1.732 3z"
                                    />
                                </svg>
                            </div>
                            <h2 className="ml-3 text-lg font-semibold text-gray-900">
                                Confirm Deletion
                            </h2>
                        </div>
                        <div className="px-6 py-5 text-gray-700">
                            <p>
                                You are about to permanently delete{" "}
                                <strong className="text-gray-900">{decodedName}</strong>.
                            </p>
                            <p className="mt-1 text-sm text-gray-500">
                                This action is irreversible and the data will be lost.
                            </p>
                        </div>
                        <div className="px-6 py-4 bg-gray-50 flex justify-end space-x-3 border-t border-gray-200">
                            <button
                                onClick={() => setIsDeleteModalOpen(false)}
                                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition">
                                Cancel
                            </button>
                            <button
                                onClick={
                                    /* handleDeleteUser */
                                    () => { }
                                }
                                className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition">
                                {deleteLoading ? 'Deleting...' : 'Delete'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Header */}
            <div className="bg-red-600 text-white px-6 py-3">
                <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-4">
                        <h1 className="text-[16px] font-bold">
                            {decodedName}
                            <span className="bg-white ml-2 text-red-600 text-sm px-2 py-0.5 rounded">{selectedClient?.user?.chatStatus}</span>
                        </h1>
                        <button className="text-white hidden md:block">&lt;</button>
                        <button className="text-white hidden md:block">&gt;</button>
                    </div>
                    <div className="flex space-x-2">
                        <button onClick={handleQuickView} className="flex items-center bg-white text-red-600 px-3 py-1 text-[11px] rounded">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            <span className="hidden md:inline">Quick View</span>
                        </button>
                        <button onClick={handleDelete} className="bg-white text-red-600 px-3 py-1 text-sm rounded">
                            <span className="hidden md:inline">Delete</span>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:hidden" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                        </button>
                    </div>
                </div>
                <div className="mt-2 text-sm hidden md:block">
                    <p>{selectedClient?.street}, {selectedClient?.zip}</p>
                    <p>{selectedClient?.phone} (mobile) · {selectedClient?.city}</p>
                </div>
            </div>

            {/* NavLinks Bar */}
            <div className="bg-red-600 text-white px-6 py-0 relative">
                <div className="md:hidden flex justify-between items-center py-2">
                    <h2 className="text-sm font-bold">{activeBar}</h2>
                    <button onClick={toggleMenu} className="text-white">
                        <MenuIcon />
                    </button>
                </div>

                {/* Mobile Menu */}
                <div ref={mobileMenuRef} className={`fixed top-0 left-0 h-full w-full bg-red-600 z-40 transform ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out md:hidden`}>
                    <div className="flex justify-end p-4">
                        <button onClick={toggleMenu} className="text-white">
                            <CloseIcon />
                        </button>
                    </div>
                    <nav className="flex flex-col p-4 space-y-2">
                        {navLinks.map((item, index) => (
                            <div key={index}>
                                <div className="flex items-center justify-between">
                                    <Link
                                        to={item.link}
                                        className="block text-white text-[16px] font-[500] py-2 hover:bg-red-700 rounded w-full"
                                        onClick={() => {
                                            setActiveBar(item.name);
                                            setOpenDropdown(null);
                                            setIsMenuOpen(false);
                                        }}
                                    >
                                        {item.name}
                                    </Link>
                                    {item.dropdown && (
                                        <button
                                            onClick={() => setOpenDropdown(prev => prev === item.name ? null : item.name)}
                                            className="text-white p-2"
                                        >
                                            {openDropdown === item.name ? '▲' : '▼'}
                                        </button>
                                    )}
                                </div>
                                {item.dropdown && openDropdown === item.name && (
                                    <div className="flex flex-col pl-4 mt-2 space-y-1">
                                        {item.dropdown.map((dropItem, dropIndex) => (
                                            <Link
                                                to={dropItem.link}
                                                key={dropIndex}
                                                className="block px-4 py-2 text-sm text-red-100 hover:bg-red-700 rounded"
                                                onClick={() => {
                                                    setActiveBar(item.name);
                                                    setOpenDropdown(null);
                                                    setIsMenuOpen(false);
                                                }}
                                            >
                                                {dropItem.name}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </nav>
                </div>

                {/* Desktop NavLinks */}
                <div className="hidden md:flex flex-row overflow-x-auto gap-3 text-[12px] whitespace-nowrap scrollbar-hide">
                    {navLinks.map((item, index) => (
                        <div key={index} className="relative group">
                            <Link to={item.link} className="flex gap-[5px] flex-col items-center" onClick={() => setActiveBar(item.name)}>
                                <span className={`text-white text-[10px] font-bold text-nowrap mb-[5px]`}>
                                    {item.name}
                                </span>
                                <span className={`absolute -bottom-[0px] left-0 h-[3px] bg-white rounded-0 ${activeBar === item.name ? 'w-full' : 'w-0 group-hover:w-full transition-all duration-300'}`}></span>
                            </Link>
                            {item.dropdown && (
                                <div className="absolute top-full right-0 mt-0 w-48 bg-white rounded shadow-lg z-100 hidden group-hover:block">
                                    {item.dropdown.map((dropItem, dropIndex) => (
                                        <Link to={dropItem.link} key={dropIndex} className="block px-4 py-2 text-[12px] text-gray-800 hover:bg-gray-100" onClick={() => setOpenDropdown(null)}>
                                            {dropItem.name}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
            <ToastContainer />
        </div>
    );
};

export default ClientCaregiverDetailsUpBar;