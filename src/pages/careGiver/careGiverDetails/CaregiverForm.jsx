import React, { useContext, useEffect, useState } from 'react';
import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';
import { useParams } from 'react-router-dom';
import { ItemsContext } from '../../../api/FetchContextApi';

const CaregiverForm = () => {
    const { clientId } = useParams();

    const { allCaregiverDetails} = useContext(ItemsContext);

    const [selectedCaregiver, setSelectedCaregiver] = useState({});

    useEffect(() => {
        const Caregiver = allCaregiverDetails.find(
            (c) => String(c.caregiverId) === String(clientId)
        );
        setSelectedCaregiver(Caregiver || {});
    }, [clientId, allCaregiverDetails]);

    //console.log('selected caregiver', JSON.stringify(selectedCaregiver, null, 2));


    const [form, setForm] = useState({
        firstName: '', middleName: '', lastName: '', nickName: '', gender: '', dateOfBirth: '', race: '',
        nationality: '', occupation: '', maritalStatus: '', phone: '', email: '',
        street: '', city: '', state: '', zip: '',
        emergencyContact: '', emergencyPhone: '', certifications: '', experience: '',
        license: '', tbTest: '', backgroundCheck: '', covidVaccinated: false,
        notes: '', signature: '',
        preferredSchedule: {
        monday: false, tuesday: false, wednesday: false,
        thursday: false, friday: false, saturday: false, sunday: false,
        }
    });

    useEffect(() => {
        if (selectedCaregiver && selectedCaregiver.caregiverId) {
            setForm({
                firstName: selectedCaregiver.firstName || 'N/A',
                middleName: selectedCaregiver.middleName || 'N/A',
                lastName: selectedCaregiver.lastName || 'N/A',
                nickName: selectedCaregiver.nickName || 'N/A',
                gender: selectedCaregiver.gender || 'N/A',
                dateOfBirth: selectedCaregiver.dateOfBirth || 'N/A',
                race: selectedCaregiver.race || 'N/A',
                nationality: selectedCaregiver.nationality || 'N/A',
                occupation: selectedCaregiver.occupation || 'N/A',
                maritalStatus: selectedCaregiver.maritalStatus || 'N/A',
                phone: selectedCaregiver.phone || 'N/A',
                email: selectedCaregiver.email || 'N/A',
                street: selectedCaregiver.street || 'N/A',
                city: selectedCaregiver.city || 'N/A',
                state: selectedCaregiver.state || 'N/A',
                zip: selectedCaregiver.zip || 'N/A',
                emergencyContact: 'N/A',
                emergencyPhone: 'N/A',
                certifications: 'N/A',
                experience: selectedCaregiver.experience || 'N/A',
                license: 'N/A',
                tbTest: 'N/A',
                backgroundCheck: 'N/A',
                covidVaccinated: false,
                notes: 'N/A',
                signature: 'N/A',
                preferredSchedule: selectedCaregiver.preferredSchedule || {
                    monday: false,
                    tuesday: false,
                    wednesday: false,
                    thursday: false,
                    friday: false,
                    saturday: false,
                    sunday: false,
                },
            });
        }
    }, [selectedCaregiver]);

    const [files, setFiles] = useState([]);
    const [educationList, setEducationList] = useState([{ school: '', degree: '', fieldOfStudy: '', educationLevel: '', startDate: '', endDate: '', grade: '' }]);

    // Sync educationList with selectedCaregiver
    useEffect(() => {
    if (selectedCaregiver && selectedCaregiver.caregiverEducations) {
        setEducationList(
        selectedCaregiver.caregiverEducations.length
            ? selectedCaregiver.caregiverEducations.map((edu) => ({
                school: edu.school || 'N/A',
                degree: edu.degree || 'N/A',
                fieldOfStudy: edu.fieldOfStudy || 'N/A',
                educationLevel: edu.educationLevel || 'N/A',
                startDate: edu.startDate || 'N/A',
                endDate: edu.endDate || 'N/A',
                grade: edu.grade || 'N/A',
            }))
            : [{ school: '', degree: '', fieldOfStudy: '', educationLevel: '', startDate: '', endDate: '', grade: '' }]
        );
    }
    }, [selectedCaregiver]);

    const [CaregiverDocuments, setCaregiverDocuments] = useState([{ title: '', expiery: '', file: null }]);
    const [employmentList, setEmploymentList] = useState([{ companyName: '', jobTitle: '', employmentType: '', startDate: '', endDate: '' }]);


    // Sync employmentList
    useEffect(() => {
    if (selectedCaregiver && selectedCaregiver.caregiverEmploymentHistorys) {
        setEmploymentList(
        selectedCaregiver.caregiverEmploymentHistorys.length
            ? selectedCaregiver.caregiverEmploymentHistorys.map((emp) => ({
                companyName: emp.companyName || 'N/A',
                jobTitle: emp.jobTitle || 'N/A',
                employmentType: emp.employmentType || 'N/A',
                startDate: emp.startDate || 'N/A',
                endDate: emp.endDate || 'N/A',
            }))
            : [{ companyName: '', jobTitle: '', employmentType: '', startDate: '', endDate: '' }]
        );
    }
    }, [selectedCaregiver]);

    const [referees, setReferees] = useState([{ fullName: '', relationship: '', company: '', phone: '', email: '' }]);

    // Sync referees
    useEffect(() => {
    if (selectedCaregiver && selectedCaregiver.caregiverProfessionalReferees) {
        setReferees(
        selectedCaregiver.caregiverProfessionalReferees.length
            ? selectedCaregiver.caregiverProfessionalReferees.map((ref) => ({
                fullName: ref.fullName || 'N/A',
                relationship: ref.relationship || 'N/A',
                company: ref.company || 'N/A',
                phone: ref.phone || 'N/A',
                email: ref.email || 'N/A',
            }))
            : [{ fullName: '', relationship: '', company: '', phone: '', email: '' }]
        );
    }
    }, [selectedCaregiver]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        if (name in form.preferredSchedule) {
        setForm(prev => ({
            ...prev,
            preferredSchedule: {
            ...prev.preferredSchedule,
            [name]: checked,
            }
        }));
        } else {
        setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
        }
    };

    const handleFileChange = (e) => {
        setFiles([...e.target.files]);
    };

    const handleSubmit = () => {
        const formData = new FormData();
        for (let key in form) {
        if (key === 'preferredSchedule') {
            for (let day in form.preferredSchedule) {
            formData.append(`preferredSchedule[${day}]`, form.preferredSchedule[day]);
            }
        } else {
            formData.append(key, form[key]);
        }
        }
        files.forEach(file => formData.append('files', file));
        CaregiverDocuments.forEach((doc, i) => {
        if (doc.file) {
            formData.append(`caregiverDocuments[${i}][file]`, doc.file);
            formData.append(`caregiverDocuments[${i}][title]`, doc.title);
            formData.append(`caregiverDocuments[${i}][expiery]`, doc.expiery);
        }
        });
        fetch('/api/caregivers', { method: 'POST', body: formData })
        .then((res) => res.json())
        .then(() => alert('Form submitted successfully!'))
        .catch(() => alert('Submission failed'));
    };

    const renderList = (list, setList, fields, label, isDocument = false) => (
        <div className="p-4 shadow rounded border border-gray-200 space-y-4">
            <div className="border-b border-gray-300 mb-4">
                <h2 className="text-[16px] font-semibold mb-2 text-gray-700">{label}</h2>
            </div>
            {list.map((item, index) => (
                <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4 relative">
                {fields.map(field => (
                    <div key={field.name} className="space-y-1">
                        <label className="block text-sm font-medium">{field.label}</label>
                        <input
                            className="w-full border border-gray-300 outline-blue-400 p-2 rounded"
                            name={field.name}
                            value={item[field.name] || ''}
                            onChange={e => {
                                const newList = [...list];
                                newList[index][field.name] = e.target.value;
                                setList(newList);
                            }}
                            type={field.type || 'text'}/>
                    </div>
                ))}
                {isDocument && (
                    <div className="space-y-1">
                        <label className="block text-sm font-medium">Upload Document</label>
                        <input
                            className="w-full border p-2 rounded border-gray-300 outline-blue-400"
                            type="file"
                            onChange={e => {
                                const newList = [...list];
                                newList[index].file = e.target.files[0];
                                setList(newList);
                            }}/>
                    </div>
                )}
                <div className="absolute -top-2 right-0 p-[1px] rounded-full bg-[#e41e1e2f]">
                        <IconButton aria-label="delete" onClick={() => {
                        const newList = list.filter((_, i) => i !== index);
                        setList(newList);
                    }}>
                        <DeleteIcon color="error" style={{fontSize:'15'}} />
                        </IconButton>
                </div>
                </div>
            ))}
            <button
                type="button"
                onClick={() => setList([...list, Object.fromEntries(fields.map(f => [f.name, f.type === 'file' ? null : '']))])}>
                + Add More
            </button>
        </div>
    );

    return (
        <div className="w-full h-[72vh] overflow-auto px-10 mx-auto py-6 space-y-6 text-gray-700">
            <div className='w-full flex flex-row items-center justify-end'>
                <button className="bg-[#2b2279] text-white px-4 py-2 cursor-pointer rounded text-sm hover:bg-blue-700">
                    Save
                </button>
            </div>

            <div className="p-4 shadow rounded border border-gray-200 space-y-4">
                <div className="border-b border-gray-300 mb-4">
                    <h2 className="text-[16px] font-semibold mb-2 text-gray-700">Personal Information</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                    "firstName", "middleName", "lastName", "nickName", "gender", "dateOfBirth",
                    "race", "nationality", "occupation", "maritalStatus", "phone", "email",
                    "street", "city", "state", "zip"
                ].map(name => (
                    <div key={name} className="space-y-1">
                    <label className="block text-sm font-medium">{name.replace(/([A-Z])/g, ' $1')}</label>
                    <input
                        className="w-full border border-gray-300 outline-blue-400 p-2 rounded"
                        name={name}
                        value={form[name] || ''}
                        onChange={handleChange}
                        type={name === 'email' ? 'email': name === 'dateOfBirth' ? 'date': 'text'}
                    />
                    </div>
                ))}
                </div>
            </div>

            {renderList(educationList, setEducationList, [
                { name: 'school', label: 'School' },
                { name: 'degree', label: 'Degree' },
                { name: 'fieldOfStudy', label: 'Field of Study' },
                { name: 'educationLevel', label: 'Education Level' },
                { name: 'startDate', label: 'Start Date', type: 'date' },
                { name: 'endDate', label: 'End Date', type: 'date' },
                { name: 'grade', label: 'Grade' }
            ], 'Education')}

            {renderList(employmentList, setEmploymentList, [
                { name: 'companyName', label: 'Company Name' },
                { name: 'jobTitle', label: 'Job Title' },
                { name: 'employmentType', label: 'Employment Type' },
                { name: 'startDate', label: 'Start Date', type: 'date' },
                { name: 'endDate', label: 'End Date', type: 'date' },
            ], 'Employment History')}

            {renderList(referees, setReferees, [
                { name: 'fullName', label: 'Full Name' },
                { name: 'relationship', label: 'Relationship' },
                { name: 'company', label: 'Company' },
                { name: 'phone', label: 'Phone' },
                { name: 'email', label: 'Email' }
            ], 'References')}

            {renderList(CaregiverDocuments, setCaregiverDocuments, [
                { name: 'title', label: 'Document Title' },
                { name: 'expiery', label: 'Expiration Date', type: 'date' }
            ], 'Caregiver Documents', true)}

            <div className="p-4 shadow rounded border border-gray-200 space-y-4">
                <div className="border-b border-gray-300 mb-2">
                    <h2 className="text-[16px] font-semibold mb-2 text-gray-700">Preffered Schedule</h2>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {Object.keys(form.preferredSchedule).map(day => (
                        <label key={day} className="flex items-center gap-2 capitalize">
                        <input
                            type="checkbox"
                            name={day}
                            checked={form.preferredSchedule[day]}
                            onChange={handleChange}/>
                            {day}
                        </label>
                    ))}
                </div>
            </div>

            <div className="p-4 shadow rounded border border-gray-200 space-y-4">
                <div className="border-b border-gray-300 mb-2">
                    <h2 className="text-[16px] font-semibold mb-2 text-gray-700">File Uploads</h2>
                </div>
                <input className="w-full border border-gray-300 outline-blue-400 p-2 rounded" type="file" multiple onChange={handleFileChange} />
            </div>

            <div className="p-4 shadow rounded border border-gray-200 space-y-4">
                <div className="border-b border-gray-300 mb-2">
                    <h2 className="text-[16px] font-semibold mb-2 text-gray-700">Digital Signature</h2>
                </div>
                <input
                    className="w-full border border-gray-300 outline-blue-400 p-2 rounded"
                    name="signature"
                    value={form.signature}
                    onChange={handleChange}
                    placeholder="Type your full name as signature"/>
            </div>

            <div className="p-4 shadow rounded border border-gray-200 space-y-4">
                <div className="border-b border-gray-300 mb-2">
                    <h2 className="text-[16px] font-semibold mb-2 text-gray-700">Additional Notes</h2>
                </div>
                <textarea
                    rows={4}
                    name="notes"
                    className="w-full border border-gray-300 outline-blue-400 p-2 rounded"
                    value={form.notes}
                    onChange={handleChange}
                    placeholder="Any specific preferences or conditions..."/>
            </div>
        </div>
    );
};

export default CaregiverForm;
