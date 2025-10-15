import React from 'react';
import { useNavigate } from 'react-router-dom';

const AdminProfileDropdown = ({ onClose }) => {
    const navigate = useNavigate();

    const handleProfileClick = () => {
        navigate('/admin/profile');
        onClose();
    };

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
        <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
            <div 
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                onClick={handleProfileClick}
            >
                <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-gray-600 mr-3 flex items-center justify-center text-white font-medium">
                        MB
                    </div>
                    <div>
                        <div className="text-sm font-semibold">Michael Benson</div>
                        <div className="text-xs text-gray-500">Admin</div>
                    </div>
                </div>
            </div>
            <hr className="my-1" />
            <div 
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                onClick={handleProfileClick}
            >
                View Profile
            </div>
            <div 
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm text-red-600"
                onClick={handleLogout}
            >
                Logout
            </div>
        </div>
    );
};

export default AdminProfileDropdown;