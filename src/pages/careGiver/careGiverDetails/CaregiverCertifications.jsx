import React, { useState, useEffect, useCallback, useContext } from 'react';
import UploadIcon from '@mui/icons-material/Upload';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import DescriptionIcon from '@mui/icons-material/Description';

import { Download as DownloadIcon, Trash as DeleteIcon, FileText } from "lucide-react";
import { RetroModal } from '../../../components/RetroModal';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { getGlobalCaregiverDetails, VisitsContext } from '../../../api/FetchContextApi';


// --- Main Component ---
const CaregiverCertifications = () => {
    const [activeTab, setActiveTab] = useState('Certifications');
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
                    className={`px-2 py-1 font-medium dark-blue-text whitespace-nowrap text-sm ${activeTab === 'Certifications' ? 'retro-tab-active text-white' : 'retro-tab-inactive'}`} 
                    onClick={() => setActiveTab('Certifications')}>
                    Certifications
                </div>
                <div 
                    className={`px-3 py-1 font-medium dark-blue-text whitespace-nowrap text-sm ${activeTab === 'Evaluation' ? 'retro-tab-active text-white' : 'retro-tab-inactive'}`} 
                    onClick={() => setActiveTab('Evaluation')}>
                    Evaluation
                </div>
            </div>
            <div className='p-2 max-h-[67vh] overflow-auto'>
                {renderComponents()}
            </div>
        </div>
    );
};


export default CaregiverCertifications;

const useListManagement = (initialValue = [{ type: '', date: '', frequency: '7 Days', note: '' }]) => {
    const [list, setList] = useState(initialValue);

    const handleChange = (index, field, value) => {
        const updated = [...list];
        updated[index][field] = value;
        setList(updated);
    };

    const addField = () => {
        setList([...list, { type: '', date: '', frequency: '7 Days', note: '' }]);
    };

    const removeField = (index) => {
        const updated = list.filter((_, i) => i !== index);
        setList(updated);
    };

    return { list, setList, handleChange, addField, removeField };
};

const getFileIcon = (fileName) => {
    const ext = fileName.split('.').pop().toLowerCase();
    if (ext === 'pdf') return <PictureAsPdfIcon fontSize="large" className="text-red-500" />;
    if (['doc', 'docx'].includes(ext)) return <DescriptionIcon fontSize="large" className="text-blue-500" />;
    if (['csv', 'xls', 'xlsx'].includes(ext)) return <DescriptionIcon fontSize="large" className="text-lime-500" />;
    return <DescriptionIcon fontSize="large" className="text-yellow-500" />;
};

const mapBackendToFrontEnd = (certResponse, note = '', frequency = '30 Days') => {
    const fileName = certResponse.fileUrl?.split('/').pop() || certResponse.certification || 'file.pdf';
    return {
        id: certResponse.caregiverCertificationId,
        type: certResponse.certification,
        date: certResponse.expiryDate?.split(' ')[0] || '', // take only date portion
        frequency,
        note,
        name: fileName,
        icon: getFileIcon(fileName),
        fileUrl: certResponse.fileUrl
    };
};

const CertificationsManagement = ({ Mapcertifications = [] }) => {
    const [uploadedDocuments, setUploadedDocuments] = useState([]);
    const [showUploadModal, setShowUploadModal] = useState(false);

    useEffect(() => {
        const dummyData = [
            { id: '1', type: 'Nursing Certificate', date: '2026-05-20', frequency: '30 Days', note: 'Essential', name: 'Nursing_Certificate.pdf', icon: <PictureAsPdfIcon fontSize="large" className="text-red-500" />, fileUrl: '/path/to/Nursing_Certificate.pdf' },
            { id: '2', type: 'CPR Certification', date: '2025-12-01', frequency: '14 Days', note: 'Upcoming expiry', name: 'CPR_Training.docx', icon: <DescriptionIcon fontSize="large" className="text-blue-500" />, fileUrl: '/path/to/CPR_Training.docx' }
        ];
        setUploadedDocuments(dummyData);
    }, []);


    const { clientId } = useParams();

    const { fetchCaregiversDetails, loading } = useContext(VisitsContext);

        useEffect(() => {
            fetchCaregiversDetails();
        },[clientId])

    const allCaregiverDetails = getGlobalCaregiverDetails();

    const [selectedCaregiver, setSelectedCaregiver] = useState({});

    useEffect(() => {
        const Caregiver = allCaregiverDetails?.find(
            (c) => String(c.caregiverId) === String(clientId)
        );
        setSelectedCaregiver(Caregiver || {});
    }, [clientId, allCaregiverDetails]);


    useEffect(() => {
        if (selectedCaregiver?.caregiverCertifications?.length > 0) {
            const mappedCerts = selectedCaregiver.caregiverCertifications.map(cert =>
                mapBackendToFrontEnd(cert)
            );
            setUploadedDocuments(mappedCerts);
        } else {
            setUploadedDocuments([]);
        }
    }, [selectedCaregiver]);


    // Example usage in handleSave callback
    const handleNewCertSave = (certResponse) => {
        const formattedCert = mapBackendToFrontEnd(certResponse, 'Optional note', '30 Days');
        setUploadedDocuments(prev => [...prev, formattedCert]);
        setShowUploadModal(false);
    };

    const handleDelete = (id) => {
        setUploadedDocuments(prev => {
            const certToDelete = prev.find(cert => cert.id === id);
            if (certToDelete && certToDelete.fileUrl && certToDelete.fileUrl.startsWith('blob:')) {
                URL.revokeObjectURL(certToDelete.fileUrl); // Clean up the temporary URL
            }
            return prev.filter(cert => cert.id !== id);
        });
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
            
            if (cert.file) {
                URL.revokeObjectURL(url); 
            }
        }
    };

    const collectData = () => {
        // Logic to submit all uploaded and detailed certifications
        const payload = {
            uploadedDocuments: uploadedDocuments.map(doc => ({
                id: doc.id,
                type: doc.type,
                date: doc.date,
                frequency: doc.frequency,
                note: doc.note,
                name: doc.name,
                filePath: doc.fileUrl || '/api/files/' + doc.id 
            })),
        };
        console.log('Certifications Data to Submit:', payload);
    };

    return (
        <div className="w-full mx-auto">
            {/* --- Certification Management Section --- */}
            <section className='border'>
                <div className='border-b mb-4 background-color p-2 flex justify-between items-center'>
                    <h2 className="text-[16px] font-semibold text-black">Uploaded Certifications</h2>
                    <button
                        onClick={() => setShowUploadModal(true)}
                        className="retro-btn bg-[#2d21ce] text-white flex items-center gap-1">
                        <UploadIcon fontSize="small" /> Upload New Certificate
                    </button>
                </div>

                {/* Certification Cards Grid */}
                <div className="grid grid-cols-1 p-2 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 text-center">
                    {uploadedDocuments.map(cert => (
                        <CertificationCard
                            key={cert.id}
                            cert={cert}
                            onDownload={handleDownload}
                            onDelete={handleDelete}
                        />
                    ))}
                    {uploadedDocuments.length === 0 && (
                        <p className="col-span-full text-gray-500 italic">No certifications uploaded yet.</p>
                    )}
                </div>
            </section>

            <UploadCertificationModal
                Mapcertifications={Mapcertifications}
                onSave={handleNewCertSave}
                showUploadModal={showUploadModal}
                setShowUploadModal={setShowUploadModal}
            />
        </div>
    );
};

const EvaluateCertifications = () => {
    const [isEvalModalOpen, setIsEvalModalOpen] = useState(false);
    const { 
        list: evaluations, 
        setList: setEvaluations, 
    } = useListManagement([
        { id: 1, type: 'Quarterly Review', date: '2025-03-01', frequency: '30 Days', note: 'Next review in 3 months' },
        { id: 2, type: 'Annual Evaluation', date: '2025-06-15', frequency: '60 Days', note: 'Full annual review scheduled' },
    ]);
    
    const evaluationTypes = [
        { name: 'Quarterly Review' }, 
        { name: 'Annual Evaluation' }, 
        { name: 'Ad-Hoc Review' }
    ];

    const saveEvaluation = (newEntry) => {
        setEvaluations(prev => [...prev, { ...newEntry, id: Date.now() }]);
    };

    const removeEvaluation = (id) => {
        setEvaluations(prev => prev.filter(item => item.id !== id));
    };

    const [isCAModalOpen, setIsCAModalOpen] = useState(false);
    const [careAcademy, setCareAcademy] = useState({
        status: 'In Progress', location: 'Online', enrolledDate: '2024-12-01', lastActivity: '2025-06-10'
    });

    const saveCareAcademy = (updatedData) => {
        setCareAcademy(updatedData);
    };

    const collectData = () => {
        const payload = {
            evaluations,
            careAcademy,
        };
        console.log('Evaluation Data to Submit:', payload);
    };

    return (
        <div className="w-full mx-auto space-y-6">
            <EvaluationModal 
                onSave={saveEvaluation}
                isOpen={isEvalModalOpen}
                onClose={() => setIsEvalModalOpen(false)}
                evaluationTypes={evaluationTypes}
            />
            <CareAcademyStatusModal
                data={careAcademy}
                onSave={saveCareAcademy}
                isOpen={isCAModalOpen}
                onClose={() => setIsCAModalOpen(false)}
            />

            {/* Caregiver Evaluations Section */}
            <section className='border'>
                <div className='flex p-2 justify-between items-center background-color border-b'>
                    <h2 className="text-[16px] font-semibold text-black">Caregiver Evaluations</h2>
                    <button
                        onClick={() => setIsEvalModalOpen(true)}
                        className="bg-[#2d21ce] text-white retro-btn text-sm py-1 px-3">
                        + Add Evaluation
                    </button>
                </div>
                
                {evaluations.length === 0 ? (
                    <div className="border border-gray-300 p-3 text-center rounded-md text-black text-[14px] italic">
                        No evaluations recorded.
                    </div>
                ) : (
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="table-background-color">
                            <tr>
                                <th className="px-3 py-2 text-left text-xs font-medium text-black uppercase tracking-wider">Type</th>
                                <th className="px-3 py-2 text-left text-xs font-medium text-black uppercase tracking-wider">Date</th>
                                <th className="px-3 py-2 text-left text-xs font-medium text-black uppercase tracking-wider">Reminder</th>
                                <th className="px-3 py-2 text-left text-xs font-medium text-black uppercase tracking-wider">Note</th>
                                <th className="px-3 py-2 text-center text-xs font-medium text-black uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="background-color divide-y divide-gray-200">
                            {evaluations.map((item) => (
                                <tr key={item.id}>
                                    <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900">{item.type}</td>
                                    <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900">{item.date}</td>
                                    <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900">{item.frequency}</td>
                                    <td className="px-3 py-2 text-sm text-gray-900 max-w-xs truncate">{item.note}</td>
                                    <td className="px-3 py-2 whitespace-nowrap text-center text-sm font-medium">
                                        <DeleteIcon
                                            onClick={() => removeEvaluation(item.id)}
                                            className="text-red-500 cursor-pointer hover:text-red-700 inline-block h-5 w-5"
                                        />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </section>
            
            {/* Care Plan Signatures (Unchanged) */}
            <section className='border'>
                <div className='border-b background-color p-2'>
                    <h2 className="text-[16px] font-semibold text-black">Care Plan Signatures</h2>
                </div>
                <div className="border border-gray-300 p-3 text-center rounded-md text-black text-[14px] italic">
                    No signatures stored (or no care plans found)
                </div>
            </section>

            {/* CareAcademy Section (Display Table) */}
            <section className='border background-color'>
                <div className='flex justify-between items-center border-b p-2'>
                    <h2 className="text-[16px] font-semibold text-black">CareAcademy Status</h2>
                    <button
                        onClick={() => setIsCAModalOpen(true)}
                        className="bg-[#2d21ce] text-white retro-btn text-sm py-1 px-3">
                        Edit Details
                    </button>
                </div>
                
                {/* Display as a small table/key-value list */}
                <table className="min-w-full divide-y divide-gray-200 text-sm">
                    <tbody className='background-color'>
                        <tr className="bg-white">
                            <td className="px-3 py-2 font-medium text-gray-500 w-1/3">Status:</td>
                            <td className="px-3 py-2 text-gray-900 w-2/3">{careAcademy.status}</td>
                        </tr>
                        <tr className="bg-gray-50">
                            <td className="px-3 py-2 font-medium text-gray-500">Location:</td>
                            <td className="px-3 py-2 text-gray-900">{careAcademy.location}</td>
                        </tr>
                        <tr className="bg-white">
                            <td className="px-3 py-2 font-medium text-gray-500">Enrolled Date:</td>
                            <td className="px-3 py-2 text-gray-900">{careAcademy.enrolledDate}</td>
                        </tr>
                        <tr className="bg-gray-50">
                            <td className="px-3 py-2 font-medium text-gray-500">Last Activity:</td>
                            <td className="px-3 py-2 text-gray-900">{careAcademy.lastActivity}</td>
                        </tr>
                    </tbody>
                </table>
            </section>
        </div>
    );
};


const apiBaseUrl = "https://api.clockincare.com";

export const UploadCertificationModal = ({ Mapcertifications, showUploadModal, setShowUploadModal, onSave }) => {
    const initialCertState = {
        type: '',
        date: '',
        frequency: '30 Days',
        note: '',
        file: null,
        name: '',
        icon: null,
    };
    const [certDetails, setCertDetails] = useState(initialCertState);
    const [selectedFile, setSelectedFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const {clientId} = useParams();
    const caregiverId =  clientId;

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
            alert("Please fill in Certification Name, Expiry Date, and upload a file.");
            return;
        }

        setLoading(true);

        const formatLocalDateTime = (date) => {
            const d = new Date(date);
            const pad = (n) => String(n).padStart(2, '0');
            return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
        };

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
            console.log('fileUploadResponse', JSON.stringify(fileUploadResponse, null, 4));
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

            onSave(certResponse.data); // callback to parent to update UI/list
            setCertDetails(initialCertState);
            setSelectedFile(null);
            setShowUploadModal(false);
            console.log('certResponse', JSON.stringify(certResponse.data, null, 4));
        } catch (err) {
            console.log(err)
            alert(err.response?.data?.message || err.message || "An error occurred during upload.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <RetroModal
            open={showUploadModal}
            onSave={handleSave}
            onClose={() => setShowUploadModal(false)}
            title="Upload New Certification"
            loading={loading}
        >
            <div className="space-y-4">
                {/* File Upload */}
                <label className="w-full border-2 border-dashed p-4 flex items-center gap-4 cursor-pointer hover:border-blue-600 transition-all">
                    <UploadIcon className="text-black" fontSize="large" />
                    <div>
                        <p className="font-semibold text-gray-800">{selectedFile ? selectedFile.name : 'Select Here To Upload (PDF, DOCX, etc.)'}</p>
                        <p className="text-sm text-black">{selectedFile ? 'File selected' : 'No file chosen'}</p>
                    </div>
                    <input
                        type="file"
                        accept="application/*"
                        className="hidden"
                        onChange={handleFileChange}
                        key={selectedFile ? selectedFile.name : 'no-file'}
                    />
                </label>

                {/* Certification Type */}
                <div>
                    <label className='block text-[14px] text-black mb-1'>Certification Name</label>
                    <select
                        value={certDetails.type}
                        onChange={(e) => handleChange('type', e.target.value)}
                        className="retro-input w-full p-2 border"
                    >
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
                        onChange={(e) => handleChange('date', e.target.value)}
                    />
                </div>

                {/* Reminder Frequency */}
                <div>
                    <label className='block text-[14px] text-black mb-1'>Reminder</label>
                    <select
                        className='retro-input w-full p-2 border'
                        value={certDetails.frequency}
                        onChange={(e) => handleChange('frequency', e.target.value)}
                    >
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
            </div>
        </RetroModal>
    );
};


const CertificationCard = ({ cert, onDownload, onDelete }) => {
    return (
        <div className="flex flex-col background-color  shadow-md border  transition hover:shadow-lg">
            {/* Header */}
            <div className="flex flex-col items-center p-2 mb-4">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-50 text-blue-600 mb-2">
                    {cert.icon || <FileText size={24} />}
                </div>
                <h3 className="text-lg font-semibold text-gray-800 text-center truncate w-full">
                    {cert.type || cert.name}
                </h3>
            </div>

            {/* Details */}
            <div className="text-sm text-gray-700 p-2 space-y-2">
                <p>
                    <span className="font-medium text-gray-600">File:</span>{" "}
                    <span className="truncate block text-gray-800">{cert.name}</span>
                </p>
                <p>
                    <span className="font-medium text-gray-600">Expires:</span>{" "}
                    <span className="text-gray-800">{cert.date}</span>
                </p>
                <p>
                    <span className="font-medium text-gray-600">Reminder:</span>{" "}
                    <span className="text-gray-800">{cert.frequency}</span>
                </p>
                {cert.note && (
                    <p>
                        <span className="font-medium text-gray-600">Note:</span>{" "}
                        <span className="text-gray-800">{cert.note}</span>
                    </p>
                )}
            </div>

            {/* Actions */}
            <div className="flex justify-between p-2 border-t pt-3">
                <button
                    onClick={() => onDownload(cert)}
                    className="flex items-center gap-1 text-blue-600 hover:text-blue-800 text-sm font-medium transition">
                    <DownloadIcon size={16} /> Download
                </button>
                <button
                    onClick={() => onDelete(cert.id)}
                    className="flex items-center gap-1 text-red-600 hover:text-red-800 text-sm font-medium transition">
                    <DeleteIcon size={16} /> Delete
                </button>
            </div>
        </div>
    );
};

const EvaluationModal = ({ onSave, isOpen, onClose, evaluationTypes }) => {
    const initialEvalState = {
        type: '',
        date: '',
        frequency: '30 Days',
        note: '',
    };
    const [evalDetails, setEvalDetails] = useState(initialEvalState);

    // Reset state when modal opens/closes
    useEffect(() => {
        if (isOpen) {
            setEvalDetails(initialEvalState);
        }
    }, [isOpen]);

    const handleChange = (field, value) => {
        setEvalDetails(prev => ({ ...prev, [field]: value }));
    };

    const handleSave = () => {
        if (evalDetails.type && evalDetails.date) {
            // Pass the data up to the parent component
            onSave(evalDetails); 
            onClose(); // Close the modal
        } else {
            alert("Please fill in both Evaluation Type and Expiration/Due Date.");
        }
    };

    // Assuming RetroModal has Save/Close buttons built-in
    return (
        <RetroModal open={isOpen} onSave={handleSave} onClose={onClose} title="Add New Caregiver Evaluation">
            <div className="space-y-4">
                {/* Evaluation Type */}
                <div>
                    <label className='block text-[14px] text-black mb-1'>Evaluation Name</label>
                    <select
                        value={evalDetails.type}
                        onChange={(e) => handleChange('type', e.target.value)}
                        className="retro-input w-full p-2 border">
                        <option value="">Select an Evaluation...</option>
                        {(evaluationTypes || []).map((evalType, index) => (
                            <option key={index} value={evalType.name || evalType}>
                                {evalType.name || evalType}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Expiry Date */}
                <div>
                    <label className='block text-[14px] text-black mb-1'>Expiration/Due Date</label>
                    <input
                        className='retro-input w-full p-2 border'
                        type="date"
                        value={evalDetails.date}
                        onChange={(e) => handleChange('date', e.target.value)}/>
                </div>

                {/* Reminder Frequency */}
                <div>
                    <label className='block text-[14px] text-black mb-1'>Reminder</label>
                    <select
                        className='retro-input w-full p-2 border'
                        value={evalDetails.frequency}
                        onChange={(e) => handleChange('frequency', e.target.value)}>
                        <option>7 Days</option>
                        <option>14 Days</option>
                        <option>30 Days</option>
                        <option>60 Days</option>
                    </select>
                </div>

                {/* Note */}
                <div>
                    <label className='block text-[14px] text-black mb-1'>Note</label>
                    <input
                        type="text"
                        value={evalDetails.note}
                        placeholder="Optional Note"
                        onChange={(e) => handleChange('note', e.target.value)}
                        className="retro-input w-full p-2 border"
                    />
                </div>
            </div>
        </RetroModal>
    );
};

const CareAcademyStatusModal = ({ data, onSave, isOpen, onClose }) => {
    // Use an internal state initialized with the prop data for local editing
    const [caDetails, setCaDetails] = useState(data);

    // Update internal state whenever the parent data prop changes (e.g., when modal is opened)
    useEffect(() => {
        setCaDetails(data);
    }, [data, isOpen]);

    const handleChange = (field, value) => {
        setCaDetails(prev => ({ ...prev, [field]: value }));
    };

    const handleSave = () => {
        // Pass the locally edited data back to the parent component
        onSave(caDetails);
        onClose();
    };

    return (
        <RetroModal open={isOpen} onSave={handleSave} onClose={onClose} title="Edit CareAcademy Status">
            <div className="space-y-4">
                {/* Status */}
                <div>
                    <label className='block text-[14px] text-black mb-1'>STATUS</label>
                    <select
                        value={caDetails.status || ''}
                        onChange={(e) => handleChange('status', e.target.value)}
                        className="retro-input w-full p-2 border">
                        <option value="">Select status</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                        <option value="Not Started">Not Started</option>
                    </select>
                </div>

                {/* Location */}
                <div>
                    <label className='block text-[14px] text-black mb-1'>LOCATION</label>
                    <input
                        type="text"
                        value={caDetails.location || ''}
                        onChange={(e) => handleChange('location', e.target.value)}
                        placeholder="e.g. Online"
                        className="retro-input w-full p-2 border"/>
                </div>

                {/* Enrolled Date */}
                <div>
                    <label className='block text-[14px] text-black mb-1'>ENROLLED</label>
                    <input
                        type="date"
                        value={caDetails.enrolledDate || ''}
                        onChange={(e) => handleChange('enrolledDate', e.target.value)}
                        className="retro-input w-full p-2 border"/>
                </div>

                {/* Last Activity Date */}
                <div>
                    <label className='block text-[14px] text-black mb-1'>LAST ACTIVITY</label>
                    <input
                        type="date"
                        value={caDetails.lastActivity || ''}
                        onChange={(e) => handleChange('lastActivity', e.target.value)}
                        className="retro-input w-full p-2 border"/>
                </div>
            </div>
        </RetroModal>
    );
};