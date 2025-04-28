import React, { useState } from 'react';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import DataTable from '../../../components/Table';
import { ToastContainer, toast } from 'react-toastify';
import AddNewEntryPopup from '../popUps/NoteLogsAddNewEntryPopup';

const IconsLayout = () => {
    return (
        <div className="flex justify-center py-2 flex-row gap-[10px]">
            <AccountCircleIcon fontSize="small" className="text-gray-600" />
            <AccessTimeIcon fontSize="small" className="text-gray-600" />
            <CalendarMonthIcon fontSize="small" className="text-gray-600" />
        </div>
    );
};

const CustomFields = ({ text }) => {
    return (
        <textarea
            id="specialNotes"
            name="specialNotes"
            rows="2"
            className="w-full min-w-[200px] p-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700 leading-relaxed transition duration-200 ease-in-out"
            placeholder="Enter notes...">
            {text}
        </textarea>
    );
};

const CareGiverNoteLogs = () => {
    const columns = [
        { Header: '', accessor: 'icons' },
        { Header: 'Name', accessor: 'name' },
        { Header: 'Date', accessor: 'date' },
        { Header: 'Daily Logs', accessor: 'dailyLogs' },
        { Header: 'Supervisor Feedback', accessor: 'supervisorFeedback' },
        { Header: 'Client Feedback', accessor: 'clientFeedback' },
        { Header: 'Performance Reports', accessor: 'performanceReports' },
        { Header: '', accessor: 'save' }
    ];

    const rows = [
        {
            id: 1,
            icons: <IconsLayout />,
            name: "John Doe",
            date: "2025-03-11",
            dailyLogs: <CustomFields text="Client was assisted with bathing, dressing, and toileting." />,
            supervisorFeedback: <CustomFields text="The caregiver was punctual and efficient." />,
            clientFeedback: <CustomFields text="Very satisfied with the care provided." />,
            performanceReports: <CustomFields text="No issues noted, performance meets expectations." />,
        },
        {
            id: 2,
            icons: <IconsLayout />,
            name: "Jane Smith",
            date: "2025-03-11",
            dailyLogs: <CustomFields text="Client was assisted with dressing, feeding, and mobility." />,
            supervisorFeedback: <CustomFields text="Caregiver needs to improve on timely assistance." />,
            clientFeedback: <CustomFields text="Generally happy, but could use more interaction." />,
            performanceReports: <CustomFields text="Performance meets expectations, but room for improvement in communication." />,
        },
        {
            id: 3,
            icons: <IconsLayout />,
            name: "Michael Johnson",
            date: "2025-03-11",
            dailyLogs: <CustomFields text="Client was assisted with feeding and mobility support." />,
            supervisorFeedback: <CustomFields text="Caregiver did a good job managing mobility support." />,
            clientFeedback: <CustomFields text="Satisfaction with mobility support was high." />,
            performanceReports: <CustomFields text="Administrator notes positive feedback, good performance." />,
        },
        {
            id: 4,
            icons: <IconsLayout />,
            name: "Emily Davis",
            date: "2025-03-11",
            dailyLogs: <CustomFields text="Client was assisted with all daily activities." />,
            supervisorFeedback: <CustomFields text="Caregiver performed well under pressure." />,
            clientFeedback: <CustomFields text="Extremely satisfied with care and communication." />,
            performanceReports: <CustomFields text="Excellent performance, highly recommended." />,
        },
        {
            id: 5,
            icons: <IconsLayout />,
            name: "David Wilson",
            date: "2025-03-11",
            dailyLogs: <CustomFields text="Client required minimal assistance today." />,
            supervisorFeedback: <CustomFields text="Caregiver could improve the level of support." />,
            clientFeedback: <CustomFields text="Care was sufficient but could be more interactive." />,
            performanceReports: <CustomFields text="Administrator suggests training for more engagement." />,
        },
    ];

    const [data, setData] = useState(rows);
    const [showPopup, setShowPopup] = useState(false);

    const handleOnSave = (id) => {
        toast.success("Item saved successfully!")
    };

    const hadleOnDelete = (id) => {
        const updatedData = data.filter(item => item.id !== id);
        setData(updatedData);
        toast.success("Item deleted successfully!")
    };

    const handleNew = () => {
        setShowPopup(true);
    };

    const handleAddNewEntry = (newEntry) => {
        const newItem = {
            id: data.length + 1,
            icons: <IconsLayout />,
            name: newEntry.name,
            date: newEntry.date,
            dailyLogs: <CustomFields text={newEntry.dailyLogsText} />,
            supervisorFeedback: <CustomFields text={newEntry.supervisorFeedbackText} />,
            clientFeedback: <CustomFields text={newEntry.clientFeedbackText} />,
            performanceReports: <CustomFields text={newEntry.performanceReportsText} />,
        };
        
        setData([...data, newItem]);
        toast.success("New entry added successfully!");
    };

    return (
        <div className="h-[70vh] overflow-auto mt-5 overflow-y-auto relative mx-[30px] py-[10px] shadow-2xl border-[1px] border-[#ddd] rounded-[10px]">
            <ToastContainer />
            <DataTable 
                columns={columns} 
                data={data} 
                pageName={'Notes/logs'} 
                handleNew={handleNew} 
                handleOnSave={handleOnSave} 
                hadleOnDelete={hadleOnDelete}
            />
            
            {showPopup && (
                <div className="fixed inset-0 flex items-center justify-center z-[9999]">
                    {/* Updated to match the NewClientCardPop implementation */}
                    <div className="fixed inset-0 bg-transparent backdrop-blur-xsm backdrop-brightness-30" onClick={() => setShowPopup(false)}></div>
                    <div className="relative bg-white rounded-lg shadow-lg w-[500px] overflow-hidden z-[10000]">
                        <AddNewEntryPopup
                            onClose={() => setShowPopup(false)}
                            onSubmit={handleAddNewEntry}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default CareGiverNoteLogs;