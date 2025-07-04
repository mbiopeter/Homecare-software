import React, { useState, useEffect } from 'react';
import SearchIcon from '@mui/icons-material/Search';
import { ReusableDataTable } from '../../components/datatable/Datatable';
import NewCaregiverPopup from './popUps/NewCaregiverPopup';
import PersonIcon from '@mui/icons-material/Person';
import ListIcon from '@mui/icons-material/List';
import InsertInvitationIcon from '@mui/icons-material/InsertInvitation';
import EmailIcon from '@mui/icons-material/Email';

const ActionLayout = () => (
    <div className="flex flex-row gap-[10px] py-2 items-center justify-center">
        <PersonIcon className="text-[#296FB4FF] cursor-pointer" fontSize="small" />
        <ListIcon className="text-[#296FB4FF] cursor-pointer" fontSize="small" />
        <InsertInvitationIcon className="text-[#296FB4FF] cursor-pointer" fontSize="small" />
        <EmailIcon className="text-[#296FB4FF] cursor-pointer" fontSize="small" />
    </div>
);

const CareGiver = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [selected, setSelected] = useState([]);
    const [caregivers, setCaregivers] = useState([
        {
        id: 1,
        name: 'John Doe',
        status: 'Active',
        background: 'Experienced RN with 5 years in emergency care.',
        role: 'RN',
        phone: '123-456-7890',
        email: 'john@example.com',
        address: '123 Main St',
        certifications: 'CPR, CNA',
        administrator: 'Admin 1',
        action: <ActionLayout />
        },
        {
        id: 2,
        name: 'Jane Smith',
        status: 'Inactive',
        background: 'CNA with 3 years of experience, currently on leave.',
        role: 'CNA',
        phone: '234-567-8901',
        email: 'jane@example.com',
        address: '456 Elm St',
        certifications: 'CPR',
        administrator: 'Admin 2',
        action: <ActionLayout />
        },
        {
        id: 3,
        name: 'Mark Johnson',
        status: 'Active',
        background: 'Home Health Aide with expertise in elderly care.',
        role: 'Home Health Aide',
        phone: '345-678-9012',
        email: 'mark@example.com',
        address: '789 Oak St',
        certifications: 'CPR, CNA',
        administrator: 'Admin 1',
        action: <ActionLayout />
        },
    ]);

    const [filteredData, setFilteredData] = useState(caregivers);

    useEffect(() => {
        const lower = searchTerm.toLowerCase();
        const filtered = caregivers.filter(cg =>
        Object.values(cg).some(val =>
            typeof val === 'string' && val.toLowerCase().includes(lower)
        )
        );
        setFilteredData(filtered);
    }, [searchTerm, caregivers]);

    const handleOpenPopup = () => setIsPopupOpen(true);
    const handleClosePopup = () => setIsPopupOpen(false);

    const handleSaveCaregiver = (newData) => {
        const newCaregiver = {
            id: caregivers.length + 1,
            ...newData,
            action: <ActionLayout />
        };
        setCaregivers(prev => [...prev, newCaregiver]);
        setIsPopupOpen(false);
    };

    const columns = [
        { key: 'name', label: 'Name' },
        { key: 'status', label: 'Status' },
        { key: 'background', label: 'Background' },
        { key: 'role', label: 'Role' },
        { key: 'phone', label: 'Phone' },
        { key: 'email', label: 'Email' },
        { key: 'address', label: 'Mailing Address' },
        { key: 'certifications', label: 'Certifications' },
        { key: 'administrator', label: 'Administrator' },
        { key: 'action', label: 'Action' }
    ];

    return (
        <div className="w-full flex items-center justify-center p-4">
            <div className="flex w-full flex-col shadow-lg rounded-[3px] border-[1px] border-gray-300">
                {/* Header */}
                <div className="flex bg-blue-600 items-center justify-between px-6 py-1 rounded-t-md">
                    <span className="text-white text-[16px] font-semibold">All Caregivers</span>
                    <div className="flex items-center gap-4">
                        <div className="relative">
                        <input
                            type="text"
                            placeholder="Search caregivers..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 text-[14px] pr-4 py-1 outline-blue-700 rounded-md border bg-white border-gray-300 text-gray-700 placeholder-gray-500"/>
                        <SearchIcon className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500" />
                        </div>

                        <button
                        onClick={handleOpenPopup}
                        className="bg-white text-[14px] text-blue-600 font-normal px-3 py-1 rounded-sm hover:bg-blue-100 transition"
                        >
                        + New Caregiver
                        </button>
                    </div>
                </div>

                <ReusableDataTable
                    columns={columns}
                    rows={filteredData}
                    enableSelection={true}
                    selected={selected}
                    setSelected={setSelected}
                    route={'/caregiver/profile'}
                    routeColumn='name'/>

                {/* New Caregiver Popup */}
                {isPopupOpen && (
                <div className="fixed inset-0 flex items-center justify-end z-[9999]">
                    <div className="fixed inset-0 bg-transparent backdrop-blur-xsm backdrop-brightness-30" onClick={handleClosePopup}></div>
                    <div className="transition-all duration-300 relative bg-white rounded-sm shadow-lg w-full md:w-3/4 lg:w-1/2 h-full max-h-full overflow-y-auto z-[10000]">
                    <NewCaregiverPopup
                        onClose={handleClosePopup}
                        onSubmit={handleSaveCaregiver}
                    />
                    </div>
                </div>
                )}
            </div>
        </div>
    );
};

export default CareGiver;
