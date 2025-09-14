import React, { useEffect, useState } from 'react';
import {
    MagnifyingGlassIcon,
    ArrowPathIcon,
    PlusIcon
} from '@heroicons/react/24/outline';
import PropTypes from 'prop-types';
import {
    AttachFile as AttachFileIcon,
    Delete as DeleteIcon,
    Download as DownloadIcon,
} from '@mui/icons-material';
import { ToastContainer } from 'react-toastify';
import { DeleteDocumentrApi, UserDocumentsApi } from '../../../api/UserDocumentsApi';
import { useParams } from 'react-router-dom';
import AddDocuments from './popUps/NewDocuments';
import { ToastModal } from '../../../components/ToastModal';
import CircularProgress from '@mui/material/CircularProgress';

// Placeholder for a StatusBadge component that might be used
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

StatusBadge.propTypes = {
    status: PropTypes.string.isRequired,
};

const Documents = () => {
    const { category, clientId } = useParams();

    const [documents, setDocuments] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedStatus, setSelectedStatus] = useState('All');
    const [showAddDocuments, setShowAddDocuments] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const [popupTitle, setPopupTitle] = useState('');
    const [popupMessage, setPopupMessage] = useState('');

    const allStatuses = ['All', ...new Set(documents.map(doc => doc.verificationStatus))];

    useEffect(() => {
        const fetchDocuments = async () => {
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
        };
        fetchDocuments();
    }, [category, clientId]);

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

    const deleteDocument = async (docId) => {
        try {
            await DeleteDocumentrApi(category, docId);
            setDocuments((prev) => prev.filter((item) => item.docId !== docId));
            setPopupTitle('Delete!');
            setPopupMessage('Document deleted successfully');
            setShowPopup(true);
        } catch (error) {
            setPopupTitle('Delete!');
            setPopupMessage('Document deletion unsuccessful');
            setShowPopup(true);
        }
    };

    const FileActions = ({ doc }) => {
        const onFileDownload = () => {
            if (doc.url) {
                const link = document.createElement('a');
                link.href = doc.url;
                link.download = doc.name;
                link.click();
                setPopupTitle('Download!');
                setPopupMessage(`${doc.name} downloaded successfully`);
                setShowPopup(true);
            } else {
                setPopupTitle('Download!');
                setPopupMessage('No file available for download');
                setShowPopup(true);
            }
        };

        return (
            <div className="flex gap-2">
                <button
                    onClick={onFileDownload}
                    className="p-1 rounded-full hover:bg-green-100 text-green-600 transition-colors"
                    title="Download File">
                    <DownloadIcon fontSize="small" />
                </button>
                <button
                    onClick={() => deleteDocument(doc.docId)}
                    className="p-1 rounded-full hover:bg-red-100 text-red-600 transition-colors"
                    title="Delete Document">
                    <DeleteIcon fontSize="small" />
                </button>
            </div>
        );
    };

    return (
        <>
            {showPopup && <ToastModal
                title={popupTitle}
                message={popupMessage}
                onClose={() => setShowPopup(false)}
            />}
            {showAddDocuments && <AddDocuments showAddDocuments={showAddDocuments} setShowAddDocuments={setShowAddDocuments} />}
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
                            Reset
                        </button>
                        <button
                            onClick={() => setShowAddDocuments(true)}
                            className="flex items-center retro-btn text-[12px]">
                            <PlusIcon className="h-4 w-4 mr-1" />
                            New Document
                        </button>
                    </div>
                </div>

                {isLoading ? (
                    <div className='flex h-[60vh] w-full items-center justify-center'>
                        <CircularProgress sx={{ color: '#0516FF' }} size={40} />
                    </div>
                ) : (
                    <div className="w-full background-color overflow-auto max-h-[62vh] border border-black">
                        <table className="w-full table-auto border-collapse">
                            <thead className="table-background-color">
                                <tr className="text-left text-xs font-medium uppercase tracking-wider text-black">
                                    <th className="px-2 py-1 border-b border-black">Document Name</th>
                                    <th className="px-2 py-1 border-b border-black">Uploaded By</th>
                                    <th className="px-2 py-1 border-b border-black">Date Uploaded</th>
                                    <th className="px-2 py-1 border-b border-black">Status</th>
                                    <th className="px-2 py-1 border-b border-black">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-black">
                                {filteredDocuments.length > 0 ? (
                                    filteredDocuments.map((doc, index) => (
                                        <tr key={doc.docId} className="transition-colors">
                                            <td className="px-2 py-1 whitespace-nowrap">
                                                <div className="flex items-center gap-2">
                                                    <AttachFileIcon className="h-4 w-4 text-blue-500" />
                                                    <span className="text-xs font-medium text-black">{doc.name}</span>
                                                </div>
                                            </td>
                                            <td className="px-2 py-1 text-black text-xs">{doc.uploadedBy}</td>
                                            <td className="px-2 py-1 text-black text-xs">{doc.date}</td>
                                            <td className="px-2 py-1 whitespace-nowrap">
                                                <StatusBadge status={doc.verificationStatus} />
                                            </td>
                                            <td className="px-2 py-1">
                                                <FileActions doc={doc} />
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="py-10 text-center text-gray-500 text-sm">
                                            No documents found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
                <ToastContainer />
            </div>
        </>
    );
};

export default Documents;