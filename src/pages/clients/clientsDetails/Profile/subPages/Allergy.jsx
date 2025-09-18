import React, { useState } from 'react';
import { NewAllergy } from './subPagesComponents/Popups';
import { sortData, toggleSort } from "../../../../../utils/sorting";
import { ArrowDownUp } from 'lucide-react';

const Allergy = ({selectedClient}) => {
    const[showAlergies, setShowAlergies] = useState(false);

    const allergies =
    selectedClient?.clientHealthHistory?.allergys
        ?.filter(
        (item) =>
            item.allergicTo?.trim() !== "" ||
            item.typeOfReaction?.trim() !== "" ||
            item.tag?.trim() !== ""
        )
        .map((item) => ({
        allergen: item.allergicTo || "Unknown",
        type: "Allergy",
        category: item.tag || "Uncategorized",
        reaction: item.typeOfReaction || "Not specified",
        severity: "Moderate",
    })) || [];

    const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

    const sortedItems = sortData(allergies, sortConfig);

    const requestSort = (key) => {
        setSortConfig(toggleSort(sortConfig, key));
    };


    return (
        <div className="px-2 w-full bg-gray-100 ">
            <div className="flex flex-col mt-2 md:flex-row items-stretch md:items-center justify-between p-2 mb-2 border background-color">
                <h2 className="text-[14px] font-semibold text-gray-700">Allergies</h2>
                <button className='retro-btn back-color text-white' onClick={() => setShowAlergies(true)}>New</button>
            </div>
            <div className={`flex flex-row w-full gap-6 min-h-[62vh]`}>
                <div className={`w-full bg-white transition-all ease-linear duration-500  border overflow-auto`}>
                    <div className=" overflow-x-auto md:max-h-40">
                        <table className="min-w-full  text-sm text-gray-800">
                            <thead className="back-color text-white text-[14px] uppercase sticky top-0 z-20 ">
                                <tr>
                                    <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Allergen
                                            <ArrowDownUp size={12} onClick={() => requestSort('allergen')} />
                                        </div>
                                    </th>
                                    <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Type
                                            <ArrowDownUp size={12} onClick={() => requestSort('type')} />
                                        </div>
                                    </th>
                                    <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Category
                                            <ArrowDownUp size={12} onClick={() => requestSort('category')} />
                                        </div>
                                    </th>
                                    <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Reaction Type
                                            <ArrowDownUp size={12} onClick={() => requestSort('reaction')} />
                                        </div>
                                    </th>
                                    <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Severity
                                            <ArrowDownUp size={12} onClick={() => requestSort('severity')} />
                                        </div>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {sortedItems.map((entry, index) => (
                                    <tr key={index} className={`background-color border-b  last:border-none hover:table-background-color`}>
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
