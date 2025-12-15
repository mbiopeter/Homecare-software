import React, { useState } from 'react';
import { RetroModal } from '../../components/RetroModal';
import { ToastModal } from '../../components/ToastModal';
import axios from 'axios';

const initialEmploymentData = {
    department: "Product Engineering",
    title: "Engineering Manager", 
    employmentType: "Full-time",
    startDate: "2020-03-11",
    manager: "CTO",
};

const initialTeamOrgData = [
    "Web Platform",
    "Frontend Chapter",
];

const InfoPair = ({ label, value }) => (
    <div className="flex py-1">
        <span className="w-1/3 text-gray-500 font-medium">{label}</span>
        <span className="w-2/3 text-gray-800 font-semibold">{value}</span>
    </div>
);

const Employment = ({ activeEmployee, userId }) => {
    const [employmentData, setEmploymentData] = useState(initialEmploymentData);
    const [teamOrgData, setTeamOrgData] = useState(initialTeamOrgData);

    const [isEmploymentModalOpen, setEmploymentModalOpen] = useState(false);
    const [isTeamModalOpen, setTeamModalOpen] = useState(false);

    const [employmentForm, setEmploymentForm] = useState(initialEmploymentData);
    const [teamItem, setTeamItem] = useState("");

    const[showPopUp, setShowPopUp] = useState(false);
    const[popUpTitle, setPopUpTitle] = useState('');
    const[popUpMessage, setPopUpMessage] = useState('');

    const openEmploymentModal = () => {
        setEmploymentForm(employmentData);
        setEmploymentModalOpen(true);
    };

    const openTeamModal = () => {
        setTeamItem("");
        setTeamModalOpen(true);
    };

    const closeEmploymentModal = () => setEmploymentModalOpen(false);
    const closeTeamModal = () => setTeamModalOpen(false);

    const handleEmploymentChange = (e) => {
        const { name, value } = e.target;
        setEmploymentForm(prev => ({ ...prev, [name]: value }));
    };

    const [loading,setLoading] = useState(false);
    const handleSaveEmployment = async () => {
        try{
            setLoading(true);
            
            const requestBody={
                supervisor:employmentForm.manager,
                caregiver:{
                    caregiverEmploymentHistorys:{
                        jobTitle:employmentForm.title,
                        employmentType:employmentForm.employmentType,
                        startDate:employmentForm.startDate,
                    }                
                }
            }

            const response = await axios.patch(`https://api.clockincare.com/User/${userId}`,requestBody, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });
            if(response){
                setShowPopUp(true);
                setPopUpTitle("Employement");
                setPopUpMessage(`Employement Details details updated successfully!`);

                setEmploymentData(employmentForm);
                closeEmploymentModal();    
            }
        }catch(error){
            console.log(error);
            setShowPopUp(true);
            setPopUpTitle("Employement");
            setPopUpMessage(`unable to updated Employementat the moment!`);
        }finally{
            setLoading(false);
        }

    };

    const handleAddTeamEntry = async () => {
        if (!teamItem.trim()) return;
        try{
            setLoading(true);
            
            const requestBody={
                teamsAndOrg:teamItem.trim()
            }

            const response = await axios.patch(`https://api.clockincare.com/User/${userId}`,requestBody, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });
            if(response){
                setShowPopUp(true);
                setPopUpTitle("Teams");
                setPopUpMessage(`Teams details updated successfully!`);

                setTeamOrgData(prev => [...prev, teamItem.trim()]);
                closeEmploymentModal();    
            }
        }catch(error){
            console.log(error);
            closeTeamModal();
            setShowPopUp(true);
            setPopUpTitle("Teams");
            setPopUpMessage(`unable to updated Teamsat the moment!`);
        }finally{
            setLoading(false);
        }
    };

    return (
        <>
            {showPopUp && <ToastModal
                title={popUpTitle}
                message={popUpMessage}
                onClose={() => setShowPopUp(false)}
            />}
            <div className="space-y-6">

                {/* Employment Section */}
                <div className="bg-white shadow-md border text-gray-700">
                    <div className={`p-2 border-b ${!activeEmployee ? 'back-color text-white': 'background-color text-black'} flex items-center justify-between`}>
                        <h2 className="text-lg font-bold">Employment</h2>
                        {activeEmployee && (
                            <button onClick={openEmploymentModal} className="retro-btn text-sm">
                                Edit
                            </button>
                        )}
                    </div>

                    <div className="space-y-1 p-2">
                        <InfoPair label="Department" value={employmentData.department} />
                        <InfoPair label="Title" value={employmentData.title} />
                        <InfoPair label="Employment Type" value={employmentData.employmentType} />
                        <InfoPair label="Start Date" value={employmentData.startDate} />
                        <InfoPair label="Manager" value={employmentData.manager} />
                    </div>
                </div>

                {/* Team & Org Section */}
                <div className="bg-white shadow-md border text-gray-700">
                    <div className={`p-2 border-b ${!activeEmployee ? 'back-color text-white': 'background-color text-black'} flex items-center justify-between`}>
                        <h2 className="text-lg font-bold">Team & Org</h2>
                        {activeEmployee && (
                            <button onClick={openTeamModal} className="retro-btn text-sm">
                                Add
                            </button>
                        )}
                    </div>

                    <ul className="list-disc ml-5 p-2 space-y-2">
                        {teamOrgData.map((item, index) => (
                            <li key={index} className="text-gray-600 font-medium">
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Edit Employment Modal */}
                <RetroModal
                    loading={loading}
                    open={isEmploymentModalOpen}
                    onClose={closeEmploymentModal}
                    title="Edit Employment Info"
                    onSave={handleSaveEmployment}>
                    <div className="p-2 space-y-3">
                        {Object.keys(employmentForm).map((key) => (
                            <div key={key} className="flex flex-col mb-2">
                                <label className="text-sm font-medium text-gray-700 mb-1">
                                    {key.charAt(0).toUpperCase() + key.slice(1)}
                                </label>
                                <input
                                    type="text"
                                    name={key}
                                    value={employmentForm[key]}
                                    onChange={handleEmploymentChange}
                                    className="p-2 border border-gray-400 bg-white shadow-inner focus:outline-none focus:border-blue-500"
                                />
                            </div>
                        ))}
                    </div>
                </RetroModal>

                {/* Add Team & Org Modal */}
                <RetroModal
                    open={isTeamModalOpen}
                    onClose={closeTeamModal}
                    title="Add Team / Org Entry"
                    onSave={handleAddTeamEntry}
                    loading={loading}>
                    <div className="p-2">
                        <label className="text-sm font-medium text-gray-700 mb-1 block">
                            Entry
                        </label>
                        <input
                            type="text"
                            value={teamItem}
                            onChange={(e) => setTeamItem(e.target.value)}
                            placeholder="e.g. Backend Squad"
                            className="p-2 w-full border border-gray-400 bg-white shadow-inner focus:outline-none focus:border-blue-500"
                        />
                    </div>
                </RetroModal>
            </div>
        </>
    );
};

export default Employment;
