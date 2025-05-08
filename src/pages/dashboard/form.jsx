import React, { useState, useEffect } from 'react';
import logo from "../../assets/clockincare.png"

const steps = [
    { id: 1, label: 'Personal Info' },
    { id: 2, label: 'History' },
    { id: 3, label: 'Skills' },
    { id: 4, label: 'Additional Info' },
    { id: 5, label: 'Review' },
];

const InputField = ({ label, name, value, onChange, required, error, type = 'text' }) => (
    <div className="mb-4">
        <label className="block text-gray-700 font-semibold mb-1">
            {label}{required && <span className="text-red-500 ml-1">*</span>}
        </label>
        <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            className={`w-full border p-2 rounded focus:outline-none focus:ring-2 ${error ? 'border-red-500 ring-red-300' : 'border-gray-300 focus:ring-blue-500'}`}
        />
    </div>
);

const SelectField = ({ label, name, value, onChange, options, required, error }) => (
    <div className="mb-4">
        <label className="block text-gray-700 font-semibold mb-1">
            {label}{required && <span className="text-red-500 ml-1">*</span>}
        </label>
        <select
            name={name}
            value={value}
            onChange={onChange}
            className={`w-full border p-2 rounded focus:outline-none ${error ? 'border-red-500 ring-1 ring-red-300' : 'border-gray-300 focus:ring-2 focus:ring-blue-500'}`}>
            <option value="">Select...</option>
            {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
    </div>
);

const Stepper = ({ currentStep, onStepClick }) => (
    <div className="hidden lg:flex items-start justify-center space-x-8 py-6">
        {steps.map((step, index) => (
            <div key={step.id} className="flex items-center cursor-pointer" onClick={() => onStepClick(index)}>
                <div className={`rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold 
                ${index === currentStep ? 'bg-blue-400 text-white' : 'bg-gray-400 text-white'}`}>
                    {step.id}
                </div>
                <span className={`ml-2 text-sm ${index === currentStep ? 'text-gray-800' : 'text-gray-400'}`}>{step.label}</span>
                {index < steps.length - 1 && <div className="w-12 h-px bg-gray-500 mx-2"></div>}
            </div>
        ))}
    </div>
);

const PersonalInfo = ({ formData, onChange, errors }) => (
    <>
        <InputField label="First Name" name="firstName" value={formData.firstName} onChange={onChange} required error={errors.firstName} />
        <InputField label="Last Name" name="lastName" value={formData.lastName} onChange={onChange} required error={errors.lastName} />
        <InputField label="Date of Birth" type="date" name="dob" value={formData.dob} onChange={onChange} error={errors.dob} />
        <InputField label="Email" name="email" value={formData.email} onChange={onChange} required error={errors.email} />
        <InputField label="Phone Number" name="phone" value={formData.phone} onChange={onChange} />
        <InputField label="Social Security Number" name="ssn" value={formData.ssn} onChange={onChange} error={errors.ssn} />
        <SelectField label="State" name="state" value={formData.state} onChange={onChange} options={["California", "Texas", "New York", "Florida"]} required error={errors.state} />
    </>
);

const History = ({ formData, onChange, errors }) => (
    <>
        <InputField label="Previous Employer" name="employer" value={formData.employer} onChange={onChange} required error={errors.employer} />
        <InputField label="Position Held" name="position" value={formData.position} onChange={onChange} />
        <InputField label="Employment Duration" name="duration" value={formData.duration} onChange={onChange} />
        <InputField label="Reason for Leaving" name="reason" value={formData.reason} onChange={onChange} />
    </>
);

const Skills = ({ formData, onChange, errors }) => (
    <>
        <InputField label="Primary Skill" name="skill" value={formData.skill} onChange={onChange} required error={errors.skill} />
        <InputField label="Years of Experience" name="skillYears" value={formData.skillYears} onChange={onChange} />
        <InputField label="Certifications" name="certifications" value={formData.certifications} onChange={onChange} />
        <InputField label="Languages Known" name="languages" value={formData.languages} onChange={onChange} />
    </>
);

const AdditionalInfo = ({ formData, onChange, errors }) => (
    <>
        <InputField label="Availability (e.g., Full-Time, Part-Time)" name="availability" value={formData.availability} onChange={onChange} required error={errors.availability} />
        <InputField label="Preferred Location" name="location" value={formData.location} onChange={onChange} />
        <InputField label="Expected Salary" name="salary" value={formData.salary} onChange={onChange} />
        <InputField label="Any Disabilities?" name="disabilities" value={formData.disabilities} onChange={onChange} />
    </>
);

const Review = ({ formData, isSubmitDisabled, handleSubmit }) => (
    <div className="space-y-4 text-gray-800">
        <h2 className="text-2xl font-bold mb-4">Review Your Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(formData).map(([key, value]) => (
                <div key={key}>
                    <strong className="capitalize">{key.replace(/([A-Z])/g, ' $1')}:</strong> {value || '—'}
                </div>
            ))}
        </div>
        <button
            type="button"
            onClick={handleSubmit}
            className={`mt-6 ${isSubmitDisabled ? 'cursor-not-allowed bg-blue-300 hover:bg-blue-300' : 'cursor-pointer bg-blue-500 hover:bg-blue-600'} text-white font-semibold py-2 px-4 rounded`}
            disabled={isSubmitDisabled}>
            Submit
        </button>
    </div>
);

const MultiStepForm = () => {
    const [step, setStep] = useState(0);
    const [formData, setFormData] = useState({
        firstName: '', lastName: '', dob: '', email: '', phone: '', ssn: '', state: '',
        employer: '', position: '', duration: '', reason: '',
        skill: '', skillYears: '', certifications: '', languages: '',
        availability: '', location: '', salary: '', disabilities: ''
    });

    const [errors, setErrors] = useState({});
    const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);

    const requiredFields = {
        0: ['firstName', 'lastName', 'email', 'state'],
        1: ['employer'],
        2: ['skill'],
        3: ['availability'],
    };

    // Retrieve saved progress from localStorage when the component mounts
    useEffect(() => {
        const savedData = JSON.parse(localStorage.getItem('formData'));
        const savedStep = parseInt(localStorage.getItem('step'), 10);
        if (savedData) {
            setFormData(savedData);
        }
        if (savedStep) {
            setStep(savedStep);
        }
    }, []);

    // Save form data and current step to localStorage
    const saveProgressToLocalStorage = () => {
        localStorage.setItem('formData', JSON.stringify(formData));
        localStorage.setItem('step', step);
    };

    const handleChange = e => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setErrors(prev => ({ ...prev, [name]: false }));
    };

    const validateForm = () => {
        const allRequiredFields = [
            ...requiredFields[0],
            ...requiredFields[1],
            ...requiredFields[2],
            ...requiredFields[3],
        ];

        const newErrors = {};
        allRequiredFields.forEach(field => {
            if (!formData[field]) newErrors[field] = true;
        });
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleNext = () => {
        if (validateForm()) {
            setStep(prev => Math.min(prev + 1, steps.length - 1));
            saveProgressToLocalStorage();
        }
    };

    const handleStepClick = (index) => {
        setStep(index);
        saveProgressToLocalStorage();
    };

const handleReviewSubmit = () => {
    if (validateForm()) {
        localStorage.removeItem('formData');
        localStorage.removeItem('step');

        alert("Form submitted successfully!");
        
        setFormData({
            firstName: '', lastName: '', dob: '', email: '', phone: '', ssn: '', state: '',
            employer: '', position: '', duration: '', reason: '',
            skill: '', skillYears: '', certifications: '', languages: '',
            availability: '', location: '', salary: '', disabilities: ''
        });
        setStep(0);
        setIsSubmitDisabled(true);
    }
};

    useEffect(() => {
        setIsSubmitDisabled(!validateForm());
    }, [formData]);

    const renderStepContent = () => {
        const props = { formData, onChange: handleChange, errors };
        switch (step) {
            case 0: return <PersonalInfo {...props} />;
            case 1: return <History {...props} />;
            case 2: return <Skills {...props} />;
            case 3: return <AdditionalInfo {...props} />;
            case 4: return <Review formData={formData} isSubmitDisabled={isSubmitDisabled} handleSubmit={handleReviewSubmit} />;
            default: return null;
        }
    };

    return (
        <div className="max-w-[95%] lg:min-w-[68%] mx-auto bg-white p-6 shadow-md rounded mb-10">
            <div className='w-full flex flex-col pb-3 items-center justify-center'>
                <img src={logo}  className='w-30'/>
                <span className='text-[20px] text-gray-700 font-[700] '>Apply Online Form</span>
            </div>
            <Stepper currentStep={step} onStepClick={handleStepClick} />
            <form onSubmit={(e) => e.preventDefault()}>
                {renderStepContent()}
                {step < steps.length - 1 && (
                    <button
                        type="button"
                        onClick={handleNext}
                        className="mt-6 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded">
                        Save and Continue
                    </button>
                )}
            </form>
        </div>
    );
};

export default MultiStepForm;
