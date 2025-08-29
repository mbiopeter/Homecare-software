import React, { useEffect, useState } from 'react';
import {
    AccountCircle as AccountCircleIcon,
    AccessTime as AccessTimeIcon,
    CalendarMonth as CalendarMonthIcon,
    AttachFile as AttachFileIcon,
    Delete as DeleteIcon,
    Download as DownloadIcon,
    Search as SearchIcon,
} from '@mui/icons-material';
import { ToastContainer, toast } from 'react-toastify';
import { DeleteDocumentrApi, UserDocumentsApi } from '../../../api/UserDocumentsApi';
import { useParams } from 'react-router-dom';
import AddDocuments from './popUps/NewDocuments';
import { ToastModal } from '../../../components/ToastModal';
import CircularProgress from '@mui/material/CircularProgress';

const FileViewButton = ({ fileName, docUrl, onDelete,setPopupTitle,setPopupMessage,setShowPopup }) => {
    const onFileDownload = () => {
        if (docUrl) {
            const link = document.createElement('a');
            link.href = docUrl;
            link.download = fileName;
            link.click();

            setPopupTitle('Download!')
            setPopupMessage(`${fileName} downloaded sucessfully`)
            setShowPopup(true);
        } else {
            setPopupTitle('Download!')
            setPopupMessage('No file available for download')
            setShowPopup(true);
        }
    };

    return (
        <div className="flex items-center justify-between text-sm text-gray-700">
            <div className="flex items-center gap-2">
                <AttachFileIcon fontSize="small" className="text-blue-500" />
                <span>{fileName || 'No file uploaded'}</span>
            </div>
            <div className="flex gap-2">
                <button
                    onClick={onFileDownload}
                    className="p-1 rounded-full hover:bg-green-100 text-green-600 transition-colors"
                    title="Download File">
                    <DownloadIcon fontSize="small" />
                </button>
                <button
                    onClick={onDelete}
                    className="p-1 rounded-full hover:bg-red-100 text-red-600 transition-colors"
                    title="Delete Document">
                    <DeleteIcon fontSize="small" />
                </button>
            </div>
        </div>
    );
};

const Documents = () => {
    const { category, clientId, } = useParams();

    const [documents, setDocuments] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [showAddDocuments, setShowAddDocuments] = useState(false);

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
        return matchesSearch;
    });
    const [docLoading, setDocLoading] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const [popupTitle, setPopupTitle] = useState('');
    const [popupMessage, setPopupMessage] = useState('');

    const deleteDocument = async (docId) => {
        try{
            setDocLoading(true);
            const response  = await DeleteDocumentrApi(category, docId );
            if(response){
                setDocuments((prev) => prev.filter((item) => item.docId !== docId));
                setPopupTitle('Delete!')
                setPopupMessage('Document deleted sucessfully')
                setShowPopup(true);
            }
        }catch(error){
            setPopupTitle('Delete!')
            setPopupMessage('Document deleted unsucessfully')
            setShowPopup(true);
        }finally{
            setDocLoading(false);
        }
        
    };

    return (
        <>
            {showPopup &&<ToastModal 
                title={popupTitle}
                message={popupMessage}
                onClose={() => setShowPopup(false)}
            />}
            <div className="p-8 font-sans bg-slate-50 min-h-screen">
                <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
                    <h6 className="text-lg font-bold text-gray-800">Documents</h6>
                    <div className="flex items-center gap-2 border border-gray-200 rounded-full px-2 py-1 shadow-sm bg-white">
                        <SearchIcon className="text-gray-700" fontSize="small" />
                        <input
                            type="text"
                            placeholder="Search documents..."
                            className="text-sm outline-none border-none bg-transparent"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <button
                            onClick={() => setShowAddDocuments(true)}
                            className="ml-2 px-4 py-1 bg-blue-600 text-white rounded-full text-sm font-medium hover:bg-blue-700 transition-colors">
                            + New
                        </button>
                    </div>
                </div>

                {isLoading ? (
                    <div className='flex h-[60vh] w-full items-center justify-center'>
                        <CircularProgress sx={{ color: '#0516FF' }} size={40} />
                    </div>
                ) : filteredDocuments.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-4 max-h-[70vh] overflow-auto">
                        {filteredDocuments.map((doc) => (
                            <div key={doc.docId} className="bg-white rounded-xl shadow border border-gray-200 p-6 space-y-4 transition-transform hover:scale-[1.01] duration-300">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-indigo-500 text-white rounded-full flex items-center justify-center text-lg">
                                        <AccountCircleIcon />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-lg text-gray-800">{doc.name}</p>
                                        <p className="text-sm text-gray-500">{doc.uploadedBy}</p>
                                    </div>
                                </div>

                                <div className="text-sm text-gray-700 space-y-2">
                                    <div className="flex gap-2 items-center">
                                        <CalendarMonthIcon fontSize="small" className="text-blue-500" />
                                        <span>Date: {doc.date}</span>
                                    </div>
                                    <div className="flex gap-2 items-center">
                                        <AccessTimeIcon fontSize="small" className="text-amber-600" />
                                        <span>Status: {doc.verificationStatus}</span>
                                    </div>
                                </div>

                                <FileViewButton 
                                    setPopupTitle={setPopupTitle}
                                    setPopupMessage={setPopupMessage}
                                    setShowPopup={setShowPopup}
                                    fileName={doc.name} 
                                    docUrl={doc.url} 
                                    onDelete={() => deleteDocument(doc.docId)} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 text-center text-gray-500">
                        <svg className="w-16 h-16 text-blue-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 012-2h2a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2z"></path>
                        </svg>
                        <h3 className="text-xl font-semibold mb-2 text-gray-700">No Documents Found</h3>
                        <p className="text-gray-600 mb-4">There are no documents to display for the current client.</p>
                        <button
                            onClick={() => setShowAddDocuments(true)}
                            className="px-6 py-2 bg-blue-600 text-white rounded-full font-medium shadow-lg hover:bg-blue-700 transition-colors">
                            Add New Document
                        </button>
                    </div>
                )}
                
                {showAddDocuments && <AddDocuments showAddDocuments={showAddDocuments} setShowAddDocuments={setShowAddDocuments} />}
                <ToastContainer />
            </div>
        </>
    );
};

export default Documents;