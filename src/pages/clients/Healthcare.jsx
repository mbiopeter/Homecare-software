import React, { useState } from 'react';
import DataTable from '../../components/Table';
import NewHealthcareCardPop from '../../pages/clients/clientsDetails/popUps/NewHealthcareCardPop';

const Healthcare = () => {
    const [isNewHealthcareCardOpen, setIsNewHealthcareCardOpen] = useState(false);
    const [healthcareData, setHealthcareData] = useState([
        {id:1, date: '2025-03-01', chronicConditions: 'Diabetes', recentDiagnosis: 'Hypertension', prescribedMedications: 'Metformin', vaccinationStatus: 'Up to date', labReports: 'Normal', doctorRecommendations: 'Maintain diet', medicalHistoryOverview: 'Stable condition' },
        {id:2, date: '2025-03-02', chronicConditions: 'Asthma', recentDiagnosis: 'Bronchitis', prescribedMedications: 'Albuterol', vaccinationStatus: 'Needs flu shot', labReports: 'Mild inflammation', doctorRecommendations: 'Use inhaler as needed', medicalHistoryOverview: 'Mild respiratory issues' },
        {id:3, date: '2025-03-03', chronicConditions: 'Arthritis', recentDiagnosis: 'Osteoarthritis', prescribedMedications: 'Ibuprofen', vaccinationStatus: 'Pending booster', labReports: 'Joint degeneration', doctorRecommendations: 'Physical therapy', medicalHistoryOverview: 'Chronic joint pain' },
        {id:4, date: '2025-03-04', chronicConditions: 'Heart Disease', recentDiagnosis: 'Arrhythmia', prescribedMedications: 'Beta blockers', vaccinationStatus: 'Up to date', labReports: 'ECG abnormal', doctorRecommendations: 'Regular checkups', medicalHistoryOverview: 'Monitored heart condition' },
        {id:5, date: '2025-03-05', chronicConditions: 'None', recentDiagnosis: 'Seasonal Allergy', prescribedMedications: 'Antihistamines', vaccinationStatus: 'Needs update', labReports: 'Normal', doctorRecommendations: 'Avoid allergens', medicalHistoryOverview: 'Generally healthy' }
    ]);

    const columns = [
        { Header: 'Date', accessor: 'date' },
        { Header: 'Chronic Conditions', accessor: 'chronicConditions' },
        { Header: 'Recent Diagnosis', accessor: 'recentDiagnosis' },
        { Header: 'Prescribed Medications', accessor: 'prescribedMedications' },
        { Header: 'Vaccination Status', accessor: 'vaccinationStatus' },
        { Header: 'Lab Reports', accessor: 'labReports' },
        { Header: 'Doctor Recommendations', accessor: 'doctorRecommendations' },
        { Header: 'Medical History Overview', accessor: 'medicalHistoryOverview' }
    ];

    const handleOpenNewHealthcareCard = () => {
        setIsNewHealthcareCardOpen(true);
    };

    const handleCloseNewHealthcareCard = () => {
        setIsNewHealthcareCardOpen(false);
    };

    const handleSaveNewHealthcare = (newHealthcareData) => {
        // Add new healthcare record to the list
        const newRecord = {
            id: healthcareData.length + 1, // Simple ID generation
            ...newHealthcareData
        };
        setHealthcareData([...healthcareData, newRecord]);
        setIsNewHealthcareCardOpen(false);
    };

    return (
        <div className="w-full flex items-center justify-center px-[40px] py-[60px]">
            <div className="flex w-full flex-col shadow-lg rounded-[3px] border-[1px] border-gray-300">
                <DataTable 
                    columns={columns} 
                    data={healthcareData} 
                    pageName={'HEALTHCARE'} 
                    handleNew={handleOpenNewHealthcareCard}
                />
                
                {/* New Healthcare Card Popup */}
                {isNewHealthcareCardOpen && (
                    <div className="fixed inset-0 flex items-center justify-center z-[9999]">
                        <div className="fixed inset-0 bg-transparent backdrop-blur-xsm backdrop-brightness-30" onClick={handleCloseNewHealthcareCard}></div>
                        <div className="relative bg-white rounded-lg shadow-lg w-[500px] max-h-[90vh] overflow-y-auto z-[10000]">
                            <NewHealthcareCardPop 
                                onClose={handleCloseNewHealthcareCard} 
                                onSave={handleSaveNewHealthcare} 
                            />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Healthcare;