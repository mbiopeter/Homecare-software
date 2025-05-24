import UploadIcon from '@mui/icons-material/Upload';
import CloseIcon from '@mui/icons-material/Close';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import ChevronRightOutlinedIcon from '@mui/icons-material/ChevronRightOutlined';
import ChevronDownOutlinedIcon from '@mui/icons-material/ExpandMoreOutlined';
import { useEffect, useState } from 'react';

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

export const Questions = ({ quiz }) => {
    const [questions, setQuestions] = useState([]);
    
    useEffect(() => {
        if (quiz && Array.isArray(quiz)) {
            setQuestions(quiz.map(q => ({ question: q, answer: '' })));
        }
    }, [quiz]);
    
    const handleAnswerChange = (index, value) => {
        const updated = [...questions];
        updated[index].answer = value;
        setQuestions(updated);
    };
    
    return (
        <div className="w-full h-auto flex flex-col gap-8">
            <fieldset className="flex flex-col gap-6 border border-gray-300 rounded-lg p-4">
            <legend className="text-[14px] px-2 text-gray-700 font-normal">General Questions</legend>
    
            {questions.map((q, index) => (
                <div key={index} className="flex flex-col gap-2 relative border p-4 rounded-md border-gray-200">
                    <label className="text-[14px] text-gray-700 font-normal">{q.question}</label>
                    <textarea
                        rows={3}
                        value={q.answer}
                        onChange={(e) => handleAnswerChange(index, e.target.value)}
                        className="p-2 border outline-blue-500 border-gray-300 rounded-md text-sm text-gray-700"
                        placeholder="Type your answer here..."/>
                </div>
            ))}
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

export const Careers = ({setJob, setActive, login}) => {
    const [expandedJobIds, setExpandedJobIds] = useState([]);

    const toggleExpand = (id) => {
        setExpandedJobIds((prev) =>
        prev.includes(id) ? prev.filter((jobId) => jobId !== id) : [...prev, id]
        );
    };

    const jobs = [
        {
            id: 1,
            title: 'Behavioral Health Associate',
            type: 'Full Time',
            location: 'Gleed, WA, 98904',
            companyIntro: `Comprehensive Healthcare provides innovative behavioral health and integrated healthcare services to clients of all ages. We take pride in our creative and collaborative work environment and in delivering clinically excellent, trauma-informed, recovery-oriented services.`,
            roleIntro: `Behavioral Health Associates provide care, support, and a safe living environment...`,
            duties: [
                'Developing and conducting social & leisure activities for clients',
                'Facilitating educational, behavioral health, or skill-building groups',
                'Coaching clients in practical living skills such as nutrition, budgeting, and other independent living activities',
                'Accompanying clients to appointments, community events, and outings',
                'Providing daily oversight of medication self-administration and monitoring symptoms & medication response'
            ],
            qualifications: [
                'High school diploma or GED',
                'Previous related experience preferred',
                'Must be eligible for registration as Agency Affiliated Counselor',
                'Must have valid driver\'s license and vehicle liability insurance'
            ],
            applicationQuestions: [
                'Why are you interested in this role?',
                'Describe your experience working in a behavioral health setting.',
                'How do you handle challenging situations with clients?',
                'What does trauma-informed care mean to you?',
                'Are you available for flexible shifts including nights and weekends?'
            ],
            benefits: [
                'Medical, dental, and vision insurance',
                'Paid time off and holiday pay',
                '401(k) retirement plan with employer match',
                'Employee assistance program',
                'Ongoing training and professional development'
            ],
            remark: 'Ideal for individuals starting a career in behavioral health or seeking direct care experience in a supportive team environment.'
        },
        {
            id: 2,
            title: 'Clinical Case Manager',
            type: 'Full Time',
            location: 'Yakima, WA, 98902',
            companyIntro: `Comprehensive Healthcare is a leading provider of behavioral health services in Central Washington.`,
            roleIntro: `Clinical Case Managers support clients by coordinating services, facilitating access to care...`,
            duties: [
                'Conduct client assessments and develop treatment plans',
                'Coordinate with external service providers',
                'Maintain accurate and timely documentation',
                'Provide advocacy and linkage to community resources',
                'Monitor client progress and adjust services as needed'
            ],
            qualifications: [
                'Bachelor’s degree in social work, psychology, or related field',
                '2+ years of case management experience preferred',
                'Excellent organizational and communication skills',
                'Knowledge of community resources and behavioral health systems'
            ],
            applicationQuestions: [
                'What motivates you to work in mental health?',
                'Describe a time you coordinated complex services for a client.',
                'How do you manage a high caseload while maintaining quality care?',
                'What software or systems are you proficient in for documentation?',
                'Are you bilingual or have experience with diverse populations?'
            ],
            benefits: [
                'Competitive salary with performance incentives',
                'Comprehensive health insurance package',
                'Generous vacation and sick leave',
                'Tuition reimbursement for continuing education',
                'Supportive supervision and career advancement opportunities'
            ],
            remark: 'Great fit for professionals with strong coordination skills who are passionate about making a difference in the mental health field.'
        }
    ];
    return (
        <div className="w-full h-auto flex flex-col gap-5">
            {login &&<div className="sticky -top-4 py-4 px-2 bg-white left-0 w-full flex flex-row justify-between items-center">
                <div className="flex flex-row border items-center border-gray-200 rounded-full w-1/2 shadow-sm">
                <SearchOutlinedIcon className="text-gray-400 m-2" fontSize="medium" />
                    <input
                        type="text"
                        className="w-full p-2 border-l border-l-gray-200 outline-none text-[16px] text-gray-500"
                        placeholder="Search a job..."
                        />
                </div>
                <button onClick={() => setActive('NewJob')} className="font-bold text-[14px] text-white px-4 py-2 rounded-md cursor-pointer bg-[#3B5998]">
                    Add a job
                </button>
            </div>}
    
            <div className="flex flex-col w-full gap-4">
            {jobs.map((job) => {
                const isExpanded = expandedJobIds.includes(job.id);
                return (
                <div onClick={() => {
                        setJob(job);
                        if(!login){
                            setActive('Login');
                        }
                    }} key={job.id} className="w-full flex flex-col shadow-sm rounded-md border border-gray-200 p-4">
                    <div className="flex flex-row justify-between items-center">
                        <h2 className="text-[16px] font-bold text-gray-700">{job.title}</h2>
                        <div
                            className="cursor-pointer rounded-full flex items-center justify-center bg-[#d85f5f4b]"
                            onClick={() => toggleExpand(job.id)}>
                                {isExpanded ? (
                                    <ChevronDownOutlinedIcon className="text-red-700 m-2" fontSize="medium" />
                                ) : (
                                    <ChevronRightOutlinedIcon className="text-red-700 m-2" fontSize="medium" />
                                )}
                        </div>
                    </div>
                    <div className="flex flex-row gap-3 items-center">
                        <span className="text-[14px] text-gray-700">{job.type} -</span>
                        <span className="text-[14px] text-gray-700">{job.location}</span>
                    </div>
    
                    {isExpanded && (
                        <div className="flex flex-col py-1 gap-1 transition-all duration-300 ease-in-out">
                            <h6 className="text-[14px] font-bold text-gray-700">Who is Comprehensive Healthcare?</h6>
                            <span className="text-[14px] text-gray-700 pb-2">{job.companyIntro}</span>
        
                            <h6 className="text-[14px] font-bold text-gray-700">What are we looking for in a {job.title}?</h6>
                            <span className="text-[14px] text-gray-700 pb-2">{job.roleIntro}</span>
        
                            <h6 className="text-[14px] font-bold text-gray-700">{job.title} duties may include:</h6>
                            <ul className="list-disc pl-5 pb-2">
                                {job.duties.map((duty, i) => (
                                    <li key={i} className="text-[14px] text-gray-700">{duty}</li>
                                ))}
                            </ul>
        
                            <h6 className="text-[14px] font-bold text-gray-700">Qualifications:</h6>
                            <ul className="list-disc pl-5 pb-2">
                                {job.qualifications.map((qual, i) => (
                                    <li key={i} className="text-[14px] text-gray-700">{qual}</li>
                                ))}
                            </ul>

                            <h6 className="text-[14px] font-bold text-gray-700">Excellent Benefits:</h6>
                            <ul className="list-disc pl-5 pb-2">
                                {job.benefits.map((qual, i) => (
                                    <li key={i} className="text-[14px] text-gray-700">{qual}</li>
                                ))}
                            </ul>

                            <span className="text-[14px] text-gray-700 pb-2">{job.remark}</span>
                        </div>
                    )}
                </div>
                );
            })}
            </div>
        </div>
    );
};

export const NewJob = ({ onSubmit }) => {
    const [job, setJob] = useState({
        title: '',
        type: '',
        location: '',
        companyIntro: '',
        roleIntro: '',
        duties: [''],
        qualifications: [''],
        applicationQuestions: [''],
        benefits: [''],
        remark: ''
    });

    const handleChange = (field, value) => {
        setJob(prev => ({ ...prev, [field]: value }));
    };

    const handleArrayChange = (field, index, value) => {
        const updatedArray = [...job[field]];
        updatedArray[index] = value;
        setJob(prev => ({ ...prev, [field]: updatedArray }));
    };

    const addArrayItem = (field) => {
        setJob(prev => ({ ...prev, [field]: [...prev[field], ''] }));
    };
    const handleSubmit = () => {
        // Here you could send job to a server or parent component
        console.log('New Job:', job);
        if (onSubmit) onSubmit(job);
    };
    return (
        <div className="w-full  mx-auto flex flex-col gap-6 p-6 border border-gray-200 rounded-lg bg-white shadow-md">
            <h2 className="text-xl font-semibold text-gray-800">Create New Job</h2>
    
            {['title', 'type', 'location', 'companyIntro', 'roleIntro', 'remark'].map((field) => (
                <div key={field}>
                    <label className="text-sm font-medium text-gray-700 capitalize">{field}</label>
                    <textarea
                        rows={field === 'companyIntro' || field === 'roleIntro' || field === 'remark' ? 3 : 1}
                        value={job[field]}
                        onChange={(e) => handleChange(field, e.target.value)}
                        className="w-full p-2 mt-1 border outline-blue-400 border-gray-300 rounded-md text-sm text-gray-700"
                        placeholder={`Enter ${field}...`}/>
                </div>
            ))}
    
            {['duties', 'qualifications', 'applicationQuestions', 'benefits'].map((field) => (
                <div key={field} className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700 capitalize">{field}</label>
                    {job[field].map((item, index) => (
                        <textarea
                            key={index}
                            rows={2}
                            value={item}
                            onChange={(e) => handleArrayChange(field, index, e.target.value)}
                            className="w-full p-2 border outline-blue-400 border-gray-300 rounded-md text-sm text-gray-700"
                            placeholder={`Enter ${field.slice(0, -1)} #${index + 1}`}/>
                    ))}
                    <button
                    type="button"
                    onClick={() => addArrayItem(field)}
                    className="w-fit px-3 py-1 text-sm bg-blue-600 text-white rounded-sm hover:bg-blue-700">
                        Add {field.slice(0, -1)}
                    </button>
                </div>
            ))}
    
            <button
            type="button"
            onClick={handleSubmit}
            className="w-fit px-4 py-2 bg-[#4db182] cursor-pointer text-white rounded-md hover:bg-green-700">
                Submit Job
            </button>
        </div>
    );
};

export const LoginComponent = ({ setActive, setLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const [isLogin, setIsLogin] = useState(true);

    const handleSubmit = () => {
        if (!email || !password || (!isLogin && !name)) {
            setError('Please fill in all required fields');
            return;
        }

        if (isLogin) {
            if (email === 'admin@example.com' && password === 'password123') {
                setError('');
                setLogin(true);
                setActive('Personal information');
            } else {
                setError('Invalid email or password');
            }
        } else {
            // Simulated sign-up
            console.log(`User signed up: Name=${name}, Email=${email}`);
            setError('');
            setLogin(true);
            setActive('Personal information');
        }
    };

    return (
        <div className="h-[85vh] overflow-hidden flex items-center justify-center bg-white">
            <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-sm">
                <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
                    {isLogin ? 'Login to Your Account' : 'Create an Account'}
                </h2>

                {!isLogin && (
                    <div className="mb-4">
                        <label className="block text-gray-600 mb-1" htmlFor="name">Name</label>
                        <input
                            id="name"
                            type="text"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Your name"
                        />
                    </div>
                )}

                <div className="mb-4">
                    <label className="block text-gray-600 mb-1" htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="you@example.com"
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-gray-600 mb-1" htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="••••••••"
                    />
                </div>

                {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

                <button
                    onClick={handleSubmit}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md font-semibold transition duration-150">
                    {isLogin ? 'Login' : 'Sign Up'}
                </button>

                <div className="mt-4 text-sm text-center text-gray-600">
                    {isLogin ? (
                        <>
                            Forgot your password? <span className="text-blue-600 hover:underline cursor-pointer">Reset</span>
                            <br />
                            Don't have an account?{' '}
                            <span
                                className="text-blue-600 hover:underline cursor-pointer"
                                onClick={() => setIsLogin(false)}>
                                Sign Up
                            </span>
                        </>
                    ) : (
                        <>
                            Already have an account?{' '}
                            <span
                                className="text-blue-600 hover:underline cursor-pointer"
                                onClick={() => setIsLogin(true)}>
                                Login
                            </span>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export const MyApplications = () => {
    const applications = [
        {
            id: 1,
            title: 'Elderly Care for Mr. Thompson',
            type: 'Full-Time',
            location: 'Brooklyn, NY',
            status: 'Pending',
        },
        {
            id: 2,
            title: 'Weekend Babysitting - Parker Family',
            type: 'Part-Time',
            location: 'Queens, NY',
            status: 'Rejected',
        },
        {
            id: 3,
            title: 'Live-in Caregiver for Elderly Couple',
            type: 'Live-In',
            location: 'Long Island, NY',
            status: 'Accepted',
        },
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'Pending':
                return 'bg-yellow-300 text-yellow-700';
            case 'Rejected':
                return 'bg-red-300 text-red-700';
            case 'Accepted':
                return 'bg-green-300 text-green-700';
            default:
                return 'bg-gray-300 text-gray-700';
        }
    };

    return (
        <div className="p-4">
            <table className="w-full rounded-md overflow-hidden border border-gray-300">
                <thead className="bg-[#3B5998]">
                    <tr className="border border-gray-300">
                        <th className="text-[14px] text-start px-4 py-2 text-white font-bold">Job Title</th>
                        <th className="text-[14px] text-start px-4 py-2 text-white font-bold">Type</th>
                        <th className="text-[14px] text-start px-4 py-2 text-white font-bold">Location</th>
                        <th className="text-[14px] text-start px-4 py-2 text-white font-bold">Status</th>
                    </tr>
                </thead>
                <tbody>
                    {applications.map((app) => (
                        <tr key={app.id} className="border border-gray-300">
                            <td className="text-[14px] text-gray-700 font-normal border border-gray-300 px-4 py-2">
                                {app.title}
                            </td>
                            <td className="text-[14px] text-gray-700 font-normal border border-gray-300 px-4 py-2">
                                {app.type}
                            </td>
                            <td className="text-[14px] text-gray-700 font-normal border border-gray-300 px-4 py-2">
                                {app.location}
                            </td>
                            <td className="text-[14px] font-medium border border-gray-300 px-4 py-2">
                                <span className={`px-2 py-1 rounded ${getStatusColor(app.status)}`}>
                                    {app.status}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export const MyAvailability = () => {
    const [availability, setAvailability] = useState('any');
    const [specificTime, setSpecificTime] = useState({ from: '', to: '' });

    return (
        <div className="p-4">
            <p className="mb-4 text-[14px] text-gray-700">
                Please let us know your availability. You can either choose to be available at any time or specify your preferred availability window.
            </p>

            <div className="flex flex-col gap-3">
                <label className="flex items-center gap-2">
                    <input
                        type="radio"
                        name="availability"
                        value="any"
                        checked={availability === 'any'}
                        onChange={() => setAvailability('any')}/>
                    <span className='text-[14px]'>Available Any Time</span>
                </label>

                <label className="flex items-center gap-2">
                    <input
                        type="radio"
                        name="availability"
                        value="specific"
                        checked={availability === 'specific'}
                        onChange={() => setAvailability('specific')}/>
                    <span className='text-[14px]'>Available at Specific Times</span>
                </label>

                {availability === 'specific' && (
                    <div className="flex flex-col gap-2 mt-2">
                        <label className="flex flex-col gap-1 text-[14px]">
                            From:
                            <input
                                type="datetime-local"
                                value={specificTime.from}
                                onChange={(e) =>setSpecificTime({ ...specificTime, from: e.target.value })}
                                className="border border-gray-300 outline-blue-500 text-[14px] rounded px-2 py-2"/>
                        </label>
                        <label className="flex flex-col text-[14px]">
                            To:
                            <input
                                type="datetime-local"
                                value={specificTime.to}
                                onChange={(e) => setSpecificTime({ ...specificTime, to: e.target.value })}
                                className="border border-gray-300 outline-blue-500 text-[14px] rounded px-2 py-2"/>
                        </label>
                    </div>
                )}
            </div>
        </div>
    );
};

export const Messages = () => {
    const notifications = [
        {
            id: 1,
            type: 'Report',
            message: 'Your caregiving report for May has been received.',
            dateTime: '2025-05-20 10:30 AM',
        },
        {
            id: 2,
            type: 'Rejected',
            message: 'Your application for the Smith family was rejected.',
            dateTime: '2025-05-18 02:15 PM',
        },
        {
            id: 3,
            type: 'Not Qualified',
            message: 'You are not qualified for the posted role.',
            dateTime: '2025-05-16 09:00 AM',
        },
    ];

    return (
        <div className="p-4">
            <ul className="space-y-3">
                {notifications.map((msg) => (
                    <li key={msg.id} className="border border-gray-200 p-3 rounded shadow-sm bg-gray-50">
                        <div className='w-full flex flex-row items-center justify-between'>
                            <span className="text-gray-800 text-[15px] font-[600]">{msg.type}</span>
                            <p className="text-[11px] text-gray-600">{msg.dateTime}</p>
                        </div>
                        
                        <p className="text-[14px] text-gray-600">{msg.message}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

const Profile = () => {
    const [user, setUser] = useState({
        name: 'Mbio Peter',
        email: 'jane.doe@example.com',
        password: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUser({ ...user, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Profile updated (mock)!');
    };

    return (
        <div className="p-4">
            <form className="space-y-4 max-w-md" onSubmit={handleSubmit}>
                <div>
                    <label className="block text-[14px] font-medium text-gray-700">Name</label>
                    <input
                        type="text"
                        name="name"
                        value={user.name}
                        onChange={handleChange}
                        className="mt-1 block w-full border text-[14px] outline-blue-500 border-gray-300 rounded px-3 py-2"/>
                </div>
                <div>
                    <label className="block text-[14px] font-medium text-gray-700">Email</label>
                    <input
                        type="email"
                        name="email"
                        value={user.email}
                        onChange={handleChange}
                        className="mt-1 block w-full border text-[14px] outline-blue-500 border-gray-300 rounded px-3 py-2"/>
                </div>
                <div>
                    <label className="block text-[14px] font-medium text-gray-700">Password</label>
                    <input
                        type="password"
                        name="password"
                        value={user.password}
                        onChange={handleChange}
                        className="mt-1 block w-full border text-[14px] outline-blue-500 border-gray-300 rounded px-3 py-2"
                        placeholder="Leave blank to keep current"/>
                </div>
                <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                    Update Profile
                </button>
            </form>
        </div>
    );
};

export const MyAccount = () => {
    const [active, setActive] = useState('My Applications');
    const navLinks = ['My Applications', 'My Availability', 'Messages', 'Profile'];

    const renderContent = () => {
        switch (active) {
            case 'My Applications':
                return <MyApplications />;
            case 'My Availability':
                return <MyAvailability />;
            case 'Messages':
                return <Messages />;
            case 'Profile':
                return <Profile />;
            default:
                return null;
        }
    };

    return (
        <div className="w-full h-auto flex flex-col gap-3">
            <h3 className="text-[16px] text-gray-700 font-bold">My Account</h3>
            <div className="flex flex-row shadow-md border border-gray-300 items-center">
                {navLinks.map((item, index) => (
                    <div
                        onClick={() => setActive(item)}
                        key={index}
                        className={`px-5 cursor-pointer py-2 transition-colors ${active === item ? 'bg-gray-400' : 'hover:bg-gray-100'}`}>
                        <span
                            className={`text-[14px] font-[600] ${active === item ? 'text-white' : 'text-gray-700'}`}>
                            {item}
                        </span>
                    </div>
                ))}
            </div>
            <div className="border border-gray-200 shadow-inner bg-white mt-2 rounded p-4">
                {renderContent()}
            </div>
        </div>
    );
};