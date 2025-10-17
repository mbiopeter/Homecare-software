import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import CryptoJS from 'crypto-js';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import AddressInfo from './AddressInfo';
import HealthOverview from './HealthOverview';
import ResponsibleParties from './ResponsibleParties';
import ClientVitals from './ClientVitals';
import Documents from './Documents';

const EXPIRATION_TIME = 24 * 60 * 60 * 1000; // 24 hours

const initialFormData = {
    firstName: '',
    middleName: '',
    lastName: '',
    email: '',
    userName: '',
    phone: '',
    timeZone: '',
    dateOfBirth: '',
    gender: '',
    password: '',
    chatName: '',
    location: {
        name: '',
        description: '',
        latitude: '',
        longitude: '',
        region: '',
        city: '',
        state: '',
        countryName: '',
    },
    address: {
        street: '',
        apartment: '',
        city: '',
        state: '',
        country: '',
        postalCode: '',
        addressLine1: '',
        addressLine2: '',
    },
    clientResponsibleParty: {
        clientFamilyMembers: [],
        powerOfAntony: {},
        billingDetails: {},
        communicationPrefs: [
            { method: '', time: '', frequency: '', instructions: '' },
        ],
        emergencyContacts: [],
    },
    clientHealthHistory: {
        reasonForSeekingHomeCare: '',
        presentingHealthStatus: '',
        tobaccoUse: 'No',
        packsPerDay: 0,
        yearsSmoked: 0,
        alcoholIntake: 'No',
        drinksPerDay: 0,
        drugUse: 'No',
        recreationalDrugDescription: '',
        deniesAll: true,
        clientMedicalHistorys: [],
        chronicIllnesses: [],
        allergys: [],
        childhoodIllnesses: [],
        clientPreviousMedicalCondition: {},
    },
    clientMedications: [],
    clientVitals: [{}],
    clientAttachments: [],
};

// Helper: base64 safe encoding/decoding
const encodeBase64UrlSafe = (str) =>
    btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const decodeBase64UrlSafe = (str) =>
    atob(str.replace(/-/g, '+').replace(/_/g, '/'));

const ClientForm = () => {
    const [formData, setFormData] = useState(initialFormData);
    const [shareableLink, setShareableLink] = useState('');
    const [userId, setUserId] = useState(null);
    const [timeLeft, setTimeLeft] = useState(null);
    const { token } = useParams();
    const location = useLocation();
    const navigate = useNavigate();

    const isPublicAccess = location.pathname.startsWith('/public/form');

    // Validate secure link on public access
    useEffect(() => {
        if (isPublicAccess && token) {
            try {
                const decoded = decodeBase64UrlSafe(token);
                // token format: uuid|timestamp|userId|signature|publicKey
                const [uuidPart, timestampStr, userIdFromToken, signature, publicKey] = decoded.split('|');

                if (!uuidPart || !timestampStr || !signature || !userIdFromToken || !publicKey) {
                    throw new Error('Malformed token');
                }

                const timestamp = parseInt(timestampStr, 10);
                const diff = Date.now() - timestamp;

                if (diff > EXPIRATION_TIME) {
                    alert('This link has expired. Please request a new one.');
                    navigate('/');
                    return;
                }

                const expectedSignature = CryptoJS.HmacSHA256(
                    `${uuidPart}|${timestamp}|${userIdFromToken}`,
                    publicKey
                ).toString();

                if (expectedSignature !== signature) {
                    alert('Invalid or tampered link.');
                    navigate('/');
                    return;
                }

                setUserId(userIdFromToken);
                setTimeLeft(EXPIRATION_TIME - diff);
            } catch (err) {
                console.error(err);
                alert('Invalid or tampered link.');
                navigate('/');
            }
        }
    }, [isPublicAccess, token, navigate]);

    // Countdown timer
    useEffect(() => {
        if (!isPublicAccess || timeLeft === null) return;

        const interval = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1000) {
                    clearInterval(interval);
                    alert('This form link has expired.');
                    navigate('/');
                    return 0;
                }
                return prev - 1000;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [isPublicAccess, timeLeft, navigate]);

    const formatTime = (ms) => {
        if (ms <= 0) return 'Expired';
        const totalSeconds = Math.floor(ms / 1000);
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        return `${hours.toString().padStart(2, '0')}:${minutes
            .toString()
            .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    };

    // Handle field changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleNestedChange = (section, field, value) => {
        setFormData((prev) => ({
            ...prev,
            [section]: {
                ...prev[section],
                [field]: value,
            },
        }));
    };

    // Generate secure time-limited link (with embedded key)
    const generateDynamicLink = () => {
        const pathParts = window.location.pathname.split('/');
        const extractedUserId = pathParts[pathParts.length - 1];
        const privateKey = localStorage.getItem('token') || uuidv4(); // fallback key

        const uuidPart = uuidv4();
        const timestamp = Date.now();
        const signature = CryptoJS.HmacSHA256(
            `${uuidPart}|${timestamp}|${extractedUserId}`,
            privateKey
        ).toString();

        // include key in token for consistent verification
        const tokenString = `${uuidPart}|${timestamp}|${extractedUserId}|${signature}|${privateKey}`;
        const encodedToken = encodeBase64UrlSafe(tokenString);
        const link = `${window.location.origin}/public/form/${encodedToken}`;

        setShareableLink(link);
        return link;
    };

    // Copy to clipboard
    const handleCopyLink = async () => {
        if (!shareableLink) {
            alert('Please generate a link first.');
            return;
        }
        try {
            await navigator.clipboard.writeText(shareableLink);
            alert('Link copied to clipboard!');
        } catch {
            alert('Failed to copy. Please copy manually.');
        }
    };

    // Submit form
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        if (userId) {
            console.log('User ID from token:', userId);
        }
        alert('Form submitted successfully! (Check console)');
    };

    // Authenticated users see only link generator
    if (!isPublicAccess) {
        return (
            <div className="mx-auto p-2 m-4 font-serif text-gray-800 overflow-auto">
                <div className="w-full flex items-center mb-4 border p-2 justify-between">
                    <h1 className="text-xl font-bold text-center">
                        Client Form Link Generator
                    </h1>
                    <div className="flex flex-row gap-2">
                        {shareableLink && (
                            <button
                                type="button"
                                onClick={handleCopyLink}
                                className="bg-blue-700 text-white px-3 py-1 text-sm">
                                Copy Link
                            </button>
                        )}
                        <button
                            type="button"
                            onClick={generateDynamicLink}
                            className="back-color text-white px-3 py-1 text-sm">
                            Generate Link
                        </button>
                    </div>
                </div>

                <div className="mb-8 w-full p-6 border">
                    {shareableLink ? (
                        <div className="text-sm text-gray-700 break-all">
                            <strong>Generated Link:</strong>{' '}
                            <a href={shareableLink} target="_blank" rel="noreferrer" className="text-blue-600 underline">
                                {shareableLink}
                            </a>
                            <p className="italic mt-1">
                                Note: This link is unique and will expire in 24 hours.
                            </p>
                        </div>
                    ) : (
                        <div className="w-[90vw] h-full items-center justify-center">
                            <p className="italic">Generated Link will appear here</p>
                        </div>
                    )}
                </div>
            </div>
        );
    }

    // Public access: show the full client form
    return (
        <div className="mx-auto p-6 font-serif text-gray-800 max-w-6xl bg-gray-50">
            <h1 className="text-4xl font-bold text-amber-900 mb-6 border-b-4 pb-4 text-center">
                Secure Client Form Access
            </h1>

            {timeLeft !== null && (
                <div className="text-center text-lg font-semibold text-red-600 mb-6">
                    Time remaining before expiration: {formatTime(timeLeft)}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 w-full">
                <section className="p-6 shadow-inner border">
                    <h2 className="text-2xl font-semibold text-amber-800 mb-4">
                        Address Information
                    </h2>
                    <AddressInfo
                        formData={formData.address}
                        handleNestedChange={(field, value) =>
                            handleNestedChange('address', field, value)
                        }
                    />
                </section>

                <section className="p-6 shadow-inner border">
                    <h2 className="text-2xl font-semibold text-amber-800 mb-4">
                        Responsible Parties
                    </h2>
                    <ResponsibleParties />
                </section>

                <section className="p-6 shadow-inner border">
                    <h2 className="text-2xl font-semibold text-amber-800 mb-4">
                        Health Overview & Habits
                    </h2>
                    <HealthOverview
                        formData={formData.clientHealthHistory}
                        handleNestedChange={(field, value) =>
                            handleNestedChange('clientHealthHistory', field, value)
                        }
                    />
                </section>

                <section className="p-6 shadow-inner border">
                    <h2 className="text-2xl font-semibold text-amber-800 mb-4">
                        Vitals
                    </h2>
                    <ClientVitals />
                </section>

                <section className="p-6 shadow-inner border">
                    <h2 className="text-2xl font-semibold text-amber-800 mb-4">
                        Documents
                    </h2>
                    <Documents />
                </section>

                <div className="flex justify-end pt-8 border-t-2 mt-12">
                    <button
                        type="submit"
                        className="bg-amber-800 text-white px-3 py-1 text-sm">
                        Submit Client Form
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ClientForm;
