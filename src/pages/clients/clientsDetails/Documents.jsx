import React, { useState } from 'react';
import {
  AccountCircle as AccountCircleIcon,
  AccessTime as AccessTimeIcon,
  CalendarMonth as CalendarMonthIcon,
  AttachFile as AttachFileIcon,
  Edit as EditIcon,
  Save as SaveIcon,
  Delete as DeleteIcon,
  Download as DownloadIcon,
  Search as SearchIcon,
} from '@mui/icons-material';
import { ToastContainer, toast } from 'react-toastify';
import NewDocumentForm from './popUps/NewDocumentForm';

const FileViewButton = ({ fileName, onFileEdit, onFileDownload }) => (
    <div className="flex items-center justify-between text-sm text-gray-700">
        <div className="flex items-center gap-2">
            <AttachFileIcon fontSize="small" className="text-blue-500" />
            <span>{fileName || 'No file uploaded'}</span>
        </div>
        <div className="flex gap-2">
            <button onClick={onFileEdit} className="p-1 rounded-full hover:bg-blue-100 text-blue-600">
                <EditIcon fontSize="small" />
            </button>
            <button onClick={onFileDownload} className="p-1 rounded-full hover:bg-green-100 text-green-600">
                <DownloadIcon fontSize="small" />
            </button>
        </div>
    </div>
);

const Documents = () => {
    const initialData = [
        {
            id: 1,
            documentType: 'Identity Verification',
            date: '2025-03-01',
            verificationStatus: 'Verified',
            uploadedBy: 'John Doe',
            remarks: "Driver's License, SSN verified.",
            isEditing: false,
        },
        {
            id: 2,
            documentType: 'Certifications Uploaded',
            date: '2025-03-02',
            verificationStatus: 'Pending',
            uploadedBy: 'Jane Smith',
            remarks: 'CPR and First Aid certification uploaded.',
            isEditing: false,
        },
        {
            id: 3,
            documentType: 'Employment Contract',
            date: '2025-03-03',
            verificationStatus: 'Not Verified',
            uploadedBy: 'Michael Johnson',
            remarks: 'Contract not signed yet.',
            isEditing: false,
        },
        {
            id: 4,
            documentType: 'Background Check Report',
            date: '2025-03-04',
            verificationStatus: 'Verified',
            uploadedBy: 'Emily White',
            remarks: 'Background check report verified.',
            isEditing: false,
        },
    ];

    const [data, setData] = useState(initialData);
    const [fileData, setFileData] = useState({
        'Identity Verification': "Driver's License (Uploaded)",
        'Certifications Uploaded': 'CPR Certification (Uploaded)',
        'Employment Contract': 'Signed Contract (Uploaded)',
        'Background Check Report': 'Background Check Report (Uploaded)',
    });
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterKey, setFilterKey] = useState('All');
    const [filterValue, setFilterValue] = useState('All');

    const columns = ['documentType', 'verificationStatus', 'uploadedBy'];

    const getFilterOptions = (key) => {
        const unique = [...new Set(data.map((doc) => doc[key]))];
        return ['All', ...unique];
    };

    const filteredData = data.filter((item) => {
        const matchesFilter =
        filterKey === 'All' || filterValue === 'All'
            ? true
            : item[filterKey] === filterValue;
        const matchesSearch = Object.values(item).some((val) =>
            String(val).toLowerCase().includes(searchTerm.toLowerCase())
        );
        return matchesFilter && matchesSearch;
    });

    const handleFileEdit = (documentType) => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.pdf,.doc,.docx,.jpg,.jpeg,.png';
        input.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFileData((prev) => ({
            ...prev,
            [documentType]: file.name + ' (Uploaded)',
            }));
            toast.success(`${documentType} file updated!`);
        }
        };
        input.click();
    };

    const handleFileDownload = (documentType) => {
        const fileName = fileData[documentType];
        if (fileName && fileName !== 'No file uploaded') {
            const link = document.createElement('a');
            link.href = `/path/to/files/${fileName.replace(' (Uploaded)', '')}`;
            link.download = fileName.replace(' (Uploaded)', '');
            link.click();
        } else {
            toast.error('No file available for download');
        }
    };

    const toggleEdit = (id) => {
        setData((prev) =>
        prev.map((item) =>
            item.id === id ? { ...item, isEditing: !item.isEditing } : item
        )
        );
    };

    const saveRemarks = (id, updatedText) => {
        setData((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, remarks: updatedText, isEditing: false } : item
            )
        );
        toast.success('Remarks saved!');
    };

    const deleteDocument = (id) => {
        setData((prev) => prev.filter((item) => item.id !== id));
        toast.success('Document deleted!');
    };

    const handleNew = () => setIsFormOpen(true);

    const handleSaveDocument = (formData) => {
        const newId = data.length ? Math.max(...data.map((d) => d.id)) + 1 : 1;
        const newDoc = {
            id: newId,
            documentType: formData.documentType,
            date: formData.date,
            verificationStatus: formData.verificationStatus,
            uploadedBy: formData.uploadedBy,
            remarks: formData.remarks,
            isEditing: false,
        };
        setData((prev) => [...prev, newDoc]);
        setFileData((prev) => ({
            ...prev,
            [formData.documentType]: formData.fileName,
        }));
        toast.success('New document added!');
        setIsFormOpen(false);
    };

    return (
        <div className="px-8 py-4">
            <ToastContainer />

            {/* Heading + Filter + Search */}
            <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
                <span>Documents</span>
                <div className="flex items-center border border-gray-200 rounded-full px-3 py-1 shadow-sm">
                    <SearchIcon fontSize="small" className="text-gray-600 mr-2" />
                    <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search by any field" className="text-sm border-none py-1 outline-none w-full"/>
                </div>
            </div>

            {/* Document Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-h-[60vh] shadow p-4 overflow-auto">
                {filteredData.map((doc) => (
                    <div key={doc.id} className="bg-white rounded-xl shadow border border-gray-200 p-5 space-y-4">
                        {/* User Info */}
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-indigo-500 text-white rounded-full flex items-center justify-center">
                                <AccountCircleIcon fontSize="small" />
                            </div>
                            <div>
                                <p className="font-semibold">{doc.documentType}</p>
                                <p className="text-sm text-gray-500">{doc.uploadedBy}</p>
                            </div>
                        </div>

                        {/* Metadata */}
                        <div className="text-sm text-gray-700 space-y-1">
                            <div className="flex gap-2 items-center">
                                <CalendarMonthIcon fontSize="small" className="text-blue-500" />
                                <span>{doc.date}</span>
                            </div>
                            <div className="flex gap-2 items-center">
                                <AccessTimeIcon fontSize="small" className="text-amber-600" />
                                <span>{doc.verificationStatus}</span>
                            </div>
                        </div>

                        {/* File Actions */}
                        <FileViewButton fileName={fileData[doc.documentType]} onFileEdit={() => handleFileEdit(doc.documentType)} onFileDownload={() => handleFileDownload(doc.documentType)}/>

                        {/* Remarks Section */}
                        <div>
                            <label className="block text-sm font-medium mb-1">Remarks:</label>
                            {doc.isEditing ? (
                                <textarea
                                className="w-full p-2 border rounded text-sm focus:ring-blue-500 focus:outline-none"
                                rows={3}
                                value={doc.remarks}
                                onChange={(e) =>
                                    setData((prev) =>
                                    prev.map((item) =>
                                        item.id === doc.id ? { ...item, remarks: e.target.value } : item
                                    )
                                    )
                                }
                                />
                            ) : (
                                <p className="text-gray-700 text-sm rounded p-2 bg-gray-50">{doc.remarks}</p>
                            )}
                        </div>

                        {/* Actions */}
                        <div className="flex justify-end gap-2 pt-2">
                            {doc.isEditing ? (
                                <button
                                onClick={() => saveRemarks(doc.id, doc.remarks)}
                                className="text-green-600 hover:bg-green-100 p-2 rounded-full"
                                title="Save"
                                >
                                <SaveIcon fontSize="small" />
                                </button>
                            ) : (
                                <button onClick={() => toggleEdit(doc.id)} className="text-blue-600 hover:bg-blue-100 p-2 rounded-full" title="Edit">
                                    <EditIcon fontSize="small" />
                                </button>
                            )}
                            <button onClick={() => deleteDocument(doc.id)} className="text-red-600 hover:bg-red-100 p-2 rounded-full" title="Delete">
                                <DeleteIcon fontSize="small" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* New Document Form (modal placeholder) */}
            {isFormOpen && (
                <NewDocumentForm onClose={() => setIsFormOpen(false)} onSave={handleSaveDocument}/>
            )}
        </div>
    );
};

export default Documents;
