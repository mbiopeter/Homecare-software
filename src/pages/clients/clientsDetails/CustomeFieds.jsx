import React, { useState } from 'react';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import MessageIcon from '@mui/icons-material/Message';
import CallIcon from '@mui/icons-material/Call';
import DataTable from '../../../components/Table';
import { ToastContainer, toast } from 'react-toastify';
import NewCustomFieldPopup from './popUps/NewCustomFieldPopup';

const IconsLayout = () => {
    return (
        <div className="flex justify-center py-2 flex-row gap-[10px]">
            <AccountCircleIcon fontSize="small" className="text-gray-600" />
            <AccessTimeIcon fontSize="small" className="text-gray-600" />
            <CalendarMonthIcon fontSize="small" className="text-gray-600" />
        </div>
    );
};

const TextArea = ({text}) => {
    return(
        <textarea id="message" name="message" rows="2" className="w-full min-w-[200px] p-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700 leading-relaxed transition duration-200 ease-in-out" placeholder="Enter your message...">{text}</textarea>
    )
}

const ActionLayout = () => {
    return (
        <div className="flex justify-center flex-row gap-[10px]">
            <MessageIcon fontSize="small" className="text-blue-800 cursor-pointer" />
            <CallIcon fontSize="small" className="text-blue-800 cursor-pointer" />
        </div>
    );
};

const CustomField = () => {

    const columns = [
        { Header: 'Customizable Fields for Specific Needs', accessor: 'customFields' },
        { Header: 'Patient-specific Preferences', accessor: 'patientPreferences' },
        { Header: 'Special Notes for Caregivers', accessor: 'caregiverNotes' },
        { Header: 'Action', accessor: 'save' }
    ];

    const initialRows = [
        { 
            id: 1, 
            date: '2025-04-01',
            customFields: <TextArea text='Requires extra hydration, sensitive skin'/>, 
            patientPreferences: <TextArea text='Prefers early morning walks and soft lighting'/>, 
            caregiverNotes: <TextArea text='Monitor hydration levels and apply sensitive-skin lotion daily' />
        },
        { 
            id: 2, 
            date: '2025-04-02',
            customFields: <TextArea text='Hearing impaired, uses sign language'/>, 
            patientPreferences: <TextArea text='Enjoys listening to audiobooks at bedtime'/>, 
            caregiverNotes: <TextArea text='Speak clearly, use visual aids when communicating' />
        },
        { 
            id: 3, 
            date: '2025-04-03',
            customFields: <TextArea text='Diabetic, requires insulin before meals'/>, 
            patientPreferences: <TextArea text='Prefers sugar-free snacks and herbal tea'/>, 
            caregiverNotes: <TextArea text='Ensure insulin is administered 30 minutes before meals' />
        },
        { 
            id: 4, 
            date: '2025-04-04',
            customFields: <TextArea text='Wheelchair user, limited upper body strength'/>, 
            patientPreferences: <TextArea text='Likes socializing in common areas'/>, 
            caregiverNotes: <TextArea text='Assist with wheelchair positioning and encourage group activities' />
        },
        { 
            id: 5, 
            date: '2025-04-05',
            customFields: <TextArea text='Dementia, prone to wandering'/>, 
            patientPreferences: <TextArea text='Enjoys familiar music and soft blankets'/>, 
            caregiverNotes: <TextArea text='Supervise closely, provide calming activities to reduce anxiety' />
        }
    ];

        
    const [data, setData] = useState(initialRows);
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    const handleOnSave = (id) => {
        toast.success("Item saved successfully!");
    };
    
    const hadleOnDelete = (id) => {
        const updatedData = data.filter(item => item.id !== id);
        setData(updatedData);
        toast.success("Item deleted successfully!");
    };

    const handleNew = () => {
        setIsPopupOpen(true);
    };
    
    const handleSaveNewField = (newField) => {
        // Process the new field data
        const formattedNewField = {
            ...newField,
            icons: <IconsLayout />,
            specialNotes: <CustomFields text={newField.specialNotes} />
        };
        
        // Add the new field to the data state
        setData([...data, formattedNewField]);
        toast.success("New item added successfully!");
    };

    return (
        <div className="h-[70vh] overflow-auto mt-5 overflow-y-auto relative mx-[30px] py-[10px] shadow-2xl border-[1px] border-[#ddd] rounded-[10px]">
            <ToastContainer />
            <DataTable 
                columns={columns} 
                data={data} 
                pageName={'Custom Fields'} 
                handleNew={handleNew} 
                handleOnSave={handleOnSave} 
                hadleOnDelete={hadleOnDelete}
            />
            
            {isPopupOpen && (
                <div className="fixed inset-0 flex items-center justify-center z-[9999]">
                    {/* Using the same background style as NewClientCardPop */}
                    <div className="fixed inset-0 bg-transparent backdrop-blur-xsm backdrop-brightness-30" onClick={() => setIsPopupOpen(false)}></div>
                    <div className="relative bg-white rounded-lg shadow-lg w-[500px] max-h-[90vh] overflow-y-auto z-[10000]">
                        <NewCustomFieldPopup 
                            onClose={() => setIsPopupOpen(false)} 
                            onSave={handleSaveNewField} 
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default CustomField;