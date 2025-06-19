import React, { useEffect, useState } from 'react';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import GroupIcon from '@mui/icons-material/Group';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import MapIcon from '@mui/icons-material/Map';
import ColorLensIcon from '@mui/icons-material/ColorLens';
import SyncAltIcon from '@mui/icons-material/SyncAlt';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import DragHandleIcon from '@mui/icons-material/DragHandle';
import RefreshIcon from '@mui/icons-material/Refresh';
import MenuOpenOutlinedIcon from '@mui/icons-material/MenuOpenOutlined';
import {ToastContainer ,toast } from 'react-toastify';
import { ChromePicker } from 'react-color';


export const Settings = ({ showSettings, setShowSettings,reload,setReload, defaultColors }) => {
    const[activeTab, setActiveTab] = useState('Themes');

    const navItems = [
        { label: 'Default View', view: 'Default', icon: <CalendarTodayIcon className='p-[2px]' /> },
        { label: 'Working Hours', view:'Hours', icon: <AccessTimeIcon className='p-[2px]' /> },
        { label: 'Shift Templates', view: 'Templates', icon: <DragHandleIcon className='p-[2px]' /> },
        { label: 'Assignment Rules', view: 'Rules', icon: <GroupIcon className='p-[2px]' /> },
        { label: 'Availability', icon: <CalendarTodayIcon className='p-[2px]' /> },
        { label: 'Overbooking', icon: <WarningAmberIcon className='p-[2px]' /> },
        { label: 'Reminders', icon: <NotificationsActiveIcon className='p-[2px]' /> },
        { label: 'Location', icon: <MapIcon className='p-[2px]' /> },
        { label: 'Themes', icon: <ColorLensIcon className='p-[2px]' /> },
        { label: 'Calendar Sync',view: 'Calender', icon: <SyncAltIcon className='p-[2px]' /> },
        { label: 'Permissions', icon: <AdminPanelSettingsIcon className='p-[2px]' /> },
        { label: 'Visit Types', icon: <LocalHospitalIcon className='p-[2px]' /> },
        { label: 'Auto Refresh',view: 'Refresh', icon: <RefreshIcon className='p-[2px]' /> },
    ];    

    const renderComponents = () => {
        return(
            activeTab === 'Themes' ? <Themes setReload={setReload} reload={reload} defaultColors={defaultColors} setShowSettings={setShowSettings}/>:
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
                <button
                    onClick={handleSaveTheme}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    Save Theme
                </button>
                <button
                    onClick={handleReset}
                    className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400"
                >
                    Reset to Default
                </button>
            </div>
        </div>
    );
};

