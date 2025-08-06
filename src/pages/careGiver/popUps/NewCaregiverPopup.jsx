import React, { useEffect, useState } from 'react';
import { ProfileCaregiverPop } from './caregiverPopComponents/ProfileCaregiverPop';
import CaregiverDocuments from './caregiverPopComponents/CaregiverDocuments';
import EducationPop from './caregiverPopComponents/EducationPop';
import EmploymentHistory from './caregiverPopComponents/EmploymentHistory';
import ProfessionalReferees from './caregiverPopComponents/ProfessionalReferees ';
import axios from 'axios';
import CircularProgress from '@mui/material/CircularProgress';


const NewCaregiverCardPop = ({ onClose, onSave,fetchCaregivers, setFetchCaregivers, currentGeo }) => {
    const[loading,setLoading] = useState(false);
    const [errorMessage,setErrorMessage] = useState();
    const pages = ['profile', 'education','employment','Professional Referees', 'document'];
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
            latitude: currentGeo.latitude,
            longitude: currentGeo.longitude,
            region: currentGeo.city,
            city: caregiverData.profile.city,
            state: caregiverData.profile.state,
            countryName: currentGeo.country,
        },
        address: {
            street: caregiverData.profile.street,
            apartment: null,
            city: caregiverData.profile.city || currentGeo.city,
            state: caregiverData.profile.state || currentGeo.state,
            country: currentGeo.country,
            postalCode: currentGeo.zip,
            addressLine1: null,
            addressLine2: null
        },
        caregiver: {
            name: `${caregiverData.profile.firstName} ${caregiverData.profile.middleName} ${caregiverData.profile.lastName}`,
            bio: null,
            countryName: currentGeo.country,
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
            city: caregiverData.profile.city || currentGeo.city,
            state: caregiverData.profile.state || currentGeo.state,
            zip: caregiverData.profile.zip || currentGeo.zip,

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
    
    const isCurrentPageValid = () => {
        
        return true;
    };

    
    const handleSubmit = async () => {
        setLoading(true);
        try {
            console.log(JSON.stringify(requestBody, null, 2));
            
            const response = await axios.post('https://api.clockincare.com/Custom/User/Caregiver/add', requestBody,{
                headers:{
                    Authorization:`Bearer ${localStorage.getItem('token')}`
                }
            });
            
            console.log(response);
            
            setFetchCaregivers(!fetchCaregivers);
        } catch (error) {
            console.log(error);
        }finally{
        setLoading(false);
        }
    }

    const renderFields = () => {
        const current = pages[currentPage];
        switch (current) {
            case 'education':
                return <EducationPop setCaregiverData={setCaregiverData} />;
            case 'document':
                return <CaregiverDocuments setCaregiverData={setCaregiverData} />;
            case 'employment':
                return <EmploymentHistory setCaregiverData={setCaregiverData} />;
            case 'Professional Referees':
                return <ProfessionalReferees setCaregiverData={setCaregiverData} />;
            default:
                return <ProfileCaregiverPop setCaregiverData={setCaregiverData} />;
        }
    };

    return (
        <div className="w-full max-w-[700px] h-full bg-white rounded shadow-lg mx-auto flex flex-col justify-between overflow-hidden">
            <div className="h-[80%]">
                <div className="bg-gray-100 p-4 border-b border-gray-300">
                    <h2 className="text-lg font-semibold text-gray-800">
                        New Caregiver - {pages[currentPage].toUpperCase()}
                    </h2>
                    <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                            style={{ width: `${((currentPage + 1) / pages.length) * 100}%` }}
                            className="h-full bg-blue-500 transition-all duration-300"
                        />
                    </div>
                </div>
                <div className="p-5 h-[90%] flex flex-col gap-5 justify-start overflow-y-auto">
                    {renderFields()}
                </div>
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
                            onClick={() => handleSubmit(caregiverData)}
                            disabled={!isCurrentPageValid()}
                            className={`px-4 py-2 text-sm rounded ${!isCurrentPageValid()
                                ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                                : 'bg-green-600 text-white hover:bg-green-700'
                                }`}>
                            {loading ?<CircularProgress sx={{ color: '#0516FF' }}size={20} /> :'Submit'}
                        </button>
                    ) : (
                        <>
                            <button
                                onClick={() => {setCurrentPage(p => p + 1)}}
                                disabled={!isCurrentPageValid()}
                                className={`px-4 py-2 text-sm rounded ${!isCurrentPageValid()
                                    ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                                    : 'bg-blue-500 text-white hover:bg-blue-600'
                                    }`}>
                                Next
                            </button>
                            <button
                                onClick={() => setCurrentPage(p => p + 1)}
                                className="px-4 py-2 text-sm rounded bg-yellow-500 text-white hover:bg-yellow-600">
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
