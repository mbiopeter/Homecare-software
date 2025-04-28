import React, { useState } from 'react';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import DataTable from '../../components/Table';
import PersonIcon from '@mui/icons-material/Person';
import ListIcon from '@mui/icons-material/List';
import InsertInvitationIcon from '@mui/icons-material/InsertInvitation';
import EmailIcon from '@mui/icons-material/Email';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import NewCaregiverPopup from './popUps/NewCaregiverPopup';

const IconsLayout = () => {
    return (
        <div className="flex justify-center flex-row gap-[10px]">
            <AccountCircleIcon fontSize="small" className="text-gray-600" />
            <AccessTimeIcon fontSize="small" className="text-gray-600" />
            <CalendarMonthIcon fontSize="small" className="text-gray-600" />
        </div>
    );
};

const ActionLayout = () => {
    return (
        <div className="flex flex-row gap-[10px] py-2 items-center justify-center">
            <PersonIcon className="text-[#296FB4FF] cursor-pointer" fontSize='small' />
            <ListIcon className="text-[#296FB4FF] cursor-pointer" fontSize='small' />
            <InsertInvitationIcon className="text-[#296FB4FF] cursor-pointer" fontSize='small' />
            <EmailIcon className="text-[#296FB4FF] cursor-pointer" fontSize='small' />
        </div>
    );
};

const CareGiver = ({page}) => {
    const [isPopupOpen, setIsPopupOpen] = useState(false);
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

    const columns = [
        { Header: 'Name', accessor: 'name' },
        { Header: 'Status', accessor: 'status' },
        { Header: 'Background', accessor: 'background' },
        { Header: 'Role', accessor: 'role' },
        { Header: 'Phone', accessor: 'phone' },
        { Header: 'Email', accessor: 'email' },
        { Header: 'Mailing Address', accessor: 'address' },
        { Header: 'Certifications', accessor: 'certifications' },
        { Header: 'Administrator', accessor: 'administrator' },
        { Header: 'Action', accessor: 'action' },
    ];

    const handleNewCareGiver = () => {
        setIsPopupOpen(true);
    };

    const handleClosePopup = () => {
        setIsPopupOpen(false);
    };

    const handleSubmitNewCareGiver = (formData) => {
        const newCareGiver = {
            id: caregivers.length + 1,
            ...formData,
            action: <ActionLayout />
        };
        
        setCaregivers([...caregivers, newCareGiver]);
    };

    return (
        <div className={`${page === 'caregivers' ? 'h-[90vh]':'h-[65vh]' } h-[65vh] mt-5 overflow-y-auto relative px-[30px] py-[10px]`}>
            <DataTable 
                columns={columns} 
                data={caregivers} 
                pageName={'caregivers'} 
                handleNew={handleNewCareGiver}
            />
            
            {/* New Caregiver Card Popup - Updated to match styling of NewClientCardPop */}
            {isPopupOpen && (
                <div className="fixed inset-0 flex items-center justify-center z-[9999]">
                    {/* Transparent background with blur and brightness for dimming */}
                    <div className="fixed inset-0 bg-transparent backdrop-blur-xsm backdrop-brightness-30" onClick={handleClosePopup}></div>
                    <div className="relative bg-white rounded-lg shadow-lg w-[500px] max-h-[90vh] overflow-y-auto z-[10000]">
                        <NewCaregiverPopup 
                            onClose={handleClosePopup} 
                            onSubmit={handleSubmitNewCareGiver} 
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default CareGiver;