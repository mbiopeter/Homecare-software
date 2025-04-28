import React, { useEffect, useRef, useState } from 'react';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import MessageIcon from '@mui/icons-material/Message';
import CallIcon from '@mui/icons-material/Call';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import EditIcon from '@mui/icons-material/Edit';
import DownloadIcon from '@mui/icons-material/Download';
import DataTable from '../../../components/Table';
import { ToastContainer, toast } from 'react-toastify';
import NewDocumentForm from './popUps/NewDocumentForm';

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

const TextArea = ({text}) => {
    return(
        <textarea id="message" name="message" rows="2" className="w-full min-w-[200px] p-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700 leading-relaxed transition duration-200 ease-in-out" placeholder="Enter your message...">{text}</textarea>
    )
}

const IconsLayout = () => {
    return (
        <div className="flex justify-center py-2 flex-row gap-[10px]">
            <AccountCircleIcon fontSize="small" className="text-gray-600" />
            <AccessTimeIcon fontSize="small" className="text-gray-600" />
            <CalendarMonthIcon fontSize="small" className="text-gray-600" />
        </div>
    );
};

const ActionLayout = () => {
    return (
        <div className="flex justify-center flex-row gap-[10px]">
            <MessageIcon fontSize="small" className="text-blue-800 cursor-pointer" />
            <CallIcon fontSize="small" className="text-blue-800 cursor-pointer" />
        </div>
    );
};

const Documents = () => {
    const [fileData, setFileData] = useState({
        'Identity Verification': "Driver's License (Uploaded)",
        'Certifications Uploaded': 'CPR Certification (Uploaded)',
        'Employment Contract': 'Signed Contract (Uploaded)',
        'Background Check Report': 'Background Check Report (Uploaded)',
    });
    
    // State to control the visibility of the NewDocumentForm
    const [isFormOpen, setIsFormOpen] = useState(false);

    const columns = [
        { Header: '', accessor: 'icons' },
        { Header: 'Document Type', accessor: 'documentType' },
        { Header: 'Uploaded Date', accessor: 'date' },
        { Header: 'File', accessor: 'file' },
        { Header: 'Verification Status', accessor: 'verificationStatus' },
        { Header: 'Uploaded By', accessor: 'uploadedBy' },
        { Header: 'Remarks', accessor: 'remarks' },
        { Header: 'Action', accessor: 'save' }
    ];

    const rows = [
        { 
            id: 1,
            icons: <IconsLayout />,
            documentType: 'Identity Verification',
            date: '2025-03-01',
            file: <FileViewButton 
                    fileName={fileData['Identity Verification']} 
                    onFileEdit={() => handleFileEdit('Identity Verification')} 
                    onFileDownload={() => handleFileDownload('Identity Verification')} />,
            verificationStatus: 'Verified',
            uploadedBy: 'John Doe',
            remarks: <TextArea text="Driver's License, SSN verified."/>
        },
        { 
            id: 2,
            icons: <IconsLayout />,
            documentType: 'Certifications Uploaded',
            date: '2025-03-02',
            file: <FileViewButton 
                    fileName={fileData['Certifications Uploaded']} 
                    onFileEdit={() => handleFileEdit('Certifications Uploaded')} 
                    onFileDownload={() => handleFileDownload('Certifications Uploaded')} />,
            verificationStatus: 'Pending',
            uploadedBy: 'Jane Smith',
            remarks: <TextArea text='CPR and First Aid certification uploaded.'/>
        },
        { 
            id: 3,
            icons: <IconsLayout />,
            documentType: 'Employment Contract',
            date: '2025-03-03',
            file: <FileViewButton 
                    fileName={fileData['Employment Contract']} 
                    onFileEdit={() => handleFileEdit('Employment Contract')} 
                    onFileDownload={() => handleFileDownload('Employment Contract')} />,
            verificationStatus: 'Not Verified',
            uploadedBy: 'Michael Johnson',
            remarks: <TextArea text='Contract not signed yet.'/>
        },
        { 
            id: 4,
            icons: <IconsLayout />,
            documentType: 'Background Check Report',
            date: '2025-03-04',
            file: <FileViewButton 
                    fileName={fileData['Background Check Report']} 
                    onFileEdit={() => handleFileEdit('Background Check Report')} 
                    onFileDownload={() => handleFileDownload('Background Check Report')} />,
            verificationStatus: 'Verified',
            uploadedBy: 'Emily White',
            remarks: <TextArea text='Background check report verified.'/>
        }
    ];

    const [data, setData] = useState(rows);
    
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
            toast.error('No file available for download');
        }
    };

    const handleOnSave = (id) => {
        toast.success("Item saved successfully!")
    }
    
    const hadleOnDelete = (id) => {
        const updatedData = data.filter(item => item.id !== id);
        setData(updatedData);
        toast.success("Item deleted successfully!")
    }

    // Function to open the NewDocumentForm
    const handleNew = () => {
        setIsFormOpen(true);
    }

    // Function to handle saving new document
    const handleSaveDocument = (formData) => {
        // Create a new document object
        const newDocument = {
            id: data.length + 1,
            icons: <IconsLayout />,
            documentType: formData.documentType,
            date: formData.date,
            file: <FileViewButton 
                    fileName={formData.fileName} 
                    onFileEdit={() => handleFileEdit(formData.documentType)} 
                    onFileDownload={() => handleFileDownload(formData.documentType)} />,
            verificationStatus: formData.verificationStatus,
            uploadedBy: formData.uploadedBy,
            remarks: <TextArea text={formData.remarks}/>
        };

        // Update fileData state
        setFileData(prevData => ({
            ...prevData,
            [formData.documentType]: formData.fileName
        }));

        // Add the new document to the data state
        setData(prevData => [...prevData, newDocument]);
        
        // Show success message
        toast.success("New document added successfully!");
    }

    return (
        <div className={`overflow-auto h-[70vh] mt-5 overflow-y-auto relative mx-[30px] py-[10px] shadow-2xl border-[1px] border-[#ddd] rounded-[10px]`}>
            <ToastContainer />
            <DataTable 
                columns={columns} 
                data={data} 
                pageName={'Documents'} 
                handleNew={handleNew} 
                handleOnSave={handleOnSave} 
                hadleOnDelete={hadleOnDelete}
            />
            
            {/* Render the NewDocumentForm component */}
            <NewDocumentForm 
                isOpen={isFormOpen} 
                onClose={() => setIsFormOpen(false)} 
                onSave={handleSaveDocument}
            />
        </div>
    );
};

export default Documents;