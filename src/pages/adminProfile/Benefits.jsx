import { useState } from "react";
import { RetroModal } from "../../components/RetroModal";

const initialBenefits = [
    { id: 1, name: "Medical (PPO)", selected: true },
    { id: 2, name: "Dental", selected: true },
    { id: 3, name: "Vision", selected: true },
    { id: 4, name: "Wellness Stipend", selected: true },
    { id: 5, name: "Life Insurance", selected: false },
    { id: 6, name: "401k Match", selected: false },
];

const ElectionsModalContent = ({ elections, handleElectionChange }) => {
    
    const CheckboxItem = ({ benefit }) => (
        <div className="flex items-center py-2">
            <input
                type="checkbox"
                id={`benefit-${benefit.id}`}
                name={benefit.name}
                checked={benefit.selected}
                onChange={() => handleElectionChange(benefit.id)}
                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500"/>
            <label 
                htmlFor={`benefit-${benefit.id}`} 
                className="ml-3 text-sm font-medium text-gray-700">
                {benefit.name}
            </label>
        </div>
    );

    return (
        <div className="p-2 space-y-1">
            <p className="text-sm font-semibold text-gray-800 mb-3">
                Select the benefits you want to enroll in:
            </p>
            {elections.map(benefit => (
                <CheckboxItem key={benefit.id} benefit={benefit} />
            ))}
        </div>
    );
};


export const Benefits = ({activeEmployee}) => {
    const [benefitsData, setBenefitsData] = useState(initialBenefits);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [tempElections, setTempElections] = useState(initialBenefits);

    const currentBenefits = benefitsData.filter(b => b.selected);

    const openModal = () => {
        setTempElections(benefitsData.map(b => ({ ...b })));
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
    };

    const handleElectionChange = (id) => {
        setTempElections(prev => 
            prev.map(benefit => 
                benefit.id === id 
                    ? { ...benefit, selected: !benefit.selected } 
                    : benefit
            )
        );
    };

    const handleSave = () => {
        setBenefitsData(tempElections);
        closeModal();
    };

    const handleClear = () => {
        setTempElections(prev => 
            prev.map(benefit => ({ ...benefit, selected: false }))
        );
    }
    
    return (
        <>
            <div className="bg-white shadow-md border text-black">
                <div className={`flex justify-between p-2 items-center mb-2 ${activeEmployee ? 'back-color text-white': 'background-color text-black'}`}>
                    <h2 className="text-sm font-bold ">My Benefits</h2>
                    {!activeEmployee &&<button 
                        onClick={openModal}
                        className="retro-btn text-sm">
                        Change Elections
                    </button>}
                </div>
                <ul className="list-disc ml-5 space-y-2 p-2">
                    {currentBenefits.length > 0 ? (
                        currentBenefits.map(benefit => (
                            <li key={benefit.id} className="text-gray-600 font-medium">
                                {benefit.name}
                            </li>
                        ))
                    ) : (
                        <p className="text-gray-500 italic">No benefits currently elected.</p>
                    )}
                </ul>
            </div>

            <RetroModal
                open={isModalOpen}
                onClose={closeModal}
                title="Change Benefit Elections"
                onSave={handleSave}
                onCliear={handleClear}>
                <ElectionsModalContent
                    elections={tempElections}
                    handleElectionChange={handleElectionChange}
                />
            </RetroModal>
        </>
    );
};