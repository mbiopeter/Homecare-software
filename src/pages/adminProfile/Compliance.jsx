import React, { useState } from 'react';
import { RetroModal } from '../../components/RetroModal';

const initialTrainingData = [
    {
        id: 1,
        title: "Code of Conduct & Ethics",
        dueDate: "2025-12-31",
        status: "Completed",
        description: "Annual review of company ethical guidelines, confidentiality policies, and expected professional conduct.",
        completionDate: "2025-01-05"
    },
    {
        id: 2,
        title: "Cyber Security Awareness",
        dueDate: "2025-11-15",
        status: "Incomplete",
        description: "Mandatory training covering phishing, password security, two-factor authentication, and data handling procedures.",
        completionDate: null
    },
    {
        id: 3,
        title: "Workplace Harassment Prevention",
        dueDate: "2026-03-01",
        status: "Not Started",
        description: "Training required by law, covering identification and reporting of harassment and discrimination.",
        completionDate: null
    },
];

const TrainingRow = ({ training, onViewDetails }) => {
    const statusClass = {
        'Completed': 'bg-green-100 text-green-700',
        'Incomplete': 'bg-yellow-100 text-yellow-700',
        'In Progress': 'bg-blue-100 text-blue-700',
        'Not Started': 'bg-gray-100 text-gray-700'
    }[training.status] || 'bg-gray-100 text-gray-700';

    return (
        <div className="grid grid-cols-4 px-2 py-3 items-center border-b last:border-b-0 text-sm">
        
            <div className="font-semibold text-gray-800">{training.title}</div>
            <div>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusClass}`}>
                    {training.status}
                </span>
            </div>
            <div className="text-gray-600">{training.dueDate}</div>
            <div>
                <button
                    onClick={() => onViewDetails(training)}
                    className="text-indigo-600 font-medium hover:text-indigo-800 transition duration-150 text-sm">
                    View Details
                </button>
            </div>
        </div>
    );
};


const TrainingDetailsContent = ({ training, onStart,activeEmployee, onComplete }) => {
    let ctaButton;
    let statusMessage = null;

    if (training.status === 'Completed') {
        ctaButton = null; 
        statusMessage = (
            <p className="text-sm text-gray-600">
                Completed on: <span className="font-medium text-gray-900">{training.completionDate}</span>
            </p>
        );
    } else if (training.status === 'In Progress' && activeEmployee) {
        ctaButton = (
            <button
                onClick={() => onComplete(training.id)}
                className="retro-btn">
                Mark as Complete
            </button>
        );
        statusMessage = (
            <p className="text-sm text-blue-600 font-medium">You are currently viewing this training.</p>
        );
    } else {
        ctaButton = (
            activeEmployee &&<button
                onClick={() => onStart(training.id)}
                className="retro-btn">
                Start Training
            </button>
        );
    }
    
    return (
        <div className="p-4 space-y-4">
            <p className="text-lg font-bold text-gray-800">{training.title}</p>
            
            <div className="flex justify-between border-b pb-2 text-sm">
                <p>
                    <span className="text-gray-500">Status:</span> 
                    <span className={`ml-2 font-medium ${training.status === 'Completed' ? 'text-green-600' : 'text-red-600'}`}>
                        {training.status}
                    </span>
                </p>
                <p>
                    <span className="text-gray-500">Due Date:</span> 
                    <span className="ml-2 font-medium text-gray-800">{training.dueDate}</span>
                </p>
            </div>

            <div>
                <h4 className="font-semibold text-gray-900 mb-1">Description</h4>
                <p className="text-sm text-gray-800">{training.description}</p>
            </div>
            
            {statusMessage && <div className="pt-2">{statusMessage}</div>}
            {ctaButton && (
                <div className="pt-4 text-center">
                    {ctaButton}
                </div>
            )}
        </div>
    );
};

const Compliance = ({activeEmployee, userId}) => {
    const [trainingModules, setTrainingModules] = useState(initialTrainingData);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedTraining, setSelectedTraining] = useState(null);

    const handleViewDetails = (training) => {
        setSelectedTraining(training);
        setIsModalOpen(true);
    };

    const handleModalClose = () => {
        setIsModalOpen(false);
        setSelectedTraining(null);
    };
    
    const handleStartTraining = (id) => {
        setTrainingModules(prev => prev.map(t => 
            t.id === id ? { ...t, status: 'In Progress' } : t
        ));
        
        setSelectedTraining(prev => ({ ...prev, status: 'In Progress' }));
        console.log(`Training ID ${id} started.`);
    };


    const handleCompleteTraining = (id) => {
        const today = new Date().toISOString().split('T')[0];
        
        setTrainingModules(prev => prev.map(t => 
            t.id === id ? { ...t, status: 'Completed', completionDate: today } : t
        ));
        handleModalClose(); 
    };


    return (
        <>
            <div className="bg-white shadow-md border text-gray-700">
                <div className={`border-b ${!activeEmployee ? 'back-color text-white': 'background-color text-black'}`}>
                    <h2 className="text-lg p-2 font-bold ">Training & Compliance</h2>
                </div>

                {trainingModules.length > 0 ? (
                    <div>
                        {/* Table Header */}
                        <div className="grid grid-cols-4 pb-2 p-2 table-background-color border-b-2 text-sm font-semibold text-gray-500">
                            <div>Training Title</div>
                            <div>Status</div>
                            <div>Due Date</div>
                            <div>Action</div>
                        </div>

                        {/* Table Rows */}
                        <div className="mt-2 space-y-1">
                            {trainingModules.map(training => (
                                <TrainingRow 
                                    key={training.id} 
                                    training={training} 
                                    onViewDetails={handleViewDetails}
                                />
                            ))}
                        </div>
                    </div>
                ) : (
                    <p className="text-center py-8 text-gray-500 italic">No required training modules at this time. 🎉</p>
                )}

            </div>

            <RetroModal
                open={isModalOpen}
                onClose={handleModalClose}
                title="Training Details">
                {selectedTraining && (
                    <TrainingDetailsContent
                        training={selectedTraining}
                        onStart={handleStartTraining}
                        activeEmployee={activeEmployee}
                        onComplete={handleCompleteTraining}/>
                )}
            </RetroModal>
        </>
    );
}

export default Compliance;