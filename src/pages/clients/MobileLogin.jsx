import React, { useContext, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AccountCircle from '@mui/icons-material/AccountCircle';
import LockOutlined from '@mui/icons-material/LockOutlined';
import PhoneIphone from '@mui/icons-material/PhoneIphone';
import EmailOutlined from '@mui/icons-material/EmailOutlined';
import CircularProgress from '@mui/material/CircularProgress';
import axios from 'axios';
import { ItemsContext } from '../../api/FetchContextApi';

const MobileLoginSetup = () => {
    const { clientId } = useParams();
    const { allCaregiverDetails } = useContext(ItemsContext);

    const [selectedCaregiver, setSelectedCaregiver] = useState({});
    const [isResetMode, setIsResetMode] = useState(false); 

    useEffect(() => {
        const Caregiver = allCaregiverDetails?.find(
            (c) => String(c.caregiverId) === String(clientId)
        );
        setSelectedCaregiver(Caregiver || {});
    }, [clientId, allCaregiverDetails]);


    const [usernameOrEmail, setUsernameOrEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);


    const handleFetchCurrentUserId = async () => {
        try {
            const response = await axios.get(`https://api.clockincare.com/SYS/sys?caregiverId=${clientId}&desc=getCagegiverUserDetails&token=ojMrk%2FX1lNvDBFMbWnXqdAkf0AG6HYss5vUuOT6V%2FerbgewDmmEJoVZhkFT0YEz1ZdTvif1ZD%2Bow89Mwjuwb6wz17m%2FPzT8IFjTxA5iZK7VRgScL0vEBDhZ5U4Vvw4S9g4BgNRfZrThtcXydF4%2BxwoUi%2F3G0D%2BQ3FOVwIxOVmV%2BnDfQIQSZta%2By6dzNt1TYjyU1q3%2F88aw%3D%3D`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });
            return (response?.data[0]?.user?.userId || false)
        } catch (error) {
            console.error('Error fetching user ID:', error);
            setError('Failed to fetch user ID.');
            return false;
        } 
    }

    const validateForm = (mode) => {
        setError('');
        setSuccess('');

        if (mode === 'setup' && (!usernameOrEmail.trim() || !password.trim() || !confirmPassword.trim())) {
            setError('ACCESS DENIED: All fields are required to set up login.');
            setLoading(false);
            return false;
        }

        if (mode === 'reset' && (!password.trim() || !confirmPassword.trim())) {
            setError('ACCESS DENIED: Both password fields are required to reset the password.');
            setLoading(false);
            return false;
        }

        if (password !== confirmPassword) {
            setError('UNAUTHORIZED: Passwords do not match. Please re-enter.');
            setLoading(false);
            return false;
        }
        return true;
    }

    const handleCreateLogin = async (e) => {
        e.preventDefault();
        setLoading(true);

        if (!validateForm('setup')) return;

        const userId = await handleFetchCurrentUserId();
        if (!userId) {
            setLoading(false);
            return;
        }

        // Get email from selectedCaregiver
        const email = selectedCaregiver?.email;
        if (!email) {
            setError('ERROR: Caregiver email is missing. Cannot create login.');
            setLoading(false);
            return;
        }

        try {
            const mobileUser = {
                userName: usernameOrEmail,
                password: password,
                email: email 
            }
            console.log('mobileUser', JSON.stringify(mobileUser, null, 4));
            const response = await axios.patch(`https://api.clockincare.com/User/${userId}`, mobileUser, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });
            if (!response) {
                throw new Error('Failed to create login. Please try again.');
            }
            console.log(response);
            setSuccess(`SUCCESS: Mobile app login successfully created for ${usernameOrEmail}.`);
            setUsernameOrEmail('');
            setPassword('');
            setConfirmPassword('');
        } catch (err) {
            console.error('Create Login Error:', err);
            setError(err.message || 'An error occurred during login creation. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async (e) => {
        e.preventDefault();
        setLoading(true);

        if (!validateForm('reset')) return;
        
        try {
            // Get email from selectedCaregiver
            const email = selectedCaregiver?.email;
            if (!email) {
                setError('ERROR: Caregiver email is missing. Cannot create login.');
                setLoading(false);
                return;
            }
            const user = {
                email: email,
                password: password.trim(),
                cpassword: confirmPassword.trim(),
            };
            const params = new URLSearchParams(user);
            

            console.log('reset full url', `https://api.clockincare.com/users/password_change?${params.toString()}`);

            const response = await axios.post(
                `https://api.clockincare.com/users/password_change`,
                params,
                {
                    headers: { 
                        "Content-Type": "application/x-www-form-urlencoded",
                        Authorization: `Bearer ${localStorage.getItem('token')}` 
                    },
                }
            );

            if (response.status === 200 || response.data.success) { 
                setSuccess('SUCCESS: Mobile app password successfully reset.');
                setPassword('');
                setConfirmPassword('');
            } else {
                throw new Error(response.data.message || 'Failed to reset password.');
            }
        } catch (err) {
            console.error('Reset Password Error:', err);
            setError(err.message || 'An error occurred during password reset. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const toggleMode = () => {
        setIsResetMode(prev => !prev);
        setError('');
        setSuccess('');
        setUsernameOrEmail('');
        setPassword('');
        setConfirmPassword('');
    }

    return (
        <div className="flex p-2 font-sans">
            <div className="w-full max-w-sm border-2 border-black background-color shadow-xl">
                <div className="border-b-2 border-black mb-6 flex items-center p-3 background-color">
                    <PhoneIphone sx={{ fontSize: 28 }} className="dark-blue-text mr-3" />
                    <h1 className="text-xl md:text-2xl font-bold dark-blue-text">
                        {isResetMode ? 'RESET MOBILE PASSWORD' : 'MOBILE LOGIN SETUP'}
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

                <form onSubmit={isResetMode ? handleResetPassword : handleCreateLogin} className="space-y-2 p-2 pt-0">
                    {!isResetMode && (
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
                                required={!isResetMode}/>
                        </div>
                    )}

                    <div className="relative">
                        <label htmlFor="password" className="block text-sm font-medium dark-blue-text mb-1">
                            New Password
                        </label>
                        <LockOutlined sx={{ fontSize: 22 }} className="absolute left-2 top-9 text-gray-500" />
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="retro-input pl-9 w-full h-11 text-base"
                            placeholder={isResetMode ? "Enter new password" : "Set temporary password"}
                            required/>
                    </div>

                    <div className="relative">
                        <label htmlFor="confirmPassword" className="block text-sm font-medium dark-blue-text mb-1">
                            Confirm New Password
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

                    <div className="pt-2">
                        <button
                            type="button"
                            onClick={toggleMode}
                            className="text-sm font-medium text-[#2d21ce] hover:text-blue-700 cursor-pointer">
                            {isResetMode ? '← Back to Setup Mobile Login' : 'Need to reset a password? Click here'}
                        </button>
                    </div>
                    
                    <button
                        type="submit"
                        className="w-full retro-btn bg-[#2d21ce] text-white py-3 mt-6 text-base font-bold">
                        {loading ? <CircularProgress size={18} color="inherit" /> : (isResetMode ? 'Reset Mobile Password' : 'Save Mobile Login')}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default MobileLoginSetup;