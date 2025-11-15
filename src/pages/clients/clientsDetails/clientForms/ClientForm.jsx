import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import CryptoJS from 'crypto-js';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import AddressInfo from './AddressInfo';
import HealthOverview from './HealthOverview';
import ResponsibleParties from './ResponsibleParties';
import ClientVitals from './ClientVitals';
import Documents from './Documents';
import { clientReqbody } from './clientReqBody';
import { ToastModal } from '../../../../components/ToastModal';
import axios from 'axios';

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

// Base64 URL-safe helpers
const encodeBase64UrlSafe = (str) =>
    btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const decodeBase64UrlSafe = (str) =>
    atob(str.replace(/-/g, '+').replace(/_/g, '/'));

const ClientForm = () => {
    const [formData, setFormData] = useState(initialFormData);
    const [shareableLink, setShareableLink] = useState('');
    const [userId, setUserId] = useState(null);
    const [timeLeft, setTimeLeft] = useState(null);
    const [clientName, setClientName] = useState('');
    const [clientId, setClientId] = useState('');
    const [aesKey, setAesKey] = useState('');

    const { token } = useParams();
    const location = useLocation();
    const navigate = useNavigate();

    const isPublicAccess = location.pathname.startsWith('/publicAccess/form');

    useEffect(() => {
        const key = CryptoJS.SHA256(uuidv4()).toString().substring(0, 32);
        setAesKey(key);
    }, []);

    // Extract name and ID for link generation
    useEffect(() => {
        if (!isPublicAccess) {
            const pathParts = location.pathname.split('/');
            const extractedName = decodeURIComponent(pathParts[pathParts.length - 2] || '');
            const extractedId = pathParts[pathParts.length - 1] || '';

            if (extractedName) {
                const formattedName = extractedName
                    .split(' ')
                    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(' ');
                setClientName(formattedName);
            }

            if (extractedId) {
                setClientId(extractedId);
            }
        }
    }, [location, isPublicAccess]);

    // Validate and decrypt publicAccess token
    useEffect(() => {
        if (isPublicAccess && token) {
            try {
                const decoded = decodeBase64UrlSafe(token);
                const [uuidPart, timestampStr, userIdFromToken, encryptedName, signature, embeddedAesKey] =
                    decoded.split('|');

                if (!uuidPart || !timestampStr || !signature || !userIdFromToken || !encryptedName || !embeddedAesKey) {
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
                    embeddedAesKey
                ).toString();

                if (expectedSignature !== signature) {
                    alert('Invalid or tampered link.');
                    navigate('/');
                    return;
                }

                const decryptedBytes = CryptoJS.AES.decrypt(encryptedName, embeddedAesKey);
                const decryptedName = decryptedBytes.toString(CryptoJS.enc.Utf8);

                setClientName(decryptedName);
                setUserId(userIdFromToken);
                setAesKey(embeddedAesKey);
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

    const handleNestedChange = (section, field, value) => {
        setFormData((prev) => ({
            ...prev,
            [section]: {
                ...prev[section],
                [field]: value,
            },
        }));
    };

    // Generate encrypted link
    const generateDynamicLink = () => {
        if (!clientName || !clientId) {
            alert('Client name or ID not found in the URL.');
            return;
        }

        const uuidPart = uuidv4();
        const timestamp = Date.now();
        const encryptedName = CryptoJS.AES.encrypt(clientName, aesKey).toString();
        const signature = CryptoJS.HmacSHA256(
            `${uuidPart}|${timestamp}|${clientId}`,
            aesKey
        ).toString();

        const tokenString = `${uuidPart}|${timestamp}|${clientId}|${encryptedName}|${signature}|${aesKey}`;
        const encodedToken = encodeBase64UrlSafe(tokenString);
        const link = `${window.location.origin}/publicAccess/form/${encodedToken}`;
        setShareableLink(link);
        return link;
    };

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

    const[loading, setLoading] = useState(false);
    const[showPopUp, setShowPopUp] = useState(false);
    const[popUpTitle, setPopUpTitle] = useState('');
    const[popUpMessage, setPopUpMessage] = useState('');

    const handleSubmit = async(e) => {
        e.preventDefault();
        setLoading(true);
        try{
            const decoded = decodeBase64UrlSafe(token);
            const [uuidPart, timestampStr, userIdFromToken, encryptedName, signature, embeddedAesKey] = decoded.split('|');

            const requestBody = await clientReqbody();
            console.log('requestBody:',JSON.stringify(requestBody, null, 4));
            console.log('endpoint:',`https://api.clockincare.com/Client/${userIdFromToken}`);
            const response = await axios.patch(`https://api.clockincare.com/Client/${userIdFromToken}`,requestBody, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });
            if(response){
                setShowPopUp(true);
                setPopUpTitle('Client Form');
                setPopUpMessage('Client information updated successfully!');
            }
        }catch(error){
            console.log('error updating client',error);
            setShowPopUp(true);
            setPopUpTitle('Client Form');
            setPopUpMessage('Unable to update client information!');
        }finally{
            setLoading(false);
        }
        
    };

    // Authenticated view
    if (!isPublicAccess) {
        return (
            <div className="mx-auto p-2 m-4 font-serif text-gray-800 overflow-auto">
                <div className="w-full flex items-center mb-4 border p-2 justify-between">
                    <h1 className="text-xl font-bold text-center">
                        Secure Client Profile Form Link Generator:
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
                            className="bg-amber-800 text-white px-3 py-1 text-sm">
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
                                Note: This link is unique, encrypted, and expires in 24 hours.
                            </p>
                        </div>
                    ) : (
                        <div className="w-[90vw] h-full items-center justify-center">
                            <p className="italic">Generated link will appear here</p>
                        </div>
                    )}
                </div>
            </div>
        );
    }

    // Public access view
    return (
        <>
        {showPopUp &&<ToastModal 
            title={popUpTitle}
            message={popUpMessage}
            onClose={() => setShowPopUp(false)}
        />}
            <div className="mx-auto p-6 font-serif text-gray-800 max-w-6xl bg-gray-50">
                <div className="flex flex-col sm:flex-row items-center justify-between mb-8 border-b-4 pb-4">
                    <div className="text-center sm:text-left">
                        <h1 className="text-2xl font-bold text-amber-900">
                            {clientName || 'Secure Client Form'}
                        </h1>
                        <p className="text-lg text-gray-600 font-medium">
                            Secure Client Form Access
                        </p>
                    </div>

                    {timeLeft !== null && (
                        <div className="mt-4 sm:mt-0 bg-red-50 border border-red-300 w-40 px-4 py-2 shadow-sm text-center">
                            <p className="text-sm font-semibold text-red-700">
                                Link Expires In
                            </p>
                            <p className="text-2xl font-bold text-red-800 tracking-wide">
                                {formatTime(timeLeft)}
                            </p>
                        </div>
                    )}
                </div>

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
                            {loading ? 'Submitting...': 'Submit Client Form'}
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
};

export default ClientForm;
