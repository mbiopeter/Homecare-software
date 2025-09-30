import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AccountCircle from '@mui/icons-material/AccountCircle';
import LockOutlined from '@mui/icons-material/LockOutlined';
import PhoneIphone from '@mui/icons-material/PhoneIphone';
import EmailOutlined from '@mui/icons-material/EmailOutlined';

const MobileLoginSetup = () => {
    const [usernameOrEmail, setUsernameOrEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleCreateLogin = (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!usernameOrEmail.trim() || !password.trim() || !confirmPassword.trim()) {
            setError('ACCESS DENIED: All fields are required to set up login.');
            return;
        }

        if (password !== confirmPassword) {
            setError('UNAUTHORIZED: Passwords do not match. Please re-enter.');
            return;
        }
        console.log("Mobile App Login Created for:", usernameOrEmail);

        setSuccess(`SUCCESS: Mobile app login successfully created for ${usernameOrEmail}.`);
        setUsernameOrEmail('');
        setPassword('');
        setConfirmPassword('');
    };

    return (
        <div className="flex p-2 font-sans">
            <div className="w-full max-w-sm border-2 border-black background-color shadow-xl">
                <div className="border-b-2 border-black mb-6 flex items-center p-3 background-color">
                    <PhoneIphone sx={{ fontSize: 28 }} className="dark-blue-text mr-3" />
                    <h1 className="text-xl md:text-2xl font-bold dark-blue-text">
                        MOBILE LOGIN SETUP
                    </h1>
                </div>

                <div className="">
                    {error && (
                        <div className="mb-4 p-3 border-2 border-red-700 bg-red-300 dark-blue-text font-semibold text-sm">
                            {error}
                        </div>
                    )}
                    {success && (
                        <div className="mb-4 p-3 border-2 border-green-700 bg-green-300 dark-blue-text font-semibold text-sm">
                            {success}
                        </div>
                    )}
                </div>

                <form onSubmit={handleCreateLogin} className="space-y-2 p-2 pt-0">
                    <div className="relative">
                        <label htmlFor="userIdentifier" className="block text-sm font-medium dark-blue-text mb-1">
                            Username / Email (Mobile ID)
                        </label>
                        <EmailOutlined sx={{ fontSize: 22 }} className="absolute left-2 top-9 text-gray-500" />
                        <input
                            type="text"
                            id="userIdentifier"
                            value={usernameOrEmail}
                            onChange={(e) => setUsernameOrEmail(e.target.value)}
                            className="retro-input pl-9 w-full h-11 text-base"
                            placeholder="Enter caregiver’s username or email"
                            required/>
                    </div>

                    <div className="relative">
                        <label htmlFor="password" className="block text-sm font-medium dark-blue-text mb-1">
                            Password
                        </label>
                        <LockOutlined sx={{ fontSize: 22 }} className="absolute left-2 top-9 text-gray-500" />
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="retro-input pl-9 w-full h-11 text-base"
                            placeholder="Set temporary password"
                            required/>
                    </div>

                    <div className="relative">
                        <label htmlFor="confirmPassword" className="block text-sm font-medium dark-blue-text mb-1">
                            Confirm Password
                        </label>
                        <LockOutlined sx={{ fontSize: 22 }} className="absolute left-2 top-9 text-gray-500" />
                        <input
                            type="password"
                            id="confirmPassword"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="retro-input pl-9 w-full h-11 text-base"
                            placeholder="Re-enter password"
                            required/>
                    </div>
                    
                    <button
                        type="submit"
                        className="w-full retro-btn bg-[#2d21ce] text-white py-3 mt-6 text-base font-bold">
                        Save Mobile Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default MobileLoginSetup;