import React, { useState, useEffect } from 'react';

const InputField = ({ label, name, value, onChange, type = 'text', required }) => (
    <div className="flex flex-col space-y-1">
        <label htmlFor={name} className="text-sm font-semibold text-gray-800">
            {label} {required && <span className="text-red-500">*</span>}
        </label>
        <input
            type={type}
            id={name}
            name={name}
            value={value || ''}
            onChange={(e) => onChange(name, e.target.value)}
            required={required}
            className="w-full border border-gray-400 px-2 py-1 text-sm focus:outline-none focus:border-black"
        />
    </div>
);

const defaultDoc = () => ({
    fileName: '',
    fileExtension: '',
    fileData: '',
    fileType: '',
    fileSizeInBytes: '',
    tag: '',
    description: '',
});

const Documents = ({ setClientData,setCollectedFormData, documentsData = [], finishedMedications = false }) => {
    const [documents, setDocuments] = useState(() =>
        documentsData.length > 0 ? documentsData : [defaultDoc()]
    );

    setCollectedFormData(prev => ({
        ...prev,
        documents: documents
    }));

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
        setDocuments((prev) => [...prev, defaultDoc()]);
    };

    const handleRemoveDocument = (index) => {
        setDocuments((prev) => prev.filter((_, i) => i !== index));
    };

    const handleDocumentChange = async (index, key, value) => {
        const updated = [...documents];

        if (key === 'file') {
            const file = value;
            if (file) {
                const base64 = await readFileAsBase64(file);
                const extension = file.name.split('.').pop();

                updated[index] = {
                    ...updated[index],
                    fileName: file.name,
                    fileExtension: extension,
                    fileData: base64,
                    fileType: file.type,
                    fileSizeInBytes: file.size.toString(),
                };
            }
        } else {
            updated[index][key] = value;
        }

        setDocuments(updated);
    };

    useEffect(() => {
        if (setClientData) {
            setClientData((prev) => ({
                ...prev,
                documents,
            }));
        }
    }, [documents, finishedMedications]);

    return (
        <section className="space-y-6">
            <h2 className="text-xl font-semibold border-b border-gray-400 pb-1">
                Client Documents
            </h2>

            {documents.map((doc, i) => (
                <div key={i} className="border p-4 relative space-y-3">
                    <h3 className="font-semibold text-gray-800 text-sm">
                        Document {i + 1}
                    </h3>

                    <InputField
                        label="Tag (Document Title)"
                        name={`tag-${i}`}
                        value={doc.tag}
                        onChange={(name, value) => handleDocumentChange(i, 'tag', value)}
                        required
                    />

                    <InputField
                        label="Description"
                        name={`description-${i}`}
                        value={doc.description}
                        onChange={(name, value) => handleDocumentChange(i, 'description', value)}
                        required
                    />

                    <div className="flex flex-col space-y-1">
                        <label className="text-sm font-semibold text-gray-800">
                            Upload File
                        </label>
                        <input
                            type="file"
                            onChange={(e) =>
                                handleDocumentChange(i, 'file', e.target.files[0])
                            }
                            className="text-sm border border-gray-400 p-1 focus:outline-none focus:border-black"
                        />
                    </div>

                    {doc.fileName && (
                        <p className="text-sm text-gray-600 mt-1">
                            Uploaded: {doc.fileName}
                        </p>
                    )}

                    <button
                        type="button"
                        onClick={() => handleRemoveDocument(i)}
                        className="absolute top-2 right-2 text-red-600 text-sm hover:text-red-800"
                    >
                        ✕ Remove
                    </button>
                </div>
            ))}

            <button
                type="button"
                onClick={handleAddDocument}
                className="bg-black text-white px-3 py-1 text-sm">
                + Add Document
            </button>
        </section>
    );
};

export default Documents;
