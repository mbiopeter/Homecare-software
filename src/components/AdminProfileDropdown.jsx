import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminProfileDropdown = ({ onClose, user }) => {
    const navigate = useNavigate();
    const [userInnitials, setUserInnitials] = useState('MB');

    const handleProfileClick = () => {
        navigate('/admin/profile');
        onClose();
    };

    useEffect(() => {
        if (user?.fullName) {
            const initials = user.fullName
                .split(' ')
                .map(n => n[0].toUpperCase())
                .join('');
            setUserInnitials(initials);
        }
    }, [user]);

    const handleLogout = () => {
        if (stompClient && stompClient.connected) {
            stompClient.disconnect(() => {
                console.log("WebSocket disconnected before switching user");
            });
        }
        localStorage.removeItem('token');
        sessionStorage.clear();
        navigate('/login');
    };

    return (
        <div className="absolute top-full -right-2 mt-2 w-56 bg-white rounded-sm shadow-lg border border-gray-200 z-50 overflow-hidden">
            {/* Profile Summary */}
            <div
                className="flex items-center px-4 py-3 hover:bg-gray-100 cursor-pointer transition duration-150"
                onClick={handleProfileClick}>
                <div className="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center text-white font-semibold mr-3">
                    {userInnitials}
                </div>
                <div className="flex flex-col">
                    <span className="text-sm font-semibold text-gray-800">{user?.fullName}</span>
                    <span className="text-xs text-gray-500">Admin</span>
                </div>
            </div>

            <div className="border-t border-gray-200"></div>

            {/* Menu Options */}
            <div className="flex flex-col">
                <button
                    className="text-left px-4 py-2 hover:bg-gray-200 transition duration-150 text-sm text-gray-700"
                    onClick={handleProfileClick}>
                    View Profile
                </button>
                <button
                    className="text-left px-4 py-2 hover:bg-red-100 transition duration-150 text-sm text-red-600 font-medium"
                    onClick={handleLogout}>
                    Logout
                </button>
            </div>
        </div>
    );
};

export default AdminProfileDropdown;
