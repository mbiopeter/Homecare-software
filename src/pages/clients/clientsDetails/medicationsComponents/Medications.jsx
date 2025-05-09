import React, { useState } from 'react';
import SwapVertIcon from '@mui/icons-material/SwapVert';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
    // Sample data for EMR features
const prescriptions = [
    {
        name: "MINLARO 2.3 MG CAPSULE",
        dateFilled: "Jan 2025 12AM",
        genericName: "IXAZOMIB (IXAZOMIB CTRATE)",
        instructions: "Take one pill only",
        source: "AHS: Net care connector -PPE"
    },
    {
        name: "DEXAMETHASONE 4 MG TABLET",
        dateFilled: "Feb 2025 8AM",
        genericName: "DEXAMETHASONE",
        instructions: "Take two tablets daily",
        source: "AHS: Net care connector -PPE"
    },
    {
        name: "REVLIMID 10 MG CAPSULE",
        dateFilled: "Mar 2025 9AM",
        genericName: "LENALIDOMIDE",
        instructions: "Take with water in morning",
        source: "AHS: Net care connector -PPE"
    },
    {
        name: "ZOMETA 4 MG INJECTION",
        dateFilled: "Apr 2025 10AM",
        genericName: "ZOLEDRONIC ACID",
        instructions: "Administer via IV monthly",
        source: "AHS: Net care connector -PPE"
    },
    {
        name: "PREDNISONE 5 MG TABLET",
        dateFilled: "May 2025 11AM",
        genericName: "PREDNISONE",
        instructions: "Take after food",
        source: "AHS: Net care connector -PPE"
    },
    {
        name: "NEUPOGEN 300 MCG INJECTION",
        dateFilled: "Jun 2025 12PM",
        genericName: "FILGRASTIM",
        instructions: "Inject subcutaneously",
        source: "AHS: Net care connector -PPE"
    },
    {
        name: "COUMADIN 2 MG TABLET",
        dateFilled: "Jul 2025 6PM",
        genericName: "WARFARIN",
        instructions: "Avoid leafy greens",
        source: "AHS: Net care connector -PPE"
    },
    {
        name: "XARELTO 10 MG TABLET",
        dateFilled: "Aug 2025 4PM",
        genericName: "RIVAROXABAN",
        instructions: "Take once a day",
        source: "AHS: Net care connector -PPE"
    },
    {
        name: "ASPIRIN 81 MG TABLET",
        dateFilled: "Sep 2025 7AM",
        genericName: "ACETYLSALICYLIC ACID",
        instructions: "Take with water",
        source: "AHS: Net care connector -PPE"
    },
    {
        name: "ZITHROMAX 250 MG TABLET",
        dateFilled: "Oct 2025 3PM",
        genericName: "AZITHROMYCIN",
        instructions: "Take for 5 days",
        source: "AHS: Net care connector -PPE"
    },
    {
        name: "VANCOCIN 125 MG CAPSULE",
        dateFilled: "Nov 2025 5PM",
        genericName: "VANCOMYCIN",
        instructions: "Take 4 times daily",
        source: "AHS: Net care connector -PPE"
    },
    {
        name: "FLAGYL 500 MG TABLET",
        dateFilled: "Dec 2025 6AM",
        genericName: "METRONIDAZOLE",
        instructions: "No alcohol while taking",
        source: "AHS: Net care connector -PPE"
    }
];

export const Notifications = ({setCurrentMedicationPage}) => {
    return (
        <div className='flex flex-col gap-5 '>
            <div className='flex flex-col gap-4 shadow-lg  p-5'>
                <div className='flex flex-row justify-between items-center'>
                    <ArrowBackIcon className='text-gray-700 cursor-pointer' fontSize='medium' onClick={() => setCurrentMedicationPage('medications')}/>
                    <h6 className='font-[700] text-gray-700'>Record update Notifications</h6>

                </div>
                <p className='text-sm text-gray-700'>
                    Get notifications abaut updates on your record or send notifications to someone you trust. If you want someone you trust to get notifications about your records,<br /> <span className='text-blue-400 underline'>share your record</span> with them first so that they can see you updates.
                </p>            
                <p className='text-sm text-blue-400 underline'>
                    Learn how to share your record
                </p>            
                <p className='text-sm text-gray-700'>
                    Tell us who should be notified about your records
                </p>
                <div className='grid grid-cols-2 gap-5'>
                    <div>
                        <h6 className='font-[700] text-gray-700'>Notification Contact List</h6>
                        <p className='text-sm text-gray-700'>
                            Manage your contact in the notification list.
                        </p>
                        <select className='border border-gray-200 rounded-sm outline-none w-1/2 mt-2 py-2 px-2 text-gray-700 text-[14px] font-[500]'>
                            <option value="" selected>Add or view Email address</option>
                            <option value="Jane Doe" >Jane Doe</option>
                            <option value="jackson cook" >jackson cook</option>
                        </select>
                    </div>
                    <div>
                        <h6 className='font-[700] text-gray-700'>Set up notifications</h6>
                        <p className='text-sm text-gray-700'>
                            Tell us who should be notified abaut update to your records
                        </p>
                        <select className='border border-gray-200 rounded-sm outline-none w-1/2 mt-2 py-2 px-2 text-gray-700 text-[14px] font-[500]'>
                            <option value="ON" >ON</option>
                            <option value="OFF" >OFF</option>
                        </select>
                    </div>
                </div>
                <div className='mt-5'>

                </div>
            </div>
            <div className='flex w-full flex-col h-auto p-5 gap-5 shadow-lg'>
                <div className='flex flex-row w-full justify-between items-center'>
                    <h6 className='font-[700] text-gray-700'>Record update Notifications</h6>
                    <select className='border border-gray-200 shadow-sm rounded-sm outline-none w-1/4 mt-2 py-2 px-4 text-gray-700 text-[14px] font-[500]'>
                    </select>                    
                </div>
                <div className='flex flex-row justify-end gap-5'>
                    <button className='bg-blue-900 rounded-sm cursor-pointer py-1 px-2 text-white text-sm capitalize' onClick={() => setCurrentMedicationPage('Notifications')}>Edit</button>
                    <button className='bg-blue-900 rounded-sm cursor-pointer py-1 px-2 text-white text-sm capitalize'>Reset</button>          
                </div>
                <div className='grid grid-cols-3 gap-3 w-[85%]'>
                    <h6 className='font-[700] text-gray-700'>Cholesterol</h6>
                    <h6 className='font-[700] text-gray-700'></h6>
                    <h6 className='font-[700] text-gray-700'></h6>

                    <h6 className='font-[700] text-gray-700'></h6>
                    <h6 className='font-[700] text-gray-700'>Low</h6>
                    <h6 className='font-[700] text-gray-700'>High</h6>

                    <p className='text-sm text-gray-700'>HDL</p>
                    <p className='text-sm text-gray-700'>1</p>
                    <p className='text-sm text-gray-700'>5</p>

                    <p className='text-sm text-gray-700'>LDL</p>
                    <p className='text-sm text-gray-700'>1</p>
                    <p className='text-sm text-gray-700'>5</p>

                    <p className='text-sm text-gray-700'>Total Cholesterol</p>
                    <p className='text-sm text-gray-700'>__</p>
                    <p className='text-sm text-gray-700'>6.1</p>

                    <p className='text-sm text-gray-700'>Triglycerids</p>
                    <p className='text-sm text-gray-700'>1</p>
                    <p className='text-sm text-gray-700'>3</p>
                </div>
                <div className='grid grid-cols-3 gap-3 w-[85%]'>
                    <h6 className='font-[700] text-gray-700'>Blood Pressure</h6>
                    <h6 className='font-[700] text-gray-700'></h6>
                    <h6 className='font-[700] text-gray-700'></h6>

                    <h6 className='font-[700] text-gray-700'></h6>
                    <h6 className='font-[700] text-gray-700'>Low</h6>
                    <h6 className='font-[700] text-gray-700'>High</h6>

                    <p className='text-sm text-gray-700'>Systolic</p>
                    <p className='text-sm text-gray-700'>100</p>
                    <p className='text-sm text-gray-700'>120</p>

                    <p className='text-sm text-gray-700'>Diastolic</p>
                    <p className='text-sm text-gray-700'>60</p>
                    <p className='text-sm text-gray-700'>80</p>

                    <p className='text-sm text-gray-700'>Pulse</p>
                    <p className='text-sm text-gray-700'>60</p>
                    <p className='text-sm text-gray-700'>100</p>

                </div>
                <div className='grid grid-cols-3 gap-3 w-[85%]'>
                    <h6 className='font-[700] text-gray-700'>Diabetes</h6>
                    <h6 className='font-[700] text-gray-700'></h6>
                    <h6 className='font-[700] text-gray-700'></h6>

                    <h6 className='font-[700] text-gray-700'></h6>
                    <h6 className='font-[700] text-gray-700'>Low</h6>
                    <h6 className='font-[700] text-gray-700'>High</h6>

                    <p className='text-sm text-gray-700'>HbA1C Diabetes control number (mmol/rmol)</p>
                    <p className='text-sm text-gray-700'>15.9</p>
                    <p className='text-sm text-gray-700'>20.4</p>

                    <p className='text-sm text-gray-700'>Blood Sugar Range (mmol/L)</p>
                    <p className='text-sm text-gray-700'>3.8</p>
                    <p className='text-sm text-gray-700'>7.2</p>

                    <p className='text-sm text-gray-700'>Fasting Sugar(mmol/L)</p>
                    <p className='text-sm text-gray-700'>3.8</p>
                    <p className='text-sm text-gray-700'>5.5</p>

                </div>
                <div className='grid grid-cols-3 gap-3 w-[85%]'>
                    <h6 className='font-[700] text-gray-700'>Others</h6>
                    <h6 className='font-[700] text-gray-700'></h6>
                    <h6 className='font-[700] text-gray-700'></h6>

                    <h6 className='font-[700] text-gray-700'></h6>
                    <h6 className='font-[700] text-gray-700'>Low</h6>
                    <h6 className='font-[700] text-gray-700'>High</h6>

                    <p className='text-sm text-gray-700'>Weight (Kilograms)</p>
                    <p className='text-sm text-gray-700'>1</p>
                    <p className='text-sm text-gray-700'>70</p>

                </div>
            </div>
        </div>
    )
}

export const Medications = ({setCurrentMedicationPage}) => {
    const sortOptions = ['Medication name','Date Filed', 'Date Discontinued','Generic Name', 'Instructions','Source'];
    const[activeMedicationTab, setActiveMedicationTab] = useState('Medication name')
    return (
        <div className="flex flex-col gap-3 shadow-lg p-5">
            <h6 className='font-[700] text-gray-700'>Despensed prescription medications</h6>
            <p className='text-sm text-gray-700'>
            Despense prescription medications information for the last 18 months is available when you fast sign in.New Despensed prescription from most pharmacies shows up each time you log in
            </p>
            <p className='text-sm text-gray-700'>
            click on the medication icon to find more abaut each medication
            </p>
            <div className='flex justify-end items-center'>
            <div className='flex flex-row gap-5'>
                <button className='bg-blue-900 rounded-sm cursor-pointer py-1 px-2 text-white text-sm capitalize' onClick={() => setCurrentMedicationPage('Notifications')}>Set up Notification</button>
                <button className='bg-blue-900 rounded-sm cursor-pointer py-1 px-2 text-white text-sm capitalize' onClick={() => setCurrentMedicationPage('printReports')}>Print out medications</button>          
            </div>
            </div>
            <div className='flex flex-row items-center gap-3'>
            <button className='bg-gray-200 rounded-sm cursor-pointer py-1 px-2 text-gray-700 text-sm ' >Sort by</button>
            {sortOptions.map((item, index) => (
                <button onClick={() => setActiveMedicationTab(item)} key={index} className={`bg-gray-300 hover:bg-gray-400 hover:text-gray-300 transition-all duration-500 flex flex-row items-center gap-2 rounded-sm cursor-pointer py-1 px-2  text-sm ${activeMedicationTab === item ?  'bg-gray-400 text-gray-300': 'text-gray-700'}`}>
                {item}
                <SwapVertIcon fontSize='small' className={` hover:text-gray-300 ${activeMedicationTab === item ?  ' text-gray-300':'text-gray-500'}`} />
                </button>
            ))}
            </div>

            <div className='grid grid-cols-3 gap-5'>
                {prescriptions.map((item, index) => (
                <div key={index} className='border border-gray-200 shadow-md p-3 rounded-sm flex flex-col gap-1 justify-start items-start'>
                    <h6 className='font-[700] text-sm text-gay-700'>{item.name}</h6>
                    <span className='text-gray-400 font-normal text-[12px]'>Date Filled {item.dateFilled}</span>
                    <span className='text-gray-500 font-[500] text-[12px]'>Generic Name</span>
                    <span className='text-gray-500 font-[500] text-[12px]'>{item.genericName}</span>
                    <span className='text-gray-500 font-[500] text-[12px]'>Instructions</span>
                    <span className='text-gray-500 font-[500] text-[12px] capitalize'>{item.instructions}</span>
                    <span className='text-gray-500 font-[500] text-[12px]'>Source</span>
                    <span className='text-gray-500 font-[500] text-[12px]'>{item.source}</span>
                    <button className='bg-blue-900 rounded-[2px] cursor-pointer py-1 px-2 text-white text-[10px] capitalize'>View Refills</button>   
                </div>
                ))}
            </div>

        </div>
    )
}

export const PrintReports = ({setCurrentMedicationPage}) => {
    return(
        <div className='flex flex-col gap-3 shadow-lg p-5'>
            <div className='flex flex-row px-10 justify-between items-center'>
                <ArrowBackIcon className='text-gray-700 cursor-pointer' fontSize='medium' onClick={() => setCurrentMedicationPage('medications')}/>
                <h6 className='font-[700] text-gray-700'>Print Reports</h6>
            </div>
            <div className='w-full flex justify-center'>
                <div className='w-[60%] flex flex-col gap-3'>
                    <p className='text-sm text-gray-700'>
                        You should only share information from your health record with people you trust. It is your decision whether to share information from your health records. You should not feel coerced when making this decision. If you believe you are being inappropriately pressured to share your information, please contact the Office of the Information and Privacy Commissioner to discuss your concern. <br /><br />
                        Your health records are protected under the Health Information Act. In accordance with the legislation, Alberta Health has technical safeguards, policies, and processes in place to keep your information safe and secure. Your information will not be disclosed for activities such as research or new features without your consent. <br /><br />
                        Create and print a PDF report of the information in My Health Records. <br /><br />
                    </p>
                    <div className='flex flex-row justify-between p-2 border-b border-b-gray-300 cursor-pointer'>
                        <span className='text-sm text-gray-700'>Date Range</span>
                        <div className='flex flex-row gap-1 items-center'>
                            <span className='text-sm text-gray-700'>All</span>
                            <ArrowForwardIosIcon className='text-gray-500' fontSize='extra-small' />
                        </div>
                    </div>
                    <div className='flex flex-row justify-between p-2 border-b border-b-gray-300 cursor-pointer'>
                        <span className='text-sm text-gray-700'>Date Range</span>
                        <div className='flex flex-row gap-1 items-center'>
                            <span className='text-sm text-gray-700'>All</span>
                            <ArrowForwardIosIcon className='text-gray-500' fontSize='extra-small' />
                        </div>
                    </div>
                    <div className='flex justify-center items-center'>
                        <button className='bg-blue-900 rounded-sm cursor-pointer p-2 text-white text-sm capitalize' onClick={() => setCurrentMedicationPage('printReports')}>Export</button> 
                    </div>
                </div>
            </div>
        </div>
    )
}
