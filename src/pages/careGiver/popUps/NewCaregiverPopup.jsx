import React, { useState } from 'react';
import { ProfileCaregiverPop } from './caregiverPopComponents/ProfileCaregiverPop';
import CaregiverDocuments from './caregiverPopComponents/CaregiverDocuments';
import EducationPop from './caregiverPopComponents/EducationPop';
import EmploymentHistory from './caregiverPopComponents/EmploymentHistory';
import ProfessionalReferees from './caregiverPopComponents/ProfessionalReferees ';
import axios from 'axios';


const NewCaregiverCardPop = ({ onClose, onSave }) => {
    const[loading,setLoading] = useState(false);
    const [errorMessage,setErrorMessage] = useState();
    const pages = ['profile', 'education','employment','Professional Referees', 'document'];
    const [currentPage, setCurrentPage] = useState(0);
    const [caregiverData, setCaregiverData] = useState({
        profile:{},
        education:{},
        employmentHistory:{},
        professionalReferees:{},
        caregiverdocuments:{}
    });

    

    const isCurrentPageValid = () => {
        // Stubbed validation – assume true for now or replace with actual checks
        return true;
    };

    const handleSubmit = async (data) => {
        //console.log(JSON.stringify(data, null, 2));

        try {
            const response = await axios.post('/auth/authenticate', data);
            console.log(JSON.stringify(response, null, 2));
        } catch (error) {
            setErrorMessage(error.response?.data?.message || 'An error occurred');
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
                            Submit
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
