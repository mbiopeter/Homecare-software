import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TextField, Autocomplete } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import DeleteIcon from '@mui/icons-material/Delete';
import FileCopyIcon from '@mui/icons-material/FileCopy';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import ModeIcon from '@mui/icons-material/Mode';
import DescriptionIcon from '@mui/icons-material/Description';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import Brightness3Icon from '@mui/icons-material/Brightness3';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import SendIcon from '@mui/icons-material/Send';
import RecommendIcon from '@mui/icons-material/Recommend';

import { Calendar } from 'primereact/calendar';

const Details = ({visitData}) => {
    const [searchReason, setSearchReason] = useState('');
    const [caregiver, setCareGiver] = useState(visitData.caregiver || '');
    const [service, setService] = useState(visitData.service || '');
    const [client, setClient] = useState(visitData.client || '');
    const caregivers = ["All", "Active", "Inactive", "Pending"];
    const services = ["All", "Active", "Inactive", "Pending"];
    // Added the missing 'reasons' array
    const reasons = ["Schedule change", "Client request", "Caregiver unavailable", "Emergency", "Other"];

    const [date, setDate] = useState(visitData.date);
    const [startTime, setStartTime] = useState();
    const [endTime, setEndTime] = useState();

    return (
        <div className='flex flex-col w-full'>
            <div className="flex items-center mb-1 px-2 py-2 bg-white rounded border border-gray-400 w-full">
                <Autocomplete
                    freeSolo
                    options={reasons}
                    value={searchReason}
                    onChange={(event, newValue) => setSearchReason(newValue || '')}
                    renderInput={(params) => (
                        <TextField
                            {...params}
                            variant="standard"
                            placeholder="Reason for modification"
                            InputProps={{
                                ...params.InputProps,
                                disableUnderline: true,
                                style: { fontSize: '12px', padding: '0' }
                            }}
                            onChange={(e) => setSearchReason(e.target.value)}
                            className="w-full text-sm focus:outline-none"
                        />
                    )}
                    className="w-full"
                />
            </div>
            
            {/* Date Selector */}
            <div className="flex flex-col items-center px-2 py-3 bg-white border border-gray-400 w-full">
                <Calendar 
                    value={date} 
                    placeholder="Select Date" 
                    onChange={(e) => setDate(e.value)} 
                    className="w-full text-sm focus:outline-none focus:ring-0 border-none"
                    showButtonBar 
                    showIcon
                    panelClassName="bg-white border border-gray-300 shadow-lg p-2 rounded-md"
                />
            </div>

            {/* Time Selectors */}
            <div className="w-full mb-1 flex flex-row justify-between">
                <div className="flex flex-col items-center px-2 py-3 border-t-0 border-r-0 bg-white border border-gray-400 w-1/2">
                    <Calendar 
                        value={startTime} 
                        placeholder="Select Start Time" 
                        onChange={(e) => setStartTime(e.value)} 
                        className="w-full text-sm focus:outline-none focus:ring-0 border-none"
                        showButtonBar
                        timeOnly  
                        showIcon
                        panelClassName="bg-white border border-gray-300 shadow-lg p-2 rounded-md"
                    />
                </div>
                <div className="flex flex-col items-center px-2 py-3 border-t-0 bg-white border border-gray-400 w-1/2">
                    <Calendar 
                        value={endTime} 
                        placeholder="Select End Time" 
                        onChange={(e) => setEndTime(e.value)} 
                        className="w-full text-sm focus:outline-none focus:ring-0 border-none"
                        showButtonBar
                        timeOnly  
                        showIcon
                        panelClassName="bg-white border border-gray-300 shadow-lg p-2 rounded-md"
                    />
                </div>
            </div>

            {/* Caregiver Dropdown */}
            <div className="flex items-center px-2 py-2 bg-white border border-gray-400 w-full">
                <Autocomplete
                    freeSolo
                    options={caregivers}
                    value={caregiver}
                    onChange={(event, newValue) => setCareGiver(newValue || '')}
                    renderInput={(params) => (
                        <TextField
                            {...params}
                            variant="standard"
                            placeholder="Caregiver"
                            InputProps={{
                                ...params.InputProps,
                                disableUnderline: true,
                                style: { fontSize: '12px', padding: '0' }
                            }}
                            onChange={(e) => setCareGiver(e.target.value)}
                            className="w-full text-sm focus:outline-none"
                        />
                    )}
                    className="w-full"
                />
            </div>

            {/* Client Input */}
            <input 
                type="text" 
                placeholder="Client" 
                value={client}
                onChange={(e) => setClient(e.target.value)}
                className="w-full text-sm border border-t-0 border-gray-400 px-2 py-3 bg-white focus:outline-none"
            />

            <div className='w-full my-[10px] flex items-center justify-end'>
                <div className='flex flex-row gap-[10px]'>
                    <div className='flex flex-row items-center gap-[5px]'>
                        <SendIcon className='text-blue-700' />
                        <span className='text-blue-700 text-[16px] font-[500]'>SEND CAREGIVERS</span>
                    </div>
                    <div className='flex flex-row items-center gap-[5px]'>
                        <RecommendIcon className='text-blue-700' />
                        <span className='text-blue-700 text-[16px] font-[500]'>RECOMMEND</span>
                    </div>
                </div>
            </div>

            <div className="flex items-center px-2 mb-10 py-2 bg-white rounded border border-gray-400 w-full">
                <Autocomplete
                    freeSolo
                    options={services}
                    value={service}
                    onChange={(event, newValue) => setService(newValue || '')}
                    renderInput={(params) => (
                        <TextField
                            {...params}
                            variant="standard"
                            placeholder="Service"
                            InputProps={{
                                ...params.InputProps,
                                disableUnderline: true,
                                style: { fontSize: '12px', padding: '0' }
                            }}
                            onChange={(e) => setService(e.target.value)}
                            className="w-full text-sm focus:outline-none"
                        />
                    )}
                    className="w-full"
                />
            </div>
        </div>
    );
};


const Financial = () => {
    return(
        <div className='flex flex-col w-full'>
            Financial
        </div>
    )
}
const Memo = () => {
    return(
        <div className='flex flex-col w-full'>
            Memo
        </div>
    )
}
const CareNotes = () => {
    return(
        <div className='flex flex-col w-full'>
            Care Notes
        </div>
    )
}
const Activity = () => {
    return(
        <div className='flex flex-col w-full'>
            Activity
        </div>
    )
}
const Directions = () => {
    return(
        <div className='flex flex-col w-full'>
            Directions
        </div>
    )
}
const Breaks = () => {
    return(
        <div className='flex flex-col w-full'>
            Breaks
        </div>
    )
}

const VisitPop = ({ isOpen, visitData, onClose }) => {
    const [activerPopBar, setActivePopBar] = useState('Details');

    const popLinks = [
        {
            name:'Details',
            icon: <CalendarMonthIcon fontSize='40' className={activerPopBar === 'Details'? 'text-blue-800': 'text-gray-500'} />
        },
        {
            name:'Financial',
            icon: <AttachMoneyIcon fontSize='40' className={activerPopBar === 'Financial'? 'text-blue-800': 'text-gray-500'} />
        },
        {
            name:'Memo',
            icon: <ModeIcon fontSize='40' className={activerPopBar === 'Memo'? 'text-blue-800': 'text-gray-500'} />
        },
        {
            name:'Care Notes',
            icon: <DescriptionIcon fontSize='40' className={activerPopBar === 'Care Notes'? 'text-blue-800': 'text-gray-500'} />
        },
        {
            name:'Activity',
            icon: <LocationOnIcon fontSize='40' className={activerPopBar === 'Activity'? 'text-blue-800': 'text-gray-500'} />
        },
        {
            name:'Directions',
            icon: <DirectionsCarIcon fontSize='40' className={activerPopBar === 'Directions'? 'text-blue-800': 'text-gray-500'} />
        },
        {
            name:'Breaks',
            icon: <Brightness3Icon fontSize='40' className={activerPopBar === 'Breaks'? 'text-blue-800': 'text-gray-500'} />
        },
        {
            name:'More',
            icon: <MoreVertIcon fontSize='40' className={'text-gray-500'} />
        },
    ];
    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed z-1000 h-auto inset-0 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black opacity-10 z-30 pointer-events-none pb-3" />
                        <motion.div
                            key="popup"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3 }}
                            className="relative  bg-white py-3 rounded-sm shadow-2xl max-w-sm w-full h-[60vh] text-center pointer-events-auto">
                                <div className="px-1 flex flex-row flex-center justify-between">
                                    <div className="flex flex-row gap-[5px] items-center">
                                        <CloseIcon fontSize='40'  className="cursor-pointer text-gray-500" onClick={onClose}/>
                                        <span className='text-[16px] font-[700] text-gray-500'>Visits</span>
                                    </div>
                                    <div className="flex flex-row gap-[5px] items-center">
                                        <DeleteIcon fontSize='40'  className="cursor-pointer text-gray-500" onClick={onClose}/>
                                        <FileCopyIcon fontSize='40' className="cursor-pointer text-gray-500" onClick={onClose}/>
                                        <button className='bg-blue-700 text-[10px] font-bold text-white px-2 py-1 rounded-sm cursor-pointer'>SAVE</button>
                                    </div>
                                </div>
                                <div className=" px-1 pb-[2px] flex flex-row justify-evenly items-center mt-[10px] border-b-[1px] border-b-[#ddd]">
                                    {popLinks.map((item, index) => (
                                        <div onClick={() => setActivePopBar(item.name)} key={index} className="relative group  flex flex-col gap-[1px] items-center justify-center cursor-pointer">
                                            {item.icon}
                                            <span className={activerPopBar === item.name ? "text-blue-800  text-[9px] font-[700]" :"text-gray-700 text-[9px] font-[700]"}>{item.name}</span>
                                            {activerPopBar === item.name &&<span className="absolute -bottom-[3px]  left-0 w-full h-[3px] bg-blue-800 rounded-full transition-all duration-300 group-hover:w-full"></span>}
                                            {activerPopBar != item.name &&<span className="absolute -bottom-[3px]  left-0 w-0 h-[3px] bg-blue-800 rounded-full transition-all duration-300 group-hover:w-full"></span>} 
                                        </div>
                                    ))}
                                </div>
                                <div className=" mx-1 py-[5px] flex flex-col gap-[5px]">
                                    {activerPopBar === 'Details' &&<Details  visitData={visitData}/>}
                                    {activerPopBar === 'Financial' &&<Financial />}
                                    {activerPopBar === 'Memo' &&<Memo />}
                                    {activerPopBar === 'Care Notes' &&<CareNotes />}
                                    {activerPopBar === 'Activity' &&<Activity />}
                                    {activerPopBar === 'Directions' &&<Directions />}
                                    {activerPopBar === 'Breaks' &&<Breaks />}
                                </div>
                        </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default VisitPop;
