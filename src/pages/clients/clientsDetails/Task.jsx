import React, { useState } from 'react';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import MessageIcon from '@mui/icons-material/Message';
import CallIcon from '@mui/icons-material/Call';
import DataTable from '../../../components/Table';
import { ToastContainer, toast } from 'react-toastify';
import TaskPopup from './popUps/TaskPopup';

const TextArea = ({text}) => {
    return(
        <textarea id="message" name="message" rows="2" className="w-full p-4 border min-w-[200px] border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700 leading-relaxed transition duration-200 ease-in-out" placeholder="Enter your message...">{text}</textarea>
    )
}

const DateInput = ({date}) => {
    return(
        <input type='date' value={date}  className="w-full min-w-[200px] p-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700 leading-relaxed transition duration-200 ease-in-out" />
    )
}

const IconsLayout = () => {
    return (
        <div className="flex justify-center py-2 flex-row gap-[10px]">
            <AccountCircleIcon fontSize="small" className="text-gray-600" /> 
            <AccessTimeIcon fontSize="small" className="text-gray-600" /> 
            <CalendarMonthIcon fontSize="small" className="text-gray-600" />
        </div>
    );
};

const ActionLayout = () => {
    return (
        <div className="flex justify-center flex-row gap-[10px]">
            <MessageIcon fontSize="small" className="text-blue-800 cursor-pointer" /> 
            <CallIcon fontSize="small" className="text-blue-800 cursor-pointer" />
        </div>
    );
};

const Task = () => {
    const columns = [
        { Header: '', accessor: 'icons' },
        { Header: 'Assigned Duties', accessor: 'task' },
        { Header: 'Due Date', accessor: 'date' }, 
        { Header: 'Task Status', accessor: 'taskStatus' },
        { Header: 'Action', accessor: 'save' }
    ];

    const rows = [
        { id:1,icons:<IconsLayout /> ,task: <TextArea text='Complete Project Documentation'/>, date:<DateInput date='2025-03-01'/>, taskStatus: 'Completed' },
        {id:2, icons:<IconsLayout /> ,task:<TextArea text='Fix Bug in User Authentication'/>, date:<DateInput date='2025-03-02'/>, taskStatus: 'Pending' },
        {id:3, icons:<IconsLayout /> ,task:<TextArea text='Update Software Dependencies'/>, date:<DateInput date='2025-03-03'/>, taskStatus: 'Overdue' },
        {id:4, icons:<IconsLayout /> ,task:<TextArea text='Conduct Team Meeting'/>,date:<DateInput date='2025-03-04'/>, taskStatus: 'Completed' },
        {id:5, icons:<IconsLayout /> ,task:<TextArea text='Review Code for Release'/>, date:<DateInput date='2025-03-05'/>, taskStatus: 'Pending' },
        {id:6, icons:<IconsLayout /> ,task:<TextArea text='Prepare Presentation for Client'/>, date:<DateInput date='2025-03-06'/>, taskStatus: 'Completed' }
    ];

    const [data, setData] = useState(rows);
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    const handleOnSave = (id) => {
        toast.success("Item saved successfully!")
    } 
    
    const hadleOnDelete = (id) => {
            const updatedData = data.filter(item => item.id !== id);
            setData(updatedData);
            toast.success("Item deleted successfully!")
    } 

    const handleNew = () => {
        setIsPopupOpen(true);
    }

    const handleClosePopup = () => {
        setIsPopupOpen(false);
    }

    const handleAddTask = (newTaskData) => {
        const newTaskObj = {
            id: data.length > 0 ? Math.max(...data.map(item => item.id)) + 1 : 1,
            icons: <IconsLayout />,
            task: <TextArea text={newTaskData.task} />,
            date: <DateInput date={newTaskData.date} />,
            taskStatus: newTaskData.taskStatus
        };

        setData([...data, newTaskObj]);
        toast.success("New task added successfully!");
    }

    return (
        <div className="overflow-auto h-[70vh] mt-5 overflow-y-auto relative mx-[30px] py-[10px] shadow-2xl border-[1px] border-[#ddd] rounded-[10px]">
            <ToastContainer />
            <DataTable 
                columns={columns} 
                data={data} 
                pageName={'Task List'} 
                handleNew={handleNew} 
                handleOnSave={handleOnSave} 
                hadleOnDelete={hadleOnDelete}
            />
            
            <TaskPopup 
                isOpen={isPopupOpen} 
                onClose={handleClosePopup} 
                onAddTask={handleAddTask} 
            />
        </div>
    );
};

export default Task;
