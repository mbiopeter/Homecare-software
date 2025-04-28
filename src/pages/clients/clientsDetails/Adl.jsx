import React, { useState } from 'react';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import MessageIcon from '@mui/icons-material/Message';
import CallIcon from '@mui/icons-material/Call';
import DataTable from '../../../components/Table';
import { ToastContainer, toast } from 'react-toastify';
import NewAdlForm from './popUps/NewAdlForm';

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

const Adl = () => {

    const columns = [
    { Header: 'Incident Type', accessor: 'incidentType' },
    { Header: 'Date', accessor: 'date' },
    { Header: 'Daily Tasks Completed', accessor: 'dailyTasksCompleted' },
    { Header: 'Mobility Status', accessor: 'mobilityStatus' },
    { Header: 'Assistance Required?', accessor: 'assistanceRequired' },
    { Header: 'Cognitive Functioning Observations', accessor: 'cognitiveFunctioning' },
    { Header: 'Caregiver Comment', accessor: 'caregiverComment' },
    { Header: 'Action', accessor: 'save' }
];

const rows = [
    { 
        id:1,
        incidentType: 'Fall', date: '2025-03-01', 
        dailyTasksCompleted: <TextArea text='Bathing, Dressing, Eating'/>, 
        mobilityStatus: <TextArea text='Uses walker, moderate difficulty'/>, 
        assistanceRequired: <TextArea text='Yes, for standing and walking'/>, 
        cognitiveFunctioning: <TextArea text='Alert, slight confusion in evening'/>, 
        caregiverComment: <TextArea text='Resident should be monitored for further falls.' />
    },
    { 
        id:2,
        incidentType: 'Injury', date: '2025-03-02', 
        dailyTasksCompleted: <TextArea text='Dressing, Eating'/>, 
        mobilityStatus: <TextArea text='Wheelchair user'/>, 
        assistanceRequired: <TextArea text='No, independent'/>, 
        cognitiveFunctioning: <TextArea text='Good, fully oriented'/>, 
        caregiverComment: <TextArea text='No further issues observed.' />
    },
    { 
        id:3,
        incidentType: 'Health Decline', date: '2025-03-03', 
        dailyTasksCompleted: <TextArea text='Eating'/>, 
        mobilityStatus: <TextArea text='Requires assistance to stand'/>, 
        assistanceRequired: <TextArea text='Yes, full assistance'/>, 
        cognitiveFunctioning: <TextArea text='Drowsy, less responsive than usual'/>, 
        caregiverComment: <TextArea text='Continue monitoring closely.' />
    },
    { 
        id:4,
        incidentType: 'Fall', date: '2025-03-04', 
        dailyTasksCompleted: <TextArea text='Bathing, Dressing, Eating'/>, 
        mobilityStatus: <TextArea text='Walks independently but unsteady'/>, 
        assistanceRequired: <TextArea text='Occasionally for balance'/>, 
        cognitiveFunctioning: <TextArea text='Alert and responsive'/>, 
        caregiverComment: <TextArea text='Ensure carpet edges are secured.' />
    },
    { 
        id:5,
        incidentType: 'Injury', date: '2025-03-05', 
        dailyTasksCompleted: <TextArea text='Dressing, Eating'/>, 
        mobilityStatus: <TextArea text='Walks with cane'/>, 
        assistanceRequired: <TextArea text='No, independent'/>, 
        cognitiveFunctioning: <TextArea text='Fully alert'/>, 
        caregiverComment: <TextArea text='No further action needed.' />
    }
];

    const [data, setData] = useState(rows);
    const [isFormOpen, setIsFormOpen] = useState(false);

    const handleOnSave = (id) => {
        toast.success("Item saved successfully!")
    } 
    
    const hadleOnDelete = (id) => {
        const updatedData = data.filter(item => item.id !== id);
        setData(updatedData);
        toast.success("Item deleted successfully!")
    } 

    const handleNew = () => {
        setIsFormOpen(true);
    }

    const handleFormSubmit = (formData) => {
        const newEntry = {
            id: data.length + 1,
            icons: <IconsLayout />,
            date: formData.date,
            bathing: formData.bathing,
            dressing: formData.dressing,
            toileting: formData.toileting,
            feeding: formData.feeding,
            mobilitySupport: formData.mobilitySupport,
            adlNotes: <TextArea text={formData.adlNotes} />
        };
        
        setData([...data, newEntry]);
        toast.success("New ADL entry added successfully!");
    }

    return (
        <div className={`h-[70vh] overflow-auto mt-5 overflow-y-auto relative mx-[30px] py-[10px] shadow-2xl border-[1px] border-[#ddd] rounded-[10px]`}>
            <ToastContainer />
            <DataTable 
                columns={columns} 
                data={data} 
                pageName={'ADLs'} 
                handleNew={handleNew} 
                handleOnSave={handleOnSave} 
                hadleOnDelete={hadleOnDelete}
            />
            
            {/* Modified popup implementation to match NewClientCardPop style */}
            {isFormOpen && (
                <div className="fixed inset-0 flex items-center justify-center z-[9999]">
                    {/* Changed background to match the NewClientCardPop style */}
                    <div className="fixed inset-0 bg-transparent backdrop-blur-xsm backdrop-brightness-30" onClick={() => setIsFormOpen(false)}></div>
                    <NewAdlForm 
                        isOpen={isFormOpen}
                        onClose={() => setIsFormOpen(false)}
                        onSubmit={handleFormSubmit}
                    />
                </div>
            )}
        </div>
    );
};

export default Adl;