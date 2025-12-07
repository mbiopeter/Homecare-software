import React, { useState, useEffect, useCallback,useMemo, useContext } from 'react';
import UploadIcon from '@mui/icons-material/Upload';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import DescriptionIcon from '@mui/icons-material/Description';
import { Upload, Trash2, FileText, FileDown } from 'lucide-react';
import { RetroModal } from '../../../components/RetroModal';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { getGlobalCaregiverDetails, VisitsContext } from '../../../api/FetchContextApi';
import { ToastModal } from '../../../components/ToastModal';
import { ConfirmationModal } from '../../../components/ConfirmationModal';
import { handleFetchSpecificDetails } from '../../../api/AllCaregiversApi';
import { TramRounded } from '@mui/icons-material';
import Loader from '../../../components/Loader';

const US_STATES = [
    { code: "AL", name: "Alabama" },
    { code: "AK", name: "Alaska" },
    { code: "AZ", name: "Arizona" },
    { code: "AR", name: "Arkansas" },
    { code: "CA", name: "California" },
    { code: "CO", name: "Colorado" },
    { code: "CT", name: "Connecticut" },
    { code: "DE", name: "Delaware" },
    { code: "FL", name: "Florida" },
    { code: "GA", name: "Georgia" },
    { code: "HI", name: "Hawaii" },
    { code: "ID", name: "Idaho" },
    { code: "IL", name: "Illinois" },
    { code: "IN", name: "Indiana" },
    { code: "IA", name: "Iowa" },
    { code: "KS", name: "Kansas" },
    { code: "KY", name: "Kentucky" },
    { code: "LA", name: "Louisiana" },
    { code: "ME", name: "Maine" },
    { code: "MD", name: "Maryland" },
    { code: "MA", name: "Massachusetts" },
    { code: "MI", name: "Michigan" },
    { code: "MN", name: "Minnesota" },
    { code: "MS", name: "Mississippi" },
    { code: "MO", name: "Missouri" },
    { code: "MT", name: "Montana" },
    { code: "NE", name: "Nebraska" },
    { code: "NV", name: "Nevada" },
    { code: "NH", name: "New Hampshire" },
    { code: "NJ", name: "New Jersey" },
    { code: "NM", name: "New Mexico" },
    { code: "NY", name: "New York" },
    { code: "NC", name: "North Carolina" },
    { code: "ND", name: "North Dakota" },
    { code: "OH", name: "Ohio" },
    { code: "OK", name: "Oklahoma" },
    { code: "OR", name: "Oregon" },
    { code: "PA", name: "Pennsylvania" },
    { code: "RI", name: "Rhode Island" },
    { code: "SC", name: "South Carolina" },
    { code: "SD", name: "South Dakota" },
    { code: "TN", name: "Tennessee" },
    { code: "TX", name: "Texas" },
    { code: "UT", name: "Utah" },
    { code: "VT", name: "Vermont" },
    { code: "VA", name: "Virginia" },
    { code: "WA", name: "Washington" },
    { code: "WV", name: "West Virginia" },
    { code: "WI", name: "Wisconsin" },
    { code: "WY", name: "Wyoming" },
    { code: "DC", name: "District of Columbia" },
];


const formatLocalDateTime = (date) => {
    const d = new Date(date);
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
};

const formatDateForInput = (value) => {
    if (!value) return "";
    const date = new Date(value);
    if (isNaN(date.getTime())) return ""; 
    return date.toISOString().slice(0, 10); 
};


// --- Main Component ---
const CaregiverCertifications = () => {
    const [activeTab, setActiveTab] = useState(localStorage.getItem('certification') || 'Certifications');
    // certifications state is moved down to the CertificationsManagement component
    // since both the list and form are managed there now.
    
    // Dummy list of available certifications for the select dropdown
    const availableCertifications = [
        { id: 'cpr', name: 'CPR Certification' },
        { id: 'first_aid', name: 'First Aid Training' },
        { id: 'pca', name: 'PCA Certification' },
    ];

    const renderComponents = () => {
        return (
            activeTab === 'Certifications' ? 
            <CertificationsManagement Mapcertifications={availableCertifications} /> :
            <EvaluateCertifications />
        );
    };

    return (
        <div className='flex flex-col'>
            <div className='w-full sticky top-0 z-3 flex overflow-x-auto whitespace-nowrap retro-tab-container flex-row'>
                <div 
                    className={`px-2 py-1 font-medium dark-blue-text whitespace-nowrap text-[12px] ${activeTab === 'Certifications' ? 'retro-tab-active text-white' : 'retro-tab-inactive'}`} 
                    onClick={() => {
                        localStorage.setItem('certification', 'Certifications');
                        setActiveTab('Certifications')
                    }}>
                    Certifications
                </div>
                <div 
                    className={`px-3 py-1 font-medium dark-blue-text whitespace-nowrap text-[12px] ${activeTab === 'Evaluation' ? 'retro-tab-active text-white' : 'retro-tab-inactive'}`} 
                    onClick={() =>{ 
                        localStorage.setItem('certification', 'Evaluation');
                        setActiveTab('Evaluation')
                    }}>
                    Evaluation
                </div>
            </div>
            <div className='p-2 max-h-[70vh] overflow-auto'>
                {renderComponents()}
            </div>
        </div>
    );
};


export default CaregiverCertifications;
const getFileIcon = (fileName) => {
    const ext = fileName.split('.').pop().toLowerCase();
    if (ext === 'pdf') return(
        <button className='border flex flex-row items-center gap-1 text-[11px] border-slate-300 back-color rounded text-white px-1.5 py-0.5 hover:from-slate-50 hover:to-slate-200'>
            PDF
            <FileText size={14} className="text-white" />
        </button>);
    if (['doc', 'docx'].includes(ext)) return( 
        <button className='border flex flex-row items-center gap-1 text-[11px] border-slate-300 back-color rounded text-white px-1.5 py-0.5 hover:from-slate-50 hover:to-slate-200'>
            DOC
            <FileDown size={14} className="text-white" />
        </button>);
    if (['csv', 'xls', 'xlsx'].includes(ext)) return(
            <button className='border flex flex-row items-center gap-1 text-[11px] border-slate-300 back-color rounded text-white px-1.5 py-0.5 hover:from-slate-50 hover:to-slate-200'>
                CSV
                <FileDown size={14} className="text-white" />
            </button>
    );
    return(
            <button className='border flex flex-row items-center gap-1 text-[11px] border-slate-300 back-color rounded text-white px-1.5 py-0.5 hover:from-slate-50 hover:to-slate-200'>
                PDF
                <FileDown size={14} className="text-white" />
            </button>
        );
};

const mapBackendToFrontEnd = (certResponse, note = '', frequency = 'Training') => {
    const fileName = certResponse.fileUrl?.split('/').pop() || certResponse.certification || 'file.pdf';

    const expirationDate = certResponse.expiryDate?.split(' ')[0] || '';
    const issuedDate = certResponse.issuedDate?.split(' ')[0] || '';

    if (!certResponse.fileUrl) return null;

    return {
        id: certResponse.caregiverCertificationId,
        type: certResponse.certification,
        credentialNumber: certResponse.licenseNumber || certResponse.caregiverCertificationId,
        issuedDate: issuedDate,
        expirationDate: expirationDate,
        frequency,
        note,
        name: fileName,
        icon: getFileIcon(fileName),
        fileUrl: `https://api.clockincare.com${certResponse.fileUrl}`
    };
};

const computeStatus = (expirationDateStr) => {
    if (!expirationDateStr) return "active";
    const today = new Date();
    const exp = new Date(expirationDateStr + "T00:00:00");
    const diffDays = (exp - today) / (1000 * 60 * 60 * 24);

    if (diffDays < 0) return "expired";
    if (diffDays <= 60) return "expiringSoon";
    return "active";
}

const statusLabel = (status) => {
    switch (status) {
        case "expired": return "Expired";
        case "expiringSoon": return "Expiring Soon";
        default: return "Active";
    }
}

const statusClasses = (status) => {
    if (status === "expired") {
        return "px-1.5 py-0.5 text-[11px] bg-red-100 text-red-700 border border-red-700";
    }
    if (status === "expiringSoon") {
        return "px-1.5 py-0.5 text-[11px] bg-yellow-100 text-yellow-700 border border-amber-700";
    }
    return "px-1.5 py-0.5 text-[11px] bg-green-100 text-green-700 border border-green-700";
}

// --- Custom Tailwind Classes to Replicate "Retro" Look ---
const retroClasses = {
    btnPrimary: 'retro-btn bg-[#2d21ce] text-white text-[12px] px-3 py-1.5 rounded-sm flex items-center gap-1 hover:opacity-85 disabled:opacity-50 disabled:cursor-not-allowed',
    input: 'retro-input text-[10px] border border-gray-400 px-1 py-o.5 w-full focus:ring-1 focus:ring-blue-500 focus:border-blue-500',
    containerBorder: 'border border-gray-300',
    headerBg: 'bg-gray-100',
    fieldsetBorder: 'border border-gray-400',
    tableHeader: 'back-color text-white border-b border-gray-400',
    tableRowEven: 'bg-slate-100',
    tableRowOdd: 'bg-white',
    stickyHeaderCell: 'p-2 text-left text-[11px] border-gray-400 sticky top-0 z-10',
};


// --- Main Component ---

const CertificationsManagement = ({ Mapcertifications = [] }) => {
    const [uploadedDocuments, setUploadedDocuments] = useState([]);
    const [showUploadModal, setShowUploadModal] = useState(false);
    const [showPopUp, setShowPopUp] = useState(false);
    const [popUpTitle, setPopUpTitle] = useState('');
    const [popUpMessage, setPopUpMessage] = useState('');
    const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
    const [deleteConfirmationTitle, setDeleteConfirmationTitle] = useState('');
    const [deleteConfirmationMessage, setDeleteConfirmationMessage] = useState('');
    const { clientId } = useParams();
    const [primaryLicense, setPrimaryLicense] = useState({
        caregiverCertificationId:null,
        licenseType: "",
        licenseNumber: "",
        licenseIssuedOn: "",
        licenseExpiresOn: "",
        issuingState: "",
        status: "Active / In Good Standing",
        verificationUrl: "https://demo.clockincare.com/license/verification"
    });

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 2;

    const { fetchCaregiversDetails, loading } = useContext(VisitsContext);
    const allCaregiverDetails = getGlobalCaregiverDetails();
    const [selectedCaregiver, setSelectedCaregiver] = useState({});

    useEffect(() => {
        fetchCaregiversDetails();
    }, [clientId])

    useEffect(() => {
        const Caregiver = allCaregiverDetails?.find(
            (c) => String(c.caregiverId) === String(clientId)
        );
        setSelectedCaregiver(Caregiver || {});
    }, [clientId, allCaregiverDetails]);


    useEffect(() => {
        if (selectedCaregiver?.caregiverCertifications?.length > 0) {
            const primary = selectedCaregiver.caregiverCertifications.find(
                (cert) => !cert.fileUrl
            );
            if (primary) {
                setPrimaryLicense({
                    caregiverCertificationId: primary.caregiverCertificationId || null,
                    licenseType: primary.certification || "",
                    licenseNumber: primary.licenseNumber || "",
                    licenseIssuedOn: formatDateForInput(primary.issuedDate),
                    licenseExpiresOn: formatDateForInput(primary.expiryDate),
                    issuingState: primary.issuingState || "WA",
                    status: primary.status || "Active / In Good Standing",
                    verificationUrl: primary.verificationUrl || "https://demo.clockincare.com/license/verification",
                });
            }
        }
    }, [selectedCaregiver]);


    useEffect(() => {
        if (selectedCaregiver?.caregiverCertifications?.length > 0) {
            const mappedCerts = selectedCaregiver.caregiverCertifications
                .map(cert => mapBackendToFrontEnd(cert))
                .filter(cert => cert !== null);

            setUploadedDocuments(mappedCerts);
        } else {
            setUploadedDocuments([]);
        }
    }, [selectedCaregiver]);


    const handleNewCertSave = (certResponse) => {
        const formattedCert = mapBackendToFrontEnd(certResponse, 'Optional note', 'Training');
        if (formattedCert) {
            setUploadedDocuments(prev => {
                const newCerts = [...prev, formattedCert];
                // Go to the last page when a new item is added
                const totalPages = Math.ceil(newCerts.length / itemsPerPage);
                setCurrentPage(totalPages);
                return newCerts;
            });
        }
        setShowUploadModal(false);
    };

    const [selectedCert, setSelectedCert] = useState('');

    const handleDelete = async (id) => {
        setSelectedCert(id);
        setShowDeleteConfirmation(true);
        setDeleteConfirmationTitle('Confirm Delete');
        setDeleteConfirmationMessage('Confirm you want to delete this certification?');
    }

    const handleActualDelete = async () => {
        try {
            const response = await axios.delete(
                `https://api.clockincare.com/CaregiverCertification/${selectedCert}`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );
            if (response) {
                setUploadedDocuments(prev => {
                    const filteredCerts = prev.filter(cert => cert.id !== selectedCert);
                    
                    // Recalculate pagination after deletion
                    const totalPages = Math.ceil(filteredCerts.length / itemsPerPage);
                    if (currentPage > totalPages && totalPages > 0) {
                        setCurrentPage(totalPages);
                    } else if (totalPages === 0) {
                        setCurrentPage(1);
                    }
                    
                    return filteredCerts;
                });

                setShowPopUp(true);
                setPopUpTitle('Certifications');
                setPopUpMessage('Certifications deleted successfully!');
            }
        } catch (error) {
            console.log(error);
            setShowPopUp(true);
            setPopUpTitle('Certifications');
            setPopUpMessage('Unable to delete certifications at the moment');
        } finally {
            setShowDeleteConfirmation(false);
        }
    };

    const [primaryLoading, setPrimaryLoading] = useState(false);

    const handleSavePrimaryLicense = async () => {
        setPrimaryLoading(true);
        try {
            const requestBody = {
                certification: primaryLicense.licenseType,
                licenseNumber: primaryLicense.licenseNumber,
                expiryDate: formatLocalDateTime(primaryLicense.licenseExpiresOn),
                issuedDate: formatLocalDateTime(primaryLicense.licenseIssuedOn),
                fileUrl: null,
                caregiver: { caregiverId: clientId },
                status: primaryLicense.status,
                issuingState: primaryLicense.issuingState,
                verificationUrl: primaryLicense.verificationUrl
            }
            if(primaryLicense?.caregiverCertificationId){
                const response = await axios.patch(
                    `https://api.clockincare.com/CaregiverCertification/${primaryLicense?.caregiverCertificationId}`,
                    requestBody,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`,
                            "Content-Type": "application/json"
                        }
                    }
                );
                if (response.data) {
                    console.log(response);
                    setShowPopUp(true);
                    setPopUpTitle("Primary License");
                    setPopUpMessage("Primary license saved successfully!");
                }
            }else{
                const response = await axios.post(
                    "https://api.clockincare.com/CaregiverCertification",
                    requestBody,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`,
                            "Content-Type": "application/json"
                        }
                    }
                );
                if (response.data) {
                    console.log(response);
                    setShowPopUp(true);
                    setPopUpTitle("Primary License");
                    setPopUpMessage("Primary license saved successfully!");
                }
            }
        } catch (error) {
            console.error(error);

            setShowPopUp(true);
            setPopUpTitle("Primary License");
            setPopUpMessage("Unable to save primary license at the moment");
        } finally {
            setPrimaryLoading(false);
        }
    };


    const handleDownload = (cert) => {
        const url = cert.file ? URL.createObjectURL(cert.file) : cert.fileUrl;

        if (url) {
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', cert.name);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };
    
    // Pagination Calculations
    const totalItems = uploadedDocuments.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    
    // Get the current page of items
    const currentDocuments = uploadedDocuments.slice(indexOfFirstItem, indexOfLastItem);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);


    return (
        <>
            {/* Modals */}
            {showPopUp && <ToastModal
                title={popUpTitle}
                message={popUpMessage}
                onClose={() => setShowPopUp(false)}
            />}
            {showDeleteConfirmation && <ConfirmationModal
                title={deleteConfirmationTitle}
                message={deleteConfirmationMessage}
                onClose={() => setShowDeleteConfirmation(false)}
                onSave={handleActualDelete}
            />}

            {/* Main Container */}
            <div className="w-full mx-auto text-[13px] font-sans">
                <div className={`flex flex-col border`}>

                    <div className={`border-b p-2 flex items-center justify-between background-color`}>
                        <h2 className="text-[13px] font-semibold text-black font-bold">
                            Certifications & Licenses <span className="text-black font-bold font-normal text-[11px]">(CPR, First Aid, TB, trainings, state requirements)</span>
                        </h2>
                        <div className='flex flex-row items-center gap-2'>
                            <button
                                onClick={handleSavePrimaryLicense}
                                className={retroClasses.btnPrimary}
                                disabled={primaryLoading}>
                                {primaryLoading ? 'Submitting....' : 'Save all changes'}
                            </button>
                            <button
                                onClick={() => setShowUploadModal(true)}
                                className={retroClasses.btnPrimary}>
                                <Upload size={16} />
                                Add Certification
                            </button>
                        </div>
                    </div>

                    {/* ===========================
                        PRIMARY LICENSE SECTION
                    ============================ */}
                    <fieldset className="border m-2 p-2">
                        <legend className="px-1 text-[12px] font-semibold text-slate-800">
                            Primary License (State Registry)
                        </legend>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-[12px] pt-1">

                            {/* License Type */}
                            <div className='flex flex-row items-center gap-5'>
                                <label className="block font-medium w-[20%] text-gray-700">License type</label>
                                <input
                                    type="text"
                                    className={retroClasses.input}
                                    value={primaryLicense.licenseType}
                                    onChange={(e) => setPrimaryLicense(prev => ({ ...prev, licenseType: e.target.value }))} />
                            </div>

                            {/* License Number */}
                            <div className='flex flex-row items-center gap-5'>
                                <label className="block font-medium w-[20%] text-gray-700">License #</label>
                                <input
                                    type="text"
                                    className={retroClasses.input}
                                    value={primaryLicense.licenseNumber}
                                    onChange={(e) => setPrimaryLicense(prev => ({ ...prev, licenseNumber: e.target.value }))} />
                            </div>

                            {/* Issued On */}
                            <div className='flex flex-row items-center gap-5'>
                                <label className="block font-medium w-[20%] text-gray-700">Issued on</label>
                                <input
                                    type="date"
                                    className={retroClasses.input}
                                    value={primaryLicense.licenseIssuedOn}
                                    onChange={(e) => setPrimaryLicense(prev => ({ ...prev, licenseIssuedOn: e.target.value }))} />
                            </div>

                            {/* Expires On */}
                            <div className='flex flex-row items-center gap-5'>
                                <label className="block font-medium w-[20%] text-gray-700">Expires on</label>
                                <input
                                    type="date"
                                    className={retroClasses.input}
                                    value={primaryLicense.licenseExpiresOn}
                                    onChange={(e) => setPrimaryLicense(prev => ({ ...prev, licenseExpiresOn: e.target.value }))} />
                            </div>

                            {/* Issuing State */}
                            <div className='flex flex-row items-center gap-5'>
                                <label className="block font-medium w-[20%] text-gray-700">Issuing state</label>
                                <select
                                    className={retroClasses.input}
                                    value={primaryLicense.issuingState}
                                    onChange={(e) =>
                                        setPrimaryLicense(prev => ({ ...prev, issuingState: e.target.value }))
                                    }>
                                    <option value="">Select State</option>
                                    {US_STATES.map((state) => (
                                        <option key={state.code} value={state.code}>
                                            {state.code} - {state.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Status */}
                            <div className='flex flex-row items-center gap-5'>
                                <label className="block font-medium w-[20%] text-gray-700">Status</label>
                                <select className={retroClasses.input}
                                    value={primaryLicense.status}
                                    onChange={(e) => setPrimaryLicense(prev => ({ ...prev, status: e.target.value }))}>
                                    <option>Active / In Good Standing</option>
                                    <option>Pending Renewal</option>
                                    <option>Expired</option>
                                    <option>Suspended</option>
                                </select>
                            </div>

                            {/* Verification URL (Full width span for better URL visibility) */}
                            <div className="md:col-span-2 lg:col-span-1 flex gap-5 items-center flex-row">
                                <label className="block font-medium w-[20%] text-gray-700">Verification URL</label>
                                <input
                                    type="text"
                                    className={`${retroClasses.input}`}
                                    value={primaryLicense.verificationUrl}
                                    onChange={(e) => setPrimaryLicense(prev => ({ ...prev, verificationUrl: e.target.value }))} />
                            </div>
                        </div>
                    </fieldset>

                    {/* ===========================
                        OTHER CERTIFICATIONS TABLE (PAGINATED CONTENT)
                    ============================ */}

                    <fieldset className={`border m-2 p-2`}>
                        <legend className="px-1 text-[12px] font-semibold text-slate-800">
                            Other Certifications & Training
                        </legend>
                        <p className="text-[11px] text-gray-700 mb-2">
                            CPR/BLS, First Aid, TB, HIPAA, dementia training, annual in-services, etc. Status auto-updates from expiration date.
                        </p>

                        {/* Table Container - This wrapper ensures horizontal scroll is possible */}
                        <div className="overflow-x-auto">
                            {/* The inner div max-h-80 for vertical scroll is removed, as pagination handles long lists */}
                            <div className="border border-gray-400"> 
                                <table className="w-full text-sm border-collapse">
                                    <thead className={`back-color text-white border-b border-gray-400 `}>
                                        <tr>
                                            {/* We keep the stickyHeaderCell class, but the fixed-height container is gone */}
                                            <th className={`${retroClasses.stickyHeaderCell} min-w-[120px]`}>Certification</th>
                                            <th className={`${retroClasses.stickyHeaderCell} min-w-[80px]`}>Type</th>
                                            <th className={`${retroClasses.stickyHeaderCell} min-w-[120px]`}>Credential ID</th>
                                            <th className={`${retroClasses.stickyHeaderCell} min-w-[80px]`}>Issued</th>
                                            <th className={`${retroClasses.stickyHeaderCell} min-w-[80px]`}>Expires</th>
                                            <th className={`${retroClasses.stickyHeaderCell} min-w-[100px]`}>Status</th>
                                            <th className={`${retroClasses.stickyHeaderCell} min-w-[60px]`}>File</th>
                                            <th className={`${retroClasses.stickyHeaderCell} min-w-[60px] border-r-0`}>Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {currentDocuments.map((cert, index) => {
                                            const status = computeStatus(cert.expirationDate);
                                            const statusChipClasses = statusClasses(status);
                                            const rowClass = index % 2 === 0 ? retroClasses.tableRowOdd : retroClasses.tableRowEven;

                                            return (
                                                <tr key={cert.id} className={`${rowClass} border-b border-gray-300`}>
                                                    <td className="px-2 py-1.5 text-[11px] border-gray-300">{cert.type}</td>
                                                    <td className="px-2 py-1.5 text-[11px] border-gray-300">{cert.frequency}</td>
                                                    <td className="px-2 py-1.5 text-[11px] font-mono border-gray-300">
                                                        <input type="text" defaultValue={cert.credentialNumber} className={`${retroClasses.input} text-[10px]`} />
                                                    </td>
                                                    <td className="px-2 py-1.5 text-[9px] border-gray-300">
                                                        <input type="date" defaultValue={cert.issuedDate} className={`${retroClasses.input} text-[10px]`} />
                                                    </td>
                                                    <td className="px-2 py-1.5 text-[11px] border-gray-300">
                                                        <input type="date" defaultValue={cert.expirationDate} className={`${retroClasses.input} text-[10px`} />
                                                    </td>

                                                    <td className="px-2 py-1.5 text-[11px] border-gray-300">
                                                        <span className={statusChipClasses}>
                                                            {statusLabel(status)}
                                                        </span>
                                                    </td>

                                                    {/* File Icon/Download Button */}
                                                    <td className="px-2 py-1.5 border-gray-300"
                                                        onClick={() => handleDownload(cert)}>
                                                        {cert.icon}
                                                    </td>

                                                    {/* Delete Action (Lucide Trash2 Icon) */}
                                                    <td className="px-2 py-1.5">
                                                        <button
                                                            onClick={() => handleDelete(cert.id)}
                                                            type="button"
                                                            className="border text-[11px] border-slate-300 back-color rounded text-white px-1.5 py-0.5 hover:from-slate-50 hover:to-slate-200"
                                                            data-role="deleteCert">
                                                                Del
                                                        </button>
                                                    </td>
                                                </tr>
                                            );
                                        })}

                                        {currentDocuments.length === 0 && (
                                            <tr>
                                                <td
                                                    colSpan={8}
                                                    className="text-center py-4 text-gray-500 italic">
                                                    No certifications found for this page.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div> 
                        </div>
                        
                        {/* Pagination Controls */}
                        {totalPages > 1 && (
                            <div className="flex w-full flex-row justify-end items-center pt-2 text-[12px]">
                                <button
                                    onClick={() => paginate(currentPage - 1)}
                                    disabled={currentPage === 1}
                                    className="border border-slate-300 bg-gradient-to-b from-white to-slate-100 px-2 py-1 mx-1 rounded disabled:opacity-50">
                                    &larr; Previous
                                </button>
                                {[...Array(totalPages).keys()].map(index => (
                                    <button
                                        key={index + 1}
                                        onClick={() => paginate(index + 1)}
                                        className={`px-3 py-1 mx-1 text-xs border rounded ${currentPage === index + 1 ? 'back-color text-white border-blue-600': 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'}`}>
                                        {index + 1}
                                    </button>
                                ))}
                                <button
                                    onClick={() => paginate(currentPage + 1)}
                                    disabled={currentPage === totalPages}
                                    className="border border-slate-300 bg-gradient-to-b from-white to-slate-100 px-2 py-1 mx-1 rounded disabled:opacity-50">
                                    Next &rarr;
                                </button>
                            </div>
                        )}
                    </fieldset>
                </div>

                {/* Upload Modal (as in original component) */}
                <UploadCertificationModal
                    Mapcertifications={Mapcertifications}
                    onSave={handleNewCertSave}
                    showUploadModal={showUploadModal}
                    setShowUploadModal={setShowUploadModal}
                />
            </div>
        </>
    );
};

// --- Helper Functions (ported from original JS) ---
const ratingLabel = (value) => {
    const v = Number(value);
    switch (v) {
        case 1: return "1 - Needs Improvement";
        case 2: return "2 - Meets Some Expectations";
        case 3: return "3 - Meets Expectations";
        case 4: return "4 - Exceeds Expectations";
        case 5: return "5 - Outstanding";
        default: return value;
    }
};

const typeLabel = (type) => {
    if (type === "90_day") return "90-day";
    if (type === "annual") return "Annual";
    if (type === "corrective") return "Corrective Action";
    return type || "";
};
// --- React Component ---

const EvaluationsTable = ({
    evaluations,
    handleEvaluationChange,
    openDeleteModal,
    evaluationTypeOptions
}) => {
    return (
        <>
            <table className="min-w-full border-collapse text-[11px]">
                <thead className="back-color text-white">
                    <tr>
                        <th className="border-b px-2 py-1 text-left w-28">Period</th>
                        <th className="border-b px-2 py-1 text-left w-28">Type</th>
                        <th className="border-b px-2 py-1 text-left w-24">Overall</th>
                        <th className="border-b px-2 py-1 text-left w-32">Reviewer</th>
                        <th className="border-b px-2 py-1 text-left w-28">Completed</th>
                        <th className="border-b px-2 py-1 text-left w-28">Next review</th>
                        <th className="border-b px-2 py-1 text-left w-24">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {evaluations.map(ev => (
                        <tr key={ev.caregiverEvaluationId} className={`odd:bg-white even:bg-slate-100 ${ev.justAdded ? "row-added-highlight" : ""}`}>
                            <td className="border-b border-slate-400 px-2 py-1">
                                <input
                                    type="text"
                                    value={ev.period || ""}
                                    onChange={e => handleEvaluationChange(ev.caregiverEvaluationId, 'period', e.target.value)}
                                    className="w-full border border-transparent px-1 py-0.5 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-300"
                                />
                            </td>
                            <td className="border-b border-slate-400 px-2 py-1">
                                <select
                                    value={ev.type}
                                    onChange={e => handleEvaluationChange(ev.caregiverEvaluationId, 'type', e.target.value)}
                                    className="w-full border border-slate-300 px-1 py-0.5 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-300">
                                    {/* You should ideally map over evaluationTypeOptions for this select as well for consistency */}
                                    {/* Using hardcoded options for now based on your original code */}
                                    <option value="90_day">90-day</option>
                                    <option value="annual">Annual</option>
                                    <option value="corrective">Corrective Action</option>
                                </select>
                            </td>
                            <td className="border-b border-slate-400 px-2 py-1">
                                <select
                                    value={ev.overallRating}
                                    onChange={e => handleEvaluationChange(ev.caregiverEvaluationId, 'overallRating', e.target.value)}
                                    className="w-full border border-slate-300 px-1 py-0.5 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-300">
                                    {evaluationTypeOptions.map(option => (
                                        <option key={option.value} value={option.value}>{option.label}</option>
                                    ))}
                                </select>
                            </td>
                            <td className="border-b border-slate-400 px-2 py-1">
                                <input
                                    type="text"
                                    value={ev.reviewer || ""}
                                    onChange={e => handleEvaluationChange(ev.caregiverEvaluationId, 'reviewer', e.target.value)}
                                    className="w-full border border-transparent px-1 py-0.5 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-300"/>
                            </td>
                            <td className="border-b border-slate-400 px-2 py-1">
                                <input
                                    type="date"
                                    value={ev.completedDate || ""}
                                    onChange={e => handleEvaluationChange(ev.caregiverEvaluationId, 'completedDate', e.target.value)}
                                    className="w-full border border-slate-300 px-1 py-0.5 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-300"/>
                            </td>
                            <td className="border-b border-slate-400 px-2 py-1">
                                <input
                                    type="date"
                                    value={ev.nextReviewDate || ""}
                                    onChange={e => handleEvaluationChange(ev.caregiverEvaluationId, 'nextReviewDate', e.target.value)}
                                    className="w-full border border-slate-300 px-1 py-0.5 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-300"/>
                            </td>
                            <td className="border-b border-slate-400 px-2 py-1">
                                <button
                                    type="button"
                                    onClick={() => openDeleteModal(ev.caregiverEvaluationId, ev.period || ev.type)}
                                    className="border border-slate-300 back-color rounded text-white px-1.5 py-0.5 hover:from-slate-50 hover:to-slate-200">
                                    Del
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
};

/*  bg-gradient-to-b from-white to-slate-100 */
const EvaluateCertifications = () => {
    const [evaluations, setEvaluations] = useState([]);
    const [evaluationSammaryItem, setEvaluationSammaryItem] = useState(null);
    const [fetchedEvaluations, setFetchedEvaluations] = useState([]);
    const [competence, setCompetence] = useState({
        adls: "",
        meds: "",
        dementia: "",
        documentation: ""
    });
    const [fetchedCompetence, setFetchedCompetence] = useState({});

    const [evalNotes, setEvalNotes] = useState('');
    const [fetchedNotes, setfetchedNotes] = useState();

    const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
    const [deleteConfirmationTitle, setDeleteConfirmationTitle] = useState('');
    const [deleteConfirmationMessage, setDeleteConfirmationMessage] = useState('');
    
    const { clientId } = useParams();
    const [loading, setLoading] = useState(false);

    const [isDirty, setIsDirty] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10; 


    const customStyles = {
        '--tw-legacy-header': '#e5edf7',
        '--tw-legacy-border': '#c7c7c7',
        '--tw-legacy-borderDark': '#9a9a9a',
        '--tw-legacy-panel': '#ffffff',
        '--tw-legacy-bg': '#f3f3f3',
        '--tw-shadow-legacy': '0 1px 0 #ffffff inset, 0 0 0 1px #f8f8f8 inset'
    };

    useEffect(() => {
        const fetchEvaluation = async () => {
            setLoading(true);
            try{
                const res = await handleFetchSpecificDetails(clientId, "caregiverEvaluations");

                if (!res || !Array.isArray(res) || res.length === 0) return;

                const evaluations = res[0]?.caregiverEvaluations ?? [];

                const formatted = evaluations.map(ev => {
                    const year = ev.completedDate?.split("-")[0] ?? "0000";
                    const typeCode = ev.type === "annual" ? "ANNUAL" : ev.type === "90_day" ? "90D" : ev.type.toUpperCase();

                    return {
                        caregiverEvaluationId:ev.caregiverEvaluationId,
                        id: `EVAL-${year}-${typeCode}`,
                        period: ev.period,
                        type: ev.type,
                        overallRating: Number(ev.overallRating),
                        reviewer: ev.reviewer,
                        completedDate: ev.completedDate,
                        nextReviewDate: ev.nextReviewDate
                    };
                });
                setFetchedEvaluations(formatted);
                setEvaluations(JSON.parse(JSON.stringify(formatted)));
            } catch(error){
                console.log(error);
            } finally{
                setLoading(false);
            }
        };

        fetchEvaluation();
    }, [clientId]);

    useEffect(() => {
        const fetchCompetence = async () => {
            setLoading(true);
            try {
                const res = await handleFetchSpecificDetails(clientId, "caregiverCompetency");
                console.log('Fetched evaluationSammaryItem:', JSON.stringify(res[0].caregiverCompetency, null, 4));
                setFetchedCompetence(res[0].caregiverCompetency);
            } catch (err) {
                console.error('Error fetching evaluation summary:', err);
            } finally{
                setLoading(false);
            }
        };
        fetchCompetence();
    }, [clientId]);

    useEffect(() => {
        const fetchCompetence = async () => {
            setLoading(true);
            try {
                const res = await handleFetchSpecificDetails(clientId, "caregiverEvaluationNotes");
                console.log('Fetched evaluationSammaryItem:', JSON.stringify(res[0].caregiverEvaluationNotes, null, 4));
                setfetchedNotes(res[0].caregiverEvaluationNotes[0]);
            } catch (err) {
                console.error('Error fetching evaluation summary:', err);
            } finally{
                setLoading(false);
            }
        };
        fetchCompetence();
    }, [clientId]);



    useEffect(() => {
        if (fetchedCompetence) {
            setCompetence({
                adls: fetchedCompetence.adls || "",
                meds: fetchedCompetence.meds || "",
                dementia: fetchedCompetence.dementia || "",
                documentation: fetchedCompetence.documentation || ""
            });
        }
        if(fetchedNotes){
            setEvalNotes(fetchedNotes.note || '');
        }
    }, [fetchedCompetence]);


    
    // Handler to update an evaluation field when an input/select changes
    const handleEvaluationChange = useCallback((id, field, value) => {
        if(!isDirty){
            setIsDirty(true);
        }
        setEvaluations(prev => {
            return prev.map(ev => 
                ev.caregiverEvaluationId === id ? { ...ev, [field]: field === 'overallRating' ? Number(value) : value } : ev
            );
        });
    }, []);



    // Handler to add a new evaluation
    const handleAddEvaluation = useCallback(() => {
        if(!isDirty){
            setIsDirty(true);
        }

        const newId = "EVAL-NEW-" + Date.now();
        const today = new Date().toISOString().slice(0, 10);
        const nextYear = new Date();
        nextYear.setFullYear(nextYear.getFullYear() + 1);
        const nextDate = nextYear.toISOString().slice(0, 10);

        const newEvaluation = {
            id: newId,
            period: "New Evaluation",
            type: "annual",
            overallRating: 3,
            reviewer: "",
            completedDate: today,
            nextReviewDate: nextDate,
            justAdded: true,
        };

        setEvaluations(prevEvals => {
            const newEvals = [...prevEvals, newEvaluation];
            const totalPages = Math.ceil(newEvals.length / itemsPerPage);
            setCurrentPage(totalPages);
            return newEvals;
        });
    }, [itemsPerPage]);

    useEffect(() => {
        const timer = setTimeout(() => {
            setEvaluations(prev =>
                prev.map(item =>
                    item.justAdded ? { ...item, justAdded: false } : item
                )
            );
        }, 10000); 

        return () => clearTimeout(timer);
    }, [evaluations]);

    // Handler to open the delete confirmation modal
    const[selectedDeleteItem, setSelectedDeleteItem] = useState()
    const openDeleteModal = useCallback((evalId, periodLabel) => {
        setSelectedDeleteItem(evalId)
        setShowDeleteConfirmation(true);
        setDeleteConfirmationTitle('Delete!')
        setDeleteConfirmationMessage('Do you want to delete this Evaluation?')
    }, []);

    // Save Handler
    const[showPopUp, setShowPopUp] = useState(false);
    const[popUpTitle, setPopUpTitle] = useState('');
    const[popUpMessage, setPopUpMessage] = useState('');

    const confirmDeleteEvaluation = async() => {
        if (!selectedDeleteItem) return;
        try{
            const response = await axios.delete(`https://api.clockincare.com/CaregiverEvaluation/${selectedDeleteItem}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });
            if(response){
                setEvaluations(prevEvals => prevEvals.filter(ev => ev.caregiverEvaluationId !== selectedDeleteItem));
                setShowDeleteConfirmation(false);
                setShowPopUp(true);
                setPopUpTitle("Delete");
                setPopUpMessage("Evaluation deleted sucessafully!");
            }

        }catch(error){
            console.log(error);
            setShowDeleteConfirmation(false);
            setShowPopUp(true);
            setPopUpTitle("Delete");
            setPopUpMessage("Evaluation deletion failed!");
        }
        
    }

    const handleSaveAllChanges = async () => {
        setIsSaving(true);
        const normalizeString = val => {
            if (val === null || val === undefined) return "";
            return String(val).trim();
        };
        const normalizeDate = val => {
            if (!val) return "";
            return String(val).split("T")[0];
        };
        try {
            /* -----------------------------------------
            * Build competencies & notes
            * ----------------------------------------- */
            const competencyPayload = {};
            competencyFields.forEach(field => {
                const el = document.querySelector(`select[name="competencies.${field.name}.rating"]`);
                competencyPayload[field.name] = Number(el?.value || field.defaultValue);
            });
            const notesEl = document.querySelector('textarea[name="notes.manager"]');
            const managerNotes = notesEl?.value || "";
            const payload = {
                evaluations,
                summary: summaryData,
                competencies: competencyPayload,
                notes: { manager: managerNotes }
            };
            console.log('payload',JSON.stringify(payload, null, 4));
            const caregiverId = clientId;
            const headers = {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            };
            /* -----------------------------------------
            * 1. FILTER OUT EXISTING ITEMS → NEW ITEMS
            * ----------------------------------------- */
            const newEvaluations = payload.evaluations.filter(ev => {
                const exists = fetchedEvaluations?.some(ex =>
                    ex.period === ev.period &&
                    ex.type === ev.type &&
                    ex.completedDate === ev.completedDate
                );
                return !exists;
            });
            /* -----------------------------------------
            * Build array for NEW evaluation POST
            * ----------------------------------------- */
            const evaluationsArray = newEvaluations.map(ev => ({
                period: ev.period,
                type: ev.type,
                overallRating: String(ev.overallRating),
                reviewer: ev.reviewer || "",
                completedDate: ev.completedDate,
                nextReviewDate: ev.nextReviewDate,
                notes: payload.notes.manager,
                notedBy: ev.reviewer || "",
                caregiver: { caregiverId }
            }));
            /* --------------------------------------------------------
            * 2. FIND CHANGED ITEMS → MAP TO PATCH UPDATE PAYLOAD
            * -------------------------------------------------------- */
            const updatedEvaluations = payload.evaluations.map(ev => {
                    const existing = fetchedEvaluations?.find(ex =>
                        normalizeString(ex.period) === normalizeString(ev.period) &&
                        normalizeString(ex.type) === normalizeString(ev.type) &&
                        normalizeDate(ex.completedDate) === normalizeDate(ev.completedDate)
                    );

                    if (!existing) return null; // skip new ones

                    // Check if any field actually changed
                    const changed =
                        normalizeString(existing.overallRating) !== String(ev.overallRating) ||
                        normalizeString(existing.reviewer) !== normalizeString(ev.reviewer) ||
                        normalizeDate(existing.nextReviewDate) !== normalizeDate(ev.nextReviewDate) ||
                        normalizeDate(existing.completedDate) !== normalizeDate(ev.completedDate) ||
                        normalizeString(existing.period) !== normalizeString(ev.period) ||
                        normalizeString(existing.type) !== normalizeString(ev.type);

                    if (!changed) return null;

                    return {
                        caregiverEvaluationId: existing.caregiverEvaluationId,
                        period: ev.period,
                        type: ev.type,
                        overallRating: String(ev.overallRating),
                        reviewer: ev.reviewer,
                        completedDate: ev.completedDate,
                        nextReviewDate: ev.nextReviewDate,
                        notes: payload.notes.manager,
                        notedBy: ev.reviewer,
                        caregiver: { caregiverId }
                    };
            }).filter(Boolean);
            /* -----------------------------------------
            * Run POST for new evaluations
            * ----------------------------------------- */
            if (evaluationsArray.length > 0) {

                await axios.post(
                    "https://api.clockincare.com/CaregiverEvaluation/addAll",
                    evaluationsArray,
                    { headers }
                );
            }        
            /* -----------------------------------------
            * Run PATCH for modified evaluations
            * ----------------------------------------- */
            if (updatedEvaluations.length > 0) {
                for (const ev of updatedEvaluations) {
                    await axios.patch(
                        `https://api.clockincare.com/CaregiverEvaluation/${ev.caregiverEvaluationId}`,
                        ev,
                        { headers }
                    );
                }
            }
            /* -----------------------------------------
            * Competence (unchanged)
            * ----------------------------------------- */
            const competenceBody = {
                adls: competence?.adls,
                meds: competence?.meds,
                dementia: competence?.dementia,
                documentation: competence?.documentation,
                caregiver: {
                    caregiverId
                }
            };

            if (fetchedCompetence === null) {
                // If no existing competency, create a new one
                const sumResponse = await axios.post(
                    "https://api.clockincare.com/CaregiverCompetency",
                    competenceBody,
                    { headers }
                );

                if (sumResponse.data) {
                    setShowPopUp(true);
                    setPopUpTitle("Evaluation");

                    const msg =
                        evaluationsArray.length === 0 && updatedEvaluations.length === 0
                            ? "No changes detected."
                            : "Evaluations saved successfully";

                    setPopUpMessage(msg);
                }

            } else {
                // If competency exists, PATCH (update) it
                await axios.patch(
                    `https://api.clockincare.com/CaregiverCompetency/${fetchedCompetence.caregiverCompetencyId}`,
                    competenceBody,
                    { headers }
                );
            }
            /* -----------------------------------------
            * notes (unchanged)
            * ----------------------------------------- */
            const notesBody = {
                notedBy: 'current user',
                title: 'Manager Notes',
                date: new Date().toISOString().split("T")[0],
                note: evalNotes,
                caregiver: {
                    caregiverId
                }
            }
            console.log('Creating new notes',JSON.stringify(fetchedNotes, null, 4));
            console.log('Creating new notes',JSON.stringify(`https://api.clockincare.com/CaregiverEvaluationNote/${fetchedNotes.caregiverEvaluationNoteId}`, null, 4));
            if (fetchedNotes === null) {
                
                await axios.post(
                    "https://api.clockincare.com/CaregiverEvaluationNote",
                    notesBody,
                    { headers }
                );
            }else{
                
                await axios.patch(
                    `https://api.clockincare.com/CaregiverEvaluationNote/${fetchedNotes.caregiverEvaluationNoteId}`,
                    notesBody,
                    { headers }
                );
            }

            setIsDirty(false);
            setShowPopUp(true);
            setPopUpTitle("Evaluation");
            setPopUpMessage("Evaluation save sucessafully!");
        } catch (err) {
            console.error(`Error during evaluation save at endpoint: ${err.config?.url}`, {
                message: err.message,
                stack: err.stack,
                response: err.response?.data,
                status: err.response?.status,
                headers: err.response?.headers,
                method: err.config?.method,
                dataSent: err.config?.data
            });
            setShowPopUp(true);
            setPopUpTitle("Evaluation");
            setPopUpMessage("Evaluation save failed. Please try again later.");
        } finally {
            setIsSaving(false);
        }
    };

    const totalItems = evaluations.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;

    const currentEvaluations = useMemo(() => 
        evaluations.slice(indexOfFirstItem, indexOfLastItem), 
        [evaluations, indexOfFirstItem, indexOfLastItem]
    );

    const paginate = useCallback((pageNumber) => {
        setCurrentPage(pageNumber);
    }, []);

    // Calculate Summary data (using useMemo for optimization)
    const summaryData = useMemo(() => {
        if (evaluations.length === 0) {
            return { latestEval: 'N/A', rating: 'N/A', nextReview: 'N/A', competency: 'N/A' };
        }
        const sortedEvals = [...evaluations].sort((a, b) => {
            return new Date(b.completedDate) - new Date(a.completedDate);
        });
        const latest = sortedEvals[0];
        const competencyRating = '3–4 (Competent–Advanced)';

        return {
            latestEval: `${latest.completedDate.slice(0, 4)} ${typeLabel(latest.type)}`,
            rating: ratingLabel(latest.overallRating),
            nextReview: latest.nextReviewDate,
            competency: competencyRating
        };
    }, [evaluations]);

    const handleCompetenceOnChange = (e) => {
        setIsDirty(true);
        const { name, value } = e.target;
        const fieldName = name.split('.')[1];
        setCompetence(prev => ({
            ...prev,
            [fieldName]: value
        }));
    };


    const handleCancelChanges = () => {
        setEvaluations(JSON.parse(JSON.stringify(fetchedEvaluations)));
        setIsDirty(false);

        setShowPopUp(true);
        setPopUpTitle("Cancelled");
        setPopUpMessage("All unsaved changes have been reverted.");
    };


    const selectOptions = [
        { value: 1, label: "1 - Not yet competent" },
        { value: 2, label: "2 - Needs supervision" },
        { value: 3, label: "3 - Competent" },
        { value: 4, label: "4 - Advanced" },
        { value: 5, label: "5 - Trainer" },
    ];

    const evaluationTypeOptions = [
        { value: "", label: "Select" },
        { value: 1, label: "1 - Needs Improvement" },
        { value: 2, label: "2 - Meets Some Expectations" },
        { value: 3, label: "3 - Meets Expectations" },
        { value: 4, label: "4 - Exceeds Expectations" },
        { value: 5, label: "5 - Outstanding" },
    ];

    const competencyFields = [
        { name: 'adls', label: 'ADLs & personal care', defaultValue: 4 },
        { name: 'meds', label: 'Medication assistance', defaultValue: 3 },
        { name: 'dementia', label: 'Dementia / behaviors', defaultValue: 4 },
        { name: 'documentation', label: 'Documentation & EMAR', defaultValue: 3 },
    ];

    // --- Component JSX Render ---

    return (
        <>
            {showPopUp && <ToastModal
                title={popUpTitle}
                message={popUpMessage}
                onClose={() => setShowPopUp(false)}
            />}
            {showDeleteConfirmation && <ConfirmationModal
                title={deleteConfirmationTitle}
                message={deleteConfirmationMessage}
                onClose={() => setShowDeleteConfirmation(false)}
                onSave={confirmDeleteEvaluation}
            />}

            {loading ? <div className="w-full h-[70vh] flex items-center justify-center">
                    <Loader />
                </div>:
                <div style={customStyles} className="bg-[color:var(--tw-legacy-bg,#f3f3f3)] text-slate-800 text-[13px]">
                    <div className="mx-auto px-z pb-8">

                        {/* PAGE HEADER */}
                        <header
                            className={`flex items-center justify-end background-color border p-2 mb-2
                            ${isDirty ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full absolute pointer-events-none'}`}>

                            {/* Toolbar */}
                            <div className="flex items-center gap-2">
                                {isDirty && (
                                    <span className="text-orange-600 text-[12px] font-semibold italic animate-pulse">Unsaved Changes...</span>
                                )}
                                <button
                                    className="retro-btn bg-red-500 text-white"
                                    type="button"
                                    onClick={handleCancelChanges}
                                >
                                    Cancel
                                </button>
                                <button
                                    className="retro-btn"
                                    type="button"
                                    onClick={handleSaveAllChanges}>
                                    {isSaving ? 'Saving...' : 'Save All Changes'}
                                </button>
                            </div>
                        </header>

                        {/* FORM WRAPPER */}
                        <div
                            id="evaluationsForm"
                            className="grid grid-cols-1 lg:grid-cols-3 gap-3"
                            data-caregiver-id="CG-10293"
                            data-agency-id="AG-4410">
                            <input type="hidden" name="caregiverId" value="CG-10293" />
                            <input type="hidden" name="agencyId" value="AG-4410" />

                            {/* LEFT: PERFORMANCE EVALUATIONS CRUD */}
                            <section className="md:col-span-2 border  ">
                                {/* Panel header */}
                                <div className="flex items-center justify-between background-color border-b p-2">
                                    <div className="text-[14px] font-semibold text-slate-900">
                                        Performance Evaluations
                                        <span className="ml-1 text-[13px] font-normal text-slate-700">
                                            (90-day, annual, corrective)
                                        </span>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={handleAddEvaluation}
                                        className="retro-btn">
                                        + Add Evaluation
                                    </button>
                                </div>

                                {/* Panel body */}
                                <div className="p-2 space-y-2 text-[11px]">

                                    <p className="text-[13px] text-slate-700 mb-1">
                                        Store formal HR evaluations with scoring, reviewer, and follow-up dates. Use for merit increases and compliance.
                                    </p>

                                    {/* Evaluations CRUD table */}
                                    <div className="overflow-x-auto border">
                                        <EvaluationsTable
                                            evaluations={currentEvaluations} 
                                            handleEvaluationChange={handleEvaluationChange}
                                            openDeleteModal={openDeleteModal}
                                            evaluationTypeOptions={evaluationTypeOptions}/>
                                    </div>
                                    {totalPages > 1 && (
                                        <div className="flex flex-row justify-end items-center mt-4 text-[11px] pb-2">
                                            <button
                                                onClick={() => paginate(currentPage - 1)}
                                                disabled={currentPage === 1}
                                                className="border border-slate-300 bg-gradient-to-b from-white to-slate-100 px-2 py-1 mx-1 rounded disabled:opacity-50">
                                                Previous
                                            </button>
                                            {[...Array(totalPages).keys()].map(index => (
                                                <button
                                                    key={index + 1}
                                                    onClick={() => paginate(index + 1)}
                                                    className={`px-2 py-1 mx-1 border rounded ${
                                                        currentPage === index + 1
                                                            ? 'back-color text-white border-blue-600'
                                                            : 'border-slate-300 bg-gradient-to-b from-white to-slate-200 hover:from-slate-100 hover:to-slate-300'
                                                    }`}>
                                                    {index + 1}
                                                </button>
                                            ))}
                                            <button
                                                onClick={() => paginate(currentPage + 1)}
                                                disabled={currentPage === totalPages}
                                                className="border border-slate-300 bg-gradient-to-b from-white to-slate-100 px-2 py-1 mx-1 rounded disabled:opacity-50"
                                            >
                                                Next
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </section>

                            {/* RIGHT: QUICK COMPETENCIES + NOTES */}
                            <aside className="border">
                                <div className="back-color text-white p-2 border-b text-[13px] font-semibold ">
                                    Competencies &amp; Manager Notes
                                </div>

                                <div className="p-2 space-y-2 text-[13px]">
                                    {/* Competencies */}
                                    <fieldset className="border px-3 pb-3 pt-2">
                                        <legend className="px-1 text-[11px] font-semibold text-slate-700 ">
                                            Skills &amp; Competency Matrix (Quick View)
                                        </legend>

                                        <div className="space-y-2">
                                            {competencyFields.map(field => (
                                                <div key={field.name} className="flex items-center gap-2">
                                                    <span className="w-32 text-[12px] text-slate-900">{field.label}</span>
                                                    <select
                                                        name={`competencies.${field?.name}.rating`}
                                                        value={competence[field?.name] || field?.defaultValue} 
                                                        onChange={handleCompetenceOnChange} 
                                                        className="flex-1text-[11px] retro-input">
                                                        {selectOptions.map(option => (
                                                            <option key={option.value} value={option.value}>{option.label}</option>
                                                        ))}
                                                    </select>
                                                </div>
                                            ))}
                                        </div>
                                    </fieldset>

                                    {/* Manager notes */}
                                    <fieldset className="border px-2 pb-2 pt-2">
                                        <legend className="px-1 text-[11px] font-semibold text-slate-700">
                                            Manager Notes (Internal Only)
                                        </legend>

                                        <textarea
                                            name="notes.manager"
                                            rows="5"
                                            onChange={(e) => {
                                                setEvalNotes(e.target.value)
                                                setIsDirty(true)
                                            }}
                                            defaultValue={fetchedNotes ? fetchedNotes.note : ''}
                                            className="w-full retro-input focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-300"
                                        ></textarea>

                                        <p className="mt-1 text-[11px] text-slate-900">
                                            Not visible to caregivers in the app. Include dates and initials in the text or author.
                                        </p>
                                    </fieldset>

                                </div>
                            </aside>
                        </div>
                    </div>
                </div>
            }
        </>
    );
};


const apiBaseUrl = "https://api.clockincare.com";

export const UploadCertificationModal = ({ Mapcertifications, showUploadModal, setShowUploadModal, onSave }) => {
    const initialCertState = {
        type: '',
        date: '',
        issued: '',
        frequency: '30 Days',
        note: '',
        file: null,
        name: '',
        type:'',
        icon: null,
    };
    const [certDetails, setCertDetails] = useState(initialCertState);
    const [selectedFile, setSelectedFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const {clientId} = useParams();
    const caregiverId =  clientId;

    const[showPopUp, setShowPopUp] = useState(false);
    const[popUpTitle, setPopUpTitle] = useState('');
    const[popUpMessage, setPopUpMessage] = useState('');

    const getFileIcon = (fileName) => {
        const ext = fileName.split('.').pop().toLowerCase();
        if (ext === 'pdf') return <PictureAsPdfIcon fontSize="large" className="text-red-500" />;
        if (['doc', 'docx'].includes(ext)) return <DescriptionIcon fontSize="large" className="text-blue-500" />;
        if (['csv', 'xls', 'xlsx'].includes(ext)) return <DescriptionIcon fontSize="large" className="text-lime-500" />;
        return <DescriptionIcon fontSize="large" className="text-yellow-500" />;
    };

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            setSelectedFile(file);
            setCertDetails(prev => ({
                ...prev,
                file: file,
                name: file.name,
                icon: getFileIcon(file.name),
            }));
        } else {
            setSelectedFile(null);
            setCertDetails(prev => ({ ...prev, file: null, name: '', icon: null }));
        }
    };

    const handleChange = (field, value) => {
        setCertDetails(prev => ({ ...prev, [field]: value }));
    };

    const toBase64 = (file) => new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = (error) => reject(error);
    });

    const handleSave = async () => {
        if (!certDetails.type || !certDetails.date || !certDetails.file) {
            setShowPopUp(true);
            setPopUpTitle('Certifications');
            setPopUpMessage('Please fill in Certification Name, Expiry Date, and upload a file');
            return;
        }

        setLoading(true);

        try {
            const token = localStorage.getItem('token');
            if (!token) throw new Error("Authorization token not found.");
            const fileBase64 = await toBase64(certDetails.file);

            // Step 1: Upload file
            const fileUploadResponse = await axios.post(
                `${apiBaseUrl}/CaregiverAttachment`,
                {
                    fileName: certDetails.file.name,
                    fileExtension: certDetails.file.name.split('.').pop(),
                    fileData: fileBase64.split(',')[1],
                    fileType: certDetails.file.type,
                    fileSizeInBytes: certDetails.file.size.toString(),
                    tag: "certification",
                    description: certDetails.note || "",
                    caregiver: { caregiverId }
                },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            const caregiverAttachmentId = fileUploadResponse.data?.caregiverAttachmentId;
            if (!caregiverAttachmentId) throw new Error("File upload failed: No ID returned.");
            // Step 2: Save certification
            const certResponse = await axios.post(
                `${apiBaseUrl}/CaregiverCertification`,
                {
                    certification: certDetails.type,
                    expiryDate: formatLocalDateTime(certDetails.date),
                    issuedDate: formatLocalDateTime(new Date()),
                    fileUrl: `/attachmentBytes/CaregiverAttachment/${caregiverAttachmentId}`,
                    caregiver: { caregiverId }
                },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            onSave(certResponse.data);
            setCertDetails(initialCertState);
            setSelectedFile(null);
            setShowUploadModal(false);
            setShowPopUp(true);
            setPopUpTitle('Certifications');
            setPopUpMessage('Certification Added successfully');
        } catch (err) {
            console.log(err)
            setShowPopUp(true);
            setPopUpTitle('Certifications');
            setPopUpMessage('Unable to add certification at the moment');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {showPopUp && <ToastModal
                title={popUpTitle}
                message={popUpMessage}
                onClose={() => setShowPopUp(false)}
            />}
            <RetroModal
                open={showUploadModal}
                onSave={handleSave}
                onClose={() => setShowUploadModal(false)}
                title="Upload New Certification"
                loading={loading}>
                <div className="space-y-4">
                    {/* File Upload */}
                    <label className="w-full border-2 border-dashed p-4 flex items-center gap-4 cursor-pointer hover:border-blue-600 transition-all">
                        <UploadIcon className="text-black" fontSize="large" />
                        <div>
                            <p className="font-semibold text-gray-800">{selectedFile ? selectedFile.name : 'Select Here To Upload (PDF, DOCX, etc.)'}</p>
                            <p className="text-[12px] text-black">{selectedFile ? 'File selected' : 'No file chosen'}</p>
                        </div>
                        <input
                            type="file"
                            accept="application/*"
                            className="hidden"
                            onChange={handleFileChange}
                            key={selectedFile ? selectedFile.name : 'no-file'}/>
                    </label>

                    {/* Certification Type */}
                    <div>
                        <label className='block text-[14px] text-black mb-1'>Certification Name</label>
                        <select
                            value={certDetails.type}
                            onChange={(e) => handleChange('type', e.target.value)}
                            className="retro-input w-full p-2 border">
                            <option value="">Select a Certification...</option>
                            {Mapcertifications.map((cert, certIndex) => (
                                <option key={certIndex} value={cert.name}>{cert.name}</option>
                            ))}
                        </select>
                    </div>

                    {/* Expiry Date */}
                    <div>
                        <label className='block text-[14px] text-black mb-1'>Expiry Date</label>
                        <input
                            className='retro-input w-full p-2 border'
                            type="date"
                            value={certDetails.date}
                            onChange={(e) => handleChange('date', e.target.value)}/>
                    </div>

                    {/* issue Date */}
                    <div>
                        <label className='block text-[14px] text-black mb-1'>Issued Date</label>
                        <input
                            className='retro-input w-full p-2 border'
                            type="date"
                            value={certDetails.issued}
                            onChange={(e) => handleChange('date', e.target.value)}/>
                    </div>

                    {/* Reminder Frequency */}
                    <div>
                        <label className='block text-[14px] text-black mb-1'>Reminder</label>
                        <select
                            className='retro-input w-full p-2 border'
                            value={certDetails.frequency}
                            onChange={(e) => handleChange('frequency', e.target.value)}>
                            <option>7 Days</option>
                            <option>14 Days</option>
                            <option>30 Days</option>
                        </select>
                    </div>

                    {/* Note */}
                    <div>
                        <label className='block text-[14px] text-black mb-1'>Note</label>
                        <input
                            type="text"
                            value={certDetails.note}
                            placeholder="Optional Note"
                            onChange={(e) => handleChange('note', e.target.value)}
                            className="retro-input w-full p-2 border"
                        />
                    </div>

                    {/* Note */}
                    <div>
                        <label className='block text-[14px] text-black mb-1'>Type</label>
                        <input
                            type="text"
                            value={certDetails.type}
                            placeholder="Optional Note"
                            onChange={(e) => handleChange('note', e.target.value)}
                            className="retro-input w-full p-2 border"
                        />
                    </div>
                </div>
            </RetroModal>
        </>
    );
};
