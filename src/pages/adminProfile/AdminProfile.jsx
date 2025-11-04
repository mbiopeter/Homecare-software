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

// 📌 Navigation Tabs Component
const ProfileTabs = ({ activeTab, setActiveTab, activeEmployee }) => {
    const AdiminProfileTabs = [
        "Overview",
        "Contact",
        "Pay & Tax",
        "Benefits",
        "Time Off",
        "My Documents",
        "Security",
        "Notifications",
    ]
    const EmployeeProfileTabs = [
        "Overview",
        "Employment",
        "Compensation & Payroll",
        "Benefits",
        "Time Off",
        "Skills & certs",
        "Equipments",
        "Emergency Contact",
        "Compliance & Training",
        "Security",
        "Activity Logs",
        "Documents",
        "Notes",
    ]
    const tabs = activeEmployee ? EmployeeProfileTabs : AdiminProfileTabs;

    return (
        <div className="retro-tab-container flex flex-wrap justify-start w-full gap-2 overflow-x-auto scrollbar-hide">
            {tabs.map((tab) => (
                <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-2 py-[2px] font-medium whitespace-nowrap text-xs sm:text-sm ${
                        activeTab === tab ? 'retro-tab-active' : 'retro-tab-inactive'
                    }`}
                >
                    {tab}
                </button>
            ))}
        </div>
    );
};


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
    const [openModal, setOpenModal] = useState(null);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => setImage(reader.result);
            reader.readAsDataURL(file);
        }
    };

    const open = (modalName) => setOpenModal(modalName);
    const close = () => setOpenModal(null);
    
    // Placeholder actions
    const handleSave = () => {
        alert(`Saving data for ${openModal}...`);
        close();
    };

    const handleClear = () => {
        alert(`Clearing form for ${openModal}...`);
    };


    const renderModal = () => {
        switch (openModal) {
            case 'personal':
                return (
                    <RetroModal
                        title="Edit Personal"
                        open={true}
                        onClose={close}
                        onSave={handleSave}
                        onClear={handleClear}>
                        <EditPersonalModalContent />
                    </RetroModal>
                );
            case 'contact':
                return (
                    <RetroModal
                        title="Edit Contact"
                        open={true}
                        onClose={close}
                        onSave={handleSave}
                        onClear={handleClear}>
                        <EditContactModalContent />
                    </RetroModal>
                );
            case 'timeOff':
                return (
                    <RetroModal
                        title="Request Time Off"
                        open={true}
                        onClose={close}
                        onSave={handleSave}
                        onClear={handleClear}>
                        <RequestTimeOffModalContent />
                    </RetroModal>
                );
            case '2fa':
                return (
                    <RetroModal
                        title="Two-Factor Authentication"
                        open={true}
                        onClose={close}
                        onSave={undefined} 
                        onClear={undefined}>
                        <TwoFactorAuthModalContent onClose={close} /> 
                    </RetroModal>
                );
            case 'devices':
                return (
                    <RetroModal
                        title="Known Devices"
                        open={true}
                        onClose={close}
                        onSave={undefined} 
                        onClear={undefined}>
                        <ManageDevicesModalContent />
                    </RetroModal>
                );
            case 'password':
                return (
                    <RetroModal
                        title="Change Password"
                        open={true}
                        onClose={close}
                        onSave={handleSave}
                        onClear={handleClear}>
                        <ChangePasswordModalContent />
                    </RetroModal>
                );
            default:
                return null;
        }
    };

    return (
        <div className="background-color shadow-md retro-tab-container h-auto md:h-[90vh] p-6 w-full md:w-80 flex flex-col items-center">
            <div className="w-full flex justify-start mb-2 ml-10">
                <button
                    type="button"
                    onClick={() => setActivePage('Employees')}
                    className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium
                            bg-gradient-to-r from-gray-100 to-gray-200
                            text-gray-700 border border-gray-300 rounded-lg
                            shadow-sm hover:from-gray-200 hover:to-gray-300 
                            hover:text-black active:scale-95 transition-all">
                    <MoveLeft className="text-gray-700" size={16} />
                    <span>Back</span>
                </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">

                <div className="relative">
                    <img
                        src={image}
                        alt="Profile"
                        className="w-24 h-34 rounded-sm object-cover border-4 border-white shadow-md"
                    />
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

                <div className="text-center sm:text-left">
                    <h2 className="text-lg font-semibold text-gray-800">{activeEmployee ? activeEmployee.name : 'Jemima Awiti'}</h2>
                    <p className="text-xs text-gray-500">{activeEmployee ? activeEmployee.title : 'System Administrator'}</p>

                    <div className="mt-2 space-y-1">
                        <p className="text-gray-600 text-sm">
                            <span className="font-medium text-gray-700">EMP-2048-73</span>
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

            <div className="mt-6 w-full text-sm text-gray-700">
                <div className="flex justify-between flex-wrap gap-2">
                    <div className="flex flex-col gap-1">
                        <span className="text-gray-900">{activeEmployee ? activeEmployee.dept : 'Admin'}</span>
                        <span className="text-gray-900">Location</span>
                    </div>
                    <div className="flex flex-col gap-1 text-right">
                        <span className="font-medium">{activeEmployee ? activeEmployee.name : 'Jemima Awiti'}</span>
                        <span className="font-medium">Nairobi, Kenya</span>
                    </div>
                </div>
            </div>

            {/* === Buttons with Modal Triggers === */}
            <div className="mt-6 flex flex-col sm:flex-row w-full gap-2">
                <button
                    onClick={() => open('personal')}
                    className="w-full retro-btn p-2 text-sm">
                    Edit Personal
                </button>
                <button
                    onClick={() => open('contact')}
                    className="w-full retro-btn p-2 text-sm">
                    Edit Contact
                </button>
            </div>

            <div className="mt-4 flex flex-col sm:flex-row w-full gap-2">
                <button
                    onClick={() => open('timeOff')}
                    className="w-full retro-btn p-2 text-sm">
                    Request Time Off
                </button>
                <button
                    onClick={() => open('password')}
                    className="w-full retro-btn p-2 text-sm">
                    Change Password
                </button>
            </div>

            <div className="mt-4 flex flex-col sm:flex-row w-full gap-2">
                <button
                    onClick={() => open('2fa')}
                    className="w-full retro-btn p-2 text-sm">
                    Set up 2FA
                </button>
                <button
                    onClick={() => open('devices')}
                    className="w-full retro-btn p-2 text-sm">
                    Manage Devices
                </button>
            </div>
            {renderModal()}
        </div>
    );
};

//Main Profile Page
const AdminProfile = ({setActivePage, activeEmployee}) => {
    const [activeTab, setActiveTab] = useState("Benefits");

    const renderContent = () => {
        switch (activeTab) {
            case "Overview":
                return <Overview />;
            case "Contact":
                return <Contact />;
            case "Employment":
                return <Employment />;
            case "Compensation & Payroll":
                return <Compensation />;
            case "Skills & certs":
                return <SkillsCertifications />;
            case "Equipments":
                return <Equipments />;
            case "Emergency Contact":
                return <Emergency />;
            case "Compliance & Training":
                return <Compliance />;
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
            case "My Documents":
                return <MyDocuments />;
            case "Documents":
                return <MyDocuments />;
            case "Security":
                return <Security />;
            case "Notifications":
                return <Notifications />;
            default:
                return (
                    <div className="background-color shadow-md p-6 text-gray-800 border rounded-lg">
                        <p>No content available for {activeTab}.</p>
                    </div>
                );
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-2 sm:p-4">
            <div className="flex flex-col md:flex-row gap-4">
                <ProfileCard activeEmployee={activeEmployee} setActivePage={setActivePage}/>
                <div className="flex-1">
                    <ProfileTabs activeTab={activeTab} setActiveTab={setActiveTab} activeEmployee={activeEmployee}/>
                    <div className="mt-4">{renderContent()}</div>
                </div>
            </div>
        </div>
    );
};

export default AdminProfile;
