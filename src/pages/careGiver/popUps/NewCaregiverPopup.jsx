import React, { useEffect, useState } from 'react';
import { ProfileCaregiverPop } from './caregiverPopComponents/ProfileCaregiverPop';
import CaregiverDocuments from './caregiverPopComponents/CaregiverDocuments';
import EducationPop from './caregiverPopComponents/EducationPop';
import EmploymentHistory from './caregiverPopComponents/EmploymentHistory';
import ProfessionalReferees from './caregiverPopComponents/ProfessionalReferees ';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import PersonIcon from "@mui/icons-material/Person";
import SchoolIcon from "@mui/icons-material/School";
import WorkIcon from "@mui/icons-material/Work";
import PeopleIcon from "@mui/icons-material/People";
import DescriptionIcon from "@mui/icons-material/Description";
import FormProgressBar from '../../clients/components/FormProgressBar';


const NewCaregiverCardPop = ({ onClose, onSubmit,  }) => {
    const[loading,setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const pages = ['profile', 'education','employmentHistory','professionalReferees', 'document'];
    const [currentPage, setCurrentPage] = useState(0);
    const [caregiverData, setCaregiverData] = useState({
        profile:{},
        education:[],
        employmentHistory:[],
        professionalReferees:[],
        caregiverdocuments:[]
    });

    const requestBody = {
        firstName: caregiverData.profile.firstName,
        middleName: caregiverData.profile.middleName,
        lastName: caregiverData.profile.lastName,
        email: caregiverData.profile.email,
        userName: caregiverData.profile.email,
        phone: caregiverData.profile.phone,
        timeZone: null,
        dateOfBirth: caregiverData.profile.dateOfBirth,
        gender: caregiverData.profile.gender,
        password: null,
        chatName:  caregiverData.profile.firstName,
        location: {
            name: caregiverData.profile.city,
            description: null,
            latitude: null,
            longitude: null,
            region: `${caregiverData.profile.city} ${caregiverData.profile.state}`,
            city: caregiverData.profile.city,
            state: caregiverData.profile.state,
            countryName: caregiverData.profile.nationality,
        },
        address: {
            street: caregiverData.profile.street,
            apartment: null,
            city: caregiverData.profile.city,
            state: caregiverData.profile.state ,
            country: caregiverData.profile.nationality,
            postalCode: null,
            addressLine1: null,
            addressLine2: null
        },
        caregiver: {
            name: `${caregiverData.profile.firstName} ${caregiverData.profile.middleName} ${caregiverData.profile.lastName}`,
            bio: null,
            countryName: caregiverData.profile.nationality,
            experience: null,
            skills: null,
            hourlyRateUSD: null,
            portfolioUrl: null,
            specialization: null,
            workingHours: null,
            rating: null,
            reviewsCount: null,
            hiredDate: null,
            isActive: false,
            class: null,
            firstName: caregiverData.profile.firstName,
            middleName: caregiverData.profile.middleName,
            lastName: caregiverData.profile.lastName,
            nickName: caregiverData.profile.nickName,
            gender: caregiverData.profile.gender,
            dateOfBirth: caregiverData.profile.dateOfBirth,
            race: caregiverData.profile.race,
            nationality: caregiverData.profile.nationality,
            occupation: caregiverData.profile.occupation,
            maritalStatus: caregiverData.profile.maritalStatus,
            phone: caregiverData.profile.phone,
            email: caregiverData.profile.email,
            street: caregiverData.profile.street,
            city: caregiverData.profile.city,
            state: caregiverData.profile.state,
            zip: caregiverData.profile.zip,

            caregiverEducations: caregiverData.education.map(edu => ({
                school: edu.school,
                degree: edu.degree,
                fieldOfStudy: edu.fieldOfStudy,
                educationLevel: edu.educationLevel,
                startDate: edu.startDate,
                endDate: edu.endDate,
                grade: edu.grade
            })),

            caregiverEmploymentHistorys: caregiverData.employmentHistory.map(emp => ({
                companyName: emp.companyName,
                jobTitle: emp.jobTitle,
                employmentType: emp.employmentType,
                startDate: emp.startDate,
                endDate: emp.endDate
            })),

            caregiverProfessionalReferees: caregiverData.professionalReferees.map(ref => ({
                fullName: ref.fullName,
                relationship: ref.relationship,
                company: ref.company,
                phone: ref.phone,
                email: ref.email
            })),

            caregiverAttachments: caregiverData.caregiverdocuments.map(doc => ({
                fileName: doc.fileName,
                fileExtension: doc.fileExtension,
                fileData: doc.fileData,
                fileType: doc.fileType,
                fileSizeInBytes: doc.fileSizeInBytes,
                tag: doc.tag,
                description: doc.description
            }))
        }
    };

    const requiredFields = {
        profile:['firstName','lastName','gender','dateOfBirth','nationality','phone','email','state','city','street','zip'],
        education:['school','degree','fieldOfStudy','educationLevel','startDate'],
        employmentHistory:['companyName','jobTitle','employmentType','startDate'],
        professionalReferees:['fullName','relationship','company','phone','email'],
        caregiverdocuments:[]

    }
    
    const isCurrentPageValid = () => {
        const current = pages[currentPage]; 
        const currentData = caregiverData[current];
        const required = requiredFields[current] || [];
        const newErrors = {};

        if (Array.isArray(currentData)) {
            currentData.forEach((item, index) => {
                required.forEach(field => {
                    const value = item[field];
                    const isEmpty = value === undefined || value === null || (typeof value === 'string' && value.trim() === '');
                    if (isEmpty) {
                        const label = field.replace(/([A-Z])/g, ' $1');
                        if (!newErrors[index]) newErrors[index] = {};
                        newErrors[index][field] = `${label.charAt(0).toUpperCase() + label.slice(1)} is required`;
                    }
                });
            });
        } else if (typeof currentData === 'object' && currentData !== null) {
            required.forEach(field => {
                const value = currentData[field];
                const isEmpty = value === undefined || value === null || (typeof value === 'string' && value.trim() === '');
                if (isEmpty) {
                    const label = field.replace(/([A-Z])/g, ' $1');
                    newErrors[field] = `${label.charAt(0).toUpperCase() + label.slice(1)} is required`;
                }
            });
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };


    
    const handleSubmit = async () => {
        setLoading(true);
        try {
            
            const response = await axios.post('https://api.clockincare.com/Custom/User/Caregiver/add', requestBody,{
                headers:{
                    Authorization:`Bearer ${localStorage.getItem('token')}`
                }
            });
            
            if(response){
                toast.success('Caregiver successfully added!' , {
                    position: "top-left",
                });
                const userId = response.data.userId
                onSubmit(requestBody, userId);
            }
        
        } catch (error) {
            toast.error(error.response.data.message , {
                position: "top-left",
            });
            console.log();
        }finally{
        setLoading(false);
        }
    }

    const renderFields = () => {
        const current = pages[currentPage];
        switch (current) {
            case 'education':
                return <EducationPop setCaregiverData={setCaregiverData} educationData={caregiverData.education} errors={errors}/>;
            case 'document':
                return <CaregiverDocuments setCaregiverData={setCaregiverData} documentsData ={caregiverData.caregiverdocuments} errors={errors}/>;
            case 'employmentHistory':
                return <EmploymentHistory setCaregiverData={setCaregiverData} employmentData={caregiverData.employmentHistory} errors={errors} />;
            case 'professionalReferees':
                return <ProfessionalReferees setCaregiverData={setCaregiverData} refereeData ={caregiverData.professionalReferees} errors={errors}/>;
            default:
                return <ProfileCaregiverPop setCaregiverData={setCaregiverData} profileData={caregiverData.profile} errors={errors}/>;
        }
    };

    const caregiverSteps = [
        "profile",
        "education",
        "employmentHistory",
        "professionalReferees",
        "document"
    ];

    const caregiverIcons = {
        profile: { icon: PersonIcon, label: "Profile" },
        education: { icon: SchoolIcon, label: "Education" },
        employmentHistory: { icon: WorkIcon, label: "Employment History" },
        professionalReferees: { icon: PeopleIcon, label: "Professional Referees" },
        document: { icon: DescriptionIcon, label: "Documents" }
    };
    return (
        <div className="w-full max-w-[700px] h-full bg-white rounded shadow-lg mx-auto flex flex-col justify-start overflow-hidden">
            <ToastContainer />
            <div className="bg-gray-100 w-full flex justify-center items-center p-4 border-b border-gray-300">
                <FormProgressBar
                    steps={caregiverSteps}
                    currentStep={currentPage}
                    iconMap={caregiverIcons}
                />
            </div>
            <div className="p-5 h-[90%] flex flex-col gap-5 justify-start overflow-y-auto">
                {renderFields()}
            </div>

            <div className="flex justify-between items-center mt-4 px-5 my-6">
                <button
                    onClick={() => setCurrentPage(p => p - 1)}
                    disabled={currentPage === 0}
                    className={`px-4 py-2 text-sm rounded ${currentPage === 0
                        ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                        : 'bg-blue-500 text-white hover:bg-blue-600'
                        }`}>
                    Previous
                </button>
                <div className="flex gap-3">
                    {currentPage === pages.length - 1 ? (
                        <button
                            onClick={() => {
                                const valid = isCurrentPageValid();
                                if (valid) {
                                    handleSubmit(caregiverData);
                                }
                            }}
                            className={`px-4 py-2 text-sm rounded bg-green-600 text-white hover:bg-green-700`}
                        >
                            {loading ? 'Submiting...' : 'Submit'}
                        </button>
                    ) : (
                        <>
                            <button
                                onClick={() => {
                                    const valid = isCurrentPageValid();
                                    if (valid) {
                                        setErrors({});
                                        setCurrentPage((p) => p + 1);
                                    }
                                }}
                                className={`px-4 py-2 text-sm rounded bg-blue-500 text-white hover:bg-blue-600`}
                            >
                                Next
                            </button>
                            <button
                                onClick={() => setCurrentPage(p => p + 1)}
                                className="px-4 py-2 text-sm rounded bg-yellow-500 text-white hover:bg-yellow-600"
                            >
                                Skip
                            </button>
                        </>
)}

                    <button onClick={onClose} className="bg-[#cc2b2b] text-sm rounded text-white px-4 py-2 shadow hover:bg-gray-300">
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
};

export default NewCaregiverCardPop;
