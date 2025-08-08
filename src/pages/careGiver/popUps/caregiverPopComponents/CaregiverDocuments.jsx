import React, { useEffect, useState } from 'react';
import { Delete } from '@mui/icons-material';
import { FormInput } from '../../../clients/components/InputFields';

const CaregiverDocuments = ({ setCaregiverData, documentsData = [], errors = {} }) => {
    const blankDocument = {
        fileName: '',
        fileExtension: '',
        fileData: '',
        fileType: '',
        fileSizeInBytes: '',
        tag: '',
        description: ''
    };

    const [documents, setDocuments] = useState(() => {
        if (!Array.isArray(documentsData) || documentsData.length === 0) {
            return [blankDocument];
        }
        return documentsData.map(doc => ({ ...blankDocument, ...doc }));
    });

    useEffect(() => {
        setCaregiverData(prev => ({
            ...prev,
            caregiverdocuments: documents
        }));
    }, [documents]);

    const readFileAsBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
                const base64 = reader.result.split(',')[1];
                resolve(base64);
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    };

    const handleAddDocument = () => {
        setDocuments(prev => [...prev, { ...blankDocument }]);
    };

    const handleRemoveDocument = (index) => {
        setDocuments(prev => prev.filter((_, i) => i !== index));
    };

    const handleDocumentChange = async (index, key, value) => {
        const updatedDocs = [...documents];

        if (key === 'file') {
            const file = value;
            if (!file) return;

            const base64 = await readFileAsBase64(file);
            const extension = file.name.split('.').pop();

            updatedDocs[index] = {
                ...updatedDocs[index],
                fileName: file.name,
                fileExtension: extension,
                fileData: base64,
                fileType: file.type,
                fileSizeInBytes: file.size.toString()
            };
        } else {
            updatedDocs[index][key] = value;
        }

        setDocuments(updatedDocs);
    };

    return (
        <div className="flex flex-col gap-5">
            {documents.map((doc, i) => (
                <fieldset
                    key={i}
                    className="border flex flex-col gap-2 border-gray-300 p-4 rounded relative"
                >
                    <legend className="text-sm font-semibold text-gray-700 px-1">
                        Document {i + 1}
                    </legend>

                    <FormInput
                        label="Tag (Document Title)"
                        name={`tag-${i}`}
                        value={doc.tag}
                        onChange={(e) => handleDocumentChange(i, 'tag', e.target.value)}
                        required
                        error={errors?.[i]?.tag}
                    />

                    <FormInput
                        label="Description"
                        name={`description-${i}`}
                        value={doc.description}
                        onChange={(e) => handleDocumentChange(i, 'description', e.target.value)}
                        required
                        error={errors?.[i]?.description}
                    />

                    <input
                        type="file"
                        onChange={(e) =>
                            handleDocumentChange(i, 'file', e.target.files?.[0])
                        }
                        className="mt-2"
                    />

                    {errors?.[i]?.file && (
                        <span className="text-sm text-red-600">{errors[i].file}</span>
                    )}

                    {doc.fileName && (
                        <p className="text-sm mt-1 text-gray-600">{doc.fileName}</p>
                    )}

                    <button
                        type="button"
                        onClick={() => handleRemoveDocument(i)}
                        className="text-red-500 text-sm absolute top-2 right-2"
                    >
                        <Delete />
                    </button>
                </fieldset>
            ))}

            <button
                type="button"
                onClick={handleAddDocument}
                className="self-start px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
            >
                + Add Document
            </button>
        </div>
    );
};

export default CaregiverDocuments;
