import React, { useState } from 'react';
import { Overview } from './Overview';
import { Benefits } from './Benefits';
import { Contact } from './Contact';
import PayTax from './PayTax';
import Timeoff from './Timeoff';
import MyDocuments from './MyDocuments';
import Security from './Security';
import Notifications from './Notifications';

// 📌 Navigation Tabs Component
const ProfileTabs = ({ activeTab, setActiveTab }) => {
    const tabs = [
        "Overview",
        "Contact",
        "Pay & Tax",
        "Benefits",
        "Time Off",
        "My Documents",
        "Security",
        "Notifications",
    ];

    return (
        <div className="retro-tab-container flex flex-wrap justify-start w-full gap-2 overflow-x-auto scrollbar-hide">
            {tabs.map((tab) => (
                <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 font-medium whitespace-nowrap text-xs sm:text-sm ${
                        activeTab === tab ? 'retro-tab-active' : 'retro-tab-inactive'
                    }`}
                >
                    {tab}
                </button>
            ))}
        </div>
    );
};

// 📌 Sidebar Profile Card
const ProfileCard = ({activeEmployee}) => {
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

    return (
        <div className="background-color shadow-md retro-tab-container h-auto md:h-[90vh] p-6 w-full md:w-80 flex flex-col items-center">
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
                        title="Change profile photo"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                            stroke="currentColor"
                            className="w-4 h-4"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                        </svg>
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
                    <h2 className="text-lg font-semibold text-gray-800">{activeEmployee ? activeEmployee.name :'Jemima Awiti'}</h2>
                    <p className="text-xs text-gray-500">{activeEmployee ? activeEmployee.title :'System Administrator'}</p>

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
                        <span className="text-gray-900">{activeEmployee ? activeEmployee.dept :'Admin'}</span>
                        <span className="text-gray-900">Location</span>
                    </div>
                    <div className="flex flex-col gap-1 text-right">
                        <span className="font-medium">{activeEmployee ? activeEmployee.name :'Jemima Awiti'}</span>
                        <span className="font-medium">Nairobi, Kenya</span>
                    </div>
                </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row w-full gap-2">
                <button className="w-full retro-btn p-2 text-sm">Edit Personal</button>
                <button className="w-full retro-btn p-2 text-sm">Edit Contact</button>
            </div>

            <div className="mt-4 flex flex-col sm:flex-row w-full gap-2">
                <button className="w-full retro-btn p-2 text-sm">Request Time Off</button>
                <button className="w-full retro-btn p-2 text-sm">Change Password</button>
            </div>

            <div className="mt-4 flex flex-col sm:flex-row w-full gap-2">
                <button className="w-full retro-btn p-2 text-sm">Set up 2FA</button>
                <button className="w-full retro-btn p-2 text-sm">Manage Devices</button>
            </div>
        </div>
    );
};

// 📌 Main Profile Page
const AdminProfile = ({activeEmployee}) => {
    const [activeTab, setActiveTab] = useState("Benefits");

    const renderContent = () => {
        switch (activeTab) {
            case "Overview":
                return <Overview />;
            case "Contact":
                return <Contact />;
            case "Benefits":
                return <Benefits />;
            case "Pay & Tax":
                return <PayTax />;
            case "Time Off":
                return <Timeoff />;
            case "My Documents":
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
                <ProfileCard activeEmployee={activeEmployee}/>
                <div className="flex-1">
                    <ProfileTabs activeTab={activeTab} setActiveTab={setActiveTab} />
                    <div className="mt-4">{renderContent()}</div>
                </div>
            </div>
        </div>
    );
};

export default AdminProfile;
