import React, { useState } from 'react';
import { FormInput } from './InputFields';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { Delete } from '@mui/icons-material';

const chronicDiseases = [
    'Anemia','Asthma','Artery Disease','Arthritis, Osteo','Athritis, Rheumatoid','Bronchititis','Cholecystitis','Chronic obstructive','cirhosis','communicable disease','Congestive Heart Failure','Coronary Heart Disease','Emphysema','Glaucoma','Gout','Hemophilia','Hernia','Hypertension','Irritable Bowel Syndrome','Multiple Sclerosis','Osteoporosis','Parkinsons Disease','Psoriasis','Renal Failure','Seizure Disorder','Thyroid Disease','Venous insufficiency','Vision Disturbance','Cancer','Tuberclosis','Recurrent','Stroke','Other:'
];
const childHoodIllness = [
    'Measles','Mumps','Rubeils','Chicken pox','Pertusis','Influenza','Ear infection','Throat infection'
];

const HealthHistory = () => {
    const [selectedOptions, setSelectedOptions] = useState([]);
    const [expandChronic, setExpandChronic] = useState(false);
    const [expandEarly, setExpandEarly] = useState(false);
    const [selectedEarlyOptions, setSelectedEarlyOptions] = useState([]);

    const handleCheckboxChange = (option) => {
        setSelectedOptions((prevSelected) =>
            prevSelected.includes(option)
                ? prevSelected.filter(item => item !== option)
                : [...prevSelected, option]
        );
    };

    const handleCheckboxEarlyChange = (option) => {
        setSelectedEarlyOptions((prevSelected) =>
            prevSelected.includes(option)
                ? prevSelected.filter(item => item !== option)
                : [...prevSelected, option]
        );
    };


    const [treatmentHistory, setTreatmentHistory] = useState([
        {date: '', title: '', treatmentName: '', treatedBy: '', description: '' }
    ]);
    const handleAddTreatment = () => setTreatmentHistory(prev => [...prev, { date: '', title: '', treatmentName: '', treatedBy: '', description: '' }]);
    const handleRemoveTreatment = (i) => setTreatmentHistory(prev => prev.filter((_, index) => index !== i));


    const [staticTreatmentHistory, setStaticTreatmentHistory] = useState({
        reason:'',
        presentingHealthStatus:''
    })

    return (
        <div className="flex flex-col gap-4">
            <FormInput label="Reason For Seaking Home Care" name="date" type="text" value={staticTreatmentHistory.reason}  />
            <FormInput label="Presenting Health Status" name="date" type="text" value={staticTreatmentHistory.presentingHealthStatus} />
            <div onClick={() => setExpandChronic(!expandChronic)} className='w-full cursor-pointer  p-2 bg-gray-100 shadow-sm flex items-center border border-gray-200 justify-between'>
                <span className='text-sm text-gray-700'>Chronic Illnesses(Check all that Apply)</span>
                {expandChronic ? <RemoveIcon  fontSize='medium' className='text-gray-700'/> :<AddIcon  fontSize='medium' className='text-gray-700'/>}
            </div>
            <div className={`${expandChronic ? 'h-[80vh]' : 'h-0 overflow-hidden transition-all ease-linear duration-300'} flex-col gap-2 px-4`}>
                <div className={` w-[95%] grid grid-cols-2 pt-2 gap-2 `}>
                    {chronicDiseases.map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 wrap'>
                            <input
                                type="checkbox"
                                checked={selectedOptions.includes(item)}
                                onChange={() => handleCheckboxChange(item)}/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <div className='flex flex-row gap-2 py-2 wrap'>
                    <span className='text-sm text-gray-700 font-bold'>Female:</span>
                    {['Dysfunctional Uterine Bleeding','Fibrocystic Breast Disease','Premenstrual Syndrome'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-2 wrap'>
                            <input
                                type="checkbox"/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <div className='flex flex-row pb-2 gap-5 wrap'>
                    <span className='text-sm text-gray-700 font-bold'>Male:</span>
                    {['Prostrate Disease'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-2 wrap'>
                            <input
                                type="checkbox"/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
            </div>
            <span className='text-sm  capitalize text-gray-700 border-gray-400'>Alergies to medicine/Food/medical products/others</span>
            <div className='w-full grid grid-cols-2 gap-0'>
                <span className='text-[12px] font-bold capitalize text-gray-700 border border-gray-400 p-1  border-t-[2px]'>Allergic To</span>
                <span className='text-[12px] font-bold capitalize text-gray-700 border border-gray-400 p-1 border-r-[2px] border-t-[2px]'>Type of reaction</span>

                <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-gray-400 p-1'></textarea>
                <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-r-[2px] border-gray-400 p-1'></textarea>

                <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-gray-400 p-1'></textarea>
                <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-r-[2px] border-gray-400 p-1'></textarea>

                <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-gray-400 p-1'></textarea>
                <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-r-[2px] border-gray-400 p-1'></textarea>

                <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-gray-400 p-1 '></textarea>
                <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-r-[2px] border-gray-400 p-1 '></textarea>
            </div>
            {treatmentHistory.map((entry, i) => (
                <fieldset className=' border border-gray-300 rounded '>
                    <legend className="text-sm font-semibold ml-5 text-gray-700 px-1">Past Medical history</legend>
                    <div className="relative  p-4 grid grid-cols-2 gap-2">
                        {i !== 0 &&<button onClick={() => handleRemoveTreatment(i)} className="text-red-500  text-sm absolute top-2 right-2">
                            <Delete />
                        </button>}
                        <FormInput label="Date" name="date" type="date" value={entry.date} onChange={e => handleTreatmentChange(i, 'date', e.target.value)} />
                        <FormInput label="Title" name="title" value={entry.title} onChange={e => handleTreatmentChange(i, 'title', e.target.value)} />
                        <FormInput label="Treatment Name" name="treatmentName" value={entry.treatmentName} onChange={e => handleTreatmentChange(i, 'treatmentName', e.target.value)} />
                        <FormInput label="Treated By" name="treatedBy" value={entry.treatedBy} onChange={e => handleTreatmentChange(i, 'treatedBy', e.target.value)} />
                        <FormInput label="Description" name="description" value={entry.description} onChange={e => handleTreatmentChange(i, 'description', e.target.value)} />
                        
                    </div>
                </fieldset>
            ))}
            <button onClick={handleAddTreatment} className="self-start px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200">+ Add Health History</button>
            <div onClick={() => setExpandEarly(!expandEarly)} className='w-full cursor-pointer  p-2 bg-gray-100 shadow-sm flex items-center border border-gray-200 justify-between'>
                <span className='text-sm text-gray-700'>Childhood illnesses(Check all that appy)</span>
                {expandEarly ? <RemoveIcon  fontSize='medium' className='text-gray-700'/> :<AddIcon  fontSize='medium' className='text-gray-700'/>}
            </div>
            <div className={`${expandEarly ? 'h-[25vh]' : 'h-0 overflow-hidden'} w-[95%] grid grid-cols-2 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                {childHoodIllness.map((item,index) => (
                    <div key={index} className='flex flex-row gap-5 items-center wrap'>
                        <input
                            type="checkbox"
                            checked={selectedEarlyOptions.includes(item)}
                            onChange={() => handleCheckboxEarlyChange(item)}/>
                        <span className='text-sm text-gray-700'>{item}</span>
                    </div>
                ))}
            </div>

            
            <span className='text-sm  capitalize text-gray-700 border-gray-400'>Major Health History</span>
            <div className='w-full grid grid-cols-4 gap-0'>
                <span className=''></span>
                <span className='text-[12px] font-bold capitalize text-gray-700 border border-gray-400 p-1  border-t-[2px]  border-l-[2px]'>Name and Type</span>
                <span className='text-[12px] font-bold capitalize text-gray-700 border border-gray-400 p-1  border-t-[2px]'>Date/year</span>
                <span className='text-[12px] font-bold capitalize text-gray-700 border border-gray-400 p-1 border-r-[2px] border-t-[2px]'>Resedual Problems</span>

                <span className='text-[12px] font-bold capitalize text-gray-700 border border-gray-400 p-1  border-t-[2px]  border-l-[2px]'>Previous medical condition or problem</span>
                <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-gray-400 p-1'></textarea>
                <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-gray-400 p-1'></textarea>
                <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-r-[2px] border-gray-400 p-1'></textarea>

                <span className='text-[12px] font-bold capitalize text-gray-700 border border-gray-400 p-1 border-l-[2px]'>Acidents/ injuries</span>
                <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-gray-400 p-1'></textarea>
                <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-gray-400 p-1'></textarea>
                <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-r-[2px] border-gray-400 p-1'></textarea>

                <span className='text-[12px] font-bold capitalize text-gray-700 border border-gray-400 p-1 border-l-[2px]'>Previous Hospitalization</span>
                <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-gray-400 p-1'></textarea>
                <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-gray-400 p-1'></textarea>
                <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-r-[2px] border-gray-400 p-1'></textarea>

                <span className='text-[12px] font-bold capitalize text-gray-700 border border-gray-400 p-1 border-l-[2px] '>Sugeries</span>
                <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-gray-400 p-1 '></textarea>
                <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-gray-400 p-1 '></textarea>
                <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-r-[2px] border-gray-400 p-1 '></textarea>
            </div>
            <span className='text-sm  capitalize text-gray-700 border-gray-400'>Immunisations Records</span>
            <div className='w-full flex flex-col'>
                <div className='grid grid-cols-2 gap-2 border border-gray-400 '>
                    <span className='text-sm text-gray-700 font-bold border-r border-r-gray-400 p-2'>Immunization</span>
                    <span className='text-sm text-gray-700 font-bold p-2'>Date/s</span>
                </div>
                {['Diphtheria','Pertusis','Tetanus','Inactivated poliomyclitis(IPV)','Haemophilus influenza type b (Hib)','Hepatitis B','Meningococcal conjugate vaccine (MCV)','Pneumococcal','Measles, mumps, rubella (MMR)', 'Varicella', 'Influenza vaccine', 'Hepatitis A','Human papillomavirus(HPV)'].map((item,index) => (
                    <div key={index} className='grid grid-cols-2 gap-2 border border-gray-400  h-20'>
                        <span className='text-sm text-gray-700 font-normal border-r border-r-gray-400 p-2'>{item}</span>
                        <textarea className='w-full py-2 resize-none border-none text-[15px] text-gray-700 outline-none' type="text" />
                    </div>
                ))}
            </div>
            <span className='text-sm  capitalize text-gray-700 border-gray-400'>Last Examination</span>
            <div className='w-full flex flex-col'>
                <div className='grid grid-cols-3 gap-2 border border-gray-400 '>
                    <span className='text-sm text-gray-700 font-bold border-r border-r-gray-400 p-2'>Last examinations</span>
                    <span className='text-sm text-gray-700 font-bold p-2 border-r border-r-gray-400'>Date/s</span>
                    <span className='text-sm text-gray-700 font-bold p-2'>Outcome</span>
                </div>
                {['Last Physical','Last Vision','Last Dental','other(describe)'].map((item,index) => (
                    <div key={index} className='grid grid-cols-3 gap-2 border border-gray-400  h-20'>
                        <span className='text-sm text-gray-700 font-normal border-r border-r-gray-400 p-2'>{item}</span>
                        <div className='border-r border-r-gray-400'>
                            <textarea className='w-full py-2 resize-none border-none text-[15px] text-gray-700 outline-none ' type="text" />
                        </div>
                        <textarea className='w-full py-2 resize-none border-none text-[15px] text-gray-700 outline-none' type="text" />
                    </div>
                ))}
                <div className='grid grid-cols-1 gap-2 border border-gray-400  h-10'>
                    <span className='text-sm text-gray-700 font-bold bg-gray-300 border-r border-r-gray-400 p-2'>Women Only</span>
                </div>
                {['Last Mestrual Period (LMP)','Last Pregnancy','Last Pap Smear'].map((item,index) => (
                    <div key={index} className='grid grid-cols-3 gap-2 border border-gray-400  h-20'>
                        <span className='text-sm text-gray-700 font-normal border-r border-r-gray-400 p-2'>{item}</span>
                        <div className='border-r border-r-gray-400'>
                            <textarea className='w-full py-2 resize-none border-none text-[15px] text-gray-700 outline-none ' type="text" />
                        </div>
                        <textarea className='w-full py-2 resize-none border-none text-[15px] text-gray-700 outline-none' type="text" />
                    </div>
                ))}
            </div>
            <span className='text-sm  capitalize text-gray-700 border-gray-400'><span className='font-bold'>Family history</span> (Indicate age and current health. If deceased, indicate age and couse of death.)</span>
            <div className='w-full flex flex-col'>
                <div className='grid grid-cols-3 gap-2 border border-gray-400 '>
                    <span className='text-sm text-gray-700 font-bold border-r border-r-gray-400 p-2'>Persona</span>
                    <span className='text-sm text-gray-700 font-bold p-2  border-r border-r-gray-400'>Age</span>
                    <span className='text-sm text-gray-700 font-bold p-2'>
                        Current Health<br/>
                        A&W = alive and well        Deceased<br />
                        Chronic Problem(describe)   UmK = Unknown
                        </span>
                </div>
                {['Mother','Father','Maternal Grandmother','Marternal GrandFather','Paternal Grandmother','Paternal Grandmother','Maternal Aunts/Uncles','Paternal Aunts/Uncles','Sister 1', 'Sister 2','Sister 3', 'Brother 1', 'Brother 2','Brother 3'].map((item,index) => (
                    <div key={index} className='grid grid-cols-3 gap-2 border border-gray-400  h-20'>
                        <span className='text-sm text-gray-700 font-normal border-r border-r-gray-400 p-2'>{item}</span>
                        <div className='border-r border-r-gray-400'>
                            <textarea className='w-full py-2 resize-none border-none text-[15px] text-gray-700 outline-none ' type="text" />
                        </div>
                        
                        <textarea className='w-full py-2 resize-none border-none text-[15px] text-gray-700 outline-none' type="text" />
                    </div>
                ))}
            </div>
            <fieldset className='border flex flex-col gap-2 border-gray-400 rounded p-2'>
                <legend className="text-sm font-semibold ml-5 text-gray-700 px-1">Personal and Phychological History</legend>
                <FormInput label="Family/ Social Relationships (significant others)" />
                <span className='text-sm -p-l-1 capitalize text-gray-700 border-gray-400'>Personal and Phychological History</span>
                <textarea className='w-full py-2 border border-gray-300 p-2 resize-none  text-[15px] text-gray-700 outline-none' type="text" />
                <span className='text-sm -p-l-1 capitalize text-gray-700 border-gray-400'>Funtional Ability (indicates ability to indipendently perform following self care activities)</span>
                <div className={`h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                    {['Dressing','Toiletting','Bathing','Eating','Ambulating','Shopping','Cooking','HouseKeeping'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input
                                type="checkbox"/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="If unable Indicate" />
                <span className='text-sm -p-l-1 capitalize text-gray-700 border-gray-400'>Mental Health</span>
                <textarea className='w-full py-2 border border-gray-300 p-2 resize-none  text-[15px] text-gray-700 outline-none' type="text" />
                <span className='text-sm -p-l-1 capitalize text-gray-700 border-gray-400'>Personal Habits</span>
                <div className='flex flex-row justify-between'>
                    <div className='pt-3 flex-row justify-center wrap gap-2 item-center'>
                        <input type="checkbox" />
                        <span className='pl-2 text-sm -p-l-1 capitalize text-gray-700 border-gray-400'>
                        Tobacco/marijuana use
                        </span>
                    </div>
                    <div className='flex pl-2 flex-row wrap gap-2 item-center '>
                        <label className='text-sm text-gray-700'>
                        Packs Per Day
                        <input
                            type="number"
                            className='block w-full border rounded border-gray-300 p-1 text-sm text-gray-700 outline-none'
                            placeholder="0"
                        />
                        </label>
                    </div>
                    <div className='flex pl-2 flex-row wrap gap-2 item-center '>
                        <label className='text-sm text-gray-700'>
                        Years Smoked
                        <input
                            type="number"
                            className='block w-full border border-gray-300 rounded p-1 text-sm text-gray-700  outline-none'
                            placeholder="0"
                        />
                        </label>
                    </div>
                </div>
                <div className='flex flex-row gap-15'>
                    <div className=' pt-3  flex-row  gap-2 item-center'>
                        <input type="checkbox" />
                        <span className='pl-2 text-sm -p-l-1 capitalize text-gray-700 border-gray-400'>
                        Alcohol intake
                        </span>
                    </div>
                    <div className='flex pl-2 flex-row wrap gap-2 item-center '>
                        <label className='text-sm text-gray-700'>
                        Drinks per day
                        <input
                            type="number"
                            className='block w-full border border-gray-300 rounded p-1 text-sm text-gray-700  outline-none'
                            placeholder="0"
                        />
                        </label>
                    </div>
                </div>
                <div className='flex flex-row gap-15'>
                    <div className=' pt-3  flex-row  gap-2 item-center'>
                        <input type="checkbox" />
                        <span className='pl-2 text-sm -p-l-1 capitalize text-gray-700 border-gray-400'>
                        Recreational drug use:
                        </span>
                    </div>
                    <div className='flex pl-2 flex-row wrap gap-2 item-center '>
                        <label className='text-sm text-gray-700'>
                        Describe
                        <input
                            type="text"
                            className='block w-full border border-gray-300 rounded p-1 text-sm text-gray-700  outline-none'
                        />
                        </label>
                    </div>
                </div>
                <div className='flex flex-row gap-15'>
                    <div className=' pt-3  flex-row  gap-2 item-center'>
                        <input type="checkbox" />
                        <span className='pl-2 text-sm -p-l-1 capitalize text-gray-700 border-gray-400'>
                        Deny use of any above
                        </span>
                    </div>
                </div>
                <span className='text-sm -p-l-1 capitalize text-gray-700 border-gray-400'>Health Promotion</span>
                <div className='flex flex-col gap-4 pt-4 h-auto '>
                    <FormInput label="Excersice (type/frequency):" name="alery"  />
                    <FormInput label="Self-examination (type/frequency):" name="alery"  />
                    <FormInput label="Oral hygine practice (frequency of brushing/flossing)" name="alery"  />
                </div>
                <span className='text-sm -p-l-1 capitalize text-gray-700 border-gray-400'>Date of last screening examination (blood pressure, prostrate,breat,glucose)</span>
                <textarea className='w-full py-2 border border-gray-300 p-2 resize-none  text-[15px] text-gray-700 outline-none' type="text" />
                <span className='text-sm -p-l-1 capitalize text-gray-700 border-gray-400'>Environment (iclude living and work enviroment)</span>
                <textarea className='w-full py-2 border border-gray-300 p-2 resize-none  text-[15px] text-gray-700 outline-none' type="text" />

                <span className='text-sm  capitalize text-gray-700 border-gray-400'>Review of Sytem (Check all that apply and comment below)</span>
                <span className='text-sm  capitalize text-gray-700 border-gray-400'>General Sytems:</span>

                <div className={`h-auto w-full grid grid-cols-2 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                    {['Pain','Fatique','Weakness','Fever','Problems Sleeping','Unexplained changes in weight','Dryness of skin or Hair','Intolerance of Heat/Cold','Excessive Thirst','Denies all the above'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input
                                type="checkbox"/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment"  /><br />
                <span className='text-sm  capitalize text-gray-700 border-gray-400'>Integumentary System:</span>
                <div className={`h-auto w-full grid grid-cols-2 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                    {['Changes in skin Color/texture','Excessive bruising','Itching','Skin lesions','Sores that do not heal','changes in mole','Recent hair loss','changes in nails or hair texture','Do you see sunscreen?','How much sun exposure do you experience?','Excessive diaphoresis','Areas of breakdown','denies all of the above'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input
                                type="checkbox"/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment"  /><br />
                <span className='text-sm  capitalize text-gray-700 border-gray-400'>Eyes:</span>
                <div className={`h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                    {['Changes in vision','Discharge','Excessive tearing','Eye pain','Sensitivity to light','Flashing lights','Halos around lights','Difficulty reading','Do you wear corrective lenses?','Contact lenses','Eye glasses','Denies all above'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input
                                type="checkbox"/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment"  /><br />
                <span className='text-sm  capitalize text-gray-700 border-gray-400'>Nose, Nasopharynx, Sinuses</span>
                <div className={`h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                    {['Changes in vision','Discharge','Excessive tearing','Eye pain','Sensitivity to light','Flashing lights','Halos around lights','Difficulty reading','Do you wear corrective lenses?','Contact lenses','Eye glasses','Denies all above'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input
                                type="checkbox"/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment"  /><br />

                <span className='text-sm capitalize text-gray-700 border-gray-400'>Nose, Nasopharynx, Sinuses</span>
                <div className={`h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                    {['Nasal discharge','Frequent nosebleeds','Sneezing','Nasal obstruction','Sinus pain','Postnasal drip','Change in smell','Snoring','Denies all of the above'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input type="checkbox"/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment_nose"  /><br />

                <span className='text-sm capitalize text-gray-700 border-gray-400'>Mouth/Oropharynx</span>
                <div className={`h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                    {['Sore throat','Sore in mouth','Bleeding gums','Change in taste','Trouble chewing','Trouble swallowing','Dental prosthesis','Change in voice','Denies all of the above'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input type="checkbox"/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment_mouth"  /><br />

                <span className='text-sm capitalize text-gray-700 border-gray-400'>Neck</span>
                <div className={`h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                    {['Lymph node enlargement','Swelling or mass in neck','Neck pain','Neck stiffness','Denies all of the above'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input type="checkbox"/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment_neck"  /><br />

                <span className='text-sm capitalize text-gray-700 border-gray-400'>Breasts</span>
                <div className={`h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                    {['Pain','Swelling','Lumps or masses','Change in appearance','Nipple discharge','Denies all of the above'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input type="checkbox"/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment_breasts"  /><br />

                <span className='text-sm capitalize text-gray-700 border-gray-400'>Respiratory System</span>
                <div className={`h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                    {['Frequent colds','Shortness of breath','Wheezing','Pain with breathing','Cough','Coughing up blood','Night sweats','Home Oxygen','Exposure to noxious fumes','Sputum Production (Color, Consistency, Amount)','Denies all of the above'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input type="checkbox"/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment_respiratory"  /><br />

                <span className='text-sm capitalize text-gray-700 border-gray-400'>Cardiovascular System</span>
                <div className={`h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                    {[
                        'Chest pain','Palpitations','Dyspnea','Dyspnea during sleep','Edema','Coldness to extremities',
                        'Discoloration','Varicose veins','Leg pain with activity','Paresthesia','Hypertension','Heart Conditions',
                        'Phlebitis','Rheumatic fever','Denies all of the above'
                    ].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input type="checkbox"/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment_cardiovascular"  /><br />

                <span className='text-sm capitalize text-gray-700 border-gray-400'>Gastrointestinal System</span>
                <div className={`h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                    {[
                        'Pain','Heartburn','Nausea/vomiting','Vomiting blood','Jaundice','Change in appetite',
                        'Diarrhea','Constipation','Flatus','Change in bowel habits','Hemorrhoids','Denies all of the above'
                    ].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input type="checkbox"/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment_gastrointestinal"  /><br />

                <span className='text-sm capitalize text-gray-700 border-gray-400'>Urinary System</span>
                <div className='h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300'>
                    {['Hesitancy','Frequency','Change in stream','Nocturia','Pain/burning with urination','Flank pain','Blood in urine','Excessive urinary volume','Decreased urinary volume','Denies all of the above'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input type="checkbox"/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment"  /><br />

                <span className='text-sm capitalize text-gray-700 border-gray-400'>Musculoskeletal System</span>
                <div className='h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300'>
                    {['Muscle pain','Weakness','Joint swelling','Joint pain','Stiffness','Limitations in range of motion','Limitations in mobility','Back pain','Tendon, ligament, muscle pain or stain','Denies all of the above'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input type="checkbox"/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment"  /><br />
        
                <span className='text-sm capitalize text-gray-700 border-gray-400'>Neurologic System</span>
                <div className='h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300'>
                    {[
                        'Pain','Seizures','Fainting','Changes in cognition','Changes in memory','Problems with coordination/movement','Tremor','Spasms',
                        'Changes in sensation','Dizziness or blackouts','Tingling/numbness/weakness','Headaches',
                        'History of stroke, residual effects, paralysis','Changes in vision','Head injury','Denies all of the above'
                    ].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input type="checkbox"/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment"  /><br />

                <span className='text-sm capitalize text-gray-700 border-gray-400'>Reproductive System</span>
                <div className='h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300'>
                    {['Lesions','Discharge','Pain or masses','Denies all of the above'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input type="checkbox"/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment"  /><br />

                <span className='text-sm capitalize text-gray-700 border-gray-400'>Females</span>
                <div className='h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300'>
                    {['Pain during menses','Heavy bleeding or prolonged menses','No menses'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input type="checkbox"/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment"  /><br />

                <span className='text-sm capitalize text-gray-700 border-gray-400'>Sexual Activity</span>
                <div className='grid grid-cols-1'>
                    <FormInput label="Are your currently involved in sexual relationship(s)?" name="comment"  /><br />
                    <FormInput label="If yes, what is the nature of relationship(s)?" name="comment"  /><br />
                    <FormInput label="Number of sexula partners in the last 3 months?" name="comment"  /><br />
                    <FormInput label="Do you protect your self from sexual transmitted deseases (STD)?" name="comment"  /><br />
                    <FormInput label="If yes, method(s) used?" name="comment"  /><br />
                    <FormInput label="Do you use birth control?" name="comment"  /><br />
                    <FormInput label="If yes, method(s) used?" name="comment"  /><br />
                </div>

                <span className='text-sm capitalize text-gray-700 border-gray-400'>Problems with Sexual Activity</span>
                <div className='h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300'>
                    {['Painful intercourse','Change in sex drive','Infertility','Impotence','Denies all of the above'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input type="checkbox"/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment"  /><br />

            </fieldset>
        </div>
    );
};

export default HealthHistory;
