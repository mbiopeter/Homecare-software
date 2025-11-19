import React, { useRef, useState } from 'react';
import { RetroModal } from '../../components/RetroModal';

const initialDocumentsData = [
    { id: 1, name: "W-2 2024.pdf", date: "2025-01-31", url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf" },
    { id: 2, name: "Paystub 2025-09-30.pdf", date: "2025-09-30", url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf" },
    { id: 3, name: "HR Policy.docx", date: "2024-06-01", url: "https://file-examples.com/wp-content/uploads/2017/02/file-sample_100kB.doc" },
];

const DocumentRow = ({ doc, onClick }) => (
    <div className="flex justify-between items-center p-2 border-b  last:border-b-0">
        <button 
            onClick={() => onClick(doc)}
            className="text-gray-700 font-medium hover:text-blue-600 transition duration-150 text-left">
            {doc.name}
        </button>
        <span className="text-sm text-gray-900">{doc.date}</span>
    </div>
);


const DocumentActionContent = ({ document, onClose }) => {

    const handleDownload = () => {
        const link = document.createElement('a');
        link.href = document.url; 
        link.download = document.name;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        console.log(`Downloading: ${document.name} from URL: ${document.url}`);
        onClose();
    };

    const handleSave = () => {
        console.log(`Saving document ${document.name} to records.`);
        alert(`Document "${document.name}" marked as saved to internal records.`);
        onClose();
    };

    return (
        <div className="p-4 text-center space-y-4">
            <h3 className="text-lg font-bold text-gray-800">
                Options for: {document.name}
            </h3>
            <p className="text-sm text-gray-600">
                The file will download to your browser's default download location.
            </p>
            
            <div className="flex justify-center gap-6 mt-6">
                {/* Save Button */}
                <button
                    onClick={handleSave}
                    className="min-w-32 px-4 py-2 text-white bg-green-600 rounded-lg hover:bg-green-700 transition duration-150 shadow-md"
                >
                    Save
                </button>
                
                {/* Download Button */}
                <button
                    onClick={handleDownload}
                    className="min-w-32 px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition duration-150 shadow-md">
                    Download
                </button>
            </div>
        </div>
    );
};


const HrDocuments = () => {
    const [documents, setDocuments] = useState(initialDocumentsData);
    const fileInputRef = useRef(null);
    
    const [isActionModalOpen, setIsActionModalOpen] = useState(false);
    const [selectedDocument, setSelectedDocument] = useState(null);

    const handleDocumentClick = (doc) => {
        setSelectedDocument(doc);
        setIsActionModalOpen(true);
    };

    const closeActionModal = () => {
        setIsActionModalOpen(false);
        if (selectedDocument && selectedDocument.isTemporary) {
            URL.revokeObjectURL(selectedDocument.url);
        }
        setSelectedDocument(null);
    };

    const handleUploadClick = () => {
        fileInputRef.current.click();
    };

    const handleFileChange = (event) => {
        const files = event.target.files;
        
        if (files.length > 0) {
            const uploadedFile = files[0];
            
            const newDocument = {
                id: Date.now(), 
                name: uploadedFile.name,
                date: new Date().toISOString().substring(0, 10),
                url: URL.createObjectURL(uploadedFile), 
                isTemporary: true 
            };

            setDocuments(prev => [newDocument, ...prev]); 
        }

        event.target.value = null; 
    };

    return (
        <>
            <div className="background-color shadow-md m-2 border text-black">
                
                <div className="flex table-background-color justify-between border-b items-center p-2">
                    <h2 className="text-[18px] font-bold text-gray-800">My Documents</h2>
                    <button 
                        onClick={handleUploadClick}
                        className="retro-btn">
                        Upload
                    </button>
                </div>

                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                />

                <div className="space-y-1">
                    {documents.map(doc => (
                        <DocumentRow 
                            key={doc.id}
                            doc={doc}
                            onClick={handleDocumentClick}
                        />
                    ))}
                </div>
            </div>

            {/* Retro Modal for Document Actions (Save/Download) */}
            <RetroModal
                open={isActionModalOpen}
                onClose={closeActionModal}
                title="Document Actions">
                {selectedDocument && (
                    <DocumentActionContent 
                        document={selectedDocument} 
                        onClose={closeActionModal}
                    />
                )}
            </RetroModal>
        </>
    );
}

export default HrDocuments;