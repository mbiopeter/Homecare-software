import React, { useContext, useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
// Assuming the useUserRoles is available through a shared context/hook file
import { getGlobalCaregiverDetails, getGlobalClientDetails, useUserRoles, VisitsContext } from '../../api/FetchContextApi'; 
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import user from '../../assets/user.png';
import { DeleteCaregiverApi } from '../../api/DeleteUsersApi';

const ClientCaregiverDetailsUpBar = () => {
    // 👇 Use the hook to get role checking function
    const { hasRole } = useUserRoles();
    const {fetchCaregiversDetails, fetchClientDetails} = useContext(VisitsContext)

    const { category, clientName, clientId } = useParams();
    const [allClientDetails, setAllClientDetails] = useState();
    const [allCaregiverDetails, setAllCaregiverDetails] = useState();

    useEffect(() => {
        const fetcDetails = async () => {
            await fetchCaregiversDetails();
            await fetchClientDetails();

            const clientDetails = getGlobalClientDetails();
            const caregiverDetails = getGlobalCaregiverDetails();      
            setAllClientDetails(clientDetails);
            setAllCaregiverDetails(caregiverDetails);
        }
        fetcDetails();
    },[clientId])



    const [activeTab,setActiveBar] = useState('profile');

    const [selectedEntity, setSelectedEntity] = useState({});
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState(null);

    const location = useLocation();


    const baseClientNavLinks = [
        { name: 'PROFILE', link: `/${category}/profile/${clientName}/${clientId}`, linkName:'profile', roles: ['Admin', 'Case Manager', 'Physician', 'Nurse', 'Therapist','Billing Specialist','IT Support'] },
/*         { name: 'PROFILE1', link: `/${category}/profileI/${clientName}/${clientId}`, linkName:'profile', roles: ['Admin', 'Case Manager', 'Physician', 'Nurse', 'Therapist','Billing Specialist','IT Support'] }, */
        { name: 'SCHEDULE & VISIT', link: `/${category}/calendar/${clientName}/${clientId}`,linkName:'calender', roles: ['Admin', 'Case Manager', 'Physician', 'Nurse', 'Therapist'] },
        /* { name: 'SCHEDULE', link: `/${category}/shedule/${clientName}/${clientId}`,linkName:'shedule', roles: ['Admin', 'Case Manager'] }, */
        { name: 'ADL AND TASKS', link: `/${category}/care-notes/${clientName}/${clientId}`,linkName:'care-notes', roles: ['Admin', 'Case Manager', 'Physician', 'Nurse', 'Therapist'] },
        /* { name: 'ALERTS', link: `/${category}/alerts/${clientName}/${clientId}`,linkName:'alerts', roles: ['Admin', 'Case Manager', 'Physician', 'Nurse', 'Therapist', 'IT Support'] }, */
        /* { name: 'NOTES', link: `/${category}/notesLog/${clientName}/${clientId}`,linkName:'notesLog', roles: ['Admin', 'Case Manager', 'Physician', 'Nurse', 'Therapist'] }, */
        /* { name: 'RESPONSIVE PARTIES', link: `/${category}/responsive-parties/${clientName}/${clientId}`,linkName:'responsive-parties', roles: ['Admin', 'Case Manager'] }, */
        { name: 'BILLING', link: `/${category}/billing/${clientName}/${clientId}`,linkName:'billing', roles: ['Admin', 'Billing Specialist'] },
        { name: 'WALLET', link: `/${category}/wallet/${clientName}/${clientId}`,linkName:'wallet', roles: ['Admin', 'Billing Specialist'] },
        /* { name: 'TRANSACTIONS', link: `/${category}/transactions/${clientName}/${clientId}`,linkName:'transactions', roles: ['Admin', 'Billing Specialist'] }, */
        { name: 'DOCUMENTS', link: `/${category}/documents/${clientName}/${clientId}`,linkName:'documents', roles: ['Admin', 'Case Manager', 'IT Support'] },
        /* { name: 'HEALTHCARE', link: `/${category}/healthcare/${clientName}/${clientId}`,linkName:'healthcare', roles: ['Admin', 'Physician', 'Nurse', 'Therapist'] }, */
        /* { name: 'INCIDENTS', link: `/${category}/incidents/${clientName}/${clientId}`,linkName:'incidents', roles: ['Admin', 'Case Manager'] }, */
    /*     { name: 'ADL AND TASKS', link: `/${category}/adl/${clientName}/${clientId}`,linkName:'adl', roles: ['Admin', 'Case Manager', 'Physician', 'Nurse', 'Therapist'] }, */
        /* { name: 'SERVICES', link: `/${category}/service/${clientName}/${clientId}`,linkName:'service', roles: ['Admin', 'Case Manager'] }, */
        /* { name: 'FORMS', link: `/${category}/form/${clientName}/${clientId}`,linkName:'form', roles: ['Admin', 'Case Manager'] }, */
    ];

    const baseCaregiverNavLinks = [
        { name: 'PROFILE', link: `/caregiver/profile/${clientName}/${clientId}`,linkName:'profile', roles: ['Admin', 'Case Manager', 'Billing Specialist', 'IT Support'] },
        { name: 'SCHEDULE & VISIT', link: `/caregiver/calendar/${clientName}/${clientId}`,linkName:'calendar', roles: ['Admin', 'Case Manager'] },
        { name: 'TIMESHEETS', link: `/caregiver/timeline/${clientName}/${clientId}`,linkName:'documents', roles: ['Admin', 'Case Manager', 'IT Support'] },
        { name: 'CERTIFICATIONS & EVALUATIONS', link: `/caregiver/certifications/${clientName}/${clientId}`,linkName:'certifications', roles: ['Admin', 'Case Manager'] },
        { name: 'AVAILABILITY BLOCKS', link: `/caregiver/availability/${clientName}/${clientId}`,linkName:'availability', roles: ['Admin', 'Case Manager'] },
        { name: 'PAY DETAILS', link: `/caregiver/payDetails/${clientName}/${clientId}`,linkName:'payDetails', roles: ['Admin', 'Billing Specialist'] },
        { name: 'DOCUMENTS', link: `/caregiver/documents/${clientName}/${clientId}`,linkName:'documents', roles: ['Admin', 'Case Manager', 'IT Support'] },
/*         {
            name: 'REPORTS',
            link: `/${category}/reports/monthly/${clientName}/${clientId}`,linkName:'monthly',
            roles: ['Admin', 'Case Manager', 'Billing Specialist'],
            dropdown: [
                { name: 'MONTHLY', link: `/${category}/reports/monthly/${clientName}/${clientId}` },
                { name: 'PAYROLL', link: `/${category}/reports/payroll/${clientName}/${clientId}` },
                { name: 'MISSED VISITS', link: `/${category}/reports/missed/${clientName}/${clientId}` },
                { name: 'PATIENT SATISFACTION', link: `/${category}/reports/patient/${clientName}/${clientId}` }
            ]
        } */
    ];

    // 👇 Filter the links based on the user's role
    const filteredClientLinks = baseClientNavLinks.filter(item => hasRole(item.roles));
    const filteredCaregiverLinks = baseCaregiverNavLinks.filter(item => hasRole(item.roles));

    const navLinks = category === 'caregiver' ? filteredCaregiverLinks : filteredClientLinks;

    const [vitals, setVitals] = useState({
        bloodPressure: 'N/A',
        temperature: 'N/A',
        pulse: 'N/A',
        weight: 'N/A',
        heartRate: 'N/A',
    });

    // Effect to set the selected entity (client or caregiver) and its details
    useEffect(() => {
        const entity = category === 'caregiver'
            ? allCaregiverDetails?.find(c => String(c.caregiverId) === String(clientId))
            : allClientDetails?.find(c => String(c.clientId) === String(clientId));
        setSelectedEntity(entity || {});
    }, [clientId, allClientDetails, allCaregiverDetails, category]);

    // Effect to update vitals when selectedEntity changes
    useEffect(() => {
        if (selectedEntity?.clientVitals?.length > 0) {
            const latestVitals = selectedEntity.clientVitals[selectedEntity.clientVitals.length - 1];
            setVitals({
                bloodPressure: latestVitals.bloodPressure ?? 'N/A',
                temperature: latestVitals.temperature ?? 'N/A',
                pulse: latestVitals.pulse ?? 'N/A',
                weight: latestVitals.weight ?? 'N/A',
                heartRate: latestVitals.heartRate ?? 'N/A',
            });
        }
    }, [selectedEntity]);

    // Effect to handle navigation highlighting
    useEffect(() => {
        const currentPath = location.pathname;
        let foundLink = navLinks.find(item => item.link === currentPath);

        if (!foundLink) {
            for (const item of navLinks) {
                if (item.dropdown) {
                    const dropdownItem = item.dropdown.find(dropItem => dropItem.link === currentPath);
                    if (dropdownItem) {
                        foundLink = item;
                        break;
                    }
                }
            }
        }

        setActiveBar(foundLink?.name || 'PROFILE');
    }, [location.pathname, navLinks]);

    const toggleMenu = () => setIsMenuOpen(prev => !prev);

    const routerLoc = useLocation();

    const pathSegments = routerLoc.pathname.split("/").filter(Boolean);

    useEffect(() => {
        setActiveBar(pathSegments[1]); 
    },[pathSegments])

    const [primaryLicense, setPrimaryLicense] = useState({});
    useEffect(() => {
        if (selectedEntity?.caregiverCertifications?.length > 0) {

            const primary = selectedEntity.caregiverCertifications.find(
                (cert) => !cert.fileUrl
            );

            if (primary) {
                setPrimaryLicense({
                    licenseType: primary.certification || "",
                    licenseNumber: primary.licenseNumber || "",
                    licenseIssuedOn: primary.issuedDate,
                    licenseExpiresOn: primary.expiryDate,
                    issuingState: primary.issuingState || "WA",
                    status: primary.status || "Active / In Good Standing",
                    verificationUrl: primary.verificationUrl || "https://demo.clockincare.com/license/verification",
                });
            }
        }
    }, [selectedEntity]);
    

    return (
        <div className="flex flex-col font-normal text-sm">
            {/* Header Section (Unchanged) */}
            <div className="background-color border-b border-black shadow-[inset_-1px_-1px_0_0_#000,inset_1px_1px_0_0_#fff,inset_-2px_-2px_0_0_#808080,inset_2px_2px_0_0_#dfdfdf] text-black px-2 py-1">
                {/* Mobile Display */}
                <div className="flex justify-between items-center flex-wrap md:hidden">
                    <div className='flex flex-col text-xs'>
                        <h2 className='text-sm text-black font-bold'>{selectedEntity?.name || 'N/A'}</h2>
                        <span>Status: {selectedEntity?.user?.chatStatus || 'N/A'}</span>
                        <span>Phone Number: {selectedEntity?.phone || selectedEntity?.caregiver?.phone || 'N/A'}</span>
                    </div>
                    <button onClick={toggleMenu} className="text-black">
                        <MenuIcon />
                    </button>
                </div>

                {/* Desktop Display (Unchanged) */}
                <div className="hidden md:flex flex-wrap items-center justify-between">
                    <div className='flex items-center gap-4'>
                        <div className='h-20 w-20 retro-shadow p-1 flex items-center justify-center overflow-hidden'>
                            <img src={user} className='w-16 h-16 object-cover' alt="User profile" />
                        </div>
                        <div className='flex flex-row gap-5'>
                            <div className='flex flex-col gap-1 text-xs'>
                                <h2 className={`text-sm text-black font-bold ${category === 'caregiver' && 'text-xl font-semibold'}`}>
                                    Name: {category === 'caregiver'&& '' }{selectedEntity?.name || 'N/A'} {category === 'caregiver'&& `• Caregiver ID: ${selectedEntity.id}`}
                                    {category === 'allClients' &&(<span className='lowercase'>{selectedEntity?.user?.chatStatus || 'N/A'}</span>)}
                                </h2>
                                {category === 'allClients' && <div className='flex items-center gap-4'>
                                    <span>Location: Unit 1 101-A • {selectedEntity?.dateOfBirth || 'N/A'}({selectedEntity.gender || 'UnKnown'}) •   {selectedEntity?.caregiver?.phone || '70987654321'}</span>
                                </div>}
                                {category === 'allClients' && <div className="mt-1 flex gap-2">
                                    <span >Allergy: Penicillin</span> •
                                    <span >Fall Risk: <span className='text-red-600'>High</span></span> •
                                    <span >Code: Full</span> •
                                    <span >Dx: Dementia • HTN</span>
                                </div>}
                                {selectedEntity?.caregiverCertifications?.length > 0 && (
                                    <div className="flex flex-row gap-2 items-center">
                                        <span className="text-sm">
                                            Primary License: {primaryLicense?.licenseType}
                                        </span>
                                    </div>
                                )}
                            </div>
                            {category === 'caregiver' &&
                                <div className=' h-8 px-2 flex items-center justify-center rounded bg-green-700 border border-green-900'>
                                    <span className='uppercase text-[12px] font-semibold text-white'>{selectedEntity?.user?.chatStatus || 'N/A'}</span>
                                </div>
                            }

                        </div>
                    </div>
                    {category === 'allClients' && (
                        <div className='w-full lg:w-1/3 mt-4 md:mt-0'>
                            <table className='w-full rounded-md text-xs'>
                                <thead className='table-background-color'>
                                    <tr className='back-border-no-shadow'>
                                        <th className='text-[10px] text-start px-2 py-1 font-bold' colSpan="3">Current Vitals</th>
                                    </tr>
                                </thead>
                                <tbody className='background-color'>
                                    <tr>
                                        <td className='text-black font-normal back-border-no-shadow p-1'>
                                            BP: <span className="ml-2 font-bold dark-blue-text">{vitals.bloodPressure}</span>
                                        </td>
                                        <td className='text-black font-normal back-border-no-shadow p-1'>
                                            Temp: <span className="ml-2 font-bold dark-blue-text">{vitals.temperature} </span>
                                        </td>
                                        <td className='text-black font-normal back-border-no-shadow p-1'>
                                            Pulse: <span className="ml-2 font-bold dark-blue-text">{vitals.pulse}</span>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className='text-black font-normal back-border-no-shadow p-1'>
                                            Weight: <span className="ml-2 font-bold dark-blue-text">{vitals.weight} BL</span>
                                        </td>
                                        <td colSpan={2} className='text-black font-normal back-border-no-shadow p-1'>
                                            Heart Rate: <span className="ml-2 font-bold dark-blue-text">{vitals.heartRate}</span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            {/* Navigation Bar - NOW USING FILTERED LINKS */}
            <div className="bg-[#466eaa] border border-black shadow-[inset_-1px_-1px_0_0_#000,inset_1px_1px_0_0_#fff,inset_-2px_-2px_0_0_#808080,inset_2px_2px_0_0_#dfdfdf] mt-2 px-4 py-0 relative">
                {/* Mobile Menu */}
                <div className={`fixed top-0 left-0 h-full w-full background-color z-40 transform ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out md:hidden`}>
                    <div className="flex justify-end p-4">
                        <button onClick={toggleMenu} className="text-black">
                            <CloseIcon />
                        </button>
                    </div>
                    <nav className="flex flex-col p-4 space-y-2">
                        {/* Use the filtered navLinks */}
                        {navLinks.map((item, index) => (
                            <div key={index}>
                                <div className="flex items-center justify-between">
                                    <Link
                                        to={item.link}
                                        className="block dark-blue-text text-[14px] font-[500] py-2 hover:bg-[#c3c0b9] rounded w-full"
                                        onClick={() => {
                                            setActiveBar(item.name);
                                            setOpenDropdown(null);
                                            setIsMenuOpen(false);
                                        }}>
                                        {item.name}
                                    </Link>
                                    {item.dropdown && (
                                        <button
                                            onClick={() => setOpenDropdown(prev => prev === item.name ? null : item.name)}
                                            className="dark-blue-text p-2">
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
                                                className="block px-4 py-2 text-sm text-gray-800 hover:bg-[#c3c0b9] rounded"
                                                onClick={() => {
                                                    setActiveBar(item.name);
                                                    setOpenDropdown(null);
                                                    setIsMenuOpen(false);
                                                }}>
                                                {dropItem.name}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </nav>
                </div>

                {/* Desktop Navigation */}
                <div className="hidden  w-full md:flex flex-row overflow-x-auto gap-3 text-[12px] py-1 whitespace-nowrap scrollbar-hide">
                    {/* Use the filtered navLinks */}
                    {navLinks.map((item, index) => (
                        <div key={index} className="relative group">
                            <Link to={item.link} className="flex gap-[5px] flex-col items-center" >
                                <span className={`text-white text-[10px] font-bold text-nowrap mb-[5px]` }>
                                    {item.name}
                                </span>
                                <span
                                className={`absolute -bottom-[0px] left-0 h-[3px] transition-all bg-white duration-300
                                    ${activeTab === item.linkName ? 'w-full' : 'w-0 group-hover:w-full'}
                                `}></span>
                            </Link>
                            {item.dropdown && (
                                <div className="absolute top-full right-0 mt-0 w-48 background-color border border-black shadow-[inset_-1px_-1px_0_0_#000,inset_1px_1px_0_0_#fff,inset_-2px_-2px_0_0_#808080,inset_2px_2px_0_0_#dfdfdf] z-100 hidden group-hover:block">
                                    {item.dropdown.map((dropItem, dropIndex) => (
                                        <Link to={dropItem.link} key={dropIndex} className="block px-4 py-2 text-[12px] dark-blue-text hover:bg-[#c3c0b9]" onClick={() => setOpenDropdown(null)}>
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