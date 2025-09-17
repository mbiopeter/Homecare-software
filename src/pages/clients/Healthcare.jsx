import React, { useState, useEffect } from 'react';
import {
    MagnifyingGlassIcon,
    ArrowPathIcon,
    PlusIcon,
} from '@heroicons/react/24/outline';
import PropTypes from 'prop-types';
import {
    CalendarMonth as CalendarMonthIcon,
    LocalHospital as LocalHospitalIcon,
    Medication as MedicationIcon,
    Vaccines as VaccinesIcon,
    Description as DescriptionIcon,
    Assignment as AssignmentIcon,
    Info as InfoIcon,
} from '@mui/icons-material';
import AddHealthCare from './clientsDetails/popUps/NewHealthCare';

const Healthcare = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [showAddHealthCare, setShowAddHealthCare] = useState(false);
    const [filteredData, setFilteredData] = useState([]);
    const [selectedChronicCondition, setSelectedChronicCondition] = useState('All');

    const healthcareData = [
        {
            id: 1,
            date: '2025-03-01',
            chronicConditions: 'Diabetes',
            recentDiagnosis: 'Hypertension',
            prescribedMedications: 'Metformin',
            vaccinationStatus: 'Up to date',
            labReports: 'Normal',
            doctorRecommendations: 'Maintain diet',
            medicalHistoryOverview: 'Stable condition'
        },
        {
            id: 2,
            date: '2025-03-02',
            chronicConditions: 'Asthma',
            recentDiagnosis: 'Bronchitis',
            prescribedMedications: 'Albuterol',
            vaccinationStatus: 'Needs flu shot',
            labReports: 'Mild inflammation',
            doctorRecommendations: 'Use inhaler as needed',
            medicalHistoryOverview: 'Mild respiratory issues'
        },
        {
            id: 3,
            date: '2025-03-03',
            chronicConditions: 'Arthritis',
            recentDiagnosis: 'Osteoarthritis',
            prescribedMedications: 'Ibuprofen',
            vaccinationStatus: 'Pending booster',
            labReports: 'Joint degeneration',
            doctorRecommendations: 'Physical therapy',
            medicalHistoryOverview: 'Chronic joint pain'
        },
        {
            id: 4,
            date: '2025-03-04',
            chronicConditions: 'Heart Disease',
            recentDiagnosis: 'Arrhythmia',
            prescribedMedications: 'Beta blockers',
            vaccinationStatus: 'Up to date',
            labReports: 'ECG abnormal',
            doctorRecommendations: 'Regular checkups',
            medicalHistoryOverview: 'Monitored heart condition'
        },
        {
            id: 5,
            date: '2025-03-05',
            chronicConditions: 'None',
            recentDiagnosis: 'Seasonal Allergy',
            prescribedMedications: 'Antihistamines',
            vaccinationStatus: 'Needs update',
            labReports: 'Normal',
            doctorRecommendations: 'Avoid allergens',
            medicalHistoryOverview: 'Generally healthy'
        }
    ];

    const allChronicConditions = ['All', ...new Set(healthcareData.map(entry => entry.chronicConditions))];

    useEffect(() => {
        const filtered = healthcareData.filter((entry) => {
            const matchesSearch = Object.values(entry).some((value) =>
                typeof value === 'string' &&
                value.toLowerCase().includes(searchTerm.toLowerCase())
            );
            const matchesCondition = selectedChronicCondition === 'All' || entry.chronicConditions === selectedChronicCondition;
            return matchesSearch && matchesCondition;
        });
        setFilteredData(filtered);
    }, [searchTerm, selectedChronicCondition]);

    const resetFilters = () => {
        setSearchTerm('');
        setSelectedChronicCondition('All');
    };

    const handleFetchClientHealthCare = async (clientId) => {
        try {
            // Your API call here
            // const response = await axios.get(`https://api.clockincare.com/ClientMedication/Size1/ByPath/${clientId}/list?path=Client.clientId`, {
            //     headers: {
            //         Authorization: `Bearer ${localStorage.getItem('token')}`
            //     }
            // });
            // setMedicationsData(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="flex flex-col items-center p-2">
            {/* Header with Filters */}
            <div className="w-full border-2 border-black flex flex-col md:flex-row items-stretch md:items-center justify-between p-2 mb-6 background-color">
                <div className="flex flex-wrap gap-4 items-center mb-4 md:mb-0">
                    <h6 className="text-lg font-bold text-gray-800">Healthcare</h6>
                    {/* Search Input */}
                    <div>
                        <label className="text-[12px] font-medium text-black block">Search</label>
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search all..."
                                className="retro-input pl-8 w-35 text-[12px]"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <MagnifyingGlassIcon className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                        </div>
                    </div>
                    {/* Chronic Condition Filter */}
                    <div>
                        <label className="text-[12px] font-medium text-black block">Chronic Condition</label>
                        <select
                            className="retro-input w-35 text-[12px]"
                            value={selectedChronicCondition}
                            onChange={(e) => setSelectedChronicCondition(e.target.value)}>
                            {allChronicConditions.map((condition) => (
                                <option value={condition} key={condition}>{condition}</option>
                            ))}
                        </select>
                    </div>
                </div>
                <div className="flex flex-row gap-4 items-center mt-4 md:mt-0">
                    <button className="flex items-center retro-btn text-[12px]" onClick={resetFilters}>
                        <ArrowPathIcon className="h-4 w-4 mr-1" />
                        Reset
                    </button>
                    <button
                        onClick={() => setShowAddHealthCare(true)}
                        className="flex items-center retro-btn text-[12px]">
                        <PlusIcon className="h-4 w-4 mr-1" />
                        New Entry
                    </button>
                </div>
            </div>

            {/* Healthcare Table */}
            <div className="w-full background-color overflow-auto max-h-[62vh] border border-black">
                <table className="w-full table-auto border-collapse">
                    <thead className="table-background-color">
                        <tr className="text-left text-xs font-medium uppercase tracking-wider text-black">
                            <th className="px-2 py-2 border-b border-black">Date</th>
                            <th className="px-2 py-2 border-b border-black">Chronic Conditions</th>
                            <th className="px-2 py-2 border-b border-black">Recent Diagnosis</th>
                            <th className="px-2 py-2 border-b border-black">Prescribed Meds</th>
                            <th className="px-2 py-2 border-b border-black">Vaccination Status</th>
                            <th className="px-2 py-2 border-b border-black">Lab Reports</th>
                            <th className="px-2 py-2 border-b border-black">Doctor Recommendations</th>
                            <th className="px-2 py-2 border-b border-black">History Overview</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-black">
                        {filteredData.length > 0 ? (
                            filteredData.map((entry) => (
                                <tr key={entry.id} className="">
                                    <td className="px-2 py-2 text-black text-[14px]">{entry.date}</td>
                                    <td className="px-2 py-2 text-black text-[14px]">{entry.chronicConditions}</td>
                                    <td className="px-2 py-2 text-black text-[14px]">{entry.recentDiagnosis}</td>
                                    <td className="px-2 py-2 text-black text-[14px]">{entry.prescribedMedications}</td>
                                    <td className="px-2 py-2 text-black text-[14px]">{entry.vaccinationStatus}</td>
                                    <td className="px-2 py-2 text-black text-[14px]">{entry.labReports}</td>
                                    <td className="px-2 py-2 text-black text-[14px]">{entry.doctorRecommendations}</td>
                                    <td className="px-2 py-2 text-black text-[14px]">{entry.medicalHistoryOverview}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="8" className="py-10 text-center text-gray-500 text-sm">
                                    No healthcare records found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <AddHealthCare showAddHealthCare={showAddHealthCare} setShowAddHealthCare={setShowAddHealthCare} />
        </div>
    );
};

export default Healthcare;