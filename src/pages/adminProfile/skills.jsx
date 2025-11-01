import React from 'react';

const skillsData = [
    "Leadership",
    "React",
    "Architecture",
];

const certificationsData = [
    "AWS Certified Developer – Associate (2024)",
    "Certified Scrum Master (CSM) (2023)",
    "Project Management Professional (PMP) (2022)",
];

const SkillTag = ({ skill }) => (
    <span className="inline-flex items-center px-3 py-1 mr-2 text-sm font-medium text-gray-800 bg-green-400 border border-green-600 rounded-full">
        {skill}
    </span>
);

const SkillsCertifications = () => {
    
    const handleEdit = () => {
        alert("Opening modal to add/edit skills and certifications.");
    };

    return (
        <div className="space-y-6">
            
            <div className="background-color shadow-md border text-gray-700">
                <div className="flex justify-between items-center p-2 border-b table-background-color">
                    <h2 className="text-xl font-bold text-gray-800">Skills</h2>
                </div>
                
                <div className="flex p-2 flex-wrap gap-2">
                    {skillsData.map((skill, index) => (
                        <SkillTag key={index} skill={skill} />
                    ))}
                </div>
            </div>

            {/* Certifications Section (UPDATED) */}
            <div className="background-color shadow-md border text-gray-900">
                <h2 className="text-[18px] font-bold text-gray-800 p-2 table-background-color border-b">Certifications</h2>
                
                <ul className="list-disc ml-5 p-2 space-y-2">
                    {certificationsData.map((cert, index) => (
                        <li key={index} className="text-gray-600 text-sm font-medium">
                            {cert}
                        </li>
                    ))}
                </ul>
            </div>
            
        </div>
    );
}

// Export the component with the requested name 'skills'
export default SkillsCertifications;