import React, { useEffect, useState, useCallback, useMemo } from 'react';
import PropTypes from 'prop-types';
import { useParams } from 'react-router-dom';
import {
    MagnifyingGlassIcon,
    ArrowPathIcon,
    PlusIcon
} from '@heroicons/react/24/outline';
import {
    AttachFile as AttachFileIcon,
    Delete as DeleteIcon,
    Download as DownloadIcon,
    PictureAsPdf as PictureAsPdfIcon,
    Description as DescriptionIcon,
    InsertDriveFile as InsertDriveFileIcon,
    Upload as UploadIcon,
} from '@mui/icons-material';
import CircularProgress from '@mui/material/CircularProgress';
import { ToastContainer } from 'react-toastify'; 
import { ToastModal } from '../../../components/ToastModal';
import { RetroModal } from '../../../components/RetroModal';


const UserDocumentsApi = async (category, clientId) => {
    await new Promise(resolve => setTimeout(resolve, 500)); 
    return [
        { docId: 'doc1', name: 'Contract_2025.pdf', url: '#', uploadedBy: 'Admin', date: '2025-09-01', verificationStatus: 'Verified', type: 'Contract' },
        { docId: 'doc2', name: 'ID_Scan.docx', url: '#', uploadedBy: 'User', date: '2025-08-15', verificationStatus: 'Pending', type: 'Identity' },
        { docId: 'doc3', name: 'Invoice_Q2.xlsx', url: '#', uploadedBy: 'User', date: '2025-07-20', verificationStatus: 'Rejected', type: 'Finance' },
    ];
};

const DeleteDocumentrApi = async (category, docId) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    console.log(`API called to delete ${docId} in ${category}`);
    return { success: true };
};

const StatusBadge = ({ status }) => {
    if (!status) return null;
    const styles = {
        Verified: 'bg-lime-400 text-green-700',
        Pending: 'bg-yellow-400 text-yellow-700',
        Rejected: 'bg-red-400 text-red-700'
    };
    return (
        <span className={`px-2 py-1 text-[12px] font-medium rounded-[2px] ${styles[status]}`}>
            {status}
        </span>
    );
};

StatusBadge.propTypes = { status: PropTypes.string.isRequired };


// --- DocumentCard Component ---
const DocumentCard = ({ doc, onDownload, onDelete }) => {
    const getFileIcon = (fileName) => {
        const ext = fileName ? fileName.split('.').pop().toLowerCase() : '';
        if (ext === 'pdf') return <PictureAsPdfIcon fontSize="large" className="text-red-500" />;
        if (['doc', 'docx'].includes(ext)) return <DescriptionIcon fontSize="large" className="text-blue-500" />;
        return <AttachFileIcon fontSize="large" className="text-gray-500" />;
    };

    return (
        <div className="flex flex-col background-color shadow-md border transition hover:shadow-lg p-2">
            <div className="flex flex-col items-center mb-4">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-50 text-blue-600 mb-2">
                    {getFileIcon(doc.name)}
                </div>
                <h3 className="text-lg font-semibold text-gray-800 text-center truncate w-full px-1">
                    {doc.name}
                </h3>
            </div>
            <div className="text-sm text-gray-700 space-y-2 flex-grow">
                <p className="flex justify-between items-center">
                    <span className="font-medium text-gray-600">Type:</span>{" "}
                    <span className="text-gray-800">{doc.type || 'N/A'}</span>
                </p>
                <p className="flex justify-between items-center">
                    <span className="font-medium text-gray-600">Date:</span>{" "}
                    <span className="text-gray-800">{doc.date}</span>
                </p>
                <p className="flex justify-between items-center">
                    <span className="font-medium text-gray-600">Status:</span>{" "}
                    <StatusBadge status={doc.verificationStatus} />
                </p>
            </div>
            <div className="flex justify-around p-2 border-t mt-3 pt-3">
                <button
                    onClick={() => onDownload(doc)}
                    className="flex items-center gap-1 text-blue-600 hover:text-blue-800 text-sm font-medium transition">
                    <DownloadIcon fontSize="small" /> Download
                </button>
                <button
                    onClick={() => onDelete(doc.docId)}
                    className="flex items-center gap-1 text-red-600 hover:text-red-800 text-sm font-medium transition">
                    <DeleteIcon fontSize="small" /> Delete
                </button>
            </div>
        </div>
    );
};

DocumentCard.propTypes = {
    doc: PropTypes.object.isRequired,
    onDownload: PropTypes.func.isRequired,
    onDelete: PropTypes.func.isRequired,
};

const UploadDocumentModal = ({ onSave, showUploadModal, setShowUploadModal, documentTypes = [] }) => {
    const initialDocState = {
        type: '', 
        date: new Date().toISOString().slice(0, 10),
        note: '',
        file: null,
        name: '',
        icon: null,
    };
    const [docDetails, setDocDetails] = useState(initialDocState);
    const [selectedFile, setSelectedFile] = useState(null);

    const getFileIcon = (fileName) => {
        const ext = fileName.split('.').pop().toLowerCase();
        if (ext === 'pdf') return <PictureAsPdfIcon fontSize="large" className="text-red-500" />;
        if (['doc', 'docx'].includes(ext)) return <DescriptionIcon fontSize="large" className="text-blue-500" />;
        return <InsertDriveFileIcon fontSize="large" className="text-gray-500" />;
    };

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            setSelectedFile(file);
            setDocDetails(prev => ({
                ...prev,
                file: file,
                name: file.name,
                icon: getFileIcon(file.name),
            }));
        } else {
            setSelectedFile(null);
            setDocDetails(prev => ({ ...prev, file: null, name: '', icon: null }));
        }
    };

    const handleChange = (field, value) => {
        setDocDetails(prev => ({ ...prev, [field]: value }));
    };

    const handleSave = () => {
        if (docDetails.type && docDetails.file) {
            const newDoc = {
                ...docDetails,
                docId: Date.now().toString(),
                uploadedBy: "You", 
                verificationStatus: "Pending",
                url: URL.createObjectURL(docDetails.file), 
            };
            
            onSave(newDoc);
            setDocDetails(initialDocState);
            setSelectedFile(null);
        } else {
            alert("Please select a Document Type and upload a File.");
        }
    };

    return (
        <RetroModal open={showUploadModal} onSave={handleSave} onClose={() => setShowUploadModal(false)} title="Upload New Document">
            <div className="space-y-4">
                {/* File Upload */}
                <label className="w-full border-2 border-dashed p-4 flex items-center gap-4 cursor-pointer hover:border-blue-600 transition-all">
                    <UploadIcon className="text-black" fontSize="large" />
                    <div>
                        <p className="font-semibold text-gray-800">{selectedFile ? selectedFile.name : 'Click to Upload Document (PDF, DOCX, etc.)'}</p>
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

                {/* Document Type */}
                <div>
                    <label className='block text-[14px] text-black mb-1'>Document Type</label>
                    <select
                        value={docDetails.type}
                        onChange={(e) => handleChange('type', e.target.value)}
                        className="retro-input w-full p-2 border">
                        <option value="">Select Document Type...</option>
                        {documentTypes.map((docType, docIndex) => (
                            <option key={docIndex} value={docType.name || docType}>{docType.name || docType}</option>
                        ))}
                    </select>
                </div>

                {/* Date Issued/Expiry */}
                <div>
                    <label className='block text-[14px] text-black mb-1'>Date Issued/Expiry</label>
                    <input
                        className='retro-input w-full p-2 border'
                        type="date"
                        value={docDetails.date}
                        onChange={(e) => handleChange('date', e.target.value)}/>
                </div>

                {/* Optional Note */}
                <div>
                    <label className='block text-[14px] text-black mb-1'>Note</label>
                    <input
                        type="text"
                        value={docDetails.note}
                        placeholder="Optional Note/Reference ID"
                        onChange={(e) => handleChange('note', e.target.value)}
                        className="retro-input w-full p-2 border"
                    />
                </div>
            </div>
        </RetroModal>
    );
};

UploadDocumentModal.propTypes = {
    onSave: PropTypes.func.isRequired,
    showUploadModal: PropTypes.bool.isRequired,
    setShowUploadModal: PropTypes.func.isRequired,
    documentTypes: PropTypes.array,
};


// --- Documents Main Component ---
const Documents = () => {
    const { category, clientId } = useParams() || { category: 'general', clientId: '123' }; 

    const [documents, setDocuments] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedStatus, setSelectedStatus] = useState('All');
    const [showUploadModal, setShowUploadModal] = useState(false); 
    const [showPopup, setShowPopup] = useState(false);
    const [popupTitle, setPopupTitle] = useState('');
    const [popupMessage, setPopupMessage] = useState('');
    
    // Placeholder list of document types
    const availableDocumentTypes = useMemo(() => ([
        { name: 'Identity Card' }, 
        { name: 'Employment Contract' }, 
        { name: 'Tax Document' },
        { name: 'Medical Clearance' },
    ]), []);

    const fetchDocuments = useCallback(async () => {
        try {
            setIsLoading(true);
            const apiDocs = await UserDocumentsApi(category, clientId);
            setDocuments(apiDocs);
        } catch (error) {
            console.error('Error fetching documents:', error);
            setDocuments([]);
        } finally {
            setIsLoading(false);
        }
    }, [category, clientId]);

    useEffect(() => {
        fetchDocuments();
    }, [fetchDocuments]);

    const allStatuses = useMemo(() => ['All', ...new Set(documents.map(doc => doc.verificationStatus).filter(Boolean))], [documents]);

    const filteredDocuments = documents.filter((doc) => {
        const matchesSearch = Object.values(doc).some((val) =>
            String(val).toLowerCase().includes(searchTerm.toLowerCase())
        );
        const matchesStatus = selectedStatus === 'All' || doc.verificationStatus === selectedStatus;
        return matchesSearch && matchesStatus;
    });

    const resetFilters = () => {
        setSearchTerm('');
        setSelectedStatus('All');
    };
    
    const handleNewDocumentSave = useCallback((newDoc) => {
        setDocuments(prev => [...prev, newDoc]);
        setShowUploadModal(false);
        setPopupTitle('Success! 🎉');
        setPopupMessage(`${newDoc.name} uploaded successfully and is pending verification.`);
        setShowPopup(true);
    }, []);

    const handleDelete = async (docId) => {
        try {
            await DeleteDocumentrApi(category, docId); 
            setDocuments((prev) => prev.filter((item) => item.docId !== docId));
            setPopupTitle('Success! 🎉');
            setPopupMessage('Document deleted successfully.');
            setShowPopup(true);
        } catch (error) {
            setPopupTitle('Error! 🚧');
            setPopupMessage('Document deletion unsuccessful.');
            setShowPopup(true);
        }
    };

    const handleDownload = (doc) => {
        const url = doc.url;
        if (url) {
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', doc.name);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            setPopupTitle('Download! ⬇️');
            setPopupMessage(`${doc.name} downloaded successfully.`);
            setShowPopup(true);
        } else {
            setPopupTitle('Download! 🚧');
            setPopupMessage('No file available for download.');
            setShowPopup(true);
        }
    };

    return (
        <>
            {showPopup && <ToastModal
                title={popupTitle}
                message={popupMessage}
                onClose={() => setShowPopup(false)}
            />}
            
            <UploadDocumentModal 
                showUploadModal={showUploadModal}
                setShowUploadModal={setShowUploadModal}
                onSave={handleNewDocumentSave}
                documentTypes={availableDocumentTypes}
            />
            
            <div className="p-2 font-sans bg-slate-50">

                <div className="w-full border-2 border-black flex flex-col md:flex-row items-stretch md:items-center justify-between p-2 mb-6 background-color">
                    <div className="flex flex-wrap gap-4 items-center mb-4 md:mb-0">
                        {/* Search Input */}
                        <div>
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search all..."
                                    className="retro-input pl-8 w-35 text-[12px]"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                                <MagnifyingGlassIcon className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                            </div>
                        </div>
                        {/* Status Filter */}
                        <div>
                            <select
                                className="retro-input w-35 text-[12px]"
                                value={selectedStatus}
                                onChange={(e) => setSelectedStatus(e.target.value)}>
                                {allStatuses.map((status) => (<option value={status} key={status}>{status}</option>))}
                            </select>
                        </div>
                    </div>
                    <div className="flex flex-row gap-4 items-center mt-4 md:mt-0">
                        <button className="flex items-center retro-btn text-[12px]" onClick={resetFilters}>
                            <ArrowPathIcon className="h-4 w-4 mr-1" />
                            Reset Filters
                        </button>
                        <button
                            onClick={() => setShowUploadModal(true)}
                            className="flex items-center retro-btn bg-[#2d21ce] text-white text-[12px]">
                            <PlusIcon className="h-4 w-4 mr-1" />
                            New Document
                        </button>
                    </div>
                </div>

                {/* --- Document Cards Grid --- */}
                <section className='border border-black '>
                    <h2 className="text-[16px] font-semibold text-black background-color p-2 border-b">Uploaded Documents</h2>
                    
                    {isLoading ? (
                        <div className='flex h-[60vh] w-full items-center justify-center'>
                            <CircularProgress sx={{ color: '#0516FF' }} size={40} />
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 text-center p-2">
                            {filteredDocuments.length > 0 ? (
                                filteredDocuments.map(doc => (
                                    <DocumentCard
                                        key={doc.docId}
                                        doc={doc}
                                        onDownload={handleDownload}
                                        onDelete={handleDelete}
                                    />
                                ))
                            ) : (
                                <p className="col-span-full text-gray-500 italic py-10">No documents found matching your criteria. 📂</p>
                            )}
                        </div>
                    )}
                </section>
                <ToastContainer />
            </div>
        </>
    );
};

export default Documents;