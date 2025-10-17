import React, { useEffect, useState } from 'react';
import { Edit, Save, Lock, Mail, Phone, Building, ArrowLeft, MapPin, Key, CalendarCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AdminProfile = ({user}) => {
    const [isEditing, setIsEditing] = useState(false);
    const [userInnitials, setUserInnitials] = useState('MB');
    const [adminInfo, setAdminInfo] = useState({
        name: 'Michael Benson',
        email: 'michael.benson@axiscare.com',
        phone: '+1 (555) 123-4567',
        role: 'System Administrator',
        department: 'IT Management',
        address: '123 Main Street, Suite 400, New York, NY',
        lastLogin: 'March 27, 2025 at 10:30 AM',
        permissions: ['Manage Users', 'Access Reports', 'Edit Settings', 'View Logs', 'Configure System']
    });

    useEffect(() => {
        if (user?.fullName) {
            const initials = user.fullName
                .split(' ')
                .map(n => n[0].toUpperCase())
                .join('');
            setUserInnitials(initials);
        }
    }, [user]);

    const navigate = useNavigate();

    const handleBack = () => navigate(-1);

    const handleEdit = () => setIsEditing(true);

    const handleSave = () => {
        setIsEditing(false);
        console.log('Updated admin info:', adminInfo);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setAdminInfo(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
            <div className="w-full max-w-5xl bg-white shadow-xl border overflow-hidden">
                
                {/* Header */}
                <div className="bg-gray-200 px-6 py-3 flex flex-col md:flex-row justify-between items-center border-b">
                    <div className="flex items-center mb-4 md:mb-0">
                        <button 
                            onClick={handleBack} 
                            className="mr-4 text-gray-500 hover:text-gray-800 transition"
                            aria-label="Go back">
                            <ArrowLeft className="w-6 h-6" />
                        </button>
                        <div className="w-15 h-15 rounded-full bg-gray-600 flex items-center justify-center text-white font-bold text-3xl mr-4 cursor-pointer hover:opacity-80 transition">
                            {userInnitials}
                        </div>
                        <div>
                            <h1 className="text-xl font-semibold text-gray-800">{adminInfo.name}</h1>
                            <p className="text-gray-500 text-[16px]">{adminInfo.role}</p>
                            <p className="text-gray-400 text-[13px]">{adminInfo.department}</p>
                        </div>
                    </div>
                    <div>
                        {!isEditing ? (
                            <button 
                                onClick={handleEdit} 
                                className="retro-btn flex flex-row items-center gap-2 text-white bg-blue-700">
                                <Edit className="w-4 h-4 mr-2" /> Edit Profile
                            </button>
                        ) : (
                            <button 
                                onClick={handleSave} 
                                className="px-4 py-2 bg-green-600 retro-btn flex flex-row items-center gap-2 text-white">
                                <Save className="w-4 h-4 mr-2" /> Save Changes
                            </button>
                        )}
                    </div>
                </div>

                {/* Body */}
                <div className="p-6 space-y-8">

                    {/* Personal Information */}
                    <section>
                        <h2 className="text-[18px] font-semibold  mb-4">Personal Information</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Name */}
                            <div>
                                <label className="block  font-medium mb-2">Name</label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        name="name"
                                        value={adminInfo.name}
                                        onChange={handleInputChange}
                                        className="w-full retro-input"
                                    />
                                ) : (
                                    <p className="flex items-center text-gray-600">
                                        <Lock className="w-4 h-4 mr-2 text-gray-400" /> {adminInfo.name}
                                    </p>
                                )}
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block  font-medium mb-2">Email</label>
                                {isEditing ? (
                                    <input
                                        type="email"
                                        name="email"
                                        value={adminInfo.email}
                                        onChange={handleInputChange}
                                        className="w-full retro-input"
                                    />
                                ) : (
                                    <p className="flex items-center text-gray-600">
                                        <Mail className="w-4 h-4 mr-2 text-gray-400" /> {adminInfo.email}
                                    </p>
                                )}
                            </div>

                            {/* Phone */}
                            <div>
                                <label className="block  font-medium mb-2">Phone</label>
                                {isEditing ? (
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={adminInfo.phone}
                                        onChange={handleInputChange}
                                        className="w-full retro-input"
                                    />
                                ) : (
                                    <p className="flex items-center text-gray-600">
                                        <Phone className="w-4 h-4 mr-2 text-gray-400" /> {adminInfo.phone}
                                    </p>
                                )}
                            </div>

                            {/* Department */}
                            <div>
                                <label className="block  font-medium mb-2">Department</label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        name="department"
                                        value={adminInfo.department}
                                        onChange={handleInputChange}
                                        className="w-full retro-input"
                                    />
                                ) : (
                                    <p className="flex items-center text-gray-600">
                                        <Building className="w-4 h-4 mr-2 text-gray-400" /> {adminInfo.department}
                                    </p>
                                )}
                            </div>

                            {/* Address */}
                            <div className="md:col-span-2">
                                <label className="block  font-medium mb-2">Address</label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        name="address"
                                        value={adminInfo.address}
                                        onChange={handleInputChange}
                                        className="w-full retro-input"
                                    />
                                ) : (
                                    <p className="flex items-center text-gray-600">
                                        <MapPin className="w-4 h-4 mr-2 text-gray-400" /> {adminInfo.address}
                                    </p>
                                )}
                            </div>
                        </div>
                    </section>

                    {/* Role & Permissions */}
                    <section className="flex flex-col md:flex-row md:space-x-6 items-start">
                        {/* Role */}
                        <div className="flex-1">
                            <h2 className="text-[18px] font-semibold  mb-3">Role</h2>
                            <div className="flex items-center justify-between p-3 border retro-shadow bg-white">
                                <Key className="w-5 h-5 text-gray-500 mr-2" />
                                <span className=" font-medium">{adminInfo.role}</span>
                            </div>
                        </div>

                        {/* Permissions */}
                        <div className="flex-1 mt-4 md:mt-0">
                            <h2 className="text-xl font-semibold  mb-3">Permissions</h2>
                            <div className="flex flex-wrap gap-2 p-3 border retro-shadow bg-white no-scrollbar">
                                {adminInfo.permissions.map((perm, idx) => (
                                    <span
                                        key={idx}
                                        className="px-3 py-1 rounded-sm text-sm dark-blue-text font-medium border border-black background-color">
                                        {perm}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Activity */}
                    <section>
                        <h2 className="text-[18px] font-semibold  mb-4">Activity</h2>
                        <div className="bg-gray-50 p-4  border  flex items-center gap-2">
                            <CalendarCheck className="w-5 h-5 " />
                            <span className="text-gray-600">Last Login: {adminInfo.lastLogin}</span>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default AdminProfile;
