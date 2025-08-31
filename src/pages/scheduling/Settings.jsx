import React, { useContext, useEffect, useState } from 'react';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import GroupIcon from '@mui/icons-material/Group';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import MapIcon from '@mui/icons-material/Map';
import ColorLensIcon from '@mui/icons-material/ColorLens';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import DragHandleIcon from '@mui/icons-material/DragHandle';
import RefreshIcon from '@mui/icons-material/Refresh';
import MenuOpenOutlinedIcon from '@mui/icons-material/MenuOpenOutlined';
import { ChromePicker } from 'react-color';
import CloudSyncIcon from '@mui/icons-material/CloudSync';
import Switch from '@mui/material/Switch';

import AutorenewIcon from '@mui/icons-material/Autorenew';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import CalendarViewDayIcon from '@mui/icons-material/CalendarViewDay';
import VisibilityIcon from '@mui/icons-material/Visibility';
import PaletteIcon from '@mui/icons-material/Palette';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

import BlockIcon from '@mui/icons-material/Block';
import ScheduleIcon from '@mui/icons-material/Schedule'; 
import EventBusyIcon from '@mui/icons-material/EventBusy';
import SettingsIcon from '@mui/icons-material/Settings';
import DeleteIcon from '@mui/icons-material/Delete';
import AddBoxIcon from '@mui/icons-material/AddBox';
import CloseIcon from '@mui/icons-material/Close';

import UpdateIcon from '@mui/icons-material/Update';
import CancelIcon from '@mui/icons-material/Cancel';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';

import TravelExploreIcon from '@mui/icons-material/TravelExplore';
import PublicIcon from '@mui/icons-material/Public';

import SyncIcon from '@mui/icons-material/Sync';
import LinkIcon from '@mui/icons-material/Link';
import ShieldIcon from '@mui/icons-material/Shield';
import AssessmentIcon from '@mui/icons-material/Assessment';

import Button from "@mui/material/Button";
import { ItemsContext } from '../../api/FetchContextApi';
import axios from 'axios';

import { ToastContainer, toast } from 'react-toastify';
import { formatTimeString,useTimeInputFormat } from '../../global/TimeFormat';



export const Settings = ({ showSettings, setShowSettings,reload,setReload, defaultColors }) => {
    const[activeTab, setActiveTab] = useState('Calendar & Defaults');
    const {manualRefresh} = useContext(ItemsContext);

    const navItems = [
        { label: 'Calendar & Defaults', view: 'Default', icon: <CalendarTodayIcon className='p-[2px]' /> },
        { label: 'Working Hours & Availability', view:'Hours', icon: <AccessTimeIcon className='p-[2px]' /> },
        { label: 'Reminders', icon: <NotificationsActiveIcon className='p-[2px]' /> },
        { label: 'Location', icon: <MapIcon className='p-[2px]' /> },
        { label: 'Sync', icon: <CloudSyncIcon className='p-[2px]' /> },
        { label: 'Themes', icon: <ColorLensIcon className='p-[2px]' /> },
        { label: 'Permissions', icon: <AdminPanelSettingsIcon className='p-[2px]' /> },
        { label: 'Shift Templates', view: 'Shift Types', icon: <DragHandleIcon className='p-[2px]' /> },
        { label: 'Visit Types', icon: <LocalHospitalIcon className='p-[2px]' /> },
    ];    

    const renderComponents = () => {
        return(
            activeTab === 'Themes' ? <Themes setReload={setReload} reload={reload} defaultColors={defaultColors} setShowSettings={setShowSettings}/>:
            activeTab === 'Calendar & Defaults' ? <DefaultView reload={reload} setReload={setReload}/>:
            activeTab === 'Working Hours & Availability' ? <Shift reload={reload} setReload={setReload}/>:
            activeTab === 'Shift Templates' ? <Templates />:
            activeTab === 'Reminders' ? <Notifications reload={reload} setReload={setReload}/>:
            activeTab === 'Location' ? <Location reload={reload} setReload={setReload}/>:
            activeTab === 'Sync' ? <IntegrationAccess reload={reload} setReload={setReload}/>:
            activeTab === 'Permissions' ? <Permissions reload={reload} setReload={setReload}/>:
            activeTab === 'Visit Types' ? <VisitTypes reload={reload} setReload={setReload}/>:
            null 
        )
    }
    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showSettings ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div
            className={`h-full bg-white shadow-lg flex transition-all ease-linear duration-300 ${showSettings ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'} overflow-x-hidden`}>
            {/* Main Content Area */}
            <div className="flex-1 overflow-auto">
                {renderComponents()}
            </div>

            {/* Sidebar on Right */}
            <div className="w-16 bg-gray-100 h-full flex flex-col items-center py-1 gap-2 border-l border-l-gray-200">
                <div className='flex flex-col items-center cursor-pointer hover:text-blue-500 transition-colors'>
                    <MenuOpenOutlinedIcon className='rotate-180 text-red-600'  onClick={() => setShowSettings(false)} /> 
                    <span className={`text-red-600 text-[10px]`}>Collapse</span>
                </div>
                {navItems.map((item, idx) => (
                    <div onClick={() => setActiveTab(item.label)} key={idx} className={`${activeTab === item.label ? 'text-blue-500':'text-gray-600'} flex flex-col group items-center cursor-pointer hover:text-blue-500 transition-colors`} title={item.label}>
                        {item.icon}
                        <span className={`${activeTab === item.label ? 'text-blue-500':'text-gray-600'} group-hover:text-blue-500 text-[10px]`}>{item.view || item.label}</span>
                    </div>
                ))}
                <div onClick={manualRefresh} className='flex flex-col items-center cursor-pointer hover:text-blue-500 transition-colors'>
                    <RefreshIcon className='p-[2px]'/> 
                    <span className={`text-gray-600 text-[10px]`}>Refresh</span>
                </div>
            </div>
        </div>
        </div>
    );
};

export default Settings;


const Themes = ({setReload, reload, defaultColors, setShowSettings}) => {


    const [tableBg, setTableBg] = useState(defaultColors.tableBg);
    const [tableHeader, setTableHeader] = useState(defaultColors.tableHeader);
    const [tableBorder, setTableBorder] = useState(defaultColors.tableBorder);
    const [textColor, setTextColor] = useState(defaultColors.textColor);
    const [unassigned, setUnassigned] = useState(defaultColors.unassigned);
    const [verified, setVerified] = useState(defaultColors.verified);
    const [completed, setCompleted] = useState(defaultColors.completed);
    const [scheduled, setScheduled] = useState(defaultColors.scheduled);
    const [standalone, setStandalone] = useState(defaultColors.standalone);
    const [inProgress, setInProgress] = useState(defaultColors.inProgress);
    const [missed, setMissed] = useState(defaultColors.missed);

    const [selectedLabel, setSelectedLabel] = useState('Table Header Color');

    // Load saved theme on mount
    useEffect(() => {
        const savedTheme = JSON.parse(localStorage.getItem('customTheme'));
        if (savedTheme) {
            setTableBg(savedTheme.tableBg);
            setTableHeader(savedTheme.tableHeader);
            setTableBorder(savedTheme.tableBorder);
            setUnassigned(savedTheme.unassigned);
            setVerified(savedTheme.verified);
            setCompleted(savedTheme.completed);
            setScheduled(savedTheme.scheduled);
            setStandalone(savedTheme.standalone);
            setInProgress(savedTheme.inProgress);
            setMissed(savedTheme.missed);
        }
    }, []);

    const handleSaveTheme = () => {
        const theme = {
            tableBg,
            tableHeader,
            tableBorder,
            textColor,
            unassigned,
            verified,
            completed,
            scheduled,
            standalone,
            inProgress,
            missed,
        };
        localStorage.setItem('customTheme', JSON.stringify(theme));
        setReload(!reload);
        setShowSettings(false);
        toast("Theme Applied Successfully!");
    };

    const handleReset = () => {
        setTableBg(defaultColors.tableBg);
        setTableHeader(defaultColors.tableHeader);
        setTableBorder(defaultColors.tableBorder);
        setTextColor(defaultColors.textColor);
        setUnassigned(defaultColors.unassigned);
        setVerified(defaultColors.verified);
        setCompleted(defaultColors.completed);
        setScheduled(defaultColors.scheduled);
        setStandalone(defaultColors.standalone);
        setInProgress(defaultColors.inProgress);
        setMissed(defaultColors.missed);
        setSelectedLabel('Table Header Color');
        localStorage.removeItem('customTheme');
        localStorage.setItem('customTheme', JSON.stringify(defaultColors));
        setReload(!reload);
        setShowSettings(false);
        toast("Theme Reset Successfully!");
    };

    const colorOptions = [
        { label: 'Cander Bg Color', color: tableBg, setColor: setTableBg },
        { label: 'Table Header Color', color: tableHeader, setColor: setTableHeader },
        { label: 'Table Border Color', color: tableBorder, setColor: setTableBorder },
        { label: 'Text Color', color: textColor, setColor: setTextColor },
        { label: 'Unassigned Status', color: unassigned, setColor: setUnassigned },
        { label: 'Verified Status', color: verified, setColor: setVerified },
        { label: 'Completed Status', color: completed, setColor: setCompleted },
        { label: 'Scheduled Status', color: scheduled, setColor: setScheduled },
        { label: 'Standalone Status', color: standalone, setColor: setStandalone },
        { label: 'In Progress Status', color: inProgress, setColor: setInProgress },
        { label: 'Missed', color: missed, setColor: setMissed },
    ];

    const selectedItem = colorOptions.find(item => item.label === selectedLabel);

    return (
        <div className="w-full">
            <div className='sticky py-2 px-4 top-0 right-0 bg-[#272727FF] mb-2'>
                <h6 className="text-[17px] font-semibold text-white">Theme Customization</h6>
            </div>

            {/* Color Options Grid */}
            <div className="grid px-4 grid-cols-1 gap-2 mb-3">
                {colorOptions.map(({ label, color }) => (
                    <button
                        key={label}
                        onClick={() => setSelectedLabel(label)}
                        className={`w-full text-left p-3 rounded border transition-all duration-200 ${
                            selectedLabel === label
                                ? 'bg-blue-100 border-blue-500 text-blue-800 font-semibold'
                                : 'bg-white border-gray-300 text-gray-700'
                        }`}>
                        <div className="flex justify-between items-center">
                            <span>{label}</span>
                            <span
                                className="inline-block w-6 h-6 rounded-full border"
                                style={{ backgroundColor: color }}
                            ></span>
                        </div>
                    </button>
                ))}
            </div>

            {/* Single Color Picker */}
            {selectedItem && (
                <div className="mt-5 px-4">
                    <h4 className="font-semibold text-[16px] text-gray-700 mb-2">{selectedItem.label}</h4>
                    <ChromePicker
                        color={selectedItem.color}
                        onChange={(c) => selectedItem.setColor(c.hex)}
                        disableAlpha={true}
                        styles={{
                            default: {
                                picker: { width: '100%' },
                            },
                        }}
                    />
                </div>
            )}

            {/* Action Buttons */}
            <div className="mt-6 px-4 pb-4 flex gap-4">
                <button onClick={handleSaveTheme} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                    Save Theme
                </button>
                <button onClick={handleReset} className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400">
                    Reset to Default
                </button>
            </div>
        </div>
    );
};

const DefaultView = ({reload,setReload}) => {
    const [reset, setReset] = useState(false);
    const [settings, setSettings] = useState(() => {
        const saved = localStorage.getItem('calendar_settings');
        return saved ? JSON.parse(saved) : {
            startOnMonday: true,
            use24Hour: false,
            autoRefreshInterval: 5,
            enableDrag: false,
            showButtons: true,
            showLegends: true,
            enableWeekNav: true,
        };
    });

    // Save settings to localStorage
    useEffect(() => {
        localStorage.setItem('calendar_settings', JSON.stringify(settings));
    }, [settings]);

    useEffect(() => {
        if(reset){
            setSettings( {
                startOnMonday: true,
                use24Hour: false,
                autoRefreshInterval: 5,
                enableDrag: false,
                showButtons: true,
                showLegends: true,
                enableWeekNav: true,
            })
        }
    },[reset])

    const handleToggle = (key) => {
        setSettings(prev => ({
            ...prev,
            [key]: !prev[key],
        }));
        setReload(!reload)
    };

    const handleInput = (key, value) => {
        setSettings(prev => ({
            ...prev,
            [key]: value,
        }));
    };

    return (
        <div className="w-full bg-white text-gray-700 min-h-screen">
            <div className='sticky py-2 px-4 top-0 right-0 bg-[#272727FF] mb-2'>
                <h6 className="text-[17px] font-semibold text-white">Calendar Display & Defaults</h6>
            </div>
    
            <div className="flex flex-col gap-6 px-4 py-6 max-w-xl">
                {/* Default settings */}
                <div className="flex justify-between items-center w-full">
                    <label className="flex items-center gap-2 text-sm font-medium">
                        <SettingsIcon fontSize="small" className='text-blue-700' />
                        Reset to Default
                    </label>
                    <Switch
                    checked={reset}
                    onChange={() => setReset(true)}
                    color="primary"/>
                </div>

                {/* Start of Week */}
                <div className="flex justify-between items-center w-full">
                    <label className="flex items-center gap-2 text-sm font-medium">
                        <CalendarViewDayIcon fontSize="small" className='text-blue-700' />
                        Start on Monday
                    </label>
                    <Switch
                    checked={settings.startOnMonday}
                    onChange={() => handleToggle('startOnMonday')}
                    color="primary"/>
                </div>
    
                {/* Time Format */}
                <div className="flex justify-between items-center w-full">
                    <label className="flex items-center gap-2 text-sm font-medium">
                        <AccessTimeIcon fontSize="small" className='text-blue-700'/>
                        24-Hour Format
                    </label>
                    <Switch
                    checked={settings.use24Hour}
                    onChange={() => handleToggle('use24Hour')}
                    color="primary"/>
                </div>
    
                {/* Auto-refresh Interval */}
                <div className="w-full">
                    <label className="flex items-center gap-2 text-sm font-medium mb-2">
                        <AutorenewIcon fontSize="small" className='text-blue-700'/>
                        Auto-refresh Calendar (minutes)
                    </label>
                    <input
                    type="number"
                    min="1"
                    value={settings.autoRefreshInterval}
                    onChange={(e) => handleInput('autoRefreshInterval', e.target.value)}
                    className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-black"
                    placeholder="e.g. 5"/>
                </div>
        
                {/* Show Buttons */}
                <div className="flex justify-between items-center w-full">
                    <label className="flex items-center gap-2 text-sm font-medium">
                        <VisibilityIcon fontSize="small" className='text-blue-700'/>
                        Show Buttons
                    </label>
                    <Switch
                    checked={settings.showButtons}
                    onChange={() => handleToggle('showButtons')}
                    color="primary"/>
                </div>
    
                {/* Show Legends */}
                <div className="flex justify-between items-center w-full">
                    <label className="flex items-center gap-2 text-sm font-medium">
                        <PaletteIcon fontSize="small" className='text-blue-700'/>
                        Show Legends
                    </label>
                    <Switch
                    checked={settings.showLegends}
                    onChange={() => handleToggle('showLegends')}
                    color="primary"/>
                </div>
    
                {/* Week Navigation */}
                <div className="flex justify-between items-center w-full">
                    <label className="flex items-center gap-2 text-sm font-medium">
                        <NavigateNextIcon fontSize="small" className='text-blue-700'/>
                        Enable Week Navigation
                    </label>
                    <Switch
                    checked={settings.enableWeekNav}
                    onChange={() => handleToggle('enableWeekNav')}
                    color="primary"/>
                </div>
    
                {/* Drag-to-Reschedule */}
                <div className="flex justify-between items-center w-full">
                    <label className="flex items-center gap-2 text-sm font-medium">
                        <DragIndicatorIcon fontSize="small" className='text-blue-700'/>
                        Enable Drag-to-Reschedule
                    </label>
                    <Switch
                    checked={settings.enableDrag}
                    onChange={() => handleToggle('enableDrag')}
                    color="primary"/>
                </div>
            </div>
        </div>
    );
};


const Shift = ({ reload, setReload }) => {
    const timeRef = useTimeInputFormat();
    const [settings, setSettings] = useState({
        workingStart: formatTimeString('08:00'),
        workingEnd: formatTimeString('17:00'),
        allowOutsideHours: false,
        caregiversSetAvailability: false,
        blockWeekdays: false,
        blockWeekends: false,
        blockHolidays: false,
    });

    const handleToggle = (key) => {
        setSettings(prev => ({
            ...prev,
            [key]: !prev[key],
        }));
        setReload(!reload);
    };

    const handleInput = (key, value) => {
        setSettings(prev => ({
            ...prev,
            [key]: value,
        }));
    };

    return (
        <div className="w-full bg-white text-gray-700 min-h-screen">
            <div className='sticky flex justify-between items-center py-2 px-4 top-0 right-0 bg-[#272727FF] mb-2'>
                <h6 className="text-[17px] font-semibold text-white">Shift Settings</h6>
                <button className='bg-blue-700 px-4 py-1 text-[16px] cursor-pointer  rounded-sm text-white font-bold'>Save</button>
            </div>

            <div className="flex flex-col gap-6 px-4 py-6 max-w-xl">

                {/* Working Hours */}
                <div className="w-full">
                    <label className="flex items-center gap-2 text-sm font-medium mb-2">
                        <ScheduleIcon fontSize="small" className='text-blue-700' />
                        Default Working Hours
                    </label>
                    <div className="flex items-center gap-4">
                        <input
                            type="time"
                            value={settings.workingStart}
                            ref={timeRef}
                            onChange={(e) => handleInput('workingStart', e.target.value)}
                            className="border border-gray-300 p-2 outline-none rounded focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-500">to</span>
                        <input
                            type="time"
                            value={settings.workingEnd}
                            ref={timeRef}
                            onChange={(e) => handleInput('workingEnd', e.target.value)}
                            className="border border-gray-300 p-2 outline-none rounded focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>

                {/* Allow Outside Hours */}
                <div className="flex justify-between items-center w-full">
                    <label className="flex items-center gap-2 text-sm font-medium">
                        <ScheduleIcon fontSize="small" className='text-blue-700' />
                        Allow scheduling outside working hours
                    </label>
                    <Switch
                        checked={settings.allowOutsideHours}
                        onChange={() => handleToggle('allowOutsideHours')}
                        color="primary"
                    />
                </div>

                {/* Caregiver Availability */}
                <div className="flex justify-between items-center w-full">
                    <label className="flex items-center gap-2 text-sm font-medium">
                        <ScheduleIcon fontSize="small" className='text-blue-700' />
                        Caregivers can set availability
                    </label>
                    <Switch
                        checked={settings.caregiversSetAvailability}
                        onChange={() => handleToggle('caregiversSetAvailability')}
                        color="primary"
                    />
                </div>

                {/* Block Scheduling */}
                <div className="w-full">
                    <label className="flex items-center gap-2 text-sm font-medium mb-2">
                        <EventBusyIcon fontSize="small" className='text-blue-700' />
                        Block scheduling on:
                    </label>

                    <div className="flex flex-col gap-4">

                        <div className="flex justify-between items-center w-full">
                            <span className="text-sm">Weekdays</span>
                            <Switch
                                checked={settings.blockWeekdays}
                                onChange={() => handleToggle('blockWeekdays')}
                                color="primary"
                            />
                        </div>

                        <div className="flex justify-between items-center w-full">
                            <span className="text-sm">Weekends</span>
                            <Switch
                                checked={settings.blockWeekends}
                                onChange={() => handleToggle('blockWeekends')}
                                color="primary"
                            />
                        </div>

                        <div className="flex justify-between items-center w-full">
                            <span className="text-sm">Holidays</span>
                            <Switch
                                checked={settings.blockHolidays}
                                onChange={() => handleToggle('blockHolidays')}
                                color="primary"
                            />
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
};

const calculateDuration = (startime, endtime, format = true) => {
    if (!startime || !endtime) return '';
    const [startHour, startMin] = startime.split(":").map(Number);
    const [endHour, endMin] = endtime.split(":").map(Number);
    const start = new Date();
    start.setHours(startHour, startMin, 0, 0);
    const end = new Date();
    end.setHours(endHour, endMin, 0, 0);
    let diff = (end - start) / 1000 / 60;
    if (diff < 0) diff += 24 * 60;
    if (format) {
        const hours = Math.floor(diff / 60);
        const minutes = Math.round(diff % 60);
        return `${hours}h ${minutes}m`;
    } else {
        return (diff / 60).toFixed(2);
    }
};

const Templates = () => {
    const {shiftTemplates, setShiftTemplates} = useContext(ItemsContext);
    const [openDelete, setOpenDelete] = useState(false);
    const [idx, setIndex] = useState();
    const [shiftId, setShiftId] = useState();

    const handleDeleteClick = (idx,shiftId ) => {
        setIndex(idx);
        setShiftId(shiftId);
        setOpenDelete(true);
    }


    const COLORS = ['Blue', 'Green', 'Red', 'Orange', 'Purple'];

    const [newTemplate, setNewTemplate] = useState({
        code: '',
        gap:'',
        label: '',
        start:null,
        end:null,
        duration: '',
        color: 'Blue'
    });

    useEffect(() => {
        const duration = calculateDuration(newTemplate.start, newTemplate.end);
        setNewTemplate((prev) => ({ ...prev, duration }));
    }, [newTemplate.start, newTemplate.end]);


    const handleRemove = async (index, visitShiftTypeId) => {
        try {
            const response = await axios.delete(`https://api.clockincare.com/VisitShiftType/${visitShiftTypeId}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });

            if(response){
                const updated = [...shiftTemplates];
                updated.splice(index, 1);
                setShiftTemplates(updated); 
                setOpenDelete(false);            
            }
        } catch (error) {
            console.error('Failed to Delete Shifts:', error);
        }
    };
    const[loading,setLoading] = useState(false);
    const handleAddTemplate = async () => {
        setLoading(true);
        try {
            const response = await axios.post('https://api.clockincare.com/VisitShiftType',newTemplate, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });

            if(response){
                setShiftTemplates([...shiftTemplates, { ...newTemplate }]);
                setNewTemplate({ code: '', label: '', duration: '', color: 'Blue' });  
                toast.success(response?.data?.message || "successfully added a a shift type", {
                    position: "top-left",
                });
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "An error occurred", {
                position: "top-left",
            });
        }finally{
            setLoading(false)
        }

    };


    return (
        <div className="w-full bg-white text-gray-700 min-h-screen">
            <div className='sticky py-2 px-4 flex justify-between items-center top-0 right-0 bg-[#272727FF] mb-2'>
                <h6 className="text-[17px] font-semibold text-white">Manage Shift Templates</h6>
                <button className='bg-blue-700 px-4 py-1 text-[16px] cursor-pointer  rounded-sm text-white font-bold'>{loading ? 'Saving':'Save'}</button>
            </div>

            <div className="flex flex-col gap-6 px-4 py-6 max-w-5xl">

                {/* Shift Template Form */}
                <div className="overflow-auto  max-h-1/2">
                    <table className="min-w-full shadow rounded-sm text-sm border border-gray-200">
                        <thead className="bg-gray-100 text-left">
                            <tr>
                                <th className="px-3 text-gray-700 text-[12px] py-2 border border-gray-300">Code</th>
                                <th className="px-3 text-gray-700 text-[12px] py-2 border border-gray-300">Label</th>
                                <th className="px-3 text-gray-700 text-[12px] py-2 border border-gray-300">Start</th>
                                <th className="px-3 text-gray-700 text-[12px] py-2 border border-gray-300">End</th>
                                <th className="px-3 text-gray-700 text-[12px] py-2 border border-gray-300">Duration</th>
                                <th className="px-3 text-gray-700 text-[12px] py-2 border border-gray-300">Color</th>
                                <th className="px-3 text-gray-700 text-[12px] py-2 border border-gray-300">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {shiftTemplates?.map((template, index) => (
                                <tr key={index} className="hover:bg-gray-50">
                                    <td className="px-3 text-gray-700 text-[12px] py-2 border border-gray-300">{template.code}</td>
                                    <td className="px-3 text-gray-700 text-[12px] py-2 border border-gray-300">{template.label}</td>
                                    <td className="px-3 text-gray-700 text-[12px] py-2 border border-gray-300">{template.start}</td>
                                    <td className="px-3 text-gray-700 text-[12px] py-2 border border-gray-300">{template.end}</td>
                                    <td className="px-3 text-gray-700 text-[12px] py-2 border border-gray-300">{template.duration} hrs</td>
                                    <td className="px-3 text-gray-700 text-[12px] py-2 border border-gray-300">
                                        <span className={`inline-block w-3 h-3 rounded-full mr-2`} style={{ backgroundColor: template.color.toLowerCase() }}></span>
                                        {template.color}
                                    </td>
                                    <td className="px-3 text-gray-700 text-[12px] py-2 border border-gray-300">
                                        <DeleteIcon
                                            fontSize="small"
                                            onClick={() => handleDeleteClick(index, template.visitShiftTypeId)}
                                            className="text-red-600 cursor-pointer hover:text-red-800"/>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Add New Template */}
                <div className="border-t border-t-gray-200 pt-3 ">
                    <label className="text-sm text-gray-700 font-medium mb-2 block">
                        Add New Template
                    </label>

                    <div className="grid grid-cols-2 gap-2 items-center">
                        <div>
                            <span className='text-[12px] font-[600]'>Code</span>
                            <input
                                className="border border-gray-300 outline-blue-700 p-2 text-gray-700 rounded  text-sm"
                                placeholder="Code(Eg DAY)"
                                value={newTemplate.code}
                                onChange={(e) => setNewTemplate({ ...newTemplate, code: e.target.value })}/>
                        </div>
                        <div>
                            <span className='text-[12px] font-[600]'>Label</span>
                            <input
                                className="border border-gray-300 outline-blue-700 p-2 text-gray-700 rounded  text-sm"
                                placeholder="Label(Eg Day Shift)"
                                value={newTemplate.label}
                                onChange={(e) => setNewTemplate({ ...newTemplate, label: e.target.value })}/>
                        </div>
                        <div className='flex flex-col'>
                            <span className='text-[12px] font-[600]'>Start time</span>
                            <input
                                className="border border-gray-300 outline-blue-700 p-2 text-gray-700 rounded  text-sm"
                                type="time"
                                placeholder="Start Time(Eg 8:00)"
                                value={newTemplate.start}
                                onChange={(e) => setNewTemplate({ ...newTemplate, start: e.target.value })}/>
                        </div>
                        <div className='flex flex-col'>
                            <span className='text-[12px] font-[600]'>End Time</span>
                            <input
                                className="border border-gray-300 outline-blue-700 p-2 text-gray-700 rounded  text-sm"
                                type="time"
                                placeholder="End Time(Eg 16:00)"
                                value={newTemplate.end}
                                onChange={(e) => setNewTemplate({ ...newTemplate, end: e.target.value })}/>
                        </div>
                        <div>
                            <span className='text-[12px] font-[600]'>Duration</span>
                            <input
                                className="border border-gray-300 cursor-not-allowed outline-none p-2 text-gray-700 rounded  text-sm"
                                type="text"
                                readOnly
                                placeholder="Duration"
                                value={newTemplate.duration}
                                onChange={(e) => setNewTemplate({ ...newTemplate, duration: e.target.value })}/>
                        </div>
                        <div>
                            <span className='text-[12px] font-[600]'>Label</span>
                            <div>    
                                <select
                                    className="border border-gray-300 outline-blue-700 p-2 text-gray-700 rounded w-[79%] text-sm"
                                    value={newTemplate.color}
                                    onChange={(e) => setNewTemplate({ ...newTemplate, color: e.target.value })}>
                                    {COLORS.map(color => (
                                        <option key={color} value={color}>{color}</option>
                                    ))}
                                </select>
                                <AddBoxIcon
                                    fontSize='large'
                                    onClick={handleAddTemplate}
                                    className="text-blue-600 cursor-pointer hover:text-blue-800"/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/**delete confirmation */}
            {openDelete && (
                <div  className="absolute  top-0 left-0 w-full h-full bg-[#00000091] flex items-center justify-center">
                    <div className="bg-white z-10 rounded-xl shadow-lg w-[400px] p-6 text-center relative">
                        <button onClick={() => setOpenDelete(false)} className="absolute top-3 cursor-pointer right-3 text-gray-400 hover:text-gray-600">
                            ✕
                        </button>
                        <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <DeleteIcon style={{color:'red'}} />
                        </div>
                        <h2 className="text-lg font-semibold mb-2">Delete</h2>

                        <p className="text-gray-500 mb-6">
                            Deleting this will also delete all the scheduled visit on this shift. Are you sure?
                        </p>
                        <div className="flex justify-center gap-4">
                            <button onClick={() => setOpenDelete(false)} className="px-6 py-2 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-100">
                                Cancel
                            </button>
                            <button onClick={() => handleRemove(idx, shiftId)} className="px-6 py-2 rounded-md bg-red-500 text-white hover:bg-red-600">
                                Confirm
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};


const Notifications = ({ reload, setReload }) => {
    const [settings, setSettings] = useState({
        notifyCaregivers: false,
        notifyClients: false,
        reminderLeadTime: '30m',
        notifyCaregiversScheduleChanges: false,
        notifyClientsScheduleChanges: false,
        notifyCaregiversCancelled: false,
        notifyClientsCancelled: false,
        notifyAdminCheckIn: false,
        notifyAdminCheckOut: false,
        notifyClientsVisitConfirmed: false,
        alertAdminNoShow: false,
        alertClientNoShow: false,
    });

    const [newMethod, setNewMethod] = useState('email');
    const [notificationMethods, setNotificationMethods] = useState(['email']);

    const handleToggle = (key) => {
        setSettings(prev => ({
            ...prev,
            [key]: !prev[key],
        }));
        setReload(!reload);
    };

    const handleInput = (key, value) => {
        setSettings(prev => ({
            ...prev,
            [key]: value,
        }));
    };

    const handleAddMethod = () => {
        if (!notificationMethods.includes(newMethod)) {
            setNotificationMethods(prev => [...prev, newMethod]);
            setReload(!reload);
        }
    };

    const handleRemoveMethod = (method) => {
        setNotificationMethods(prev => prev.filter(m => m !== method));
        setReload(!reload);
    };

    return (
        <div className="w-full bg-white text-gray-700 min-h-screen">
            <div className='sticky flex justify-between items-between z-10 py-2 px-4 top-0 right-0 bg-[#272727FF] mb-2'>
                <h6 className="text-[17px] font-semibold text-white">Notification Settings</h6>
                <button className='bg-blue-700 px-4 py-1 text-[16px] cursor-pointer  rounded-sm text-white font-bold'>Save</button>
            </div>

            <div className="flex flex-col gap-6 px-4 py-6 max-w-xl">

                {/* Visit Reminders */}
                <div className="w-full">
                    <label className="flex items-center gap-2 text-sm font-medium mb-2">
                        <NotificationsActiveIcon fontSize="small" className='text-blue-700' />
                        Send visit reminders to:
                    </label>

                    <div className="flex flex-col gap-4">
                        <div className="flex justify-between items-center w-full">
                            <span className="text-sm">Caregivers</span>
                            <Switch
                                checked={settings.notifyCaregivers}
                                onChange={() => handleToggle('notifyCaregivers')}
                                color="primary"/>
                        </div>
                        <div className="flex justify-between items-center w-full">
                            <span className="text-sm">Clients / Family</span>
                            <Switch
                                checked={settings.notifyClients}
                                onChange={() => handleToggle('notifyClients')}
                                color="primary"/>
                        </div>
                    </div>

                    <div className="mt-4 flex flex-row items-center justify-between">
                        <label className="flex items-center gap-2 text-sm font-medium mb-2">
                            <AccessTimeIcon fontSize="small" className='text-blue-700' />
                            Reminder lead time
                        </label>
                        <select
                            value={settings.reminderLeadTime}
                            onChange={(e) => handleInput('reminderLeadTime', e.target.value)}
                            className="border border-gray-300 p-2 rounded outline-none focus:ring-2 focus:ring-blue-500">
                            <option value="15m">15 minutes</option>
                            <option value="30m">30 minutes</option>
                            <option value="1hr">1 hour</option>
                            <option value="24hr">24 hours</option>
                        </select>
                    </div>
                </div>

                {/* Schedule Changes */}
                <div className="w-full">
                    <label className="flex items-center gap-2 text-sm font-medium mb-2">
                        <UpdateIcon fontSize="small" className='text-blue-700' />
                        Notify on schedule changes
                    </label>
                    <div className="flex flex-col gap-4">
                        <div className="flex justify-between items-center w-full">
                            <span className="text-sm">Caregivers</span>
                            <Switch
                                checked={settings.notifyCaregiversScheduleChanges}
                                onChange={() => handleToggle('notifyCaregiversScheduleChanges')}
                                color="primary"/>
                        </div>
                        <div className="flex justify-between items-center w-full">
                            <span className="text-sm">Clients / Family</span>
                            <Switch
                                checked={settings.notifyClientsScheduleChanges}
                                onChange={() => handleToggle('notifyClientsScheduleChanges')}
                                color="primary"/>
                        </div>
                    </div>
                </div>

                {/* Visit Cancellations */}
                <div className="w-full">
                    <label className="flex items-center gap-2 text-sm font-medium mb-2">
                        <CancelIcon fontSize="small" className='text-blue-700' />
                        Notify on visit cancellations
                    </label>
                    <div className="flex flex-col gap-4">
                        <div className="flex justify-between items-center w-full">
                            <span className="text-sm">Caregivers</span>
                            <Switch
                                checked={settings.notifyCaregiversCancelled}
                                onChange={() => handleToggle('notifyCaregiversCancelled')}
                                color="primary"/>
                        </div>
                        <div className="flex justify-between items-center w-full">
                            <span className="text-sm">Clients / Family</span>
                            <Switch
                                checked={settings.notifyClientsCancelled}
                                onChange={() => handleToggle('notifyClientsCancelled')}
                                color="primary"/>
                        </div>
                    </div>
                </div>

                {/* Confirmations & Check-ins */}
                <div className="w-full">
                    <label className="flex items-center gap-2 text-sm font-medium mb-2">
                        <CheckCircleIcon fontSize="small" className='text-blue-700' />
                        Visit confirmations & check-ins
                    </label>
                    <div className="flex flex-col gap-4">
                        <div className="flex justify-between items-center w-full">
                            <span className="text-sm">Notify admin on check-in</span>
                            <Switch
                                checked={settings.notifyAdminCheckIn}
                                onChange={() => handleToggle('notifyAdminCheckIn')}
                                color="primary"/>
                        </div>
                        <div className="flex justify-between items-center w-full">
                            <span className="text-sm">Notify admin on check-out</span>
                            <Switch
                                checked={settings.notifyAdminCheckOut}
                                onChange={() => handleToggle('notifyAdminCheckOut')}
                                color="primary"/>
                        </div>
                        <div className="flex justify-between items-center w-full">
                            <span className="text-sm">Notify family when visit is confirmed</span>
                            <Switch
                                checked={settings.notifyClientsVisitConfirmed}
                                onChange={() => handleToggle('notifyClientsVisitConfirmed')}
                                color="primary"/>
                        </div>
                    </div>
                </div>

                {/* Notification Methods */}
                <div className="w-full">
                    <label className="flex items-center gap-2 text-sm font-medium mb-2">
                        <NotificationsActiveIcon fontSize="small" className='text-blue-700' />
                        Notification Methods
                    </label>

                    <div className="flex items-center gap-4 mb-4">
                        <select
                            value={newMethod}
                            onChange={(e) => setNewMethod(e.target.value)}
                            className="border w-[90%] border-gray-300 p-2 rounded outline-none focus:ring-2 focus:ring-blue-500">
                            <option value="email">Email</option>
                            <option value="sms">SMS</option>
                            <option value="push">App Push Notification</option>
                        </select>
                        <button onClick={handleAddMethod} type="button" className="text-blue-600 hover:text-blue-800">
                            <AddCircleOutlineIcon fontSize="medium" />
                        </button>
                    </div>

                    <ul className="flex flex-col gap-2">
                        {notificationMethods.map((method, idx) => (
                            <li
                                key={idx}
                                className="flex items-center justify-between border border-gray-200 rounded p-2 bg-gray-50">
                                <span className="text-sm capitalize">{method}</span>
                                <button
                                    onClick={() => handleRemoveMethod(method)}
                                    className="text-red-500 hover:text-red-700">
                                    <DeleteOutlineIcon fontSize="small" />
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>

            </div>
        </div>
    );
};


const timeZones = [
    { label: "GMT -12:00 (Baker Island)", value: "-12:00" },
    { label: "GMT -11:00 (American Samoa)", value: "-11:00" },
    { label: "GMT -10:00 (Hawaii)", value: "-10:00" },
    { label: "GMT -09:30 (Marquesas Islands)", value: "-09:30" },
    { label: "GMT -09:00 (Alaska)", value: "-09:00" },
    { label: "GMT -08:00 (Pacific Time - US & Canada)", value: "-08:00" },
    { label: "GMT -07:00 (Mountain Time - US & Canada)", value: "-07:00" },
    { label: "GMT -06:00 (Central Time - US & Canada, Mexico City)", value: "-06:00" },
    { label: "GMT -05:00 (Eastern Time - US & Canada, Bogota, Lima)", value: "-05:00" },
    { label: "GMT -04:00 (Atlantic Time - Canada, Caracas, La Paz)", value: "-04:00" },
    { label: "GMT -03:30 (Newfoundland)", value: "-03:30" },
    { label: "GMT -03:00 (Brazil, Buenos Aires, Georgetown)", value: "-03:00" },
    { label: "GMT -02:00 (Mid-Atlantic)", value: "-02:00" },
    { label: "GMT -01:00 (Azores, Cape Verde Islands)", value: "-01:00" },
    { label: "GMT +00:00 (Greenwich Mean Time, London)", value: "+00:00" },
    { label: "GMT +01:00 (Central Europe - Berlin, Paris, Rome)", value: "+01:00" },
    { label: "GMT +02:00 (Eastern Europe - Athens, Cairo, Jerusalem)", value: "+02:00" },
    { label: "GMT +03:00 (Moscow, Baghdad, Nairobi)", value: "+03:00" },
    { label: "GMT +03:30 (Tehran)", value: "+03:30" },
    { label: "GMT +04:00 (Dubai, Baku, Yerevan)", value: "+04:00" },
    { label: "GMT +04:30 (Kabul)", value: "+04:30" },
    { label: "GMT +05:00 (Pakistan, Yekaterinburg)", value: "+05:00" },
    { label: "GMT +05:30 (India, Sri Lanka)", value: "+05:30" },
    { label: "GMT +05:45 (Nepal)", value: "+05:45" },
    { label: "GMT +06:00 (Bangladesh, Bhutan, Novosibirsk)", value: "+06:00" },
    { label: "GMT +06:30 (Cocos Islands, Myanmar)", value: "+06:30" },
    { label: "GMT +07:00 (Thailand, Vietnam, Jakarta)", value: "+07:00" },
    { label: "GMT +08:00 (China, Singapore, Perth)", value: "+08:00" },
    { label: "GMT +08:45 (Australia - Eucla)", value: "+08:45" },
    { label: "GMT +09:00 (Japan, Korea, Yakutsk)", value: "+09:00" },
    { label: "GMT +09:30 (Australia - Adelaide, Darwin)", value: "+09:30" },
    { label: "GMT +10:00 (Australia - Sydney, Guam, Vladivostok)", value: "+10:00" },
    { label: "GMT +10:30 (Lord Howe Island)", value: "+10:30" },
    { label: "GMT +11:00 (Solomon Islands, Magadan)", value: "+11:00" },
    { label: "GMT +12:00 (New Zealand, Fiji, Kamchatka)", value: "+12:00" },
    { label: "GMT +12:45 (Chatham Islands)", value: "+12:45" },
    { label: "GMT +13:00 (Phoenix Islands, Tonga)", value: "+13:00" },
    { label: "GMT +14:00 (Line Islands - Kiribati)", value: "+14:00" },
];

const Location = ({ reload, setReload }) => {
    const [settings, setSettings] = useState({
        travelTimeMinutes: 15,
        timeZone: '+00:00',
    });

    const [zoneInput, setZoneInput] = useState('');
    const [serviceZones, setServiceZones] = useState(['90210', 'Downtown']);

    const handleInput = (key, value) => {
        setSettings(prev => ({
            ...prev,
            [key]: value,
        }));
        setReload(!reload);
    };

    const handleAddZone = () => {
        const trimmed = zoneInput.trim();
        if (trimmed && !serviceZones.includes(trimmed)) {
            setServiceZones(prev => [...prev, trimmed]);
            setZoneInput('');
            setReload(!reload);
        }
    };

    const handleRemoveZone = (zone) => {
        setServiceZones(prev => prev.filter(z => z !== zone));
        setReload(!reload);
    };

    return (
        <div className="w-full bg-white text-gray-700 min-h-screen">
            <div className='sticky flex justify-between items-center py-2 px-4 top-0 right-0 bg-[#272727FF] mb-2'>
                <h6 className="text-[17px] font-semibold text-white">Location Settings</h6>
                <button className='bg-blue-700 px-4 py-1 text-[16px] cursor-pointer  rounded-sm text-white font-bold'>Save</button>
            </div>

            <div className="flex flex-col gap-6 px-4 py-6 max-w-xl">

                {/* Service Zones */}
                <div className="w-full">
                    <label className="flex items-center gap-2 text-sm font-medium mb-2">
                        <TravelExploreIcon fontSize="small" className='text-blue-700' />
                        Define service zones (zip code or region)
                    </label>

                    <div className="flex items-center gap-4 mb-4">
                        <input
                            type="text"
                            value={zoneInput}
                            onChange={(e) => setZoneInput(e.target.value)}
                            placeholder="e.g., 90210 or Downtown"
                            className="border border-gray-300 p-2 rounded outline-none focus:ring-2 focus:ring-blue-500 w-full"/>
                        <button
                            onClick={handleAddZone}
                            className="text-blue-600 hover:text-blue-800"
                            type="button">
                            <AddCircleOutlineIcon fontSize="medium" />
                        </button>
                    </div>

                    <ul className="flex flex-col gap-2">
                        {serviceZones.map((zone, idx) => (
                            <li
                                key={idx}
                                className="flex items-center justify-between border border-gray-200 rounded p-2 bg-gray-50">
                                <span className="text-sm capitalize">{zone}</span>
                                <button
                                    onClick={() => handleRemoveZone(zone)}
                                    className="text-red-500 hover:text-red-700">
                                    <DeleteOutlineIcon fontSize="small" />
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Travel Time Estimate */}
                <div className="w-full">
                    <label className="flex items-center gap-2 text-sm font-medium mb-1">
                        <AccessTimeIcon fontSize="small" className='text-blue-700' />
                        Estimated travel time between visits (in minutes)
                    </label>
                    <input
                        type="number"
                        min="0"
                        value={settings.travelTimeMinutes}
                        onChange={(e) => handleInput('travelTimeMinutes', e.target.value)}
                        className="border w-full mt-2 border-gray-300 p-2 rounded outline-none focus:ring-2 focus:ring-blue-500 "
                    />
                </div>

                {/* Time Zone */}
                <div className="w-full">
                    <label className="flex items-center gap-2 text-sm font-medium mb-1">
                        <PublicIcon fontSize="small" className='text-blue-700' />
                        Select Time Zone (GMT)
                    </label>
                    <select
                        value={settings.timeZone}
                        onChange={(e) => handleInput('timeZone', e.target.value)}
                        className="border border-gray-300 p-2 rounded outline-none focus:ring-2 focus:ring-blue-500 w-full"
                    >
                        {timeZones.map((tz) => (
                            <option key={tz.value} value={tz.value}>{tz.label}</option>
                        ))}
                    </select>
                </div>

            </div>
        </div>
    );
};

const auditLogs = [
    { user: "Admin", time: "2025-06-22 08:40 AM", action: "Updated calendar feed settings." },
    { user: "Coordinator", time: "2025-06-21 04:15 PM", action: "Removed caregiver access." },
    { user: "Caregiver", time: "2025-06-20 09:22 AM", action: "Viewed calendar sync settings." },
    { user: "Admin", time: "2025-06-19 10:05 AM", action: "Enabled audit logging." },
    { user: "Admin", time: "2025-06-18 01:40 PM", action: "Added private feed: TeamOnly." },
    { user: "Coordinator", time: "2025-06-17 02:10 PM", action: "Synced with Google Calendar." },
    { user: "Admin", time: "2025-06-16 11:00 AM", action: "Synced with Outlook Calendar." },
    { user: "Caregiver", time: "2025-06-15 05:33 PM", action: "Attempted to remove feed (access denied)." },
    { user: "Admin", time: "2025-06-14 07:20 AM", action: "Edited role access control list." },
    { user: "Coordinator", time: "2025-06-13 03:47 PM", action: "Viewed audit logs." },
];

const IntegrationAccess = ({ reload, setReload }) => {
    const [settings, setSettings] = useState({
        syncGoogle: false,
        syncOutlook: false,
        calendarFeeds: [],
        accessControl: ['Admin'],
        auditLogging: true,
    });

    const [feedInput, setFeedInput] = useState('');

    const handleToggle = (key) => {
        setSettings(prev => ({
            ...prev,
            [key]: !prev[key],
        }));
        setReload(!reload);
    };

    const handleArrayToggle = (key, value) => {
        setSettings(prev => {
            const list = prev[key];
            const updated = list.includes(value)
                ? list.filter(item => item !== value)
                : [...list, value];
            return { ...prev, [key]: updated };
        });
        setReload(!reload);
    };

    const handleAddFeed = () => {
        const trimmed = feedInput.trim();
        if (trimmed && !settings.calendarFeeds.includes(trimmed)) {
            setSettings(prev => ({
                ...prev,
                calendarFeeds: [...prev.calendarFeeds, trimmed],
            }));
            setFeedInput('');
            setReload(!reload);
        }
    };

    const handleRemoveFeed = (feed) => {
        setSettings(prev => ({
            ...prev,
            calendarFeeds: prev.calendarFeeds.filter(f => f !== feed),
        }));
        setReload(!reload);
    };

    return (
        <div className="w-full bg-white text-gray-700 min-h-screen">
            <div className="sticky py-2 px-4 top-0 right-0 bg-[#272727FF] mb-2">
                <h6 className="text-[17px] font-semibold text-white">Integration & Access Control</h6>
            </div>

            <div className="flex flex-col gap-6 px-4 py-6 max-w-xl">

                {/* Calendar Sync */}
                <div className="w-full">
                    <label className="flex items-center gap-2 text-sm font-medium mb-2">
                        <SyncIcon fontSize="small" className="text-blue-700" />
                        Sync with Calendars
                    </label>
                    <div className="flex gap-4">
                        <Button
                            variant={settings.syncGoogle ? "contained" : "outlined"}
                            color="primary"
                            onClick={() => handleToggle("syncGoogle")}>
                            Google
                        </Button>
                        <Button
                            variant={settings.syncOutlook ? "contained" : "outlined"}
                            style={{ borderColor: 'red', color: settings.syncOutlook ? "#fff" : "red", backgroundColor: settings.syncOutlook ? "red" : "transparent" }}
                            onClick={() => handleToggle("syncOutlook")}>
                            Outlook
                        </Button>
                    </div>
                </div>

                {/* Calendar Feeds - Conditional */}
                {(settings.syncGoogle || settings.syncOutlook) && (
                    <div className="w-full">
                        <label className="flex items-center gap-2 text-sm font-medium mb-2">
                            <LinkIcon fontSize="small" className="text-blue-700" />
                            Generate Calendar Feeds (Public/Private)
                        </label>
                        <div className="flex items-center gap-4 mb-2">
                            <input
                                type="text"
                                value={feedInput}
                                onChange={(e) => setFeedInput(e.target.value)}
                                placeholder="Enter feed label (e.g., Public)"
                                className="border border-gray-300 p-2 rounded outline-none focus:ring-2 focus:ring-blue-500 w-full"/>
                            <button onClick={handleAddFeed} className="text-blue-600 hover:text-blue-800">
                                <AddCircleOutlineIcon fontSize="medium" />
                            </button>
                        </div>
                        <ul className="flex flex-col gap-2">
                            {settings.calendarFeeds.map((feed, idx) => (
                                <li key={idx} className="flex justify-between items-center p-2 bg-gray-50 rounded border">
                                    <span className="text-sm capitalize">{feed}</span>
                                    <button onClick={() => handleRemoveFeed(feed)} className="text-red-500 hover:text-red-700">
                                        <DeleteOutlineIcon fontSize="small" />
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Access Control */}
                <div className="w-full">
                    <label className="flex items-center gap-2 text-sm font-medium mb-2">
                        <ShieldIcon fontSize="small" className="text-blue-700" />
                        Who can view/edit
                    </label>
                    <div className="flex flex-col gap-2">
                        {['Admin', 'Coordinator', 'Caregiver'].map(role => (
                            <div key={role} className="flex justify-between items-center">
                                <span className="text-sm">{role}</span>
                                <Switch
                                    checked={settings.accessControl.includes(role)}
                                    onChange={() => handleArrayToggle('accessControl', role)}
                                    color="primary"
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Audit Logging */}
                <div className="w-full flex justify-between items-center">
                    <label className="flex items-center gap-2 text-sm font-medium">
                        <AssessmentIcon fontSize="small" className="text-blue-700" />
                        Enable Audit Logging
                    </label>
                    <Switch
                        checked={settings.auditLogging}
                        onChange={() => handleToggle('auditLogging')}
                        color="primary"
                    />
                </div>

                {/* Audit Log Viewer */}
                {settings.auditLogging && (
                    <div className="max-h-60 overflow-y-auto border border-gray-200 shadow-lg p-4 rounded bg-gray-50 text-sm ">
                        <div className="flex flex-col gap-2 pb-2">
                            <p className="font-medium text-gray-800">📄 Audit Logging</p>
                            <p className="text-gray-600">Track who made changes to calendar settings and feeds.</p>
                        </div>
                        {auditLogs.map((log, idx) => (
                            <div key={idx} className={`border-b border-b-gray-200 p-1 ${idx %2 === 0 && 'bg-blue-100'}`}>
                                <div className="text-gray-800 font-semibold">{log.user}</div>
                                <div className="text-gray-500 text-xs">{log.time}</div>
                                <div className="text-gray-600 mt-1">{log.action}</div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};


const initialPermissions = {
    Admin: {
        viewSchedules: true,
        editSchedules: true,
        manageCaregivers: true,
        manageClients: true,
        accessReports: true,
    },
    Coordinator: {
        viewSchedules: true,
        editSchedules: true,
        manageCaregivers: true,
        manageClients: true,
        accessReports: false,
    },
    Caregiver: {
        viewSchedules: true,
        editSchedules: false,
        manageCaregivers: false,
        manageClients: false,
        accessReports: false,
    },
};

const permissionLabels = {
    viewSchedules: 'View Schedules',
    editSchedules: 'Edit Schedules',
    manageCaregivers: 'Manage Caregivers',
    manageClients: 'Manage Clients',
    accessReports: 'Access Reports',
};

const Permissions = ({ reload, setReload }) => {
    const [permissions, setPermissions] = useState(initialPermissions);

    const handleToggle = (role, permissionKey) => {
        setPermissions((prev) => ({
            ...prev,
            [role]: {
                ...prev[role],
                [permissionKey]: !prev[role][permissionKey],
            },
        }));
        setReload(!reload);
    };

    return (
        <div className="w-full bg-white text-gray-700 min-h-screen">
            <div className="sticky flex items-center justify-between  py-2 px-4 top-0 right-0 bg-[#272727FF] mb-2">
                <h6 className="text-[17px] font-semibold text-white">Permissions</h6>
                <button className='bg-blue-700 px-4 py-1 text-[16px] cursor-pointer  rounded-sm text-white font-bold'>Save</button>
            </div>
    
            <div className="flex flex-col gap-8 px-4 py-6 max-w-3xl">
                {Object.entries(permissions).map(([role, perms]) => (
                    <div key={role} className="border border-gray-200 p-4 rounded-md shadow-sm">
                        <h4 className="text-md font-semibold mb-4 flex items-center gap-2">
                            <ShieldIcon fontSize="small" className="text-blue-700" />
                            {role}
                        </h4>
                        <div className="flex flex-col gap-3">
                            {Object.entries(perms).map(([permKey, value]) => (
                            <div key={permKey} className="flex justify-between items-center w-full">
                                <span className="text-sm">{permissionLabels[permKey]}</span>
                                <Switch
                                checked={value}
                                onChange={() => handleToggle(role, permKey)}
                                color="primary"
                                />
                            </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};


const VisitTypes = ({ reload, setReload }) => {
    const [visitTypeInput, setVisitTypeInput] = useState('');
    const [loading, setLoading] = useState(false);
    const {visitTypes, setVisitTypes} = useContext(ItemsContext);
    const [deleteConfirmId, setDeleteConfirmId] = useState(false);
    const [deleting, setDeleting] = useState(false)

    const handleAddVisitType = async () => {
        setLoading(true);
        const trimmed = visitTypeInput.trim();
        const reqBody = {
            label:trimmed,
            description:'none'
        }
        console.log('requestBody',reqBody )
        try {
            const response = await axios.post('https://api.clockincare.com/VisitType',reqBody, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });
            
            if(response){
                const resData = response.data;
                const itemObject ={
                    visitTypeId:resData.visitTypeId,
                    label:trimmed,
                    description:'none'
                }
                setVisitTypes(prev => [...prev, itemObject]);
                setVisitTypeInput('');
                setReload(!reload);    
                toast.success(response?.data?.message || "successfully added a visit type", {
                    position: "top-left",
                });
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || "An error occurred", {
                position: "top-left",
            });
        }finally{
            setLoading(false)
        }

    };


    const handleDeleteVisitType = async(typeId) => {
        setDeleting(true);
        try {
            const response = await axios.delete(`https://api.clockincare.com/VisitType/${typeId}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });

            if(response){
                setVisitTypes(prev =>
                    prev.filter(v => v.visitTypeId !== typeId)
                );
                setReload(!reload);    
                toast.success(response?.data?.message || "successfully delete a visit type", {
                    position: "top-left",
                });
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "An error occurred", {
                position: "top-left",
            });
        }finally{
            setDeleting(false);
        }
    };

    return (
        <div className="w-full bg-white text-gray-700 min-h-screen">
            <div className="sticky py-2 px-4 flex justify-between items-center top-0 right-0 bg-[#272727FF] mb-2">
                <h6 className="text-[17px] font-semibold text-white">Visit Types</h6>
                <button className='bg-blue-700 px-4 py-1 text-[16px] cursor-pointer  rounded-sm text-white font-bold'>{loading ? 'Saving...' :'Save'}</button>
            </div>
    
            <div className="flex flex-col gap-6 px-4 py-6 max-w-xl">
    
            {/* Add Visit Type */}
            <div className="w-full">
                <label className="text-sm font-medium mb-2 block">Visit Types</label>
                <div className="flex items-center gap-3 mb-4">
                <input
                    type="text"
                    value={visitTypeInput}
                    onChange={(e) => setVisitTypeInput(e.target.value)}
                    placeholder="Enter visit type"
                    className="border border-gray-300 p-2 rounded outline-none focus:ring-2 focus:ring-blue-500 w-full"/>
                <button onClick={handleAddVisitType} className="text-blue-600 hover:text-blue-800">
                    <AddCircleOutlineIcon fontSize="medium" />
                </button>
                </div>
    
                <ul className="flex flex-col gap-2">
                {visitTypes.map((type, idx) => (
                    <li
                    key={idx}
                    className="flex justify-between items-center p-2 bg-gray-50 rounded border border-gray-300">
                    <span className="text-sm capitalize">{type.label}</span>
                    <button onClick={() => setDeleteConfirmId(type.visitTypeId)} className="text-red-500 relative hover:text-red-700">
                        <DeleteOutlineIcon fontSize="small" />
                        {deleteConfirmId === type.visitTypeId && (
                            <div className="absolute z-20 -bottom-19 right-0 bg-white border border-gray-300 rounded shadow-md p-2 w-48">
                            <p className="text-sm mb-2 text-gray-700">Want to delete this visit type?</p>
                            <div className="flex justify-between">
                                <button
                                onClick={() => handleDeleteVisitType(type.visitTypeId)}
                                className="bg-red-500 text-white text-xs px-2 py-1 rounded hover:bg-red-600">
                                    {deleting ? 'Deleting...': 'Confirm'}
                                </button>
                                <button
                                    onClick={() => setDeleteConfirmId(null)}
                                    className="bg-gray-200 text-gray-800 text-xs px-2 py-1 rounded hover:bg-gray-300">
                                    Cancel
                                </button>
                            </div>
                            </div>
                        )}
                    </button>
                    </li>
                ))}
                </ul>
            </div>
            </div>
        </div>
    );
};
