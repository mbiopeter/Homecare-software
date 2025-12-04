import React, { useEffect, useState } from "react";
import axios from "axios";
import { RetroModal } from "../../components/RetroModal";
import { ToastModal } from "../../components/ToastModal";
import { handleFetchSpecificDetails } from "../../api/AllCaregiversApi";

const apiBaseUrl = "https://api.clockincare.com";

const SkillTag = ({ skill, deletable, onRemove }) => (
    <span className="inline-flex items-center px-3 py-1 mr-2 mb-2 text-sm font-medium text-gray-800 bg-green-400 border border-green-600 rounded-full">
        {skill.name}
        {deletable && (
            <button
                onClick={onRemove}
                className="ml-2 text-red-700 font-bold hover:text-red-900">
                ×
            </button>
        )}
    </span>
);

const SkillsCertifications = ({ activeEmployee, userId }) => {
    const [skills, setSkills] = useState([]);
    const [certs, setCerts] = useState([]);

    const [skillsForm, setSkillsForm] = useState([]);
    const [certsForm, setCertsForm] = useState([]);

    const [isSkillsModalOpen, setSkillsModalOpen] = useState(false);
    const [isCertsModalOpen, setCertsModalOpen] = useState(false);

    const [showPopUp, setShowPopUp] = useState(false);
    const [popUpTitle, setPopUpTitle] = useState("");
    const [popUpMessage, setPopUpMessage] = useState("");

    const [loading, setLoading] = useState(false);
    const token = localStorage.getItem("token");

    /* ───────────────────────────────────────────────────────────────
     * FETCH SKILLS ONLY (certs now have NO endpoint)
     * ─────────────────────────────────────────────────────────────── */
    const fetchSkills = async () => {
        try {
            const res = await axios.get(`https://api.clockincare.com/Skill/Size1/list`, {
                headers: { 
                    Authorization: `Bearer ${token}` 
                }
            });
            setSkills(res.data || []);
        } catch (err) {
            console.error("Fetch skills error:", err);
        }
    };

    useEffect(() => {
        fetchSkills();
    }, []);

    /* ───────────────────────────────────────────────────────────────
     * MODALS
     * ─────────────────────────────────────────────────────────────── */
    const openSkillsModal = () => {
        setSkillsForm(skills.map(s => s.name));
        setSkillsModalOpen(true);
    };

    const openCertsModal = () => {
        setCertsForm(certs.map(c => c.name));
        setCertsModalOpen(true);
    };

    const closeSkillsModal = () => setSkillsModalOpen(false);
    const closeCertsModal = () => setCertsModalOpen(false);

    /* ───────────────────────────────────────────────────────────────
     * FORMS
     * ─────────────────────────────────────────────────────────────── */
    const updateSkill = (index, value) =>
        setSkillsForm(prev => prev.map((s, i) => (i === index ? value : s)));

    const addSkill = () => setSkillsForm(prev => [...prev, ""]);
    const removeSkill = index =>
        setSkillsForm(prev => prev.filter((_, i) => i !== index));

    const updateCert = (index, value) =>
        setCertsForm(prev => prev.map((c, i) => (i === index ? value : c)));

    const addCert = () => setCertsForm(prev => [...prev, ""]);
    const removeCert = index =>
        setCertsForm(prev => prev.filter((_, i) => i !== index));

    /* ───────────────────────────────────────────────────────────────
     * SAVE SKILLS (API)
     * ─────────────────────────────────────────────────────────────── */
    
    const saveSkills = async () => {
        setLoading(true);

        try {
            const cleaned = skillsForm
                .map(s => s.trim())
                .filter(s => s !== "");

            const original = skills; // skills fetched from API on page load

            const toPatch = [];
            const toCreate = [];
            const toDelete = [];

            // 1. Determine which skills exist and should be updated
            cleaned.forEach(name => {
                const existing = original.find(s => s.name.toLowerCase() === name.toLowerCase());
                if (existing) {
                    toPatch.push({
                        ...existing,
                        name,
                        user: { userId }
                    });
                } else {
                    toCreate.push({
                        name,
                        level: "BEGINNER",
                        user: { userId }
                    });
                }
            });

            // 2. Determine which skills should be removed
            original.forEach(existingSkill => {
                const stillExists = cleaned.some(
                    name => name.toLowerCase() === existingSkill.name.toLowerCase()
                );
                if (!stillExists) {
                    toDelete.push(existingSkill.skillId);
                }
            });

            console.log("PATCH:", toPatch);
            console.log("CREATE:", toCreate);
            console.log("DELETE:", toDelete);

            const headers = { Authorization: `Bearer ${token}` };

            // 3. Perform all operations in parallel
            const promises = [];

            // PATCH existing skills
            toPatch.forEach(skill =>
                promises.push(
                    axios.patch(`${apiBaseUrl}/Skill/${skill.skillId}`, skill, { headers })
                )
            );

            // CREATE new skills
            toCreate.forEach(skill =>
                promises.push(
                    axios.post(`${apiBaseUrl}/Skill`, skill, { headers })
                )
            );

            // DELETE removed skills
            toDelete.forEach(id =>
                promises.push(
                    axios.delete(`${apiBaseUrl}/Skill/${id}`, { headers })
                )
            );

            await Promise.all(promises);

            // Refresh after operations
            await fetchSkills();

            setPopUpTitle("Skills Updated");
            setPopUpMessage("Skills saved successfully!");
            setShowPopUp(true);
            closeSkillsModal();

        } catch (err) {
            console.error("Skill save error:", err);
            setPopUpTitle("Error");
            setPopUpMessage("Unable to save skills. Try again.");
            setShowPopUp(true);
        } finally {
            setLoading(false);
        }
    };

    /* ───────────────────────────────────────────────────────────────
     * SAVE CERTIFICATIONS (LOCAL ONLY — NO API ANYMORE)
     * ─────────────────────────────────────────────────────────────── */
    const saveCerts = () => {
        const cleaned = certsForm
            .filter(c => c.trim() !== "")
            .map(name => ({ name }));

        setCerts(cleaned);

        setPopUpTitle("Certifications Updated");
        setPopUpMessage("Certifications saved successfully!");
        setShowPopUp(true);
        closeCertsModal();
    };

    /* ─────────────────────────────────────────────────────────────── */

    return (
        <>
            {showPopUp && (
                <ToastModal
                    title={popUpTitle}
                    message={popUpMessage}
                    onClose={() => setShowPopUp(false)}
                />
            )}

            <div className="space-y-6">

                {/* SKILLS */}
                <div className="bg-white shadow-md border text-gray-700">
                    <div className={`flex ${activeEmployee ? "back-color text-white" : "background-color text-black"} justify-between items-center p-2 border-b`}>
                        <h2 className="text-lg font-bold">Skills</h2>

                        {!activeEmployee && (
                            <button className="retro-btn text-sm" onClick={openSkillsModal}>
                                Add / Edit
                            </button>
                        )}
                    </div>

                    <div className="flex p-2 flex-wrap gap-2">
                        {skills.map((skill, index) => (
                            <SkillTag key={index} skill={skill} deletable={false} />
                        ))}
                    </div>
                </div>

                {/* CERTIFICATIONS */}
                <div className="bg-white shadow-md border text-gray-900">
                    <div className={`flex items-center justify-between ${!activeEmployee ? "back-color text-white" : "background-color text-black"} p-2 border-b`}>
                        <h2 className="text-lg font-bold">Certifications</h2>

                        {activeEmployee && (
                            <button className="retro-btn text-sm" onClick={openCertsModal}>
                                Add / Edit
                            </button>
                        )}
                    </div>

                    <ul className="list-disc ml-5 p-2 space-y-2">
                        {certs.map((cert, index) => (
                            <li key={index} className="text-gray-600 text-sm font-medium">
                                {cert.name}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* SKILLS MODAL */}
                <RetroModal
                    open={isSkillsModalOpen}
                    onClose={closeSkillsModal}
                    title="Edit Skills"
                    onSave={saveSkills}
                >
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
                                    className="text-red-700 font-bold px-2"
                                >
                                    ×
                                </button>
                            </div>
                        ))}

                        <button onClick={addSkill} className="retro-btn w-full text-sm">
                            + Add Skill
                        </button>
                    </div>
                </RetroModal>

                {/* CERTIFICATION MODAL */}
                <RetroModal
                    open={isCertsModalOpen}
                    onClose={closeCertsModal}
                    title="Edit Certifications"
                    onSave={saveCerts}
                >
                    <div className="p-2 space-y-4">
                        {certsForm.map((item, index) => (
                            <div key={index} className="flex items-center gap-2">
                                <input
                                    type="text"
                                    value={item}
                                    onChange={(e) => updateCert(index, e.target.value)}
                                    className="w-full p-2 outline-none border border-gray-400 shadow-inner"
                                />
                                <button
                                    onClick={() => removeCert(index)}
                                    className="text-red-700 font-bold px-2"
                                >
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
        </>
    );
};

export default SkillsCertifications;
