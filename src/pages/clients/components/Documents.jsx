import React, { useEffect, useState } from 'react';
import { FormInput } from './InputFields';
import { Delete } from '@mui/icons-material';

const Documents = ({setClientData,finishedMedications}) => {
    const [documents, setDocuments] = useState([{ title: '', file: null }]);

    const handleAddDocument = () => {
        setDocuments(prev => [...prev, { title: '', file: null }]);
    };

    const handleRemoveDocument = (i) => {
        setDocuments(prev => prev.filter((_, index) => index !== i));
    };

    const handleDocumentChange = (i, key, value) => {
        const updatedDocs = [...documents];
        updatedDocs[i][key] = value;
        setDocuments(updatedDocs);
    };

    useEffect(() => {
        setClientData((prev) => ({
            ...prev,
            documents: documents
        }));
    }, [finishedMedications, documents]);

    return (
        <div className="flex flex-col gap-5">
            {documents.map((doc, i) => (
                <fieldset key={i} className="border border-gray-300 p-4 rounded relative">
                    <legend className="text-sm font-semibold text-gray-700 px-1">Document {i+1}</legend>
                    <FormInput
                        label="Document Title"
                        name={`documentTitle-${i}`}
                        value={doc.title}
                        onChange={e => handleDocumentChange(i, 'title', e.target.value)}
                        required/>
                    <input
                        type="file"
                        onChange={e => handleDocumentChange(i, 'file', e.target.files[0])}
                        className="mt-2"/>
                    {doc.file && (
                        <p className="text-sm mt-1 text-gray-600">{doc.file.name}</p>
                    )}
                    <button
                        onClick={() => handleRemoveDocument(i)}
                        className="text-red-500 text-sm absolute top-2 right-2">
                        <Delete />
                    </button>
                </fieldset>
            ))}
            <button
                onClick={handleAddDocument}
                className="self-start px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200">
                + Add Document
            </button>
        </div>
    );
};

export default Documents;
