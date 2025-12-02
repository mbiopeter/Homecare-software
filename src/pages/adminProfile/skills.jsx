import React, { useState } from "react";
import { RetroModal } from "../../components/RetroModal";

const initialSkillsData = [
    "Leadership",
    "React",
    "Architecture",
];

const initialCertificationsData = [
    "AWS Certified Developer – Associate (2024)",
    "Certified Scrum Master (CSM) (2023)",
    "Project Management Professional (PMP) (2022)",
];

const SkillTag = ({ skill, onRemove, deletable }) => (
    <span className="inline-flex items-center px-3 py-1 mr-2 mb-2 text-sm font-medium text-gray-800 bg-green-400 border border-green-600 rounded-full">
        {skill}
        {deletable && (
            <button
                onClick={onRemove}
                className="ml-2 text-red-700 font-bold hover:text-red-900"
            >
                ×
            </button>
        )}
    </span>
);

const SkillsCertifications = ({ activeEmployee }) => {
    const [skills, setSkills] = useState(initialSkillsData);
    const [certs, setCerts] = useState(initialCertificationsData);

    const [isSkillsModalOpen, setSkillsModalOpen] = useState(false);
    const [isCertsModalOpen, setCertsModalOpen] = useState(false);

    // Modal forms
    const [skillsForm, setSkillsForm] = useState([]);
    const [certsForm, setCertsForm] = useState([]);

    // OPEN MODALS
    const openSkillsModal = () => {
        setSkillsForm(skills);
        setSkillsModalOpen(true);
    };

    const openCertsModal = () => {
        setCertsForm(certs);
        setCertsModalOpen(true);
    };

    // CLOSE MODALS
    const closeSkillsModal = () => setSkillsModalOpen(false);
    const closeCertsModal = () => setCertsModalOpen(false);

    // HANDLERS FOR EDITING ARRAYS
    const updateSkill = (index, value) => {
        const newSkills = [...skillsForm];
        newSkills[index] = value;
        setSkillsForm(newSkills);
    };

    const addSkill = () => setSkillsForm(prev => [...prev, ""]);

    const removeSkill = (index) => {
        setSkillsForm(prev => prev.filter((_, i) => i !== index));
    };

    const updateCert = (index, value) => {
        const newCerts = [...certsForm];
        newCerts[index] = value;
        setCertsForm(newCerts);
    };

    const addCert = () => setCertsForm(prev => [...prev, ""]);
    const removeCert = (index) => {
        setCertsForm(prev => prev.filter((_, i) => i !== index));
    };

    // SAVE FORM CONTENT
    const saveSkills = () => {
        setSkills(skillsForm.filter(item => item.trim() !== ""));
        closeSkillsModal();
    };

    const saveCerts = () => {
        setCerts(certsForm.filter(item => item.trim() !== ""));
        closeCertsModal();
    };

    return (
        <div className="space-y-6">

            {/* SKILLS SECTION */}
            <div className="bg-white shadow-md border text-gray-700">
                <div className={`flex ${activeEmployee ? 'back-color text-white': 'background-color text-black'} justify-between items-center p-2 border-b`}>
                    <h2 className="text-lg font-bold">Skills</h2>

                    {!activeEmployee && (
                        <button className="retro-btn text-sm" onClick={openSkillsModal}>
                            Add / Edit
                        </button>
                    )}
                </div>

                <div className="flex p-2 flex-wrap gap-2">
                    {skills.map((skill, index) => (
                        <SkillTag
                            key={index}
                            skill={skill}
                            deletable={false}
                        />
                    ))}
                </div>
            </div>

            {/* CERTIFICATIONS SECTION */}
            <div className="bg-white shadow-md border text-gray-900">
                <div className={`flex items-center justify-between ${!activeEmployee ? 'back-color text-white': 'background-color text-black'} p-2  border-b`}>
                    <h2 className="text-lg font-bold ">
                        Certifications
                    </h2>

                    {activeEmployee && (
                        <button className="retro-btn text-sm" onClick={openCertsModal}>
                            Add / Edit
                        </button>
                    )}
                </div>

                <ul className="list-disc ml-5 p-2 space-y-2">
                    {certs.map((cert, index) => (
                        <li key={index} className="text-gray-600 text-sm font-medium">
                            {cert}
                        </li>
                    ))}
                </ul>
            </div>

            {/* SKILLS MODAL */}
            <RetroModal
                open={isSkillsModalOpen}
                onClose={closeSkillsModal}
                title="Edit Skills"
                onSave={saveSkills}>
                <div className="p-2 space-y-4">
                    {skillsForm.map((item, index) => (
                        <div key={index} className="flex items-center gap-2">
                            <input
                                type="text"
                                value={item}
                                onChange={(e) => updateSkill(index, e.target.value)}
                                className="w-full p-2 outline-none border border-gray-400 shadow-inner"
                            />
                            <button
                                onClick={() => removeSkill(index)}
                                className="text-red-700 font-bold px-2">
                                ×
                            </button>
                        </div>
                    ))}

                    <button onClick={addSkill} className="retro-btn w-full text-sm">
                        + Add Skill
                    </button>
                </div>
            </RetroModal>

            {/* CERTIFICATIONS MODAL */}
            <RetroModal
                open={isCertsModalOpen}
                onClose={closeCertsModal}
                title="Edit Certifications"
                onSave={saveCerts}>
                <div className="p-2 space-y-4">
                    {certsForm.map((item, index) => (
                        <div key={index} className="flex items-center gap-2">
                            <input
                                type="text"
                                value={item}
                                onChange={(e) => updateCert(index, e.target.value)}
                                className="w-full p-2 border border-gray-400 outline-none shadow-inner"
                            />
                            <button
                                onClick={() => removeCert(index)}
                                className="text-red-700 font-bold px-2">
                                ×
                            </button>
                        </div>
                    ))}

                    <button onClick={addCert} className="retro-btn w-full text-sm">
                        + Add Certification
                    </button>
                </div>
            </RetroModal>

        </div>
    );
};

export default SkillsCertifications;
