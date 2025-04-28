import React, { useState } from 'react';
import { Edit, Save, Lock, Mail, Phone, Building, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom'; // Adding react-router navigation

const AdminProfile = () => {
    const [isEditing, setIsEditing] = useState(false);
    const [adminInfo, setAdminInfo] = useState({
        name: 'Michael Benson',
        email: 'michael.benson@axiscare.com',
        phone: '+1 (555) 123-4567',
        role: 'System Administrator',
        department: 'IT Management',
        lastLogin: 'March 27, 2025 at 10:30 AM'
    });

    // Add navigation hook
    const navigate = useNavigate();

    // Add handleBack function
    const handleBack = () => {
        navigate(-1); // Goes back to the previous page
    };

    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleSave = () => {
        setIsEditing(false);
        // In a real app, you would send the updated info to the backend
        console.log('Updated admin info:', adminInfo);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setAdminInfo(prev => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <div className="container mx-auto p-6 bg-gray-50 min-h-screen">
            <div className="max-w-2xl mx-auto bg-white shadow-md rounded-lg overflow-hidden">
                <div className="bg-gray-100 p-6 flex justify-between items-center">
                    <div className="flex items-center">
                        {/* Add back button */}
                        <button 
                            onClick={handleBack}
                            className="mr-4 text-gray-600 hover:text-gray-800"
                            aria-label="Go back"
                        >
                            <ArrowLeft className="w-6 h-6" />
                        </button>
                        <div className="w-16 h-16 rounded-full bg-gray-600 mr-4 flex items-center justify-center text-white font-bold text-2xl">
                            MB
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-800">
                                {adminInfo.name}
                            </h1>
                            <p className="text-gray-600">{adminInfo.role}</p>
                        </div>
                    </div>
                    {!isEditing ? (
                        <button 
                            onClick={handleEdit}
                            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 flex items-center"
                        >
                            <Edit className="mr-2 w-4 h-4" /> Edit Profile
                        </button>
                    ) : (
                        <button 
                            onClick={handleSave}
                            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 flex items-center"
                        >
                            <Save className="mr-2 w-4 h-4" /> Save Changes
                        </button>
                    )}
                </div>

                <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-gray-700 font-bold mb-2">Name</label>
                            {isEditing ? (
                                <input 
                                    type="text"
                                    name="name"
                                    value={adminInfo.name}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border rounded"
                                />
                            ) : (
                                <p className="text-gray-600 flex items-center">
                                    <Lock className="mr-2 w-4 h-4 text-gray-400" /> {adminInfo.name}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-gray-700 font-bold mb-2">Email</label>
                            {isEditing ? (
                                <input 
                                    type="email"
                                    name="email"
                                    value={adminInfo.email}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border rounded"
                                />
                            ) : (
                                <p className="text-gray-600 flex items-center">
                                    <Mail className="mr-2 w-4 h-4 text-gray-400" /> {adminInfo.email}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-gray-700 font-bold mb-2">Phone</label>
                            {isEditing ? (
                                <input 
                                    type="tel"
                                    name="phone"
                                    value={adminInfo.phone}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border rounded"
                                />
                            ) : (
                                <p className="text-gray-600 flex items-center">
                                    <Phone className="mr-2 w-4 h-4 text-gray-400" /> {adminInfo.phone}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-gray-700 font-bold mb-2">Department</label>
                            {isEditing ? (
                                <input 
                                    type="text"
                                    name="department"
                                    value={adminInfo.department}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border rounded"
                                />
                            ) : (
                                <p className="text-gray-600 flex items-center">
                                    <Building className="mr-2 w-4 h-4 text-gray-400" /> {adminInfo.department}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="mt-6 bg-gray-100 p-4 rounded">
                        <h3 className="text-gray-700 font-bold mb-2">Last Login</h3>
                        <p className="text-gray-600">{adminInfo.lastLogin}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminProfile;
