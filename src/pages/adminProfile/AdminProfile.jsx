import React, { useState, useEffect } from 'react';
import { Overview } from './Overview';
import { Benefits } from './Benefits';
import { Contact } from './Contact';
import PayTax from './PayTax';
import Timeoff from './Timeoff';
import MyDocuments from './MyDocuments';
import Security from './Security';
import Notifications from './Notifications';
import Employment from './Employment';
import Compensation from './Compesation';
import SkillsCertifications from './skills';
import Equipments from './Equipments';
import Emergency from './Emergency';
import Compliance from './Compliance';
import ActivityLogs from './ActivityLogs';
import Notes from './Notes';
import { Calendar, Plus } from 'lucide-react'; 
import { RetroModal } from '../../components/RetroModal';
import { MoveLeft } from 'lucide-react';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { ArrowLeftFromLine } from 'lucide-react';


// 📌 Navigation Tabs Component
    const tabs = [
        "Contact",
        "Employment",
        "Compensation & Payroll",
        "Pay & Tax",
        "Benefits",
        "Skills & certs",
        "Time Off",
        "Equipments",
        "Documents",
        "Emergency Contact",
        "Compliance & Training",
        "Security",
        "Activity Logs",
        "Notifications",
        "Notes",
    ]


// Custom input style to match the provided images
const Input = ({ label, placeholder, type = 'text', children }) => (
    <div>
        <label className="block text-sm font-medium text-gray-900 mb-1">{label}</label>
        <div className="relative">
            <input
                type={type}
                placeholder={placeholder}
                className="w-full retro-input py-2"
            />
            {children}
        </div>
    </div>
);

const Select = ({ label, defaultValue, options }) => (
    <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
        <select
            defaultValue={defaultValue}
            className="w-full retro-input py-2">
            {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
    </div>
);

// === 2. MODAL CONTENT COMPONENTS ===

const EditPersonalModalContent = () => (
    <div className="space-y-4">
        <Input label="Full Name" />
        <Input label="Preferred Name" />
        <Input label="DOB" placeholder="dd/mm/yyyy">
            <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-700 cursor-pointer" />
        </Input>
        <Select label="Gender" defaultValue="Male" options={["Male", "Female", "Other"]} />
    </div>
);

const EditContactModalContent = () => (
    <div className="space-y-4">
        <Input label="Email" type="email" />
        <Input label="Phone" placeholder="+1 ..." />
        <Input label="Address" />
        <Input label="City" />
        <Input label="Country" />
    </div>
);

const RequestTimeOffModalContent = () => (
    <div className="space-y-4">
        <Select label="Type" defaultValue="PTO" options={["PTO", "Sick", "Unpaid"]} />
        <Input label="From" placeholder="dd/mm/yyyy">
            <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 cursor-pointer" />
        </Input>
        <Input label="To" placeholder="dd/mm/yyyy">
            <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 cursor-pointer" />
        </Input>
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Reason</label>
            <textarea placeholder="Optional" rows="3" className="retro-input w-full"></textarea>
        </div>
    </div>
);

const TwoFactorAuthModalContent = ({onClose}) => (
    <div className="space-y-4 pt-2">
        <p className="text-sm text-gray-600">
            Scan this QR with your authenticator app, then enter the 6-digit code.
        </p>
        <div className="flex items-center justify-center gap-4">
            <div className="w-24 h-24 p-2 rounded-lg border border-gray-300 flex items-center justify-center bg-gray-50">
                <svg viewBox="0 0 100 100" className="w-full h-full text-black">
                    <rect x="10" y="10" width="20" height="20" />
                    <rect x="70" y="10" width="20" height="20" />
                    <rect x="10" y="70" width="20" height="20" />
                    <rect x="45" y="45" width="10" height="10" />
                    <rect x="55" y="60" width="5" height="5" />
                </svg>
            </div>
            
            <div className="flex items-center border border-gray-300 overflow-hidden shadow-inner">
                <input
                    type="password"
                    maxLength="6"
                    placeholder="......"
                    className="retro-input py-2"
                />
                <button
                    onClick={() => {alert('Verifying 2FA...'); onClose();}}
                    className="bg-gray-800 text-white font-semibold px-4 py-2 hover:bg-gray-700 transition h-full">
                    Verify
                </button>
            </div>
        </div>
    </div>
);

const ManageDevicesModalContent = () => {
    const DeviceRow = ({ device, lastSeen, ip }) => (
        <tr className="border-b last:border-b-0">
            <td className="p-2 text-sm text-gray-900">
                {device}
            </td>
            <td className="p-2 text-sm text-gray-900">
                {lastSeen}
            </td>
            <td className="p-2 text-sm text-gray-900">
                {ip}
            </td>
            <td className="p-2 text-right">
                <button className="retro-btn">
                    Revoke
                </button>
            </td>
        </tr>
    );

    return (
        <div className="space-y-4">
            <table className="min-w-full divide-y border">
                <thead className='table-background-color'>
                    <tr className="text-left text-xs font-semibold uppercase tracking-wider text-gray-900">
                        <th className="p-2">Device</th>
                        <th className="p-2">Last Seen</th>
                        <th className="p-2">IP</th>
                        <th className="p-2 text-right">Action</th>
                    </tr>
                </thead>
                <tbody>
                    <DeviceRow
                        device="MacBook Pro • Chrome 117"
                        lastSeen="2025-10-18 09:32"
                        ip="73.162.*.*"
                    />
                    <DeviceRow
                        device="iPhone 15 • App v2.4"
                        lastSeen="2025-10-17 21:10"
                        ip="10.0.0.21"
                    />
                </tbody>
            </table>
            <p className="text-xs text-right text-gray-500 pt-2">
                Revoke a device to sign it out immediately.
            </p>
        </div>
    );
};

// Simple Password Modal (No image provided, using generic form)
const ChangePasswordModalContent = () => (
    <div className="space-y-4">
        <Input label="Current Password" type="password" />
        <Input label="New Password" type="password" />
        <Input label="Confirm New Password" type="password" />
    </div>
);


// === 3. PROFILE CARD COMPONENT ===

export const ProfileCard = ({ activeEmployee, setActivePage }) => {
    const [image, setImage] = useState(
        "https://images.unsplash.com/photo-1761522001036-dc4a66722464?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387"
    );

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => setImage(reader.result);
            reader.readAsDataURL(file);
        }
    };

    const employee = activeEmployee ?? {
        name: "Jemima Awiti",
        title: "System Administrator",
        dept: "Admin",
    };

    return (
        <div className="background-color relative  border h-auto  w-full md:w-80 flex flex-col items-center">

            <div className='flex justify-between w-full p-2 back-color'>
                {activeEmployee && (
                    <ArrowLeftFromLine 
                        onClick={() => setActivePage("Employees")}
                        className='text-white cursor-pointer'/>
                    )}
                <span className='text-[14px] font-semibold text-white'>Profile Overview</span>
            </div>
            {/* Profile Section */}
            <div className="flex mt-1 flex-col sm:flex-row gap-4 items-center sm:items-start w-full p-2">

                {/* Profile Image */}
                <div className="relative">
                    <img
                        src={image}
                        alt="Profile"
                        className="w-24 h-34 rounded-sm object-cover border-4 border-white shadow-md"/>

                    <label
                        htmlFor="upload"
                        className="absolute bottom-0 right-0 bg-blue-600 text-white rounded-full p-1 cursor-pointer hover:bg-blue-700 transition"
                        title="Change profile photo">
                        <Plus className="w-4 h-4" />
                    </label>

                    <input
                        id="upload"
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                    />
                </div>

                {/* Profile Info */}
                <div className="text-center sm:text-left space-y-1">
                    <h2 className="text-lg font-semibold text-gray-800">
                        {employee.name}
                    </h2>

                    <p className="text-xs text-gray-500">
                        {employee.title}
                    </p>

                    <div className="mt-2 space-y-1">
                        <p className="text-gray-600 text-sm">
                            <span className="font-medium text-gray-700">
                                EMP-2048-73
                            </span>
                        </p>

                        <span className="inline-block bg-blue-100 text-blue-800 text-xs font-medium px-3 py-1 rounded">
                            Administrator
                        </span>

                        <div>
                            <span className="bg-green-100 text-green-700 text-xs font-medium px-2 py-1 rounded">
                                Active
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Additional Details */}
            <div className=" w-full text-sm text-gray-700 p-2">
                <div className="flex justify-between flex-wrap gap-2">
                    <div className="flex flex-col gap-1">
                        <span className="text-gray-900">
                            {employee.dept || 'Admin'}
                        </span>
                        <span className="text-gray-900">
                            Location
                        </span>
                    </div>

                    <div className="flex flex-col gap-1 text-right">
                        <span className="font-medium">{employee.name}</span>
                        <span className="font-medium">Nairobi, Kenya</span>
                    </div>
                </div>
            </div>

        </div>
    );
};


//Main Profile Page
const AdminProfile = ({setActivePage, activeEmployee}) => {
    const [activeTab, setActiveTab] = useState(localStorage.getItem('AdminProfiletabs') || "Contact");
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen(prev => !prev);

    const renderContent = () => {
        switch (activeTab) {
            case "Contact":
                return <Contact />;
            case "Employment":
                return <Employment  activeEmployee={activeEmployee}/>;
            case "Compensation & Payroll":
                return <Compensation activeEmployee={activeEmployee}/>;
            case "Skills & certs":
                return <SkillsCertifications activeEmployee={activeEmployee}/>;
            case "Equipments":
                return <Equipments activeEmployee={activeEmployee}/>;
            case "Emergency Contact":
                return <Emergency activeEmployee={activeEmployee} />;
            case "Compliance & Training":
                return <Compliance activeEmployee={activeEmployee}/>;
            case "Activity Logs":
                return <ActivityLogs />;
            case "Notes":
                return <Notes />;
            case "Benefits":
                return <Benefits activeEmployee={activeEmployee} />;
            case "Pay & Tax":
                return <PayTax />;
            case "Time Off":
                return <Timeoff activeEmployee={activeEmployee}/>;
            case "Documents":
                return <MyDocuments />;
            case "Security":
                return <Security />;
            case "Notifications":
                return <Notifications activeEmployee={activeEmployee}/>;
            default:
                return (
                    <div className="background-color shadow-md p-6 text-gray-800 border rounded-lg">
                        <p>No content available for {activeTab}.</p>
                    </div>
                );
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="flex flex-col md:flex-row p-2">
                <ProfileCard activeEmployee={activeEmployee} setActivePage={setActivePage}/>
                <div className="flex-1">
                    <Overview />
                </div>
            </div>
            <div className="background-color border border-black shadow-[inset_-1px_-1px_0_0_#000,inset_1px_1px_0_0_#fff,inset_-2px_-2px_0_0_#808080,inset_2px_2px_0_0_#dfdfdf] mt-2 px-4 py-0 relative">
                {/* Mobile Menu */}
                <div className={`fixed top-0 left-0 h-full w-full background-color z-40 transform ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out md:hidden`}>
                    <div className="flex justify-end p-4">
                        <button onClick={toggleMenu} className="text-black">
                            <CloseIcon />
                        </button>
                    </div>
                    <nav className="flex flex-col p-4 space-y-2">
                        {/* Use the filtered navLinks */}
                        {tabs.map((item, index) => (
                            <div key={index}>
                                <div className="flex items-center justify-between">
                                    <button
                                        className="block dark-blue-text text-[14px] font-[500] py-2 hover:bg-[#c3c0b9] rounded w-full"
                                        onClick={() => {
                                            setActiveTab(item);
                                            localStorage.getItem('AdminProfiletabs', item)
                                            setIsMenuOpen(false);
                                        }}>
                                        {item}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </nav>
                </div>

                {/* Desktop Navigation */}
                <div className="hidden md:flex flex-row overflow-x-auto gap-3 text-[12px] py-1 whitespace-nowrap scrollbar-hide">
                    {/* Use the filtered navLinks */}
                    {tabs.map((item, index) => (
                        <div key={index} className="relative group cursor-normal">
                            <button onClick={() => setActiveTab(item)} className="flex gap-[5px] flex-col items-center" >
                                <span className={`dark-blue-text text-[10px] font-bold uppercase text-nowrap mb-[5px]` }>
                                    {item}
                                </span>
                                <span className={`absolute -bottom-[0px] left-0 h-[3px] transition-all bg-black duration-300
                                    ${activeTab === item ? 'w-full' : 'w-0 group-hover:w-full'}
                                `}></span>
                            </button>
                        </div>
                    ))}
                </div>
            </div>
            <div className='px-2 max-h-[50vh] overflow-auto'>
                <div className="mt-4">{renderContent()}</div>
            </div>
        </div>
    );
};

export default AdminProfile;
