import ClearIcon from '@mui/icons-material/Clear';
import { useState } from 'react';
export const NewAllergy = ({ setShowAlergies, showAlergies }) => {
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
    const inputs =['allergen','type','category','reaction','severity']
    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showAlergies ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg flex flex-col  transition-all ease-linear duration-300 ${showAlergies ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'} overflow-x-hidden`}>
                <div className='w-full flex flex-row gap-2 items-center p-2 bg-[#4D4D4DFF]'>
                    <ClearIcon className='text-white cursor-pointer' onClick={() => setShowAlergies(false)} />
                    <h6 className='text-white text-nowrap'>Add Allergy</h6>
                </div>
                <div className='flex flex-col gap-5 p-4'>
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
                    <button className="bg-[#3f0aff] hover:bg-[#3f0aff] text-white text-[14px] px-4 py-2 rounded-sm cursor-pointer shadow">
                        Submit
                    </button>
                </div>
            </div>
        </div>
    );
};