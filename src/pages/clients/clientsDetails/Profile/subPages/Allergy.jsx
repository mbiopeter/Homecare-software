import React, { useState } from 'react';
import { NewAllergy } from './subPagesComponents/Popups';

const allergies = [
    {
        allergen: 'Seafood',
        type: 'Allergy',
        category: 'Food',
        reaction: 'Renal reactions',
        severity: 'Moderate',
    },
    {
        allergen: 'Seafood',
        type: 'Allergy',
        category: 'Food',
        reaction: 'Renal reactions',
        severity: 'Moderate',
    },
    {
        allergen: 'Seafood',
        type: 'Allergy',
        category: 'Food',
        reaction: 'Renal reactions',
        severity: 'Moderate',
    },
    {
        allergen: 'Seafood',
        type: 'Allergy',
        category: 'Food',
        reaction: 'Renal reactions',
        severity: 'Moderate',
    },
    {
        allergen: 'Seafood',
        type: 'Allergy',
        category: 'Food',
        reaction: 'Renal reactions',
        severity: 'Moderate',
    },
    {
        allergen: 'Seafood',
        type: 'Allergy',
        category: 'Food',
        reaction: 'Renal reactions',
        severity: 'Moderate',
    },
    {
        allergen: 'Seafood',
        type: 'Allergy',
        category: 'Food',
        reaction: 'Renal reactions',
        severity: 'Moderate',
    },
    {
        allergen: 'Seafood',
        type: 'Allergy',
        category: 'Food',
        reaction: 'Renal reactions',
        severity: 'Moderate',
    },
    {
        allergen: 'Seafood',
        type: 'Allergy',
        category: 'Food',
        reaction: 'Renal reactions',
        severity: 'Moderate',
    },
];
const Allergy = () => {
    const[showAlergies, setShowAlergies] = useState(false);

    return (
        <div className="px-6 w-full bg-gray-100 ">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-[14px] font-semibold text-gray-700">Allergies</h2>
                <button className='py-1 px-2 rounded-sm bg-[#3f0aff] cursor-pointer text-white font-bold text-[14px]' onClick={() => setShowAlergies(true)}>New</button>
            </div>
            <div className={`flex flex-row w-full gap-6`}>
                <div className={`w-full bg-white transition-all ease-linear duration-500  rounded-sm shadow-md overflow-auto`}>
                    <div className=" overflow-x-auto max-h-40">
                        <table className="min-w-full  text-sm text-gray-800">
                            <thead className="bg-[#3f0aff] text-white text-[14px] uppercase sticky top-0 z-20 ">
                                <tr>
                                    <th className="px-4 py-2 text-left">Allergen</th>
                                    <th className="px-4 py-2 text-left">Type</th>
                                    <th className="px-4 py-2 text-left">Category</th>
                                    <th className="px-4 py-2 text-left">Reaction Type/Sub Type</th>
                                    <th className="px-4 py-2 text-left">Severity</th>
                                </tr>
                            </thead>
                            <tbody>
                                {allergies.map((entry, index) => (
                                    <tr key={index} className={`${index % 2 === 1 && 'bg-gray-200'} border-b border-b-gray-300 last:border-none hover:bg-gray-50`}>
                                        <td className="px-4 py-2">{entry.allergen}</td>
                                        <td className="px-4 py-2">{entry.type}</td>
                                        <td className="px-4 py-2">{entry.category}</td>
                                        <td className="px-4 py-2">{entry.reaction}</td>
                                        <td className="px-4 py-2">{entry.severity}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            <NewAllergy showAlergies={showAlergies} setShowAlergies={setShowAlergies} />
        </div>
    );
};

export default Allergy;
