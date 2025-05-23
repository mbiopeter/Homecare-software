import UploadIcon from '@mui/icons-material/Upload';
import CloseIcon from '@mui/icons-material/Close';
import { useState } from 'react';

const MAX_FILE_SIZE_MB = 5;

const FileUpload = ({ label, id, file, setFile }) => {
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const uploadedFile = e.target.files[0];
        if (uploadedFile && uploadedFile.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
            setError(`File size must be less than ${MAX_FILE_SIZE_MB}MB.`);
            setFile(null);
        } else {
            setError("");
            setFile(uploadedFile);
        }
    };

    const removeFile = () => {
        setFile(null);
        setError("");
        document.getElementById(id).value = "";
    };

    return (
        <div className="flex flex-col gap-2">
            <span className="text-[14px] text-gray-700 font-normal">{label}</span>
            <input
                type="file"
                className="hidden"
                id={id}
                accept=".doc,.docx,.pdf,.png,.jpg,.jpeg"
                onChange={handleChange}/>
            <label
                htmlFor={id}
                className="w-full flex flex-row items-center gap-4 px-4 py-2 cursor-pointer rounded-md border-2 border-dotted border-blue-400">
                    <UploadIcon className="text-gray-700" fontSize="large" />
                    <div className="flex flex-col">
                        <span className="text-[16px] text-gray-700 font-bold">Upload File</span>
                        <span className="text-[12px] text-gray-700 font-normal">Select Here To Upload</span>
                    </div>
            </label>
            {file && (
                <div className="flex items-center justify-between p-2 border border-gray-200 rounded-md bg-gray-100">
                    <span className="text-sm text-gray-800">{file.name}</span>
                    <button onClick={removeFile} className="text-red-600 hover:text-red-800">
                        <CloseIcon fontSize="small" />
                    </button>
                </div>
            )}
            {error && <span className="text-red-600 text-sm">{error}</span>}
        </div>
    );
};

const MultiFileUpload = ({ label, files, setFiles, id }) => {
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const newFiles = Array.from(e.target.files);
        const validFiles = newFiles.filter(f => f.size <= MAX_FILE_SIZE_MB * 1024 * 1024);
        const tooLarge = newFiles.find(f => f.size > MAX_FILE_SIZE_MB * 1024 * 1024);
        if (tooLarge) {
            setError(`One or more files exceed ${MAX_FILE_SIZE_MB}MB limit.`);
        } else {
            setError("");
        }
        setFiles([...files, ...validFiles]);
        e.target.value = "";
    };

    const removeFile = (index) => {
        const updated = [...files];
        updated.splice(index, 1);
        setFiles(updated);
    };

    return (
        <div className="flex flex-col gap-2">
            <span className="text-[14px] text-gray-700 font-normal">{label}</span>
            <input
                type="file"
                id={id}
                className="hidden"
                accept=".doc,.docx,.pdf,.png,.jpg,.jpeg"
                multiple
                onChange={handleChange}/>
            <label
                htmlFor={id}
                className="w-full flex flex-row items-center gap-4 px-4 py-2 cursor-pointer rounded-md border-2 border-dotted border-blue-400">
                <UploadIcon className="text-gray-700" fontSize="large" />
                <div className="flex flex-col">
                    <span className="text-[16px] text-gray-700 font-bold">Upload Documents</span>
                    <span className="text-[12px] text-gray-700 font-normal">Select Here To Upload</span>
                </div>
            </label>
            {files.length > 0 && files.map((file, index) => (
                <div
                    key={index}
                    className="flex items-center justify-between p-2 border border-gray-200 rounded-md bg-gray-100">
                    <span className="text-sm text-gray-800">{file.name}</span>
                    <button onClick={() => removeFile(index)} className="text-red-600 hover:text-red-800">
                        <CloseIcon fontSize="small" />
                    </button>
                </div>
            ))}
            {error && <span className="text-red-600 text-sm">{error}</span>}
        </div>
    );
};

export const PersonalInformation = () => {
    const [form, setForm] = useState({
        firstName: "",
        middleName: "",
        lastName: "",
        nickName: "",
        gender: "",
        dateOfBirth: "",
        race: "",
        nationality: "",
        occupation: "",
        maritalStatus: "",
        phone: "",
        email: "",
        street: "",
        city: "",
        state: "",
        zip: "",
        country: "",
    });

    const [cv, setCV] = useState(null);
    const [coverLetter, setCoverLetter] = useState(null);
/*     const [idDocument, setIdDocument] = useState(null); */

    const handleInputChange = (key, value) => {
        setForm((prev) => ({ ...prev, [key]: value }));
    };

    const inputFields = [
        'firstName', 'middleName', 'lastName', 'nickName',
        'gender', 'dateOfBirth', 'race', 'nationality',
        'occupation', 'maritalStatus', 'phone', 'email'
    ];

    const addressFields = ['street', 'city', 'state', 'zip', 'country'];

    return (
        <div className="w-full h-auto flex flex-col gap-8">

            {/* File Uploads */}
            <fieldset className="flex flex-col gap-6 border border-gray-300 rounded-lg p-4">
                <legend className="text-[14px] px-2 text-gray-700 font-normal">File Uploads</legend>
                <FileUpload label="Upload Cover Letter" id="cover-letter-upload" file={coverLetter} setFile={setCoverLetter} />
                <FileUpload label="Upload CV / Resume" id="cv-upload" file={cv} setFile={setCV} />
                {/* <FileUpload label="Upload ID (Passport, License)" id="id-upload" file={idDocument} setFile={setIdDocument} /> */}
                <span className="text-[14px] text-center text-gray-700">Max 1 file per upload (5.00 MB size limit per file)</span>
            </fieldset>

            {/* Personal Details */}
            <fieldset className="grid grid-cols-4 gap-4 border border-gray-300 rounded-lg p-4">
                <legend className="text-[14px] px-2 text-gray-700 font-normal">Biographical Information</legend>
                {inputFields.map((field, index) => (
                    <div key={index} className="flex flex-col gap-1">
                        <label htmlFor={field} className="capitalize text-[14px] text-gray-700 font-normal">{field}</label>
                        {['gender', 'race', 'maritalStatus'].includes(field) ? (
                            <select
                                id={field}
                                value={form[field]}
                                onChange={(e) => handleInputChange(field, e.target.value)}
                                className="p-2 border outline-blue-500 border-gray-300 rounded-md text-sm text-gray-700">
                                <option value="">Select</option>
                                {field === 'gender' && ['Male', 'Female', 'Other'].map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                {field === 'race' && ['African', 'Asian', 'Caucasian', 'Latino', 'Other'].map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                {field === 'maritalStatus' && ['Single', 'Married', 'Divorced', 'Widowed'].map(opt => <option key={opt} value={opt}>{opt}</option>)}
                            </select>
                        ) : (
                            <input
                                id={field}
                                type={field === 'dateOfBirth' ? 'date' : 'text'}
                                value={form[field]}
                                onChange={(e) => handleInputChange(field, e.target.value)}
                                className="p-2 border outline-blue-500 border-gray-300 rounded-md text-sm text-gray-700"/>
                        )}
                    </div>
                ))}
            </fieldset>

            {/* Contact Info */}
            <fieldset className="grid grid-cols-4 gap-4 border border-gray-300 rounded-lg p-4">
                <legend className="text-[14px] px-2 text-gray-700 font-normal">Contact Information</legend>
                {addressFields.map((field, index) => (
                    <div key={index} className="flex flex-col gap-1">
                        <label htmlFor={field} className="capitalize text-[14px] text-gray-700 font-normal">{field}</label>
                        <input
                            id={field}
                            type="text"
                            value={form[field]}
                            onChange={(e) => handleInputChange(field, e.target.value)}
                            className="p-2 border border-gray-300 outline-blue-500 rounded-md text-sm text-gray-700"/>
                    </div>
                ))}
            </fieldset>
        </div>
    );
};

export const Education = () => {
    const [educations, setEducations] = useState([
        {
            schoolName: "",
            degree: "",
            fieldOfStudy: "",
            educationLevel: "",
            startDate: "",
            endDate: "",
            grade: "",
            documents: []
        }
    ]);

    const handleChange = (index, key, value) => {
        const updated = [...educations];
        updated[index][key] = value;
        setEducations(updated);
    };

    const handleDocumentChange = (index, docs) => {
        const updated = [...educations];
        updated[index].documents = docs;
        setEducations(updated);
    };

    const addEducation = () => {
        setEducations([...educations, {
            schoolName: "",
            degree: "",
            fieldOfStudy: "",
            educationLevel: "",
            startDate: "",
            endDate: "",
            grade: "",
            documents: []
        }]);
    };

    const removeEducation = (index) => {
        if (educations.length > 1) {
            const updated = educations.filter((_, i) => i !== index);
            setEducations(updated);
        }
    };

    return (
        <div className="w-full h-auto flex flex-col gap-8">
            <fieldset className="flex flex-col gap-6 border border-gray-300 rounded-lg p-4">
                <legend className="text-[14px] px-2 text-gray-700 font-normal">Education History</legend>

                {educations.map((edu, index) => (
                    <div key={index} className="grid grid-cols-4 gap-4 border p-4 rounded-md border-gray-200 relative col-span-4">
                        <button
                            onClick={() => removeEducation(index)}
                            className="absolute top-1 right-1 text-red-500 hover:text-red-700 text-sm">
                            <CloseIcon fontSize="small" />
                        </button>

                        {[
                            { key: "schoolName", label: "School / University" },
                            { key: "degree", label: "Degree" },
                            { key: "fieldOfStudy", label: "Field of Study" },
                            { key: "educationLevel", label: "Education Level" },
                            { key: "startDate", label: "Start Date", type: "date" },
                            { key: "endDate", label: "End Date", type: "date" },
                            { key: "grade", label: "Grade / GPA" }
                        ].map(({ key, label, type = "text" }) => (
                            <div key={key} className="flex flex-col gap-1 col-span-1">
                                <label className="text-[14px] text-gray-700 font-normal">{label}</label>
                                {key === "educationLevel" ? (
                                    <select
                                        value={edu[key]}
                                        onChange={(e) => handleChange(index, key, e.target.value)}
                                        className="p-2 border outline-blue-500 border-gray-300 rounded-md text-sm text-gray-700">
                                        <option value="">Select</option>
                                        <option value="High School">High School</option>
                                        <option value="Diploma">Diploma</option>
                                        <option value="Associate">Associate</option>
                                        <option value="Bachelor's">Bachelor's</option>
                                        <option value="Master's">Master's</option>
                                        <option value="Doctorate">Doctorate</option>
                                        <option value="Other">Other</option>
                                    </select>
                                ) : (
                                    <input
                                        type={type}
                                        value={edu[key]}
                                        onChange={(e) => handleChange(index, key, e.target.value)}
                                        className="p-2 border outline-blue-500 border-gray-300 rounded-md text-sm text-gray-700"/>
                                )}
                            </div>
                        ))}

                        <div className="col-span-4 mt-4">
                            <MultiFileUpload
                                id={`edu-documents-${index}`}
                                label="Education Documents"
                                files={edu.documents}
                                setFiles={(files) => handleDocumentChange(index, files)}
                            />
                        </div>
                    </div>
                ))}

                <button onClick={addEducation} className="px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 w-fit">
                    Add Another Education
                </button>
            </fieldset>
        </div>
    );
};

export const Employment = () => {
    const [employments, setEmployments] = useState([
        {
            company: "",
            jobTitle: "",
            employmentType: "",
            startDate: "",
            endDate: "",
            responsibilities: "",
            documents: []
        }
    ]);

    const handleChange = (index, key, value) => {
        const updated = [...employments];
        updated[index][key] = value;
        setEmployments(updated);
    };

    const handleDocumentsChange = (index, docs) => {
        const updated = [...employments];
        updated[index].documents = docs;
        setEmployments(updated);
    };

    const addEmployment = () => {
        setEmployments([
            ...employments,
            {
                company: "",
                jobTitle: "",
                employmentType: "",
                startDate: "",
                endDate: "",
                responsibilities: "",
                documents: []
            }
        ]);
    };

    const removeEmployment = (index) => {
        if (employments.length > 1) {
            const updated = employments.filter((_, i) => i !== index);
            setEmployments(updated);
        }
    };

    return (
        <div className="w-full h-auto flex flex-col gap-8">
            <fieldset className="flex flex-col gap-6 border border-gray-300 rounded-lg p-4">
                <legend className="text-[14px] px-2 text-gray-700 font-normal">Employment History</legend>

                {employments.map((emp, index) => (
                    <div key={index} className="grid grid-cols-4 gap-4 border p-4 rounded-md border-gray-200 relative col-span-4">
                        <button
                            onClick={() => removeEmployment(index)}
                            className="absolute top-1 right-1 text-red-500 hover:text-red-700 text-sm">
                            <CloseIcon fontSize="small" />
                        </button>

                        {[
                            { key: "company", label: "Company Name" },
                            { key: "jobTitle", label: "Job Title" },
                            { key: "employmentType", label: "Employment Type" },
                            { key: "startDate", label: "Start Date", type: "date" },
                            { key: "endDate", label: "End Date", type: "date" }
                        ].map(({ key, label, type = "text" }) => (
                            <div key={key} className="flex flex-col gap-1 col-span-1">
                                <label className="text-[14px] text-gray-700 font-normal">{label}</label>
                                {key === "employmentType" ? (
                                    <select
                                        value={emp[key]}
                                        onChange={(e) => handleChange(index, key, e.target.value)}
                                        className="p-2 border outline-blue-500 border-gray-300 rounded-md text-sm text-gray-700">
                                        <option value="">Select</option>
                                        <option value="Full-Time">Full-Time</option>
                                        <option value="Part-Time">Part-Time</option>
                                        <option value="Contract">Contract</option>
                                        <option value="Internship">Internship</option>
                                        <option value="Freelance">Freelance</option>
                                    </select>
                                ) : (
                                    <input
                                        type={type}
                                        value={emp[key]}
                                        onChange={(e) => handleChange(index, key, e.target.value)}
                                        className="p-2 border outline-blue-500 border-gray-300 rounded-md text-sm text-gray-700"/>
                                )}
                            </div>
                        ))}

                        <div className="col-span-4 flex flex-col gap-1 mt-2">
                            <label className="text-[14px] text-gray-700 font-normal">Responsibilities</label>
                            <textarea
                                value={emp.responsibilities}
                                onChange={(e) => handleChange(index, "responsibilities", e.target.value)}
                                rows={4}
                                className="p-2 border outline-blue-500 border-gray-300 rounded-md text-sm text-gray-700"
                                placeholder="Describe your duties, projects, or accomplishments..."/>
                        </div>

                        <div className="col-span-4 mt-4">
                            <MultiFileUpload
                                id={`emp-docs-${index}`}
                                label="Supporting Documents (Experience Letters, Contracts, etc.)"
                                files={emp.documents}
                                setFiles={(files) => handleDocumentsChange(index, files)}/>
                        </div>
                    </div>
                ))}

                <button onClick={addEmployment} className="px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 w-fit">
                    Add Another Employment
                </button>
            </fieldset>
        </div>
    );
};

export const ProfessionalReferences = () => {
    const [references, setReferences] = useState([
        {
            name: "",
            relationship: "",
            company: "",
            phone: "",
            email: ""
        }
    ]);

    const handleChange = (index, key, value) => {
        const updated = [...references];
        updated[index][key] = value;
        setReferences(updated);
    };

    const addReference = () => {
        setReferences([
            ...references,
            {
                name: "",
                relationship: "",
                company: "",
                phone: "",
                email: ""
            }
        ]);
    };

    const removeReference = (index) => {
        if (references.length > 1) {
            const updated = references.filter((_, i) => i !== index);
            setReferences(updated);
        }
    };

    return (
        <div className="w-full h-auto flex flex-col gap-8">
            <fieldset className="flex flex-col gap-6 border border-gray-300 rounded-lg p-4">
                <legend className="text-[14px] px-2 text-gray-700 font-normal">Professional References</legend>

                {references.map((ref, index) => (
                    <div key={index} className="grid grid-cols-4 gap-4 border p-4 rounded-md border-gray-200 relative col-span-4">
                        <button
                            onClick={() => removeReference(index)}
                            className="absolute top-1 right-1 text-red-500 hover:text-red-700 text-sm">
                            <CloseIcon fontSize="small" />
                        </button>

                        {[
                            { key: "name", label: "Full Name" },
                            { key: "relationship", label: "Relationship" },
                            { key: "company", label: "Company" },
                            { key: "phone", label: "Phone Number" },
                            { key: "email", label: "Email Address" }
                        ].map(({ key, label }) => (
                            <div key={key} className="flex flex-col gap-1 col-span-1">
                                <label className="text-[14px] text-gray-700 font-normal">{label}</label>
                                <input
                                    type={key === "email" ? "email" : "text"}
                                    value={ref[key]}
                                    onChange={(e) => handleChange(index, key, e.target.value)}
                                    className="p-2 border outline-blue-500 border-gray-300 rounded-md text-sm text-gray-700"
                                    placeholder={label}
                                />
                            </div>
                        ))}
                    </div>
                ))}

                <button
                    onClick={addReference}
                    className="px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 w-fit">
                    + Add Another Reference
                </button>
            </fieldset>
        </div>
    );
};

export const Questions = () => {
    const [questions, setQuestions] = useState([
        {
            question: "Why do you want to work as a caregiver?",
            answer: "",
            isCustom: false
        },
        {
            question: "Do you have any prior experience in home care or caregiving?",
            answer: "",
            isCustom: false
        },
        {
            question: "How do you handle difficult patients or stressful situations?",
            answer: "",
            isCustom: false
        },
        {
            question: "Are you comfortable with personal care tasks such as bathing and toileting?",
            answer: "",
            isCustom: false
        },
        {
            question: "What would you do in case of an emergency while on duty?",
            answer: "",
            isCustom: false
        },
        {
            question: "Are you available to work nights, weekends, or holidays?",
            answer: "",
            isCustom: false
        },
        {
            question: "Are you willing to travel between clients’ homes?",
            answer: "",
            isCustom: false
        },
        {
            question: "Do you have experience working with clients with dementia or Alzheimer’s?",
            answer: "",
            isCustom: false
        },
        {
            question: "Are you familiar with using medical equipment (e.g., Hoyer lift, oxygen tank)?",
            answer: "",
            isCustom: false
        },
        {
            question: "Do you speak any additional languages that may assist in caregiving?",
            answer: "",
            isCustom: false
        },
        {
            question: "Have you completed CPR or First Aid training?",
            answer: "",
            isCustom: false
        }
    ]);

    const handleAnswerChange = (index, value) => {
        const updated = [...questions];
        updated[index].answer = value;
        setQuestions(updated);
    };

    const handleCustomQuestionChange = (index, value) => {
        const updated = [...questions];
        updated[index].question = value;
        setQuestions(updated);
    };

    const addQuestion = () => {
        setQuestions([
            ...questions,
            { question: "", answer: "", isCustom: true }
        ]);
    };

    const removeQuestion = (index) => {
        if (questions[index].isCustom) {
            const updated = questions.filter((_, i) => i !== index);
            setQuestions(updated);
        }
    };

    return (
        <div className="w-full h-auto flex flex-col gap-8">
            <fieldset className="flex flex-col gap-6 border border-gray-300 rounded-lg p-4">
                <legend className="text-[14px] px-2 text-gray-700 font-normal">General Questions</legend>

                {questions.map((q, index) => (
                    <div key={index} className="flex flex-col gap-2 relative border p-4 rounded-md border-gray-200">
                        {q.isCustom && (
                            <button
                                onClick={() => removeQuestion(index)}
                                className="absolute top-1 right-0 text-red-500 hover:text-red-700">
                                <CloseIcon fontSize="small" />
                            </button>
                        )}

                        {q.isCustom ? (
                            <input
                                type="text"
                                value={q.question}
                                onChange={(e) => handleCustomQuestionChange(index, e.target.value)}
                                className="p-2 border outline-blue-500 border-gray-300 rounded-md text-sm text-gray-700"
                                placeholder={`Custom Question #${index + 1}`}/>
                        ) : (
                            <label className="text-[14px] text-gray-700 font-normal">{q.question}</label>
                        )}

                        <textarea
                            rows={3}
                            value={q.answer}
                            onChange={(e) => handleAnswerChange(index, e.target.value)}
                            className="p-2 border outline-blue-500 border-gray-300 rounded-md text-sm text-gray-700"
                            placeholder="Type your answer here..."/>
                    </div>
                ))}

                <button
                    onClick={addQuestion}
                    className="px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 w-fit">
                    Create Custom Question
                </button>
            </fieldset>
        </div>
    );
};

export const TaxCreditQuestionnare = () => {
    const [form, setForm] = useState({
        receivedFoodStamps: "",
        unemployed6Months: "",
        veteran: "",
        disabledVeteran: "",
        exFelon: "",
        summerYouth: "",
        SSIRecipient: "",
        vocationalRehab: "",
        designatedCommunityResident: "",
        longTermFamilyAssistance: "",
        nativeAmerican: "",
    });

    const handleChange = (key, value) => {
        setForm((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const questions = [
        {
            key: "receivedFoodStamps",
            label: "Have you received SNAP (food stamps) in the last 6 months?",
        },
        {
            key: "unemployed6Months",
            label: "Have you been unemployed for more than 6 months?",
        },
        {
            key: "veteran",
            label: "Are you a U.S. military veteran?",
        },
        {
            key: "disabledVeteran",
            label: "Are you a disabled veteran?",
        },
        {
            key: "exFelon",
            label: "Have you been convicted of a felony?",
        },
        {
            key: "summerYouth",
            label: "Are you aged 16–17 and seeking summer employment?",
        },
        {
            key: "SSIRecipient",
            label: "Do you receive Supplemental Security Income (SSI)?",
        },
        {
            key: "vocationalRehab",
            label: "Have you completed a state vocational rehabilitation program?",
        },
        {
            key: "designatedCommunityResident",
            label: "Do you live in a federally designated empowerment zone or enterprise community?",
        },
        {
            key: "longTermFamilyAssistance",
            label: "Have you received TANF or long-term family assistance for more than 18 months?",
        },
        {
            key: "nativeAmerican",
            label: "Are you a registered member of a Native American tribe?",
        },
    ];

    return (
        <div className="w-full h-auto flex flex-col gap-8">
            <fieldset className="flex flex-col gap-6 border border-gray-300 rounded-lg p-4">
                <legend className="text-[14px] px-2 text-gray-700 font-normal">Tax Credit Questionnaire</legend>

                {questions.map((q, index) => (
                    <div key={index} className="flex flex-col gap-1">
                        <label className="text-[14px] text-gray-700 font-normal">
                            {q.label}
                        </label>
                        <select
                            value={form[q.key]}
                            onChange={(e) => handleChange(q.key, e.target.value)}
                            className="p-2 border border-gray-300 rounded-md text-sm text-gray-700 outline-none">
                            <option value="">Select an option</option>
                            <option value="Yes">Yes</option>
                            <option value="No">No</option>
                        </select>
                    </div>
                ))}
            </fieldset>
        </div>
    );
};

export const Authorization = () => {
    const [form, setForm] = useState({
        authorized: false,
        signature: "",
        date: ""
    });

    const handleChange = (key, value) => {
        setForm(prev => ({
            ...prev,
            [key]: value
        }));
    };

    const isValid = form.authorized && form.signature.trim() !== "" && form.date !== "";

    return (
        <div className="w-full h-auto flex flex-col gap-6 p-4 border border-gray-300 rounded-lg">
            <h2 className="text-[16px] font-semibold text-gray-800">Authorization</h2>

            <p className="text-gray-700 text-sm leading-relaxed text-[14px]">
                By checking the box below and signing, I authorize the company to verify the information provided
                in this application, including conducting background checks and contacting references. I understand
                that providing false information is grounds for refusal of employment or termination.
            </p>

            <label className="flex items-center gap-2 text-gray-700 font-normal text-[14px]">
                <input
                    type="checkbox"
                    checked={form.authorized}
                    onChange={(e) => handleChange("authorized", e.target.checked)}
                    className="w-3 h-3"/>
                I authorize the verification of the information provided.
            </label>

            <div className="flex flex-col gap-1">
                <label className="text-gray-700 font-normal text-[14px]" htmlFor="signature">Signature (Type Full Name):</label>
                <input
                    type="text"
                    id="signature"
                    value={form.signature}
                    onChange={(e) => handleChange("signature", e.target.value)}
                    className="p-2 border outline-blue-500 border-gray-300 rounded-md text-gray-700"
                    placeholder="Your full name"/>
            </div>

            <div className="flex flex-col gap-1">
                <label className="text-gray-700 font-normal text-[14px]" htmlFor="date">Date:</label>
                <input
                    type="date"
                    id="date"
                    value={form.date}
                    onChange={(e) => handleChange("date", e.target.value)}
                    className="p-2 border outline-blue-500 border-gray-300 rounded-md text-gray-700"/>
            </div>

            {!isValid && (
                <p className="text-red-600 text-[14px]">
                    Please check the authorization box, sign your name, and select a date before proceeding.
                </p>
            )}
        </div>
    );
};
export const Careers = () => {
    return(
        <div className="w-full h-auto flex flex-col gap-3">
            Careers
        </div>
    )
}
export const MyAccount = () => {
    return(
        <div className="w-full h-auto flex flex-col gap-3">
            My Account
        </div>
    )
}