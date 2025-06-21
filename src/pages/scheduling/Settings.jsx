import React, { useEffect, useState } from 'react';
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
import { toast } from 'react-toastify';
import { ChromePicker } from 'react-color';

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


export const Settings = ({ showSettings, setShowSettings,reload,setReload, defaultColors }) => {
    const[activeTab, setActiveTab] = useState('Calendar & Defaults');

    const navItems = [
        { label: 'Calendar & Defaults', view: 'Default', icon: <CalendarTodayIcon className='p-[2px]' /> },
        { label: 'Working Hours & Availability', view:'Hours', icon: <AccessTimeIcon className='p-[2px]' /> },
        { label: 'Shift Templates', view: 'Templates', icon: <DragHandleIcon className='p-[2px]' /> },
        { label: 'Assignment Rules', view: 'Rules', icon: <GroupIcon className='p-[2px]' /> },
        { label: 'Availability', icon: <CalendarTodayIcon className='p-[2px]' /> },
        { label: 'Overbooking', icon: <WarningAmberIcon className='p-[2px]' /> },
        { label: 'Reminders', icon: <NotificationsActiveIcon className='p-[2px]' /> },
        { label: 'Location', icon: <MapIcon className='p-[2px]' /> },
        { label: 'Themes', icon: <ColorLensIcon className='p-[2px]' /> },
        { label: 'Permissions', icon: <AdminPanelSettingsIcon className='p-[2px]' /> },
        { label: 'Visit Types', icon: <LocalHospitalIcon className='p-[2px]' /> },
        { label: 'Auto Refresh',view: 'Refresh', icon: <RefreshIcon className='p-[2px]' /> },
    ];    

    const renderComponents = () => {
        return(
            activeTab === 'Themes' ? <Themes setReload={setReload} reload={reload} defaultColors={defaultColors} setShowSettings={setShowSettings}/>:
            activeTab === 'Calendar & Defaults' ? <DefaultView reload={reload} setReload={setReload}/>:
            activeTab === 'Working Hours & Availability' ? <Shift reload={reload} setReload={setReload}/>:
            activeTab === 'Shift Templates' ? <Templates />:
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
                    <MenuOpenOutlinedIcon className='rotate-180' onClick={() => setShowSettings(false)} /> 
                    <span className={`text-gray-600 text-[10px]`}>Collapse</span>
                </div>
                {navItems.map((item, idx) => (
                    <div onClick={() => setActiveTab(item.label)} key={idx} className={`${activeTab === item.label ? 'text-blue-500':'text-gray-600'} flex flex-col group items-center cursor-pointer hover:text-blue-500 transition-colors`} title={item.label}>
                        {item.icon}
                        <span className={`${activeTab === item.label ? 'text-blue-500':'text-gray-600'} group-hover:text-blue-500 text-[10px]`}>{item.view || item.label}</span>
                    </div>
                ))}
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
    const [settings, setSettings] = useState({
        workingStart: '08:00',
        workingEnd: '17:00',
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
            <div className='sticky py-2 px-4 top-0 right-0 bg-[#272727FF] mb-2'>
                <h6 className="text-[17px] font-semibold text-white">Shift Settings</h6>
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
                            onChange={(e) => handleInput('workingStart', e.target.value)}
                            className="border border-gray-300 p-2 outline-none rounded focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-500">to</span>
                        <input
                            type="time"
                            value={settings.workingEnd}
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

const Templates = () => {
    const getRandomColor = () => {
        const rgbaColors = [
            'rgba(252, 211, 77, 0.5)',  // Amber
            'rgba(251, 191, 36, 0.5)',  // Orange
            'rgba(96, 165, 250, 0.5)',  // Blue
            'rgba(129, 140, 248, 0.5)', // Indigo
            'rgba(248, 113, 113, 0.5)', // Red
            'rgba(110, 231, 183, 0.5)', // Teal
            'rgba(244, 114, 182, 0.5)'  // Pink
        ];
        return rgbaColors[Math.floor(Math.random() * rgbaColors.length)];
    };


    const COLORS = ['Blue', 'Green', 'Red', 'Orange', 'Purple'];
    const [shiftTemplates, setShiftTemplates] = useState([
        { code: 'DAY', label: 'Day Shift', duration: 8, color: 'Blue' },
        { code: 'EVE', label: 'Evening Shift', duration: 6, color: 'Green' },
        { code: 'NOC', label: 'Night Shift', duration: 10, color: 'Red' },
    ]);

    const [newTemplate, setNewTemplate] = useState({
        code: '',
        label: '',
        duration: '',
        color: 'Blue'
    });

    const [defaultDuration, setDefaultDuration] = useState('');
    const [minGap, setMinGap] = useState('');
    const [visitTypes, setVisitTypes] = useState([
        { label: 'Regular', color: getRandomColor() },
        { label: 'Assessment', color: getRandomColor() },
        { label: 'Emergency', color: getRandomColor() },
        { label: 'Follow-up', color: getRandomColor() }
    ]);
    const [newVisitType, setNewVisitType] = useState('');
    const [allowNewVisitTypes, setAllowNewVisitTypes] = useState(true);


    const handleRemove = (index) => {
        const updated = [...shiftTemplates];
        updated.splice(index, 1);
        setShiftTemplates(updated);
    };

    const handleAddTemplate = () => {
        if (!newTemplate.code || !newTemplate.label || !newTemplate.duration) return;
        setShiftTemplates([...shiftTemplates, { ...newTemplate }]);
        setNewTemplate({ code: '', label: '', duration: '', color: 'Blue' });
    };

    const handleAddVisitType = () => {
        if (!newVisitType.trim()) return;
        setVisitTypes([...visitTypes, { label: newVisitType.trim(), color: getRandomColor() }]);
        setNewVisitType('');
    };

    const handleRemoveVisitType = (index) => {
        const updated = [...visitTypes];
        updated.splice(index, 1);
        setVisitTypes(updated);
    };

    return (
        <div className="w-full bg-white text-gray-700 min-h-screen">
            <div className='sticky py-2 px-4 top-0 right-0 bg-[#272727FF] mb-2'>
                <h6 className="text-[17px] font-semibold text-white">Manage Shift Templates</h6>
            </div>

            <div className="flex flex-col gap-6 px-4 py-6 max-w-5xl">

                {/* Shift Template Form */}
                <div className="overflow-x-auto">
                    <table className="min-w-full shadow rounded-sm text-sm border border-gray-200">
                        <thead className="bg-gray-100 text-left">
                            <tr>
                                <th className="px-3 text-gray-700 text-[12px] py-2 border border-gray-300">Code</th>
                                <th className="px-3 text-gray-700 text-[12px] py-2 border border-gray-300">Label</th>
                                <th className="px-3 text-gray-700 text-[12px] py-2 border border-gray-300">Duration</th>
                                <th className="px-3 text-gray-700 text-[12px] py-2 border border-gray-300">Color</th>
                                <th className="px-3 text-gray-700 text-[12px] py-2 border border-gray-300">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {shiftTemplates.map((template, index) => (
                                <tr key={index} className="hover:bg-gray-50">
                                    <td className="px-3 text-gray-700 text-[12px] py-2 border border-gray-300">{template.code}</td>
                                    <td className="px-3 text-gray-700 text-[12px] py-2 border border-gray-300">{template.label}</td>
                                    <td className="px-3 text-gray-700 text-[12px] py-2 border border-gray-300">{template.duration} hrs</td>
                                    <td className="px-3 text-gray-700 text-[12px] py-2 border border-gray-300">
                                        <span className={`inline-block w-3 h-3 rounded-full mr-2`} style={{ backgroundColor: template.color.toLowerCase() }}></span>
                                        {template.color}
                                    </td>
                                    <td className="px-3 text-gray-700 text-[12px] py-2 border border-gray-300">
                                        <DeleteIcon
                                            fontSize="small"
                                            onClick={() => handleRemove(index)}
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
                        <input
                            className="border border-gray-300 outline-blue-700 p-2 text-gray-700 rounded  text-sm"
                            placeholder="Code"
                            value={newTemplate.code}
                            onChange={(e) => setNewTemplate({ ...newTemplate, code: e.target.value })}/>
                        <input
                            className="border border-gray-300 outline-blue-700 p-2 text-gray-700 rounded  text-sm"
                            placeholder="Label"
                            value={newTemplate.label}
                            onChange={(e) => setNewTemplate({ ...newTemplate, label: e.target.value })}/>
                        <input
                            className="border border-gray-300 outline-blue-700 p-2 text-gray-700 rounded  text-sm"
                            type="number"
                            placeholder="Duration"
                            value={newTemplate.duration}
                            onChange={(e) => setNewTemplate({ ...newTemplate, duration: e.target.value })}/>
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

                {/* Shift Settings and Visit Types */}
                <div className="border-t border-t-gray-200 pt-3">
                    <label className="text-sm text-gray-700 font-medium mb-2 block">
                        Shift Settings & Visit Types
                    </label>

                    <div className="grid grid-cols-2 gap-2 mb-4">
                        <input
                            type="number"
                            placeholder="Default Duration (hrs)"
                            value={defaultDuration}
                            onChange={(e) => setDefaultDuration(e.target.value)}
                            className="border border-gray-300 p-2 outline-blue-700 text-gray-700 rounded text-sm"/>
                        <input
                            type="number"
                            placeholder="Minimum Gap Between Visits (hrs)"
                            value={minGap}
                            onChange={(e) => setMinGap(e.target.value)}
                            className="border border-gray-300 p-2 outline-blue-700 text-gray-700 rounded  text-sm"/>
                    </div>

                    <div className="mb-2">
                        <div className="flex gap-2 flex-wrap">
                            {visitTypes.map((type, i) => (
                                <div
                                    key={i}
                                    className="group flex items-center px-2 py-1 text-xs rounded-full border border-gray-300 relative hover:brightness-110 transition"
                                    style={{
                                        backgroundColor: type.color,
                                        color: '#1F2937' 
                                    }}>
                                    <span>{type.label}</span>
                                    <CloseIcon
                                        fontSize="small"
                                        onClick={() => handleRemoveVisitType(i)}
                                        className="ml-1 p-[3px] text-gray-700 cursor-pointer opacity-0 group-hover:opacity-100 hover:text-red-500 transition-opacity duration-200"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    <label className="flex items-center py-2 gap-2 mb-2 text-sm">
                        <input
                            type="checkbox"
                            checked={allowNewVisitTypes}
                            onChange={() => setAllowNewVisitTypes(!allowNewVisitTypes)}/>
                        Allow admin to create new visit types
                    </label>

                    {allowNewVisitTypes && (
                        <div className="flex flex-row gap-2 items-center">
                            <input
                                className="border border-gray-300 w-[95%] outline-blue-700 p-2 rounded text-sm "
                                placeholder="e.g., Telehealth"
                                value={newVisitType}
                                onChange={(e) => setNewVisitType(e.target.value)}/>
                            <AddBoxIcon
                                fontSize='large'
                                onClick={handleAddVisitType}
                                className="text-blue-600 cursor-pointer hover:text-blue-800"/>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

