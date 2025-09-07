import React, { useEffect, useMemo, useState } from 'react';
import SwapVertIcon from '@mui/icons-material/SwapVert';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import ClearIcon from '@mui/icons-material/Clear';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import AddIcon from '@mui/icons-material/Add';
import dayjs from 'dayjs';
import axios from 'axios';
import { ToastModal } from '../../../../components/ToastModal';
import { RetroModal } from '../../../../components/RetroModal';
import { useParams } from 'react-router-dom';
import CircularProgress from '@mui/material/CircularProgress';

const prescriptions = [
{
    name: "MINLARO 2.3 MG CAPSULE",
    dateFilled: "Jan 2025 12AM",
    genericName: "IXAZOMIB (IXAZOMIB CTRATE)",
    instructions: "Take one pill only",
    source: "AHS: Net care connector -PPE",
    secondSource: "PharmaNet Database",
    article: "Dimenhydrinate",
    route: "Oral",
    articleDesc: "Used to prevent and treat nausea, vomiting, and dizziness caused by motion sickness.",
    pharmacy: "Goodlife Pharmacy",
    phoneNumber: "+254 735 703 777"
},
{
    name: "DEXAMETHASONE 4 MG TABLET",
    dateFilled: "Feb 2025 8AM",
    genericName: "DEXAMETHASONE",
    instructions: "Take two tablets daily",
    source: "AHS: Net care connector -PPE",
    secondSource: "Epic Hospital Records",
    article: "Betamethasone",
    route: "Buccal",
    articleDesc: "A corticosteroid used to relieve inflammation and suppress the immune system.",
    pharmacy: "Portal Pharmacy",
    phoneNumber: "+254 740 637 700"
},
{
    name: "REVLIMID 10 MG CAPSULE",
    dateFilled: "Mar 2025 9AM",
    genericName: "LENALIDOMIDE",
    instructions: "Take with water in morning",
    source: "AHS: Net care connector -PPE",
    secondSource: "MediTrust",
    article: "Thalidomide",
    route: "Oral",
    articleDesc: "An immunomodulatory drug used to treat multiple myeloma and other blood disorders.",
    pharmacy: "KAM Pharmacy",
    phoneNumber: "+254 716 615 622"
},
{
    name: "ZOMETA 4 MG INJECTION",
    dateFilled: "Apr 2025 10AM",
    genericName: "ZOLEDRONIC ACID",
    instructions: "Administer via IV monthly",
    source: "AHS: Net care connector -PPE",
    secondSource: "Hospital Pharmacy System",
    article: "Pamidronate",
    route: "Intravenous",
    articleDesc: "Used to treat high blood calcium levels and bone complications in cancer.",
    pharmacy: "Thomson & Thomson Pharmacy",
    phoneNumber: "+254 707 738 162"
},
{
    name: "PREDNISONE 5 MG TABLET",
    dateFilled: "May 2025 11AM",
    genericName: "PREDNISONE",
    instructions: "Take after food",
    source: "AHS: Net care connector -PPE",
    secondSource: "eHealth Integration DB",
    article: "Hydrocortisone",
    route: "Sublingual",
    articleDesc: "A corticosteroid used for anti-inflammatory and immunosuppressive effects.",
    pharmacy: "ABC Pharmacy",
    phoneNumber: "+254 702 423 669"
},
{
    name: "NEUPOGEN 300 MCG INJECTION",
    dateFilled: "Jun 2025 12PM",
    genericName: "FILGRASTIM",
    instructions: "Inject subcutaneously",
    source: "AHS: Net care connector -PPE",
    secondSource: "Oncology Dispensing System",
    article: "Pegfilgrastim",
    route: "Subcutaneous",
    articleDesc: "Stimulates bone marrow to produce more neutrophils to fight infection.",
    pharmacy: "Garnet Pharmacy",
    phoneNumber: "+254 720 000 000" // Placeholder number
},
{
    name: "COUMADIN 2 MG TABLET",
    dateFilled: "Jul 2025 6PM",
    genericName: "WARFARIN",
    instructions: "Avoid leafy greens",
    source: "AHS: Net care connector -PPE",
    secondSource: "Provincial Drug DB",
    article: "Vitamin K",
    route: "Oral",
    articleDesc: "Anticoagulant that prevents blood clots by inhibiting vitamin K–dependent clotting factors.",
    pharmacy: "Haltons Pharmacy",
    phoneNumber: "+254 731 994 482"
},
{
    name: "XARELTO 10 MG TABLET",
    dateFilled: "Aug 2025 4PM",
    genericName: "RIVAROXABAN",
    instructions: "Take once a day",
    source: "AHS: Net care connector -PPE",
    secondSource: "RxConnect",
    article: "Apixaban",
    route: "Rectal",
    articleDesc: "A direct factor Xa inhibitor used for preventing blood clots and strokes.",
    pharmacy: "Virdi Pharmacy",
    phoneNumber: "+254 723 773 691"
},
{
    name: "ASPIRIN 81 MG TABLET",
    dateFilled: "Sep 2025 7AM",
    genericName: "ACETYLSALICYLIC ACID",
    instructions: "Take with water",
    source: "AHS: Net care connector -PPE",
    secondSource: "MedDispense Kiosk",
    article: "Clopidogrel",
    route: "Oral",
    articleDesc: "Low-dose aspirin used for cardiovascular protection and blood thinning.",
    pharmacy: "Delivery Pharmacy Kenya",
    phoneNumber: "+254 714 756 105"
},
{
    name: "ZITHROMAX 250 MG TABLET",
    dateFilled: "Oct 2025 3PM",
    genericName: "AZITHROMYCIN",
    instructions: "Take for 5 days",
    source: "AHS: Net care connector -PPE",
    secondSource: "CareBridge System",
    article: "Erythromycin",
    route: "Nasal",
    articleDesc: "Macrolide antibiotic used to treat bacterial infections like bronchitis or pneumonia.",
    pharmacy: "Ava Pharmacy",
    phoneNumber: "+254 715 737 330"
},
{
    name: "VANCOCIN 125 MG CAPSULE",
    dateFilled: "Nov 2025 5PM",
    genericName: "VANCOMYCIN",
    instructions: "Take 4 times daily",
    source: "AHS: Net care connector -PPE",
    secondSource: "ClinicalRx View",
    article: "Metronidazole",
    route: "Oral",
    articleDesc: "Antibiotic used for treating Clostridioides difficile–associated diarrhea.",
    pharmacy: "Goodlife Pharmacy",
    phoneNumber: "+254 735 703 777"
},
{
    name: "FLAGYL 500 MG TABLET",
    dateFilled: "Dec 2025 6AM",
    genericName: "METRONIDAZOLE",
    instructions: "No alcohol while taking",
    source: "AHS: Net care connector -PPE",
    secondSource: "IntraClinic Records",
    article: "Tinidazole",
    route: "Topical",
    articleDesc: "Antibiotic effective against anaerobic bacteria and certain parasites.",
    pharmacy: "Portal Pharmacy",
    phoneNumber: "+254 740 637 700"
}
];

const otherMedications = [
{
    name: "MINLARO 2.3 MG CAPSULE",
    dateFilled: "Jan 2025 12AM",
    genericName: "IXAZOMIB (IXAZOMIB CTRATE)",
    instructions: "Take one pill only",
    source: "AHS: Net care connector -PPE",
    secondSource: "PharmaNet Database",
    article: "Dimenhydrinate",
    route: "Oral",
    articleDesc: "Used to prevent and treat nausea, vomiting, and dizziness caused by motion sickness.",
    discontinued: true,
    dateDiscontinued: "MAR 2024 6AM",
    pharmacy: "Goodlife Pharmacy",
    phoneNumber: "+254 735 703 777"
},
{
    name: "DEXAMETHASONE 4 MG TABLET",
    dateFilled: "Feb 2025 8AM",
    genericName: "DEXAMETHASONE",
    instructions: "Take two tablets daily",
    source: "AHS: Net care connector -PPE",
    secondSource: "Epic Hospital Records",
    article: "Betamethasone",
    route: "Buccal",
    articleDesc: "A corticosteroid used to relieve inflammation and suppress the immune system.",
    discontinued: false,
    pharmacy: "Portal Pharmacy",
    phoneNumber: "+254 740 637 700"
},
{
    name: "REVLIMID 10 MG CAPSULE",
    dateFilled: "Mar 2025 9AM",
    genericName: "LENALIDOMIDE",
    instructions: "Take with water in morning",
    source: "AHS: Net care connector -PPE",
    secondSource: "MediTrust",
    article: "Thalidomide",
    route: "Oral",
    articleDesc: "An immunomodulatory drug used to treat multiple myeloma and other blood disorders.",
    discontinued: true,
    dateDiscontinued: "Dec 2025 6AM",
    pharmacy: "KAM Pharmacy",
    phoneNumber: "+254 716 615 622"
},
{
    name: "ZOMETA 4 MG INJECTION",
    dateFilled: "Apr 2025 10AM",
    genericName: "ZOLEDRONIC ACID",
    instructions: "Administer via IV monthly",
    source: "AHS: Net care connector -PPE",
    secondSource: "Hospital Pharmacy System",
    article: "Pamidronate",
    route: "Intravenous",
    articleDesc: "Used to treat high blood calcium levels and bone complications in cancer.",
    discontinued: false,
    pharmacy: "Thomson & Thomson Pharmacy",
    phoneNumber: "+254 707 738 162"
},
{
    name: "PREDNISONE 5 MG TABLET",
    dateFilled: "May 2025 11AM",
    genericName: "PREDNISONE",
    instructions: "Take after food",
    source: "AHS: Net care connector -PPE",
    secondSource: "eHealth Integration DB",
    article: "Hydrocortisone",
    route: "Sublingual",
    articleDesc: "A corticosteroid used for anti-inflammatory and immunosuppressive effects.",
    discontinued: true,
    dateDiscontinued: "May 2025 10AM",
    pharmacy: "ABC Pharmacy",
    phoneNumber: "+254 702 423 669"
}
];
export const Notifications = ({setCurrentMedicationPage}) => {
    return (
        <div className='flex flex-col gap-5 '>
            <div className='flex flex-col gap-4 shadow-lg  p-5'>
                <div className='flex flex-row justify-between items-center'>
                    <ArrowBackIcon className='text-black cursor-pointer' fontSize='medium' onClick={() => setCurrentMedicationPage('medications')}/>
                    <h6 className='font-[700] text-black'>Record update Notifications</h6>

                </div>
                <p className='text-sm text-black'>
                    Get notifications abaut updates on your record or send notifications to someone you trust. If you want someone you trust to get notifications about your records,<br /> <span className='text-blue-400 underline'>share your record</span> with them first so that they can see you updates.
                </p>            
                <p className='text-sm text-blue-400 underline'>
                    Learn how to share your record
                </p>            
                <p className='text-sm text-black'>
                    Tell us who should be notified about your records
                </p>
                <div className='grid grid-cols-2 gap-5'>
                    <div>
                        <h6 className='font-[700] text-black'>Notification Contact List</h6>
                        <p className='text-sm text-black'>
                            Manage your contact in the notification list.
                        </p>
                        <select className='border border-gray-200 rounded-sm outline-none w-1/2 mt-2 py-2 px-2 text-black text-[14px] font-[500]'>
                            <option value="" selected>Add or view Email address</option>
                            <option value="Jane Doe" >Jane Doe</option>
                            <option value="jackson cook" >jackson cook</option>
                        </select>
                    </div>
                    <div>
                        <h6 className='font-[700] text-black'>Set up notifications</h6>
                        <p className='text-sm text-black'>
                            Tell us who should be notified abaut update to your records
                        </p>
                        <select className='border border-gray-200 rounded-sm outline-none w-1/2 mt-2 py-2 px-2 text-black text-[14px] font-[500]'>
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
                    <h6 className='font-[700] text-black'>Record update Notifications</h6>
                    <select className='border border-gray-200 shadow-sm rounded-sm outline-none w-1/4 mt-2 py-2 px-4 text-black text-[14px] font-[500]'>
                    </select>                    
                </div>
                <div className='flex flex-row justify-end gap-5'>
                    <button className='bg-blue-900 rounded-sm cursor-pointer py-1 px-2 text-white text-sm capitalize' onClick={() => setCurrentMedicationPage('Notifications')}>Edit</button>
                    <button className='bg-blue-900 rounded-sm cursor-pointer py-1 px-2 text-white text-sm capitalize'>Reset</button>          
                </div>
                <div className='grid grid-cols-3 gap-3 w-[85%]'>
                    <h6 className='font-[700] text-black'>Cholesterol</h6>
                    <h6 className='font-[700] text-black'></h6>
                    <h6 className='font-[700] text-black'></h6>

                    <h6 className='font-[700] text-black'></h6>
                    <h6 className='font-[700] text-black'>Low</h6>
                    <h6 className='font-[700] text-black'>High</h6>

                    <p className='text-sm text-black'>HDL</p>
                    <p className='text-sm text-black'>1</p>
                    <p className='text-sm text-black'>5</p>

                    <p className='text-sm text-black'>LDL</p>
                    <p className='text-sm text-black'>1</p>
                    <p className='text-sm text-black'>5</p>

                    <p className='text-sm text-black'>Total Cholesterol</p>
                    <p className='text-sm text-black'>__</p>
                    <p className='text-sm text-black'>6.1</p>

                    <p className='text-sm text-black'>Triglycerids</p>
                    <p className='text-sm text-black'>1</p>
                    <p className='text-sm text-black'>3</p>
                </div>
                <div className='grid grid-cols-3 gap-3 w-[85%]'>
                    <h6 className='font-[700] text-black'>Blood Pressure</h6>
                    <h6 className='font-[700] text-black'></h6>
                    <h6 className='font-[700] text-black'></h6>

                    <h6 className='font-[700] text-black'></h6>
                    <h6 className='font-[700] text-black'>Low</h6>
                    <h6 className='font-[700] text-black'>High</h6>

                    <p className='text-sm text-black'>Systolic</p>
                    <p className='text-sm text-black'>100</p>
                    <p className='text-sm text-black'>120</p>

                    <p className='text-sm text-black'>Diastolic</p>
                    <p className='text-sm text-black'>60</p>
                    <p className='text-sm text-black'>80</p>

                    <p className='text-sm text-black'>Pulse</p>
                    <p className='text-sm text-black'>60</p>
                    <p className='text-sm text-black'>100</p>

                </div>
                <div className='grid grid-cols-3 gap-3 w-[85%]'>
                    <h6 className='font-[700] text-black'>Diabetes</h6>
                    <h6 className='font-[700] text-black'></h6>
                    <h6 className='font-[700] text-black'></h6>

                    <h6 className='font-[700] text-black'></h6>
                    <h6 className='font-[700] text-black'>Low</h6>
                    <h6 className='font-[700] text-black'>High</h6>

                    <p className='text-sm text-black'>HbA1C Diabetes control number (mmol/rmol)</p>
                    <p className='text-sm text-black'>15.9</p>
                    <p className='text-sm text-black'>20.4</p>

                    <p className='text-sm text-black'>Blood Sugar Range (mmol/L)</p>
                    <p className='text-sm text-black'>3.8</p>
                    <p className='text-sm text-black'>7.2</p>

                    <p className='text-sm text-black'>Fasting Sugar(mmol/L)</p>
                    <p className='text-sm text-black'>3.8</p>
                    <p className='text-sm text-black'>5.5</p>

                </div>
                <div className='grid grid-cols-3 gap-3 w-[85%]'>
                    <h6 className='font-[700] text-black'>Others</h6>
                    <h6 className='font-[700] text-black'></h6>
                    <h6 className='font-[700] text-black'></h6>

                    <h6 className='font-[700] text-black'></h6>
                    <h6 className='font-[700] text-black'>Low</h6>
                    <h6 className='font-[700] text-black'>High</h6>

                    <p className='text-sm text-black'>Weight (Kilograms)</p>
                    <p className='text-sm text-black'>1</p>
                    <p className='text-sm text-black'>70</p>

                </div>
            </div>
        </div>
    )
}

export const Medications = ({ setCurrentMedicationPage }) => {
    const sortOptions = ['Medication name', 'Date Filed', 'Date Discontinued', 'Generic Name', 'Instructions', 'Source'];

    const [showMedicalDetails, setShowMedicalDetails] = useState(false);
    const [showAddMedicalDetails, setShowAddMedicalDetails] = useState(false);
    const [showViewRefills, setShowViewRefills] = useState(false);
    const [details, setDetails] = useState({});
    const [refillDetails, setRefillDetails] = useState({});
    const [activeMedicationTab, setActiveMedicationTab] = useState('Medication name');
    const [activeMedicationTwoTab, setActiveMedicationTowTab] = useState('Medication name');
    const [isLoading, setIsLoading] = useState(false);
    const [medicationsData, setMedicationsData] = useState([]);

    const handleShowMedicalDetails = (details) => {
        setDetails(details);
        setShowMedicalDetails(true);

    }
    const handleShowViewRefills = (details) => {
        setRefillDetails(details);
        setShowViewRefills(true);

    }
    const handleShowAddMedicalDetails = () => {
        setShowAddMedicalDetails(true);
    }

    // sorting function
    const sortData = (data, sortKey) => {
        const sorted = [...data];
        switch (sortKey) {
            case "Medication name":
                return sorted.sort((a, b) => a.medicationName.localeCompare(b.medicationName));
            case "Date Filed":
                return sorted.sort((a, b) => new Date(b.dateFilled) - new Date(a.dateFilled));
            case "Date Discontinued":
                return sorted.sort((a, b) =>
                    (b.dateDiscontinued ? new Date(b.dateDiscontinued) : 0) -
                    (a.dateDiscontinued ? new Date(a.dateDiscontinued) : 0)
                );
            case "Generic Name":
                return sorted.sort((a, b) => a.genericName.localeCompare(b.genericName));
            case "Instructions":
                return sorted.sort((a, b) => a.frequency.localeCompare(b.frequency));
            case "Source":
                return sorted.sort((a, b) => a.route.localeCompare(b.route));
            default:
                return sorted;
        }
    };

    const meds = Array.isArray(medicationsData) ? medicationsData : [];

    // memoized sorted data
    const prescriptions = useMemo(
        () => meds.filter(item => item.enterPrescription),
        [meds]
    );

    const otherMedications = useMemo(
        () => meds.filter(item => !item.enterPrescription),
        [meds]
    );

    const sortedPrescriptions = useMemo(
        () => sortData(prescriptions, activeMedicationTab),
        [prescriptions, activeMedicationTab]
    );

    const sortedOtherMedications = useMemo(
        () => sortData(otherMedications, activeMedicationTwoTab),
        [otherMedications, activeMedicationTwoTab]
    );

    const handleFetchClientMedications = async (clientId) => {
        try {
            setIsLoading(true);
            const response = await axios.get(`https://api.clockincare.com/CurrentClientMedication/ByPath/${clientId}/Size1/list?path=Client.clientId`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });
            setMedicationsData(response.data);

        } catch (error) {
            console.log(error);
        } finally {
            setIsLoading(false);
        }
    }
    const { clientId } = useParams();
    useEffect(() => {
        if (clientId) {
            handleFetchClientMedications(clientId);
        }

    }, [clientId ]);

    const isDiscontinued = (item) => {
        const now = new Date();
        return item.isActive === false || (item.dateDiscontinued && new Date(item.dateDiscontinued) <= now);
    };


    return (
        isLoading ? (
            <div className='h-[90vh] w-full flex justify-center items-center'>
                <CircularProgress sx={{ color: '#0516FF' }} size={40} />
            </div>):
            <div className="flex flex-col gap-3 shadow-lg p-5">

                <div className='flex items-center justify-between '>
                    <h6 className='font-[700] hidden md:block text-black'>Medication List</h6>
                    <div className='flex flex-row flex-wrap gap-5'>
                        <button className='retro-btn back-color' onClick={() => setCurrentMedicationPage('Notifications')}>Set up Notification</button>
                        <button className='retro-btn back-color' onClick={() => setCurrentMedicationPage('printReports')}>Print out medications</button>
                    </div>
                </div>

                {sortedPrescriptions.length > 0 && (
                    <>
                        <h6 className=' hidden md:block text-black'>Despensed prescription medications</h6>
                        <div className='flex flex-row flex-wrap items-center retro-tab-container'>
                            <button className='py-1 retro-btn px-2 text-black text-sm' >Sort by</button>
                            {sortOptions.map((item, index) => (
                                <button
                                    onClick={() => setActiveMedicationTab(item)}
                                    key={index}
                                    className={`flex flex-row items-center whitespace-nowrap text-xs text-gray-900 px-3 py-1 font-medium ${activeMedicationTab === item ? 'retro-tab-active' : 'retro-tab-inactive'}`}>
                                    {item}
                                    <SwapVertIcon 
                                        fontSize='small' 
                                        className="ml-1" 
                                    />
                                </button>
                            ))}
                        </div>
                        <div className='grid grid-cols-1 md:grid-cols-3 gap-5'>
                            {sortedPrescriptions.map((item, index) => (
                                <div onClick={() => handleShowMedicalDetails(item)} key={index} className='back-border-no-shadow background-color p-3  flex flex-col gap-1 justify-start items-start'>
                                    <h6 className={`font-[700] text-sm text-gay-700 ${isDiscontinued(item) && 'line-through'}`}>{item.medicationName}</h6>
                                    <span className='text-black font-normal text-[12px]'>Date Filled {item.dateFilled}</span>
                                    {isDiscontinued(item) &&  <span className='text-black font-[500] text-[12px]'>Date Discontinued</span>}
                                    {isDiscontinued(item) && <span className='text-black font-normal text-[12px]'>{item.dateDiscontinued}</span>}
                                    <span className='text-black font-[500] text-[12px]'>Generic Name</span>
                                    <span className='text-black font-[500] text-[12px]'>{item.genericName}</span>
                                    <span className='text-black font-[500] text-[12px]'>Instructions</span>
                                    <span className='text-black font-[500] text-[12px] capitalize'>{item.frequency}</span>
                                    <span className='text-black font-[500] text-[12px]'>Source</span>
                                    <span className='text-black font-[500] text-[12px]'>{item.route}</span>
                                    <button onClick={() => handleShowViewRefills(item)} className='retro-btn back-color py-1 px-2 text-white text-[10px] capitalize'>View Refills</button>
                                </div>
                            ))}
                        </div>
                    </>
                )}
                {sortedOtherMedications.length > 0 && (
                    <>
                        <h6 className='font-[700] text-black'>Other medications</h6>
                        <p className='text-sm text-black'>
                            Add other prescriptions, over the counter medications, and vitamin or herbal supplements.<br />
                            Click on the information icon <HelpOutlineIcon fontSize='small' className='text-black' /> to find out more about each medicine
                        </p>
                        <h6 className=' text-black '>Show filter option</h6>
                        <div className='flex flex-row flex-wrap items-center retro-tab-container'>
                            <button className='retro-btn py-1 px-2 text-black text-sm' >Sort by</button>
                            {sortOptions.map((item, index) => (
                                <button
                                    onClick={() => setActiveMedicationTab(item)}
                                    key={index}
                                    className={`flex flex-row items-center whitespace-nowrap text-xs text-gray-900 px-3 py-1 font-medium ${activeMedicationTab === item ? 'retro-tab-active' : 'retro-tab-inactive'}`}>
                                    {item}
                                    <SwapVertIcon 
                                        fontSize='small' 
                                        className="ml-1" 
                                    />
                                </button>
                            ))}
                        </div>
                        <div className='grid grid-cols-1 md:grid-cols-3 gap-5'>
                            {sortedOtherMedications.map((item, index) => (
                                <div onClick={() => handleShowMedicalDetails(item)} key={index} className=' p-3 back-border-no-shadow background-color  flex flex-col gap-1 justify-start items-start'>
                                    <h6 className={`font-[700] text-sm text-gay-700 ${isDiscontinued(item) && 'line-through'}`}>{item.medicationName}</h6>
                                    <span className='text-black font-normal text-[12px]'>Date Filled {item.dateFilled}</span>
                                    {isDiscontinued(item) &&  <span className='text-black font-[500] text-[12px]'>Date Discontinued</span>}
                                    {isDiscontinued(item) && <span className='text-black font-normal text-[12px]'>{item.dateDiscontinued}</span>}
                                    <span className='text-black font-[500] text-[12px]'>Generic Name</span>
                                    <span className='text-black font-[500] text-[12px]'>{item.genericName}</span>
                                    <span className='text-black font-[500] text-[12px]'>Instructions</span>
                                    <span className='text-black font-[500] text-[12px] capitalize'>{item.frequency}</span>
                                    <span className='text-black font-[500] text-[12px]'>Source</span>
                                    <span className='text-black font-[500] text-[12px]'>{item.route}</span>
                                    <button onClick={() => handleShowViewRefills(item)} className='retro-btn back-color py-1 px-2 text-white text-[10px] capitalize'>View Refills</button>
                                </div>
                            ))}
                        </div>
                    </>
                )}
                <div onClick={handleShowAddMedicalDetails} className='absolute c bottom-10 right-10 h-12 w-12 flex items-center justify-center rounded-full back-border-no-shadow back-color'>
                    <AddIcon className='text-white' />
                </div>
                <MedicalDetails showMedicalDetails={showMedicalDetails} setShowMedicalDetails={setShowMedicalDetails} details={details} setMedicationsData={setMedicationsData} />
                <AddMedicalDetails showAddMedicalDetails={showAddMedicalDetails} setShowAddMedicalDetails={setShowAddMedicalDetails} setMedicationsData={setMedicationsData} />
                <ViewRefills showViewRefills={showViewRefills} setShowViewRefills={setShowViewRefills} setShowMedicalDetails={setShowMedicalDetails} refillDetails={refillDetails} />
            </div>
    )
}


export const PrintReports = ({setCurrentMedicationPage}) => {
    const[showOptions, setShowOptions] = useState(false);
    const[showDataType, setShowDataType] = useState(false);
    const [selectedOption, setSelectedOption] = useState(''); 
    return(
        <>
            <div className='flex flex-col gap-3 shadow-lg p-5'>
                <div className='flex flex-row px-10 justify-between items-center'>
                    <ArrowBackIcon className='text-black cursor-pointer' fontSize='medium' onClick={() => setCurrentMedicationPage('medications')}/>
                    <h6 className='font-[700] text-black'>Print Reports</h6>
                </div>
                <div className='w-full flex justify-center'>
                    <div className='w-[60%] flex flex-col gap-3'>
                        <p className='text-sm text-black'>
                            You should only share information from your health record with people you trust. It is your decision whether to share information from your health records. You should not feel coerced when making this decision. If you believe you are being inappropriately pressured to share your information, please contact the Office of the Information and Privacy Commissioner to discuss your concern. <br /><br />
                            Your health records are protected under the Health Information Act. In accordance with the legislation, Alberta Health has technical safeguards, policies, and processes in place to keep your information safe and secure. Your information will not be disclosed for activities such as research or new features without your consent. <br /><br />
                            Create and print a PDF report of the information in My Health Records. <br /><br />
                        </p>
                        <div onClick={() => setShowOptions(true)} className='flex flex-row justify-between p-2 border-b border-b-gray-300 cursor-pointer'>
                            <span className='text-sm text-black'>Date Range</span>
                            <div className='flex flex-row gap-1 items-center'>
                                <span className='text-sm text-black'>{selectedOption === '' ? 'All' : selectedOption}</span>
                                <ArrowForwardIosIcon className='text-black' fontSize='extra-small' />
                            </div>
                        </div>
                        <div onClick={() => setShowDataType(true)} className='flex flex-row justify-between p-2 border-b border-b-gray-300 cursor-pointer'>
                            <span className='text-sm text-black'>Type of Data</span>
                            <div className='flex flex-row gap-1 items-center'>
                                <span className='text-sm text-black'>All</span>
                                <ArrowForwardIosIcon className='text-black' fontSize='extra-small' />
                            </div>
                        </div>
                        <div className='flex justify-center items-center'>
                            <button className='bg-blue-900 rounded-sm cursor-pointer p-2 text-white text-sm capitalize' onClick={() => setCurrentMedicationPage('printReports')}>Export</button> 
                        </div>
                    </div>
                </div>
            </div>
            <PrintReportOptions setShowOptions={setShowOptions} showOptions={showOptions} setSelectedOption={setSelectedOption} selectedOption={selectedOption}/>
            <TypeOfDataOptions setShowDataType={setShowDataType} showDataType={showDataType} />
        </>
    )
}

const PrintReportOptions = ({ setShowOptions, showOptions,setSelectedOption, selectedOption }) => {
    const options = ['All','Last 7 days', 'Last 14 days', 'Last 30 days', 'Last 90 days','Last 6 months', 'Last 12 months'];

    const handleSave = () => {
        setShowOptions(false);
    }
    const handleCancel = () => {
        setSelectedOption('');
        setShowOptions(false);
    }
    return (
        <div className={`fixed inset-0 bg-[#ffffff09]  z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showOptions ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg flex flex-col justify-between transition-all ease-linear duration-300 ${showOptions ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'} overflow-x-hidden`}>
                <div className='flex flex-col'>
                    <div className='w-full flex flex-row gap-2 items-center p-2 bg-[#4D4D4DFF]'>
                        <ClearIcon className='text-white cursor-pointer' onClick={() => setShowOptions(false)} />
                        <h6 className='text-white text-nowrap'>Print Report</h6>
                    </div>
                    {options.map((item,index) => (
                        <div key={index} className='w-full flex p-2 items-center border-b border-b-gray-300 flex-row gap-3'>
                                <input 
                                type="radio" 
                                name='choice' 
                                value={item}
                                checked={selectedOption === item}
                                onChange={() => setSelectedOption(item)} />
                            <span className='text-[16px] text-nowrap text-black font-normal'>{item}</span>
                        </div>
                    ))}
                </div>
                <div className='flex flex-row justify-between border-t border-t-gray-300 shadow-lg p-3'>
                    <button onClick={handleCancel} className='rounded-[3px] cursor-pointer py-2 px-3 border border-gray-300 text-black text-sm capitalize'>Cancel</button>  
                    <button onClick={handleSave} className='bg-blue-900 rounded-[3px] cursor-pointer py-2 px-3 text-white text-sm capitalize'>Save</button>  
                </div>
            </div>
        </div>
    );
};

const TypeOfDataOptions = ({ setShowDataType, showDataType }) => {
    const options = [
        'Demographic information', 'Allergies', 'Appointment information', 'Blood glucose by data',
        'Blood oxygen saturation level', 'Blood Pressure messurements', 'Body Mass Index', 'Caregiver',
        'Dietary Intake', 'Medication (Discontinued)', 'Emergency Contact', 'Exercise session (eg. Biking, running)', 
        'Medical Conditions'
    ];

    const [selectedOptions, setSelectedOptions] = useState([]);
    const [selectAll, setSelectAll] = useState(false);

    const handleToggleAll = () => {
        if (selectAll) {
            setSelectedOptions([]);
        } else {
            setSelectedOptions([...options]);
        }
        setSelectAll(!selectAll);
    };

    const handleCheckboxChange = (option) => {
        setSelectedOptions((prevSelected) =>
            prevSelected.includes(option)
                ? prevSelected.filter(item => item !== option)
                : [...prevSelected, option]
        );
    };

    const handleSave = () => {
        console.log('Selected Data Types:', selectedOptions);
        setShowDataType(false);
    };

    const handleCancel = () => {
        setShowDataType(false);
    };

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showDataType ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg flex flex-col justify-between transition-all ease-linear duration-300 ${showDataType ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'} overflow-x-hidden`}>
                <div className='flex flex-col'>
                    <div className='w-full flex flex-row gap-2 items-center p-2 bg-[#4D4D4DFF]'>
                        <ClearIcon className='text-white cursor-pointer' onClick={() => setShowDataType(false)} />
                        <h6 className='text-white text-nowrap'>Print Report</h6>
                    </div>
                    <div className='flex flex-col overflow-y-auto'>
                        <div className='w-full flex p-2 items-center justify-end border-b border-b-gray-300 flex-row gap-3'>
                            <span 
                                className='text-[16px] underline cursor-pointer text-nowrap text-blue-700 font-normal'
                                onClick={handleToggleAll}>
                                {selectAll ? 'Unselect all' : 'Select all'}
                            </span>
                        </div>
                        {options.map((item, index) => (
                            <div key={index} className='w-full flex p-2 items-center justify-between border-b border-b-gray-300 flex-row gap-3'>
                                <span className='text-[16px] text-nowrap text-black font-normal'>{item}</span>
                                <input
                                    type="checkbox"
                                    checked={selectedOptions.includes(item)}
                                    onChange={() => handleCheckboxChange(item)}/>
                            </div>
                        ))}
                    </div>
                </div>
                <div className='flex flex-row justify-between border-t border-t-gray-300 shadow-lg p-3'>
                    <button onClick={handleCancel} className='rounded-[3px] cursor-pointer py-2 px-3 pr-6 border border-gray-300 text-black text-sm capitalize'>
                        Cancel
                    </button>
                    <button onClick={handleSave} className='bg-blue-900 rounded-[3px] cursor-pointer py-2 px-3 text-white text-sm capitalize'>
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
};



const MedicalDetails = ({ setShowMedicalDetails, showMedicalDetails, details, setMedicationsData }) => {
    const [discontinueAlert,setDiscontinueAlert] = useState(false);


    const isDiscontinued = (item) => {
        const now = new Date();
        return item.isActive === false || (item.dateDiscontinued && new Date(item.dateDiscontinued) <= now);
    };
    const { clientId } = useParams();
    const payload = {
        clientMedicationId: details?.clientMedicationId,
        medicationName: details?.medicationName ?? null,
        medicationClassification: details?.medicationClassification ?? null,
        dateFilled: details?.dateFilled ?? null,
        strengthValue: details?.strengthValue ?? null,
        strengthUnit: details?.strengthUnit ?? null,
        dosageValue: details?.dosageValue ?? null,
        dosageUnit: details?.dosageUnit ?? null,
        frequency: details?.frequency ?? null,
        time: details?.time ?? null,
        route: details?.route ?? null,
        duration: details?.duration ?? null,
        dateDiscontinued: new Date().toISOString().split('T')[0] ?? null,
        enterPrescription: details?.enterPrescription ?? null,
        genericName: details?.genericName ?? null,
        sideEffect: details?.sideEffect ?? null,
        notes: details?.notes ?? null,
        nextTimeTimeToBeGiven: details?.dateToBeGiven ?? null,
        isActive: false,
        client: {
            clientId: clientId
        },
    };
    const [isLoading, setIsLoading] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const [popupTitle, setPopupTitle] = useState('');
    const [popupMessage, setPopupMessage] = useState('');

    const handleDiscontinueMedications = async () => {
        console.log('discontinue request body', JSON.stringify(payload, null, 4));
        try {
            setIsLoading(true);
            const response = await axios.patch(`https://api.clockincare.com/CurrentClientMedication/${details.currentClientMedicationId}`,payload, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });
            if(response){
                //replace medication data with updated data
                setMedicationsData(prevData => prevData.map(item => item.currentClientMedicationId === details.currentClientMedicationId ? response.data : item));

                setShowPopup(true);
                setPopupTitle('Medication!');
                setPopupMessage(`${details.medicationName} was discontinued successfully!`);
            }

        } catch (error) {
            console.log(error);
            setShowPopup(true);
            setPopupTitle('Medication!');
            setPopupMessage(` Failed to discontinued ${details.medicationName}!`);
        } finally {
            setIsLoading(false);
        }
    }
    
    return (
        <>
            {showPopup && <ToastModal
                title={popupTitle}
                message={popupMessage}
                onClose={() => setShowPopup(false)}
            />}
            <RetroModal open={showMedicalDetails} onClose={() => setShowMedicalDetails(false)} title="Medication">
                <div className='flex flex-col gap-2 overflow-y-auto p-3'>
                    {isDiscontinued(details) === false && 
                        <div className='w-40'>
                            <button className='retro-btn' onClick={() => setDiscontinueAlert(true)}>Discontinue</button>
                        </div>
                    }
                    {discontinueAlert &&  
                    <div class="bg-white rounded-md border border-gray-200 shadow-md w-full p-4">
                        <h2 class="text-[14px] font-semibold text-black mb-2">Are you sure?</h2>
                        <p class="text-black text-[12px]">Do you really want to discontinue this medication? This process cannot be undone.</p>
                        <div class="flex justify-end space-x-3">
                            <button onClick={() => setDiscontinueAlert(false)}  class="px-2  rounded-sm bg-gray-200 text-[12px] cursor-pointer text-black hover:bg-gray-200 transition">Cancel</button >
                            <button onClick={() => {
                                handleDiscontinueMedications();
                                setDiscontinueAlert(false);
                            }} class="px-2  rounded-sm bg-red-600 text-[12px] cursor-pointer text-white hover:bg-red-700 transition">Confirm</button>
                        </div>
                    </div>}
                    <div className=' flex flex-col'>
                        <span className='text-black font-normal text-[12px]'>Medication Name</span>
                        <span className='text-black font-[500] text-[12px]'>{details.medicationName}</span>
                    </div>                        
                    <div className=' flex flex-col'>
                        <span className='text-black font-normal text-[12px]'>Date Filled</span>
                        <span className='text-black font-[500] text-[12px]'>{details.dateFilled}</span>
                    </div>                        
                    <div className=' flex flex-col'>
                        <span className='text-black font-normal text-[12px]'>Generic Name</span>
                        <span className='text-black font-[500] text-[12px]'>{details.genericName}</span>
                    </div>                        
                    <div className=' flex flex-col'>
                        <span className='text-black font-normal text-[12px]'>Instructions</span>
                        <span className='text-black font-[500] text-[12px]'>{details.instructions}</span>
                    </div>                        
                    <div className=' flex flex-col'>
                        <span className='text-black font-normal text-[12px]'>Source</span>
                        <span className='text-black font-[500] text-[12px]'>{details.source}</span>
                    </div>  
                    <h6 className='text-black py-2 font-[700] text-[14px] text-nowrap'>More Information</h6>
                    <div className=' flex flex-col'>
                        <span className='text-black font-normal text-[12px]'>Artical Name</span>
                        <span className='text-black font-[500] text-[12px]'>{details.artical} - {details.route}</span>
                    </div>  
                    <div className=' flex flex-col'>
                        <span className='text-black font-normal text-[12px]'>Source</span>
                        <span className='text-black font-[500] text-[12px]'>{details.secondSource}</span>
                    </div>  
                    <div className=' flex flex-col'>
                        <span className='text-black font-bold text-[12px] underline'>{details.artical} - {details.route}</span>
                        <span className='text-black font-[500] text-[12px]'>{details.articaldesc}</span>
                    </div>  
                </div>
            </RetroModal>
        </>
    );
};


const AddMedicalDetails = ({ setShowAddMedicalDetails, showAddMedicalDetails, setMedicationsData }) => {
    const [medicationName, setMedicationName] = useState('');
    const [medicationClassification, setMedicationClassification] = useState('');
    const [localDate, setLocalDate] = useState('');
    const [localHour, setLocalHour] = useState('');
    const [localMinute, setLocalMinute] = useState('');
    const [localAmpm, setLocalAmpm] = useState('AM');
    const [dateFilled, setDateFilled] = useState('');
    const [dateToBeGiven, setDateToBeGiven] = useState('');
    const [shift, setShift] = useState('');
    const [vitals, setVitals] = useState('');
    const [site, setSite] = useState('');
    const [allergies, setAllergies] = useState('');
    const [strengthValue, setStrengthValue] = useState('');
    const [strengthUnit, setStrengthUnit] = useState('Mg');
    const [dosageValue, setDosageValue] = useState('');
    const [dosageUnit, setDosageUnit] = useState('Tablet');
    const [route, setRoute] = useState('');
    const [enterPrescription, setEnterPrescription] = useState(false);
    const [genericName, setGenericName] = useState('');
    const [sideEffect, setSideEffect] = useState('');
    const [notes, setNotes] = useState('');
    const [addedBy, setAddedBy] = useState('');

    // State for Prescribed
    const [frequency, setFrequency] = useState('');
    const [time, setTime] = useState('');
    const [duration, setDuration] = useState('');
    const [dateDiscontinued, setDateDiscontinued] = useState('');

    // State for PRN
    const [painScale, setPainScale] = useState('5');
    const [followUpAfter, setFollowUpAfter] = useState('');
    const [indication, setIndication] = useState('');
    const [maxDailyDoseMg, setMaxDailyDoseMg] = useState('');
    const [minIntervalMins, setMinIntervalMins] = useState('');

    const [showPopup, setShowPopup] = useState(false);
    const [popupTitle, setPopupTitle] = useState('');
    const [popupMessage, setPopupMessage] = useState('');
    const { clientId } = useParams();

    // State for validation errors
    const [errors, setErrors] = useState({});

    // Set default date to today
    useEffect(() => {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        setLocalDate(`${yyyy}-${mm}-${dd}`);
    }, []);

    const updateDateFilled = (d, h, m, ap) => {
        if (!d || !h || !m || !ap) return;
        const formatted = `${d} ${h.padStart(2, '0')}:${m.padStart(2, '0')} ${ap}`;
        setDateFilled(formatted);
    };

    const validateForm = () => {
        let formErrors = {};
        let isValid = true;

        if (!medicationName.trim()) {
            formErrors.medicationName = 'Medication name is required.';
            isValid = false;
        }

        if (!medicationClassification) {
            formErrors.medicationClassification = 'Medication classification is required.';
            isValid = false;
        }
        
        if (!shift) {
            formErrors.shift = 'Shift is required.';
            isValid = false;
        }
        
        if (!site.trim()) {
            formErrors.site = 'Site is required.';
            isValid = false;
        }

        if (!dateFilled) {
            formErrors.dateFilled = 'Date filled is required.';
            isValid = false;
        } else if (!localDate || !localHour || !localMinute) {
            formErrors.dateFilled = 'Date and time must be complete.';
            isValid = false;
        }

        if (!strengthValue.trim()) {
            formErrors.strengthValue = 'Strength is required.';
            isValid = false;
        }

        if (!dosageValue.trim()) {
            formErrors.dosageValue = 'Dosage is required.';
            isValid = false;
        }

        if (!route) {
            formErrors.route = 'Route is required.';
            isValid = false;
        }

        if (medicationClassification === 'Prescribed') {
            if (!frequency) {
                formErrors.frequency = 'Frequency is required.';
                isValid = false;
            }
            if (!time) {
                formErrors.time = 'Time is required.';
                isValid = false;
            }
            if (!duration.trim()) {
                formErrors.duration = 'Duration is required.';
                isValid = false;
            }
            if (!dateDiscontinued) {
                formErrors.dateDiscontinued = 'Date discontinued is required.';
                isValid = false;
            }
            if (!dateToBeGiven.trim()) {
                formErrors.dateToBeGiven = 'Date to be administered is required.';
                isValid = false;
            }
        } else if (medicationClassification === 'PRN') {
            if (!followUpAfter) {
                formErrors.followUpAfter = 'Follow up after is required.';
                isValid = false;
            }
            if (!indication) {
                formErrors.indication = 'Indication is required.';
                isValid = false;
            }
            if (!maxDailyDoseMg.trim()) {
                formErrors.maxDailyDoseMg = 'Max daily dose is required.';
                isValid = false;
            }
            if (!minIntervalMins.trim()) {
                formErrors.minIntervalMins = 'Minimum interval is required.';
                isValid = false;
            }
        }

        setErrors(formErrors);
        return isValid;
    };

    const handleSave = async () => {
        if (!validateForm()) {
            return;
        }

        try {
            const commonPayload = {
                clientMedicationId: null,
                medicationName: medicationName ?? null,
                medicationClassification: medicationClassification ?? null,
                shift: shift ?? null,
                vitals: vitals ?? null,
                site: site ?? null,
                allergies: allergies ?? null,
                dateFilled: dateFilled ?? null,
                strengthValue: strengthValue ?? null,
                strengthUnit: strengthUnit ?? null,
                dosageValue: dosageValue ?? null,
                dosageUnit: dosageUnit ?? null,
                route: route ?? null,
                enterPrescription: enterPrescription ?? null,
                genericName: genericName ?? null,
                sideEffect: sideEffect ?? null,
                notes: notes ?? null,
                isActive: true,
                client: {
                    clientId: clientId
                },
            };

            let specificPayload = {};
            if (medicationClassification === 'Prescribed') {
                specificPayload = {
                    frequency: frequency ?? null,
                    time: time ?? null,
                    duration: duration ?? null,
                    dateDiscontinued: dateDiscontinued ?? null,
                    nextTimeTimeToBeGiven: dateToBeGiven ?? null,
                };
            } else if (medicationClassification === 'PRN') {
                specificPayload = {
                    painScale: painScale ?? null,
                    followUpAfter: followUpAfter ?? null,
                    indication: indication ?? null,
                    maxDailyDoseMg: maxDailyDoseMg ?? null,
                    minIntervalMins: minIntervalMins ?? null,
                };
            }

            const payload = { ...commonPayload, ...specificPayload };
            console.log('current request', JSON.stringify(payload, null, 4));

            const response = await axios.post(
                `https://api.clockincare.com/CurrentClientMedication`,
                payload,
                {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );
            
            if (response.data) {
                const data = response.data;
                setShowPopup(true);
                setPopupTitle('Medication!');
                setPopupMessage(`${response.data.medicationName} was added successfully!`);

                setMedicationsData(prev => [...prev, {
                    currentClientMedicationId: data?.currentClientMedicationId,
                    medicationName: data?.medicationName,
                    dateFilled: data?.dateFilled,
                    shift: data?.shift,
                    vitals: data?.vitals,
                    site: data?.site,
                    allergies: data?.allergies,
                    strengthValue: data?.strengthValue,
                    strengthUnit: data?.strengthUnit,
                    dosageValue: data?.dosageValue,
                    dosageUnit: data?.dosageUnit,
                    frequency: data?.frequency,
                    time: data?.time,
                    route: data?.route,
                    duration: data?.duration,
                    dateDiscontinued: data?.dateDiscontinued,
                    enterPrescription: data?.enterPrescription,
                    genericName: data?.genericName,
                    sideEffect: data?.sideEffect,
                    notes: data?.notes,
                    isActive: data?.isActive,
                    medicationClassification: data?.medicationClassification,
                    nextTimeTimeToBeGiven: data?.nextTimeTimeToBeGiven,
                    createdDate: data?.createdDate,
                    lastModifiedDate: data?.lastModifiedDate,
                    createdBy: data?.createdBy,
                    lastModifiedBy: data?.lastModifiedBy,
                    painScale: data?.painScale,
                    followUpAfter: data?.followUpAfter,
                    indication: data?.indication,
                    maxDailyDoseMg: data?.maxDailyDoseMg,
                    minIntervalMins: data?.minIntervalMins,
                }]);
            }
        } catch (error) {
            console.log(error);
            setShowPopup(true);
            setPopupTitle('Medication!');
            setPopupMessage('Failed to add medication.');
            return null;
        }
    };

    return (
        <>
            {showPopup && <ToastModal
                title={popupTitle}
                message={popupMessage}
                onClose={() => setShowPopup(false)}
            />}
            <RetroModal open={showAddMedicalDetails} onClose={() => setShowAddMedicalDetails(false)} onSave={handleSave} title="Medication">
                <div className='overflow-x-hidden'>
                    <div className='flex flex-col gap-1 p-4'>
                        <span className='text-[12px] text-black font-[700]'>Medication name <span className='text-red-700'>*</span></span>
                        <input type="text" value={medicationName} onChange={(e) => setMedicationName(e.target.value)} className={ `retro-input ${errors.medicationName && 'border-red-500'} `} />
                        {errors.medicationName && <span className='text-red-500 text-[12px]'>{errors.medicationName}</span>}
                    </div>

                    <div className='flex flex-col gap-1 p-4'>
                        <span className='text-[12px] text-black font-[600]'>Medication Classification <span className='text-red-700'>*</span></span>
                        <select value={medicationClassification} onChange={(e) => setMedicationClassification(e.target.value)} className={`retro-input ${errors.medicationClassification && 'border-red-500'}`}>
                            <option value=''>Select Classification</option>
                            <option value='Prescribed'>Prescribed</option>
                            <option value='PRN'>PRN</option>
                        </select>
                        {errors.medicationClassification && <span className='text-red-500 text-[12px]'>{errors.medicationClassification}</span>}
                    </div>
                    
                    <div className='flex flex-col gap-1 p-4'>
                        <span className='text-[12px] text-black font-[600]'>Shift <span className='text-red-700'>*</span></span>
                        <select value={shift} onChange={(e) => setShift(e.target.value)} className={`retro-input ${errors.shift && 'border-red-500'}`}>
                            <option value=''>Select Shift</option>
                            <option value='DAY'>DAY(8:00-16:00)</option>
                            <option value='NOC'>NOC(16:00-0:00)</option>
                            <option value='EVE'>EVE(0:00-8:00)</option>
                        </select>
                        {errors.shift && <span className='text-red-500 text-[12px]'>{errors.shift}</span>}
                    </div>

                    <div className='flex flex-col gap-1 p-4'>
                        <span className='text-[12px] text-black font-[600]'>Vitals (optional)</span>
                        <input type="text" value={vitals} onChange={(e) => setVitals(e.target.value)} className='retro-input' />
                    </div>

                    <div className='flex flex-col gap-1 p-4'>
                        <span className='text-[12px] text-black font-[600]'>Site <span className='text-red-700'>*</span></span>
                        <input type="text" value={site} onChange={(e) => setSite(e.target.value)} className={`retro-input ${errors.site && 'border-red-500'}`} />
                        {errors.site && <span className='text-red-500 text-[12px]'>{errors.site}</span>}
                    </div>
                    
                    <div className='flex flex-col gap-1 p-4'>
                        <span className='text-[12px] text-black font-[600]'>Allergies (optional)</span>
                        <select value={allergies} onChange={(e) => setAllergies(e.target.value)} className='retro-input'>
                            <option value="">Select an allergy...</option>
                            <option value="None">None</option>
                            <option value="Penicillin">Penicillin</option>
                            <option value="Sulfa Drugs">Sulfa Drugs</option>
                            <option value="Latex">Latex</option>
                            <option value="Pollen">Pollen</option>
                            <option value="Dairy">Dairy</option>
                            <option value="Gluten">Gluten</option>
                            <option value="Nuts">Nuts</option>
                        </select>
                    </div>

                    <div className='flex flex-col gap-1 px-4'>
                        <span className='text-[12px] text-black font-[600]'>Date Filled <span className='text-red-700'>*</span></span>
                        <div className='flex items-center gap-2'>
                            <input type="date" value={localDate} onChange={(e) => { setLocalDate(e.target.value); updateDateFilled(e.target.value, localHour, localMinute, localAmpm); }} className={`retro-input ${errors.dateFilled && 'border-red-500'}`} />
                            <input type="number" placeholder="HH" min="1" max="12" value={localHour} onChange={(e) => { setLocalHour(e.target.value); updateDateFilled(localDate, e.target.value, localMinute, localAmpm); }} className={`retro-input ${errors.dateFilled &&'border-red-500'}`} />
                            <span className='text-black font-[600]'>:</span>
                            <input type="number" placeholder="MM" min="0" max="59" value={localMinute} onChange={(e) => { setLocalMinute(e.target.value); updateDateFilled(localDate, localHour, e.target.value, localAmpm); }} className={`retro-input ${errors.dateFilled && 'border-red-500'}`} />
                            <div className='flex items-center gap-1'>
                                <label className='flex items-center gap-1 text-sm'>
                                    <input type="radio" value="AM" checked={localAmpm === 'AM'} onChange={() => { setLocalAmpm('AM'); updateDateFilled(localDate, localHour, localMinute, 'AM'); }} /> AM
                                </label>
                                <label className='flex items-center gap-1 text-sm'>
                                    <input type="radio" value="PM" checked={localAmpm === 'PM'} onChange={() => { setLocalAmpm('PM'); updateDateFilled(localDate, localHour, localMinute, 'PM'); }} /> PM
                                </label>
                            </div>
                        </div>
                        {errors.dateFilled && <span className='text-red-500 text-[12px]'>{errors.dateFilled}</span>}
                    </div>

                    <div className='flex flex-col gap-1 py-4 px-4'>
                        <span className='text-[12px] text-black font-[600]'>Strength <span className='text-red-700'>*</span></span>
                        <div className='flex flex-row gap-4'>
                            <input type="text" value={strengthValue} onChange={(e) => setStrengthValue(e.target.value)} className={`retro-input ${errors.strengthValue && 'border-red-500'}`} />
                            <select value={strengthUnit} onChange={(e) => setStrengthUnit(e.target.value)} className={`retro-input ${errors.strengthValue && 'border-red-500'}`}>
                                <option value="">Select Unit</option>
                                <option value="mg">mg</option>
                                <option value="g">g</option>
                                <option value="ml">ml</option>
                                <option value="mcg">mcg</option>
                            </select>
                        </div>
                        {errors.strengthValue && <span className='text-red-500 text-[12px]'>{errors.strengthValue}</span>}
                    </div>

                    <div className='flex flex-col gap-1 py-4 px-4'>
                        <span className='text-[12px] text-black font-[600]'>Dosage <span className='text-red-700'>*</span></span>
                        <div className='flex flex-row gap-4'>
                            <input type="text" value={dosageValue} onChange={(e) => setDosageValue(e.target.value)} className={`retro-input ${errors.dosageValue && 'border-red-500'}`} />
                            <select value={dosageUnit} onChange={(e) => setDosageUnit(e.target.value)} className={`retro-input ${errors.dosageValue && 'border-red-500'}`}>
                                <option value="">Select Unit</option>
                                <option value="tablet">Tablet</option>
                                <option value="capsule">Capsule</option>
                                <option value="syrup">Syrup</option>
                                <option value="injection">Injection</option>
                            </select>
                        </div>
                        {errors.dosageValue && <span className='text-red-500 text-[12px]'>{errors.dosageValue}</span>}
                    </div>

                    <div className='flex flex-col gap-1 p-3'>
                        <span className='text-[12px] text-black font-[600]'>Route<span className='text-red-700'>*</span></span>
                        <select value={route} onChange={(e) => setRoute(e.target.value)} className={`retro-input ${errors.route && 'border-red-500' }`}>
                            <option value="">Select</option>
                            <option value="Oral">Oral</option>
                            <option value="Injection">Injection</option>
                        </select>
                        {errors.route && <span className='text-red-500 text-[12px]'>{errors.route}</span>}
                    </div>

                    {medicationClassification === 'Prescribed' && (
                        <>
                            <div className='grid grid-cols-2 gap-2'>
                                <div className='flex flex-col gap-1 p-3'>
                                    <span className='text-[12px] text-black font-[600]'>Frequency<span className='text-red-700'>*</span></span>
                                    <select value={frequency} onChange={(e) => setFrequency(e.target.value)} className={`retro-input ${errors.frequency && 'border-red-500'}`}>
                                        <option value="" selected></option>
                                        <option value="QD">QD(Once daily)</option>
                                        <option value="BID">BID(Twice daily)</option>
                                        <option value="TID">TID(Thrice daily)</option>
                                        <option value="QID">QID(Four times daily)</option>
                                    </select>
                                    {errors.frequency && <span className='text-red-500 text-[12px]'>{errors.frequency}</span>}
                                </div>
                                <div className='flex flex-col gap-1 p-3'>
                                    <span className='text-[12px] text-black font-[600]'>Time<span className='text-red-700'>*</span></span>
                                    <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className={`retro-input ${errors.time && 'border-red-500'}`} />
                                    {errors.time && <span className='text-red-500 text-[12px]'>{errors.time}</span>}
                                </div>
                            </div>

                            <div className='flex flex-col gap-1 p-3'>
                                <span className='text-[12px] text-black font-[600]'>Duration<span className='text-red-700'>*</span></span>
                                <input type="text" value={duration} onChange={(e) => setDuration(e.target.value)} className={`retro-input ${errors.duration && 'border-red-500'}`} />
                                {errors.duration && <span className='text-red-500 text-[12px]'>{errors.duration}</span>}
                            </div>

                            <div className='flex flex-col gap-1 p-3'>
                                <span className='text-[12px] text-black font-[600]'>Date Discontinued<span className='text-red-700'>*</span></span>
                                <input type="date" value={dateDiscontinued} onChange={(e) => setDateDiscontinued(e.target.value)} className={`retro-input ${errors.dateDiscontinued && 'border-red-500'}`} />
                                {errors.dateDiscontinued && <span className='text-red-500 text-[12px]'>{errors.dateDiscontinued}</span>}
                            </div>

                            <div className='flex flex-col gap-1 p-3'>
                                <span className='text-[12px] text-black font-[600]'>Date To Be Given<span className='text-red-700'>*</span></span>
                                <input type="date" value={dateToBeGiven} onChange={(e) => setDateToBeGiven(e.target.value)} className={`retro-input ${errors.dateToBeGiven && 'border-red-500'}`} />
                                {errors.dateToBeGiven && <span className='text-red-500 text-[12px]'>{errors.dateToBeGiven}</span>}
                            </div>
                            <span className='text-[12px] p-4 pb-0 italic black font-[600]'>if short term medication, add date of last scheduled dose</span>
                        </>
                    )}

                    {medicationClassification === 'PRN' && (
                        <>
                            <div className='flex flex-col gap-1 p-3'>
                                <span className='text-[12px] text-black font-[600]'>Pain Scale<span className='text-red-700'>*</span></span>
                                <input type="range" min="0" max="10" value={painScale} onChange={(e) => setPainScale(e.target.value)} className='w-full ' />
                                <span className='text-center'>{painScale}</span>
                                {errors.painScale && <span className='text-red-500 text-[12px]'>{errors.painScale}</span>}
                            </div>

                            <div className='flex flex-col gap-1 p-3'>
                                <span className='text-[12px] text-black font-[600]'>Follow up after<span className='text-red-700'>*</span></span>
                                <input type="text" value={followUpAfter} onChange={(e) => setFollowUpAfter(e.target.value)} className={`retro-input ${errors.followUpAfter && 'border-red-500'}`} />
                                {errors.followUpAfter && <span className='text-red-500 text-[12px]'>{errors.followUpAfter}</span>}
                            </div>

                            <div className='flex flex-col gap-1 p-3'>
                                <span className='text-[12px] text-black font-[600]'>Indication<span className='text-red-700'>*</span></span>
                                <select value={indication} onChange={(e) => setIndication(e.target.value)} className={`retro-input ${errors.indication && 'border-red-500'}`}>
                                    <option value="">Select Indication</option>
                                    <option value="Pain">Pain</option>
                                    <option value="Fever">Fever</option>
                                    <option value="Headache">Headache</option>
                                </select>
                                {errors.indication && <span className='text-red-500 text-[12px]'>{errors.indication}</span>}
                            </div>

                            <div className='flex flex-col gap-1 p-3'>
                                <span className='text-[12px] text-black font-[600]'>Max Daily Dose (mg)<span className='text-red-700'>*</span></span>
                                <input type="number" value={maxDailyDoseMg} onChange={(e) => setMaxDailyDoseMg(e.target.value)} className={`retro-input ${errors.maxDailyDoseMg && 'border-red-500'}`} />
                                {errors.maxDailyDoseMg && <span className='text-red-500 text-[12px]'>{errors.maxDailyDoseMg}</span>}
                            </div>

                            <div className='flex flex-col gap-1 p-3'>
                                <span className='text-[12px] text-black font-[600]'>Min Interval (Mins)<span className='text-red-700'>*</span></span>
                                <input type="number" value={minIntervalMins} onChange={(e) => setMinIntervalMins(e.target.value)} className={`retro-input ${errors.minIntervalMins && 'border-red-500'}`} />
                                {errors.minIntervalMins && <span className='text-red-500 text-[12px]'>{errors.minIntervalMins}</span>}
                            </div>
                        </>
                    )}

                    <div className='p-4 flex items-center flex-row gap-1'>
                        <input type="checkbox" checked={enterPrescription} onChange={() => setEnterPrescription(!enterPrescription)} className='w-5 h-5' />
                        <span className='text-[14px] black font-[600]'>Prescribe The Medication</span>
                    </div>

                    <div className='flex flex-col gap-1 p-3'>
                        <span className='text-[12px] text-black font-[600]'>Generic Name</span>
                        <input type="text" value={genericName} onChange={(e) => setGenericName(e.target.value)} className='retro-input' />
                    </div>

                    <div className='flex flex-col gap-1 p-3'>
                        <span className='text-[12px] text-black font-[600]'>Side Effect</span>
                        <textarea value={sideEffect} onChange={(e) => setSideEffect(e.target.value)} className='retro-input'></textarea>
                    </div>

                    <div className='flex flex-col gap-1 p-3'>
                        <span className='text-[12px] text-black font-[600]'>Notes</span>
                        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} className='retro-input'></textarea>
                    </div>
                </div>
            </RetroModal>
        </>
    );
};



const ViewRefills = ({ setShowViewRefills, showViewRefills, setShowMedicalDetails,refillDetails }) => {
    const handleCloseCard = () => {
        setShowViewRefills(false);
        setShowMedicalDetails(false);
    }
    return (
        <RetroModal open={showViewRefills} onClose={handleCloseCard} title="Medication">
            <div>
                <div className='flex flex-col gap-2 border-b border-b-gray-200 p-4'>
                    <span className='text-[15px] font-bold text-black'>Refilled on {refillDetails.dateFilled}</span>
                    <div className='grid grid-cols-2 gap-4'>
                        <div className='flex flex-col'>
                            <span className='text-[12px] text-black'>Pharmacy</span>
                            <span className='text-[15px] text-black'>{refillDetails.pharmacy}</span>
                        </div>
                        <div className='flex flex-col'>
                            <span className='text-[12px] text-black'>Phone Number</span>
                            <span className='text-[15px] text-black'>{refillDetails.phoneNumber}</span>
                        </div>
                        <div className='flex flex-col'>
                            <span className='text-[12px] text-black'>Source</span>
                            <span className='text-[15px] text-black'>{refillDetails.source}</span>
                        </div>
                    </div>
                </div>
            </div>
        </RetroModal>
    );
};
