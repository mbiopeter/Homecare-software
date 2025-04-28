// Documents.jsx
import React, { useState } from 'react';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import EditIcon from '@mui/icons-material/Edit';
import DownloadIcon from '@mui/icons-material/Download';
import DataTable from '../../../components/Table';
import { ToastContainer, toast } from 'react-toastify';
import NewAttachmentPopup from './popUps/NewAttachmentPopup';

const FileViewButton = ({ fileName, onFileEdit, onFileDownload }) => {
    return (
        <div className="flex items-center justify-between space-x-2">
            <div className='flex flex-row items-center gap-[10px]'>
                <AttachFileIcon fontSize="small" className="mr-2" />
                <span>{fileName ? fileName : 'No file uploaded'}</span>
            </div>
            <div className='flex flex-row items-center gap-[10px] pr-[10px]'>
                <button
                    onClick={onFileEdit}
                    className="bg-blue-500 text-white py-1 px-2 rounded-md hover:bg-blue-700">
                    <EditIcon fontSize="small" />
                </button>
                <button
                    onClick={onFileDownload}
                    className="bg-green-500 text-white py-1 px-2 rounded-md hover:bg-green-700">
                    <DownloadIcon fontSize="small" />
                </button>
            </div>
        </div>
    );
};

const IconsLayout = () => {
    return (
        <div className="flex justify-center py-2 flex-row gap-[10px]">
            <AccountCircleIcon fontSize="small" className="text-gray-600" />
            <AccessTimeIcon fontSize="small" className="text-gray-600" />
            <CalendarMonthIcon fontSize="small" className="text-gray-600" />
        </div>
    );
};

const Documents = () => {
    const [fileData, setFileData] = useState({
        'Patient Medical Forms': 'Medical Form 1 (Uploaded)',
        'Photos Uploaded': 'X-Ray Image (Uploaded)',
        'Signed Consent Forms': 'Consent Form (Uploaded)',
    });

    const [dates] = useState({
        'Patient Medical Forms': '2025-03-01',
        'Photos Uploaded': '2025-03-02',
        'Signed Consent Forms': '2025-03-03',
    });

    const [showPopup, setShowPopup] = useState(false);

    // Function to handle file replacement (edit)
    const handleFileEdit = (documentType) => {
        const fileInput = document.createElement("input");
        fileInput.type = "file";
        fileInput.accept = ".pdf, .doc, .docx, .jpg, .jpeg, .png"; 

        fileInput.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                setFileData((prevData) => ({
                    ...prevData,
                    [documentType]: file.name + ' (Uploaded)', 
                }));
            }
        };
        fileInput.click(); 
    };

    // Function to download documents
    const handleFileDownload = (documentType) => {
        const fileName = fileData[documentType];
        if (fileName && fileName !== 'No file uploaded') {
            // Simulate download link
            const fileUrl = `/path/to/your/files/${fileName.replace(' (Uploaded)', '')}`;
            const link = document.createElement('a');
            link.href = fileUrl;
            link.download = fileName.replace(' (Uploaded)', '');
            link.click();
        } else {
            alert('No file available for download');
        }
    };

    const columns = [
        { Header: 'Icons', accessor: 'icons' },
        { Header: 'Name', accessor: 'name' },
        { Header: 'PATIENT DOCUMENTS', accessor: 'patientDocuments' },
        { Header: 'PHOTOS UPLOADED', accessor: 'photosUploaded' },
        { Header: 'SIGNED CONSENT FORMS', accessor: 'signedConsentForms' },
        { Header: 'Date', accessor: 'date' },
        { Header: '', accessor: 'save' }
    ];

    const rows = [
        { 
            id:1,
            icons: <IconsLayout />,
            name: "John Doe",
            patientDocuments: <FileViewButton 
                                fileName={fileData['Patient Medical Forms']} 
                                onFileEdit={() => handleFileEdit('Patient Medical Forms')} 
                                onFileDownload={() => handleFileDownload('Patient Medical Forms')} />,
            photosUploaded: <FileViewButton 
                                fileName={fileData['Photos Uploaded']} 
                                onFileEdit={() => handleFileEdit('Photos Uploaded')} 
                                onFileDownload={() => handleFileDownload('Photos Uploaded')} />,
            signedConsentForms: <FileViewButton 
                                    fileName={fileData['Signed Consent Forms']} 
                                    onFileEdit={() => handleFileEdit('Signed Consent Forms')} 
                                    onFileDownload={() => handleFileDownload('Signed Consent Forms')} />,
            date: dates['Patient Medical Forms'],
        },
        { 
            id:2,
            icons: <IconsLayout />,
            name: "Jane Smith",
            patientDocuments: <FileViewButton 
                                fileName={fileData['Patient Medical Forms']} 
                                onFileEdit={() => handleFileEdit('Patient Medical Forms')} 
                                onFileDownload={() => handleFileDownload('Patient Medical Forms')} />,
            photosUploaded: <FileViewButton 
                                fileName={fileData['Photos Uploaded']} 
                                onFileEdit={() => handleFileEdit('Photos Uploaded')} 
                                onFileDownload={() => handleFileDownload('Photos Uploaded')} />,
            signedConsentForms: <FileViewButton 
                                    fileName={fileData['Signed Consent Forms']} 
                                    onFileEdit={() => handleFileEdit('Signed Consent Forms')} 
                                    onFileDownload={() => handleFileDownload('Signed Consent Forms')} />,
            date: dates['Photos Uploaded'],
        },
        { 
            id:3,
            icons: <IconsLayout />,
            name: "Michael Johnson",
            patientDocuments: <FileViewButton 
                                fileName={fileData['Patient Medical Forms']} 
                                onFileEdit={() => handleFileEdit('Patient Medical Forms')} 
                                onFileDownload={() => handleFileDownload('Patient Medical Forms')} />,
            photosUploaded: <FileViewButton 
                                fileName={fileData['Photos Uploaded']} 
                                onFileEdit={() => handleFileEdit('Photos Uploaded')} 
                                onFileDownload={() => handleFileDownload('Photos Uploaded')} />,
            signedConsentForms: <FileViewButton 
                                    fileName={fileData['Signed Consent Forms']} 
                                    onFileEdit={() => handleFileEdit('Signed Consent Forms')} 
                                    onFileDownload={() => handleFileDownload('Signed Consent Forms')} />,
            date: dates['Signed Consent Forms'],
        }
    ];

    const [data, setData] = useState(rows);

    const handleOnSave = (id) => {
        toast.success("Item saved successfully!")
    } 
    
    const hadleOnDelete = (id) => {
        const updatedData = data.filter(item => item.id !== id);
        setData(updatedData);
        toast.success("Item deleted successfully!")
    } 

    const handleNew = () => {
        setShowPopup(true);
    }

    const handleClosePopup = () => {
        setShowPopup(false);
    }

    const handleAddAttachment = (formData) => {
        // Create new row with the form data from popup
        const newRow = {
            id: data.length + 1,
            icons: <IconsLayout />,
            name: formData.name,
            patientDocuments: <FileViewButton 
                                fileName={formData.patientDocuments ? formData.patientDocuments.name + ' (Uploaded)' : 'No file uploaded'} 
                                onFileEdit={() => handleFileEdit('Patient Medical Forms')} 
                                onFileDownload={() => handleFileDownload('Patient Medical Forms')} />,
            photosUploaded: <FileViewButton 
                                fileName={formData.photosUploaded ? formData.photosUploaded.name + ' (Uploaded)' : 'No file uploaded'} 
                                onFileEdit={() => handleFileEdit('Photos Uploaded')} 
                                onFileDownload={() => handleFileDownload('Photos Uploaded')} />,
            signedConsentForms: <FileViewButton 
                                    fileName={formData.consentForms ? formData.consentForms.name + ' (Uploaded)' : 'No file uploaded'} 
                                        onFileEdit={() => handleFileEdit('Signed Consent Forms')} 
                                    onFileDownload={() => handleFileDownload('Signed Consent Forms')} />,
            date: formData.date,
        };
        
        // Add the new row to the data
        setData([...data, newRow]);
        
        // Show success message
        toast.success("New attachment added successfully!");
    }

    return (
        <div className={`overflow-auto h-[70vh] mt-5 overflow-y-auto relative mx-[30px] py-[10px] shadow-2xl border-[1px] border-[#ddd] rounded-[10px]`}>
            <ToastContainer />
            <DataTable columns={columns} data={data} pageName={'Attachments'} handleNew={handleNew} handleOnSave={handleOnSave} hadleOnDelete={hadleOnDelete}/>

            {/* Modified popup display to match NewClientCardPop */}
            {showPopup && (
                <div className="fixed inset-0 flex items-center justify-center z-[9999]">
                    <div className="fixed inset-0 bg-transparent backdrop-blur-xsm backdrop-brightness-30" onClick={handleClosePopup}></div>
                    <div className="relative bg-white rounded-lg shadow-lg w-[500px] max-h-[90vh] overflow-y-auto z-[10000]">
                        <NewAttachmentPopup 
                            show={showPopup} 
                            onClose={handleClosePopup} 
                            onAdd={handleAddAttachment} 
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default Documents;