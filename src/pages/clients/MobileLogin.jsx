import React, { useContext, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import LockOutlined from '@mui/icons-material/LockOutlined';
import PhoneIphone from '@mui/icons-material/PhoneIphone';
import EmailOutlined from '@mui/icons-material/EmailOutlined';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import CircularProgress from '@mui/material/CircularProgress';
import IconButton from '@mui/material/IconButton';
import axios from 'axios';
import { ItemsContext } from '../../api/FetchContextApi';

const MobileLoginSetup = () => {
    const { clientId } = useParams();
    const { allCaregiverDetails } = useContext(ItemsContext);

    const [selectedCaregiver, setSelectedCaregiver] = useState({});
    const [isResetMode, setIsResetMode] = useState(false);

    const [usernameOrEmail, setUsernameOrEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
        const caregiver = allCaregiverDetails?.find(
            (c) => String(c.caregiverId) === String(clientId)
        );
        setSelectedCaregiver(caregiver || {});
    }, [clientId, allCaregiverDetails]);

    useEffect(() => {
        // Fetch existing login data on load
        const fetchUser = async () => {
            const user = await fetchUserLogins();
            if (user) {
                setUsernameOrEmail(user.userName || user.email || '');
                setPassword(user.password || '');
                setConfirmPassword(user.password || '');
            }
        };
        fetchUser();
    }, [clientId]);

    const handleFetchCurrentUserId = async () => {
        try {
            const reqBody = new URLSearchParams();
            reqBody.append('fql', `Caregiver(caregiverId[FILTER(${clientId})],user(userId))`);

            const response = await axios.post(`https://api.clockincare.com/FQL`, reqBody.toString(), {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
            });

            return response?.data[0]?.user?.userId || false;
        } catch (error) {
            console.error('Error fetching user ID:', error);
            setError('Failed to fetch user ID.');
            return false;
        }
    };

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
    };

    const handleCreateLogin = async (e) => {
        e.preventDefault();
        setLoading(true);

        if (!validateForm('setup')) return;

        const userId = await handleFetchCurrentUserId();
        if (!userId) {
            setLoading(false);
            return;
        }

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
                email: email,
            };

            const response = await axios.patch(`https://api.clockincare.com/User/${userId}`, mobileUser, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
            });

            if (!response) throw new Error('Failed to create login. Please try again.');

            setSuccess(`SUCCESS: Mobile app login successfully created for ${usernameOrEmail}.`);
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
            const email = selectedCaregiver?.email;
            if (!email) {
                setError('ERROR: Caregiver email is missing. Cannot reset password.');
                setLoading(false);
                return;
            }

            const user = { password: password.trim() };
            const userId = await handleFetchCurrentUserId();

            const response = await axios.patch(`https://api.clockincare.com/User/${userId}`, user, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
            });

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

    const fetchUserLogins = async () => {
        try {
            const reqBody = new URLSearchParams();
            reqBody.append(
                'fql',
                `Caregiver(caregiverId[FILTER(${clientId})],user(userName,email,password))`
            );

            const response = await axios.post(`https://api.clockincare.com/FQL`, reqBody.toString(), {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
            });

            const data = response.data;
            if (!data || data.length === 0) return null;

            return data[0].user;
        } catch (error) {
            console.error(error);
            return null;
        }
    };

    const toggleMode = () => {
        setIsResetMode((prev) => !prev);
        setError('');
        setSuccess('');
        setPassword('');
        setConfirmPassword('');
    };

    return (
        <div className="flex p-2 font-sans">
            <div className="w-full max-w-sm border-2 border-black background-color shadow-xl">
                <div className="border-b-2 border-black mb-6 flex items-center p-3 background-color">
                    <PhoneIphone sx={{ fontSize: 28 }} className="dark-blue-text mr-3" />
                    <h1 className="text-xl md:text-2xl font-bold dark-blue-text">
                        {isResetMode ? 'RESET MOBILE PASSWORD' : 'MOBILE LOGIN SETUP'}
                    </h1>
                </div>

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

                <form
                    onSubmit={isResetMode ? handleResetPassword : handleCreateLogin}
                    className="space-y-2 p-2 pt-0"
                >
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
                                required={!isResetMode}
                            />
                        </div>
                    )}

                    {/* Password Field */}
                    <div className="relative">
                        <label htmlFor="password" className="block text-sm font-medium dark-blue-text mb-1">
                            New Password
                        </label>
                        <LockOutlined sx={{ fontSize: 22 }} className="absolute left-3 top-9 text-gray-500" />
                        <input
                            type={showPassword ? 'text' : 'password'}
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="retro-input pl-10 pr-10 w-full h-11 text-base"
                            placeholder={isResetMode ? 'Enter new password' : 'Set temporary password'}
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute cursor-pointer right-3 top-9 text-gray-500 hover:text-gray-700">
                            {showPassword ? <VisibilityOff sx={{ fontSize: 22 }} /> : <Visibility sx={{ fontSize: 22 }} />}
                        </button>
                    </div>

                    {/* Confirm Password Field */}
                    <div className="relative">
                        <label htmlFor="confirmPassword" className="block text-sm font-medium dark-blue-text mb-1">
                            Confirm New Password
                        </label>
                        <LockOutlined sx={{ fontSize: 22 }} className="absolute left-3 top-9 text-gray-500" />
                        <input
                            type={showConfirmPassword ? 'text' : 'password'}
                            id="confirmPassword"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="retro-input pl-10 pr-10 w-full h-11 text-base"
                            placeholder="Re-enter password"
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute right-3 top-9 cursor-pointer text-gray-500 hover:text-gray-700">
                            {showConfirmPassword ? <VisibilityOff sx={{ fontSize: 22 }} /> : <Visibility sx={{ fontSize: 22 }} />}
                        </button>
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
                        {loading ? (
                            <CircularProgress size={18} color="inherit" />
                        ) : isResetMode ? (
                            'Reset Mobile Password'
                        ) : (
                            'Save Mobile Login'
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default MobileLoginSetup;
