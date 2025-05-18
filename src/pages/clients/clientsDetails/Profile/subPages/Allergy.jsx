import React, { useState } from 'react';

const allergies = [
    {
        allergen: 'Seafood',
        type: 'Allergy',
        category: 'Food',
        reaction: 'Renal reactions',
        severity: 'Moderate',
    },
];
const inputs =['allergen','type','category','reaction','severity']
const Allergy = () => {
    const [newStatus, setNewStatus] = useState(false);
    const [alergyFields, setAlergyFields] = useState({
        allergen:'',
        type:'',
        category:'',
        reaction:'',
        severity:'',
    });
    const handleChange = (name, value) => {
        setAlergyFields(prev => ({
            ...prev,
            [name]:value
        }))
    }
    return (
        <div className="p-6 w-full bg-gray-100 ">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-[18px] font-semibold text-gray-700">Allergies</h2>
                <button onClick={() => setNewStatus(true)} className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-1 rounded-sm cursor-pointer shadow">
                    New
                </button>
            </div>
            <div className={`flex flex-row w-full gap-6`}>
                <div className={`${newStatus ? 'w-[75%]': 'w-full'} bg-white transition-all ease-linear duration-500  rounded-sm shadow-md overflow-hidden`}>
                    <div className="overflow-x-auto">
                        <table className="min-w-full text-sm text-gray-800">
                            <thead className="bg-[#3CB371] text-white text-[14px] uppercase">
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
                <div className={`${newStatus ? 'w-[25%]': 'w-0 hidden'} transition-all ease-linear duration-500  bg-white rounded-sm p-4 flex flex-col gap-2 shadow-md overflow-hidden`}>
                    <span className='text-[14px] text-gray-700 font-[700]'>New Allergy</span>
                    {inputs.map((item,index) => (
                        <div key={index} className="flex flex-col min-w-[200px]">
                            <label className="text-sm text-gray-600 mb-1 capitalize">{item}</label>
                            <input
                                value={alergyFields.item}
                                onChange={e => handleChange(field, e.target.value)}
                                className={`p-2 w-full text-sm rounded border outline-none border-gray-300`}
                                type="text"/>
                        </div>
                    ))}
                    <button className="bg-[#3CB371] hover:bg-[#85bb9d] text-white text-[14px] px-4 py-2 rounded-sm cursor-pointer shadow">
                        Submit
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Allergy;
