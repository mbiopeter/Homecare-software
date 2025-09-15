import React, { useEffect, useMemo, useState , useRef} from 'react';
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
            <div className="flex flex-col gap-3 shadow-lg p-2 min-h-[70vh]">

                <div className='flex items-center justify-between '>
                    <h6 className='font-[700] hidden md:block text-black'>Medication List</h6>
                    <div className='flex flex-row flex-wrap gap-5'>
                        <button className='retro-btn text-white back-color' onClick={() => setCurrentMedicationPage('Notifications')}>Set up Notification</button>
                        <button className='retro-btn text-white back-color' onClick={() => setCurrentMedicationPage('printReports')}>Print out medications</button>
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
                <div onClick={handleShowAddMedicalDetails} className='fixed bottom-10 right-10 h-12 w-12 flex items-center justify-center rounded-full back-border-no-shadow back-color'>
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


export function AddMedicalDetails ({ onSaved = () => {}, authToken = null,showAddMedicalDetails,setShowAddMedicalDetails, setMedicationsData }) {
    const AUTH = { token: authToken || localStorage.getItem("token") || null, role: "Prescriber", name: "Dr. Jane Smith" };

    const getCurrentDateTime = () => {
        const now = new Date();
        const yyyy = now.getFullYear();
        const mm = String(now.getMonth() + 1).padStart(2, '0');
        const dd = String(now.getDate()).padStart(2, '0');
        const hh = String(now.getHours()).padStart(2, '0');
        const min = String(now.getMinutes()).padStart(2, '0');
        return `${yyyy}-${mm}-${dd}T${hh}:${min}`;
    };

    // --- Core state (medication + order + prescriber + pharmacy + misc)
    const [drugInput, setDrugInput] = useState("");
    const [productRxcui, setProductRxcui] = useState("");
    const [productLabel, setProductLabel] = useState("");
    const [ndcList, setNdcList] = useState([]);
    const [selectedNdc, setSelectedNdc] = useState("");
    const [ndcLoading, setNdcLoading] = useState(false);

    const [orderType, setOrderType] = useState("scheduled");

    // dose
    const [doseAmount, setDoseAmount] = useState("");
    const [doseUnit, setDoseUnit] = useState("");

    // route / frequency / times
    const [route, setRoute] = useState("Oral");
    const [frequency, setFrequency] = useState("once daily");
    const [timesSelected, setTimesSelected] = useState([]);
    const [customTime, setCustomTime] = useState("");

    // PRN fields
    const [prnReason, setPrnReason] = useState("");
    const [prnMinInterval, setPrnMinInterval] = useState("");
    const [prnMaxPerDay, setPrnMaxPerDay] = useState("");

    // start/end/instructions
    const [startAt, setStartAt] = useState(getCurrentDateTime());
    const [endAt, setEndAt] = useState(getCurrentDateTime());
    const [instructions, setInstructions] = useState("");

    const [indication, setIndication] = useState(''); 
    const [minIntervalMins, setMinIntervalMins] = useState('');
    const [maxDailyDoseMg, setMaxDailyDoseMg] = useState(''); 

    // prescription
    const [rxQty, setRxQty] = useState("");
    const [rxQtyUnit, setRxQtyUnit] = useState("");
    const [rxDaysSupply, setRxDaysSupply] = useState("");
    const [rxRefills, setRxRefills] = useState("");
    const [rxDAW, setRxDAW] = useState("0");
    const [rxMethod, setRxMethod] = useState("eprescribe");
    const [rxSchedule, setRxSchedule] = useState("");

    // prescriber
    const [rxPrescriberName, setRxPrescriberName] = useState("");
    const [rxPrescriberNPI, setRxPrescriberNPI] = useState("");
    const [rxPrescriberDEA, setRxPrescriberDEA] = useState("");
    const [epcsCode, setEpcsCode] = useState("");

    // pharmacy
    const [rxPharmName, setRxPharmName] = useState("");
    const [rxPharmNCPDP, setRxPharmNCPDP] = useState("");
    const [rxPharmPhone, setRxPharmPhone] = useState("");
    const [rxPharmAddr, setRxPharmAddr] = useState("");

    // keep some patient-related contextual fields as requested
    const [weightKg, setWeightKg] = useState("");
    const [diagnosisText, setDiagnosisText] = useState("");
    const [icd10, setIcd10] = useState("");
    const [site, setSite] = useState("");
    const [vitalsRequired, setVitalsRequired] = useState("");

    // allergies as chips
    const [allergies, setAllergies] = useState([]);
    const allergyInputRef = useRef(null);

    // misc UI
    const [sigPreview, setSigPreview] = useState("—");
    const [suggestions, setSuggestions] = useState([]);
    const [listboxOpen, setListboxOpen] = useState(false);
    const [busy, setBusy] = useState(false);
    const [alerts, setAlerts] = useState([]);
    const [epcsModalOpen, setEpcsModalOpen] = useState(false);
    const [toast, setToast] = useState("");

    // errors
    const [errors, setErrors] = useState({});

    // refs for keyboard navigation
    const listboxRef = useRef(null);
    const drugInputRef = useRef(null);

    // ----------------------------
    // Utilities
    // ----------------------------
    function getAuthHeaders() {
        const headers = { "Content-Type": "application/json" };
        if (AUTH.token) headers["Authorization"] = `Bearer ${AUTH.token}`;
        return headers;
    }

    function showToast(msg, ms = 1500) {
        setToast(msg);
        setTimeout(() => setToast(""), ms);
    }

    function showBanner(msg, level = "info") {
        setBanner({ msg, level });
        if (level !== "error") {
            setTimeout(() => setBanner(null), 3000);
        }
    }

    function debounce(fn, ms = 220) {
        let t = null;
        return (...a) => {
            clearTimeout(t);
            t = setTimeout(() => fn(...a), ms);
        };
    }

    // ----------------------------
    // NPI & DEA validators (from your HTML)
    // ----------------------------
    function isValidNPI(npi) {
        const raw = (npi || "").replace(/\D/g, "");
        if (raw.length !== 10) return false;
        const first9 = raw.slice(0, 9),
            check = Number(raw[9]);
        const base = "80840" + first9;
        let sum = 0,
            dbl = true;
        for (let i = base.length - 1; i >= 0; i--) {
            let d = Number(base[i]);
            if (dbl) {
                d *= 2;
                if (d > 9) d -= 9;
            }
            sum += d;
            dbl = !dbl;
        }
        const expected = (10 - (sum % 10)) % 10;
        return expected === check;
    }

    function isValidDEA(dea) {
        const s = (dea || "").toUpperCase().trim();
        if (!/^[A-Z]{2}\d{7}$/.test(s)) return false;
        const d = s.slice(2).split("").map(Number);
        const sum = (d[0] + d[2] + d[4]) + 2 * (d[1] + d[3] + d[5]);
        return (sum % 10) === d[6];
    }

    // ----------------------------
    // Typeahead + RxTerms
    // ----------------------------
    const flattenRxTerms = (json) => {
        const names = json?.[1] || [];
        const extra = json?.[2] || {};
        const strengths = extra?.STRENGTHS_AND_FORMS || [];
        const rxcuis = extra?.RXCUIS || [];
        return names.flatMap((name, i) =>
            (strengths[i] || []).map((s, j) => ({ name, strength: String(s).trim(), rxcui: (rxcuis?.[i]?.[j]) || null }))
        );
    };

    const doSearch = debounce(async (q) => {
        if (!q || q.length < 2) {
            setSuggestions([]);
            setListboxOpen(false);
            return;
        }
        const tryRender = async (res) => {
            if (!res.ok) throw new Error("bad status " + res.status);
            const json = await res.json();
            const rows = flattenRxTerms(json);
            setSuggestions(rows.slice(0, 60));
            setListboxOpen(rows.length > 0);
        };
        try {
            // try proxy first 
            const proxyUrl = `/api/proxy/rxterms?terms=${encodeURIComponent(q)}&count=20&df=DISPLAY_NAME&ef=STRENGTHS_AND_FORMS,RXCUIS`;
            await tryRender(await fetch(proxyUrl));
        } catch (e1) {
            try {
                const directUrl = `https://clinicaltables.nlm.nih.gov/api/rxterms/v3/search?terms=${encodeURIComponent(q)}&count=20&df=DISPLAY_NAME&ef=STRENGTHS_AND_FORMS,RXCUIS`;
                await tryRender(await fetch(directUrl));
            } catch (e2) {
                showBanner("Drug search failed (proxy and direct). Check network or enable the proxy endpoint.", "error");
                setSuggestions([]);
                setListboxOpen(false);
            }
        }
    }, 220);

    useEffect(() => {
        doSearch(drugInput.trim());
    }, [drugInput]);

    // keyboard nav for listbox
    useEffect(() => {
        function onDocClick(e) {
            if (!listboxRef.current) return;
            if (!listboxRef.current.contains(e.target) && e.target !== drugInputRef.current) {
                setListboxOpen(false);
            }
        }
        document.addEventListener("click", onDocClick);
        return () => document.removeEventListener("click", onDocClick);
    }, []);

    function selectSuggestion(item) {
        const fullLabel = `${item.name} — ${item.strength}`;
        setDrugInput(fullLabel);
        setProductLabel(fullLabel);
        setProductRxcui(item.rxcui || "");
        setSelectedNdc("");
        setNdcList([]);
        setListboxOpen(false);

        // if strength includes a numeric value, prefill dose (simple heuristic)
        const doseMatch = item.strength.match(/^\s*(\d+(?:\.\d+)?)\s*([A-Za-zµ\/]+)\b/);
        if (doseMatch) {
            setDoseAmount(doseMatch[1]);
            setDoseUnit(doseMatch[2]);
        }
        // attempt route hint in parentheses in product name
        const routeMatch = item.name.match(/\(([^)]+)\)/);
        if (routeMatch) {
            const hint = routeMatch[1].toLowerCase();
            const candidates = ["oral", "subcutaneous", "intravenous", "topical", "ophthalmic", "inhalation", "otic", "nasal"];
            const idx = candidates.findIndex(t => hint.includes(t));
            if (idx >= 0) setRoute(candidates[idx][0].toUpperCase() + candidates[idx].slice(1));
        }

        // enable NDC fetch if rxcui available
    }

    // ----------------------------
    // NDC fetch (proxy, returns list)
    // ----------------------------
    async function fetchNDCsForRxcui(rxcui) {
        if (!rxcui) return;
        setNdcLoading(true);
        setNdcList([]);
        setSelectedNdc("");
        try {
            const res = await fetch(`/api/proxy/rxnav/ndcs/${encodeURIComponent(rxcui)}`);
            if (!res.ok) throw new Error("ndc proxy failed");
            const json = await res.json();
            const list = json?.ndcGroup?.ndcList?.ndc || [];
            setNdcList(list);
        } catch (err) {
            showBanner("Could not fetch NDCs (proxy).", "error");
        } finally {
            setNdcLoading(false);
        }
    }

    // when productRxcui changes, try to fetch ndcs? leave behind button to fetch
    useEffect(() => {
        if (!productRxcui) {
            setNdcList([]);
            setSelectedNdc("");
            return;
        }
        // do not auto-fetch to avoid spamming NDC API — user must click button
    }, [productRxcui]);

    // ----------------------------
    // Time selection helpers
    // ----------------------------
    const presetTimes = ["08:00", "12:00", "18:00", "22:00"];

    function togglePresetTime(t) {
        setTimesSelected((prev) => {
            const exists = prev.includes(t);
            if (exists) return prev.filter(x => x !== t);
            return [...prev, t].sort();
        });
    }

    useEffect(() => {
        // include custom time if set
        if (customTime) {
            setTimesSelected(prev => {
                if (!prev.includes(customTime)) return [...prev, customTime].sort();
                return prev;
            });
        }
    }, [customTime]);

    function selectedTimes() {
        return timesSelected.slice();
    }

    function dosesPerDay() {
        if (orderType === "scheduled") {
            const t = selectedTimes();
            if (t.length) return t.length;
            const map = { "once daily": 1, "twice daily": 2, "three times daily": 3, "every 6 hours": 4 };
            return map[frequency] || null;
        }
        if (orderType === "prn") {
            const max = Number(prnMaxPerDay || 0);
            return max > 0 ? max : null;
        }
        return null;
    }

    // ----------------------------
    // SIG preview
    // ----------------------------
    function updateSigPreview() {
        const type = orderType;
        const label = productLabel || drugInput.trim();
        const doseAmt = doseAmount;
        const doseUnitText = doseUnit;
        const routeText = route;
        const freq = frequency;

        let sig = label || "—";
        if (doseAmt || doseUnitText) sig += ` ${doseAmt}${doseUnitText ? (" " + doseUnitText) : ""}`;
        if (routeText) sig += ` ${routeText.toLowerCase()}`;

        if (type === "prn") {
            const reason = prnReason || "symptoms";
            const minInt = prnMinInterval;
            const max24 = prnMaxPerDay;
            sig += `, as needed for ${reason}`;
            if (minInt) sig += `, min interval ${minInt}`;
            if (max24) sig += `, max ${max24}/24h`;
        } else {
            const times = selectedTimes();
            sig += times.length ? ` at ${times.join(", ")}` : (freq ? `, ${freq}` : "");
        }

        setSigPreview(sig);
    }

    useEffect(() => {
        updateSigPreview();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        productLabel, drugInput, doseAmount, doseUnit, route, frequency, timesSelected, prnReason, prnMinInterval, prnMaxPerDay, orderType
    ]);

    useEffect(() => {
        if (orderType === 'prn') {
            setFrequency('as needed');
        }
    }, [orderType]);

    // ----------------------------
    // Validators / alerts (quantity vs days supply etc.)
    // ----------------------------
    function runRxValidators({ onSubmit = false } = {}) {
        const msgs = [];
        const method = rxMethod;
        const schedule = rxSchedule;
        const npi = rxPrescriberNPI.trim();
        const presc = rxPrescriberName.trim();
        const dea = rxPrescriberDEA.trim();

        if (method !== "print") {
            if (!presc) msgs.push({ level: "error", title: "Prescriber", text: "Name is required for ePrescribe/Phone-in." });
            if (!npi) msgs.push({ level: "error", title: "Prescriber NPI", text: "NPI is required for ePrescribe/Phone-in." });
            else if (!isValidNPI(npi)) msgs.push({ level: "error", title: "Prescriber NPI", text: "Invalid NPI (check digit failed)." });
        } else if (npi && !isValidNPI(npi)) {
            msgs.push({ level: "warn", title: "Prescriber NPI", text: "NPI looks invalid; printing will proceed but verify the number." });
        }

        if (schedule) {
            // controlled
            if (!dea) msgs.push({ level: "error", title: "DEA number", text: "DEA is required for controlled substances." });
            else if (!isValidDEA(dea)) msgs.push({ level: "error", title: "DEA number", text: "DEA format/checksum appears invalid." });
            if (method !== "eprescribe") msgs.push({ level: "error", title: "Method", text: "Controlled prescriptions must be sent via EPCS (set Method to ePrescribe)." });
            if (!epcsCode.trim()) msgs.push({ level: "error", title: "EPCS 2FA", text: "Enter an OTP/token to sign (demo placeholder)." });
        }

        const qty = Number(rxQty || 0);
        const days = Number(rxDaysSupply || 0);
        const unit = (rxQtyUnit || "").toLowerCase();
        const dpd = dosesPerDay();
        if (qty && days && dpd) {
            const expected = dpd * days;
            const isDiscrete = /tab|tablet|cap|capsule|pill|suppos|patch|lozenge|chew|spray|film/.test(unit);
            const tol = isDiscrete ? 0.10 : 0.30;
            const low = expected * (1 - tol), high = expected * (1 + tol);
            if (qty < low || qty > high) {
                msgs.push({ level: isDiscrete ? "error" : "warn", title: "Quantity vs days’ supply", text: `Expected ~${expected.toFixed(0)} ${unit || "units"} from ${dpd}/day × ${days} day(s); got ${qty}.` });
            } else {
                msgs.push({ level: "info", title: "Quantity sanity check", text: `${qty} aligns with ~${expected.toFixed(0)} over ${days} day(s) at ${dpd}/day.` });
            }
        } else if (qty && (!days || dpd === null)) {
            msgs.push({ level: "warn", title: "Incomplete supply context", text: "Set Days’ supply and frequency/times (or PRN max/day) for validation." });
        }

        setAlerts(msgs);
        if (onSubmit && msgs.some(m => m.level === "error")) return false;
        return true;
    }

    useEffect(() => {
        runRxValidators();
    }, [rxMethod, rxPrescriberName, rxPrescriberNPI, rxPrescriberDEA, rxQty, rxQtyUnit, rxDaysSupply, rxRefills, prnMaxPerDay, frequency, customTime, rxPharmName, rxPharmNCPDP, rxSchedule, epcsCode]);

    // ----------------------------
    // Form validation before submit (fields required)
    // ----------------------------
    function validateForm() {
        const formErrors = {};
        let isValid = true;

        if (!productLabel && !drugInput.trim()) {
            formErrors.drugInput = "Medication name is required.";
            isValid = false;
        }
        if (!doseAmount || !String(doseAmount).trim()) {
            formErrors.doseAmount = "Dose amount is required.";
            isValid = false;
        }
        if (!doseUnit || !doseUnit.trim()) {
            formErrors.doseUnit = "Dose unit is required.";
            isValid = false;
        }
        if (!route) {
            formErrors.route = "Route is required.";
            isValid = false;
        }
        if (orderType === "scheduled") {
            if (!frequency) {
                formErrors.frequency = "Frequency is required.";
                isValid = false;
            }
        } else if (orderType === "prn") {
            if (!prnReason) {
                formErrors.prnReason = "PRN reason is required.";
                isValid = false;
            }
            if (!prnMinInterval) {
                formErrors.prnMinInterval = "Minimum interval is required.";
                isValid = false;
            }
            if (!prnMaxPerDay) {
                formErrors.prnMaxPerDay = "Max per 24h is required.";
                isValid = false;
            }
        }

        // Prescriber checks for eRx/phone
        if (rxMethod !== "print") {
            if (!rxPrescriberName) {
                formErrors.rxPrescriberName = "Prescriber name is required.";
                isValid = false;
            }
            if (!rxPrescriberNPI) {
                formErrors.rxPrescriberNPI = "Prescriber NPI is required.";
                isValid = false;
            } else if (!isValidNPI(rxPrescriberNPI)) {
                formErrors.rxPrescriberNPI = "NPI appears invalid.";
                isValid = false;
            }
        }

        // controlled schedule => DEA & epcs
        if (rxSchedule) {
            if (!rxPrescriberDEA) {
                formErrors.rxPrescriberDEA = "DEA is required for controlled substances.";
                isValid = false;
            } else if (!isValidDEA(rxPrescriberDEA)) {
                formErrors.rxPrescriberDEA = "DEA appears invalid.";
                isValid = false;
            }
            if (rxMethod !== "eprescribe") {
                formErrors.rxMethod = "Controlled prescriptions must use ePrescribe (EPCS).";
                isValid = false;
            }
            if (!epcsCode.trim()) {
                formErrors.epcsCode = "EPCS token required for controlled substances (demo).";
                isValid = false;
            }
        }

        setErrors(formErrors);
        return isValid;
    }

    // ----------------------------
    // Build payload
    // ----------------------------
    function buildPayload() {
        return {
            orderType,
            product: {
                rxcui: productRxcui || null,
                label: productLabel || drugInput.trim() || null,
                ndc: selectedNdc || null
            },
            dose: {
                amount: Number(doseAmount || 0),
                unit: doseUnit || null
            },
            route,
            freq: frequency,
            prn: orderType === "prn" ? {
                reason: prnReason || "",
                minInterval: prnMinInterval || "",
                maxPer24h: Number(prnMaxPerDay || 0) || null
            } : null,
            times: orderType === "scheduled" ? selectedTimes() : [],
            start: startAt || null,
            end: endAt || null,
            instructions: instructions.trim() || "",
            sig: sigPreview,
            context: {
                weightKg: weightKg ? Number(weightKg) : null,
                diagnosis: { text: diagnosisText || "", icd10: icd10 || "" },
                allergies: allergies.slice()
            },
            prescription: {
                quantity: Number(rxQty || 0) || null,
                quantityUnit: rxQtyUnit || null,
                daysSupply: Number(rxDaysSupply || 0) || null,
                refills: Number(rxRefills || 0) || 0,
                daw: rxDAW,
                method: rxMethod,
                schedule: rxSchedule || "",
                epcs2fa: epcsCode || "",
                prescriber: {
                    name: rxPrescriberName || "",
                    npi: rxPrescriberNPI || "",
                    dea: rxPrescriberDEA || ""
                },
                pharmacy: {
                    name: rxPharmName || "",
                    ncpdp: rxPharmNCPDP || "",
                    phone: rxPharmPhone || "",
                    address: rxPharmAddr || ""
                },
                note: instructions.trim() || ""
            }
        };
    }

    // ----------------------------
    // Submit handler
    // ----------------------------
    async function handleSubmit(e) {
        if (e && e.preventDefault) e.preventDefault();
        if (!validateForm()) {
            showBanner("Fix the highlighted issues before continuing.", "error");
            return;
        }
        if (!runRxValidators({ onSubmit: true })) {
            showBanner("Fix the highlighted issues before continuing.", "error");
            return;
        }

        const payload = buildPayload();
        setBusy(true);
        try {
            const res = await axios.post("/api/med-orders", payload, { headers: getAuthHeaders() });
            const resData = res.data || {};
            // handle eRx flow if needed
            if (payload.prescription.method === "eprescribe") {
                // open EPCS modal for confirmation
                setEpcsModalOpen(true);
                createdOrderRef.current = resData.id || null;
                showToast("Order saved. Confirm eRx to send.", 1500);
            } else if (payload.prescription.method === "print") {
                window.open(`/api/med-orders/${resData.id}/print`, "_blank");
                showToast("Print generated");
                onSaved(resData);
            } else if (payload.prescription.method === "phone") {
                window.open(`/api/med-orders/${resData.id}/phone`, "_blank");
                showToast("Phone script ready");
                onSaved(resData);
            } else {
                showToast("Saved");
                onSaved(resData);
            }
        } catch (err) {
            console.error(err);
            showBanner(`Save failed: ${err?.message || err}`, "error");
        } finally {
            setBusy(false);
        }
    }

    const createdOrderRef = useRef(null);

    async function confirmERxSend() {
        const id = createdOrderRef.current;
        if (!id) {
            setEpcsModalOpen(false);
            showBanner("No order to send eRx for.", "error");
            return;
        }
        try {
            await axios.post(`/api/med-orders/${id}/erx`, { otp: epcsCode || "" }, { headers: getAuthHeaders() });
            setEpcsModalOpen(false);
            showToast("eRx submitted");
            showBanner("Prescription sent electronically.", "ok");
            onSaved({ id });
        } catch (err) {
            showBanner(`eRx failed: ${err?.message || err}`, "error");
        }
    }

    // ----------------------------
    // allergy chips handling
    // ----------------------------
    function handleAllergyKeyDown(e) {
        if (e.key === "Enter") {
            e.preventDefault();
            const v = (e.target.value || "").trim();
            if (!v) return;
            setAllergies(prev => Array.from(new Set([...prev, v])));
            e.target.value = "";
        }
    }

    function removeAllergy(a) {
        setAllergies(prev => prev.filter(x => x !== a));
    }

    // ----------------------------
    // small helpers
    // ----------------------------
    function clearForm() {
        setDrugInput("");
        setProductRxcui("");
        setProductLabel("");
        setNdcList([]);
        setSelectedNdc("");
        setDoseAmount("");
        setDoseUnit("");
        setRoute("Oral");
        setFrequency("once daily");
        setTimesSelected([]);
        setCustomTime("");
        setPrnReason("");
        setPrnMinInterval("");
        setPrnMaxPerDay("");
        setStartAt("");
        setEndAt("");
        setInstructions("");
        setRxQty("");
        setRxQtyUnit("");
        setRxDaysSupply("");
        setRxRefills("");
        setRxDAW("0");
        setRxMethod("eprescribe");
        setRxSchedule("");
        setRxPrescriberName("");
        setRxPrescriberNPI("");
        setRxPrescriberDEA("");
        setEpcsCode("");
        setRxPharmName("");
        setRxPharmNCPDP("");
        setRxPharmPhone("");
        setRxPharmAddr("");
        setWeightKg("");
        setDiagnosisText("");
        setIcd10("");
        setAllergies([]);
        setSigPreview("—");
        setErrors({});
        setAlerts([]);
        showBanner("Form cleared.", "info");
    }

    return (
        <RetroModal
                open={showAddMedicalDetails}
                onClose={() => setShowAddMedicalDetails(false)}
                onSave={handleSubmit}
                onCliear={clearForm}
                large={true}
                title="Medication">
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 border p-4">
                {/* Drug input / typeahead */}
                <div className="md:col-span-2 relative">
                    <label className="block text-xs text-black">Medication (type to search)</label>
                    <div className="mt-1 relative">
                        <input
                            ref={drugInputRef}
                            type="text"
                            value={drugInput}
                            onChange={(e) => { setDrugInput(e.target.value); setProductLabel(""); setProductRxcui(""); }}
                            autoComplete="off"
                            className={`retro-input py-2 w-full ${errors.drugInput ? "border-red-500" : ""}`}
                            placeholder="e.g., metformin, amlodipine, insulin lispro"
                            aria-autocomplete="list"
                            aria-expanded={listboxOpen}
                            aria-controls="drugListbox"/>
                        <div id="drugListbox" ref={listboxRef} className={`popover mt-2 w-full ${listboxOpen ? "" : "hidden"}`} role="listbox" aria-label="Medication suggestions">
                            {suggestions.map((r, i) => (
                                <button
                                    key={`${r.name}-${i}`}
                                    type="button"
                                    role="option"
                                    aria-selected={i === 0}
                                    className="w-full text-left px-3 py-2 hover:bg-slate-200"
                                    onClick={() => selectSuggestion(r)}
                                    data-rxcui={r.rxcui || ""}
                                    data-name={r.name}
                                    data-strength={r.strength}>
                                    <div className="font-medium">{r.name} - {r.strength}</div>
                                    <div className="text-xs text-black">RxCUI: {r.rxcui || "—"}</div>
                                </button>
                            ))}
                        </div>
                    </div>
                    <input type="hidden" value={productRxcui} />
                    <input type="hidden" value={productLabel} />
                    <p className="mt-1 text-xs text-black">Results include full product name + strength. Choosing one can prefill dose and suggest route.</p>
                </div>

                {/* NDC selection & fetch */}
                <div className="md:flex md:items-end md:gap-2">
                    <div className="flex-1 col-span-1">
                        <label className="block text-xs text-black">NDC (optional)</label>
                        <select value={selectedNdc} onChange={(e) => setSelectedNdc(e.target.value)} className="mt-1 retro-input py-2 w-full" disabled={ndcLoading || !productRxcui}>
                            <option value="">{ndcLoading ? "Loading…" : (ndcList.length ? "Select NDC…" : "Fetch NDCs…")}</option>
                            {ndcList.map(n => <option key={n} value={n}>{n}</option>)}
                        </select>
                    </div>
                    <button
                        type="button"
                        onClick={() => fetchNDCsForRxcui(productRxcui)}
                        className="retro-btn"
                        disabled={!productRxcui || ndcLoading}>
                        Fetch NDCs
                    </button>
                </div>

                {/* Order type */}
                <div className="md:col-span-2">
                    <fieldset className="flex flex-wrap items-center gap-4">
                        <legend className="block text-xs text-black">Order type</legend>
                        <label className="flex items-center gap-2 text-sm"><input type="radio" name="ordertype" value="scheduled" checked={orderType === "scheduled"} onChange={() => setOrderType("scheduled")} /> Scheduled</label>
                        <label className="flex items-center gap-2 text-sm"><input type="radio" name="ordertype" value="prn" checked={orderType === "prn"} onChange={() => setOrderType("prn")} /> PRN</label>
                    </fieldset>
                </div>

                {/* Dose */}
                <div>
                    <label className="block text-xs text-black">Dose</label>
                    <div className="mt-1 flex gap-2">
                        <input type="number" min="0" step="0.5" value={doseAmount} onChange={(e) => setDoseAmount(e.target.value)} className={`w-28 retro-input py-2 ${errors.doseAmount ? "border-red-500" : ""}`} placeholder="e.g., 500" />
                        <input type="text" value={doseUnit} onChange={(e) => setDoseUnit(e.target.value)} className={`w-40 retro-input py-2 ${errors.doseUnit ? "border-red-500" : ""}`} placeholder="mg, mL, units" />
                    </div>
                </div>

                {/* Route */}
                <div className='col-span-1'>
                    <label className="block text-xs text-black">Route</label>
                    <select value={route} onChange={(e) => setRoute(e.target.value)} className="mt-1 w-full retro-input py-2 ">
                        <option>Oral</option><option>Subcutaneous</option><option>Intravenous</option>
                        <option>Topical</option><option>Ophthalmic</option><option>Inhalation</option>
                        <option>Otic</option><option>Nasal</option>
                    </select>
                </div>

                {/* Frequency */}
                <div>
                    <label className="block text-xs text-black">Frequency</label>
                    <select value={frequency} onChange={(e) => setFrequency(e.target.value)} className="mt-1 retro-input py-2 w-full">
                        <option value="once daily">Once daily</option>
                        <option value="twice daily">Twice daily</option>
                        <option value="three times daily">Three times daily</option>
                        <option value="every 6 hours">Every 6 hours</option>
                        <option value="as needed">As needed</option>
                    </select>
                </div>

                {/* Start/End */}
                <div>
                    <label className="block text-xs text-black">Start</label>
                    <input type="datetime-local" value={startAt} onChange={(e) => setStartAt(e.target.value)} className="mt-1 retro-input py-2 w-full" />
                </div>
                <div className='col-span-2 '>
                    <label className="block text-xs text-black">End (optional)</label>
                    <input type="datetime-local" value={endAt} onChange={(e) => setEndAt(e.target.value)} className="mt-1 retro-input py-2 w-full" />
                </div>

                {/* Instructions */}
                <div className="md:col-span-2">
                    <label className="block text-xs text-black">Additional instructions</label>
                    <input type="text" value={instructions} onChange={(e) => setInstructions(e.target.value)} className="mt-1 retro-input py-2 w-full" placeholder="e.g., with food, hold if BG < 80" />
                </div>

                {/* Scheduled times */}
                <div id="scheduledFields" className={`md:col-span-2 ${orderType === "prn" ? "hidden" : ""}`}>
                    <label className="block text-xs text-black">Administration times</label>
                    <div className="mt-1 flex flex-wrap gap-2">
                        {presetTimes.map(t => (
                            <label key={t} className="border px-2 py-1 text-sm flex items-center gap-2">
                                <input className="timeOpt" type="checkbox" checked={timesSelected.includes(t)} onChange={() => togglePresetTime(t)} />
                                <span>{t}</span>
                            </label>
                        ))}
                        <input id="customTime" type="time" value={customTime} onChange={(e) => setCustomTime(e.target.value)} className="retro-input" title="Custom time" />
                    </div>
                </div>

                {/* Prn fields */}
                <div className={`col-span-2 grid grid-cols-3 gap-2  ${orderType !== "prn" ? "hidden" : ""}`}>
                    <div className="flex flex-col gap-1">
                        <label className="block text-xs text-black">PRN Reason<span className="text-red-700">*</span></label>
                        <input
                            type="text"
                            value={indication}
                            onChange={(e) => setIndication(e.target.value)}
                            className={`retro-input ${errors.indication && 'border-red-500'}`}/>
                        {errors.indication && <span className="text-red-500 text-[12px]">{errors.indication}</span>}
                    </div>
                    
                    <div className="flex flex-col gap-1">
                        <label className="block text-xs text-black">Min Interval (mins)<span className="text-red-700">*</span></label>
                        <input
                            type="number"
                            value={minIntervalMins}
                            onChange={(e) => setMinIntervalMins(e.target.value)}
                            className={`retro-input ${errors.minIntervalMins && 'border-red-500'}`}
                        />
                        {errors.minIntervalMins && <span className="text-red-500 text-[12px]">{errors.minIntervalMins}</span>}
                    </div>
                    
                    <div className="flex flex-col gap-1">
                        <label className="block text-xs text-black">Max Dose / 24h<span className="text-red-700">*</span></label>
                        <input
                            type="number"
                            value={maxDailyDoseMg}
                            onChange={(e) => setMaxDailyDoseMg(e.target.value)}
                            className={`retro-input ${errors.maxDailyDoseMg && 'border-red-500'}`}
                        />
                        {errors.maxDailyDoseMg && <span className="text-red-500 text-[12px]">{errors.maxDailyDoseMg}</span>}
                    </div>
                </div>


                {/* PRN fields */}
                <div id="prnFields" className={`hidden md:col-span-2 ${orderType === "prn" ? "" : "hidden"}`}>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-xs text-black">PRN reason</label>
                            <input type="text" value={prnReason} onChange={(e) => setPrnReason(e.target.value)} className="mt-1 retro-input py-2 w-full" placeholder="e.g., pain, nausea" />
                        </div>
                        <div>
                            <label className="block text-xs text-black">Min interval</label>
                            <input type="text" value={prnMinInterval} onChange={(e) => setPrnMinInterval(e.target.value)} className="mt-1 retro-input py-2 w-full" placeholder="e.g., 6 hours" />
                        </div>
                        <div>
                            <label className="block text-xs text-black">Max doses / 24h</label>
                            <input type="number" min="1" value={prnMaxPerDay} onChange={(e) => setPrnMaxPerDay(e.target.value)} className="mt-1 retro-input py-2 w-full" placeholder="e.g., 4" />
                        </div>
                    </div>
                </div>

                {/* SIG Preview */}
                <div className="md:col-span-2">
                    <div className="border  bg-slate-300 p-3">
                        <div className="text-xs text-black">SIG Preview</div>
                        <div id="sigPrev" className="mt-1 text-sm font-medium">{sigPreview}</div>
                    </div>
                </div>

                {/* Context: weight, diagnosis, icd10, allergies */}
                <div className='col-span-2'>
                    <label className="block text-xs text-black">Weight (kg)</label>
                    <input type="number" value={weightKg} onChange={(e) => setWeightKg(e.target.value)} className="mt-1 retro-input py-2 w-full" />
                </div>
                <div className='col-span-2 '>
                    <label className="block text-xs text-black">Site</label>
                    <input type="text" value={icd10} onChange={(e) => setSite(e.target.value)} className="mt-1 retro-input py-2 w-full" placeholder="e.g., Lower abdomen" />
                </div>
                <div>
                    <label className="block text-xs text-black">Vitals Required</label>
                    <select value={rxDAW} onChange={(e) => setVitalsRequired(e.target.value)} className="mt-1 retro-input py-2 w-full" title="NCPDP DAW codes">
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                    </select>
                </div>
                <div>
                    <label className="block text-xs text-black">Diagnosis/Indication</label>
                    <input type="text" value={diagnosisText} onChange={(e) => setDiagnosisText(e.target.value)} className="mt-1 retro-input py-2 w-full" placeholder="e.g., Type 2 diabetes mellitus" />
                </div>
                <div className='col-span-2 '>
                    <label className="block text-xs text-black">ICD-10 (optional)</label>
                    <input type="text" value={icd10} onChange={(e) => setIcd10(e.target.value)} className="mt-1 retro-input py-2 w-full" placeholder="e.g., E11.9" />
                </div>

                <div className="md:col-span-2">
                    <label className="block text-xs text-black">Allergies (press Enter to add)</label>
                    <div className="mt-1 flex gap-2 items-center">
                        <input
                            ref={allergyInputRef}
                            id="algInput"
                            className="retro-input w-full py-2"
                            placeholder="e.g., Penicillin"
                            onKeyDown={handleAllergyKeyDown}
                        />
                        <div id="algChips" className="flex flex-wrap gap-2">
                            {allergies.map(a => (
                                <span key={a} className="chip">
                                    {a} <button type="button" className="text-black ml-1" onClick={() => removeAllergy(a)}>✕</button>
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Prescriber section */}
                <div className="md:col-span-2 mt-3">
                    <h2 className="text-sm font-semibold">Prescriber</h2>
                </div>

                <div>
                    <label className="block text-xs text-black">Prescriber name</label>
                    <input type="text" value={rxPrescriberName} onChange={(e) => setRxPrescriberName(e.target.value)} className={`mt-1 retro-input py-2 w-full ${errors.rxPrescriberName ? "border-red-500" : ""}`} placeholder="Dr. Jane Smith" />
                    {errors.rxPrescriberName && <div className="text-red-500 text-xs mt-1">{errors.rxPrescriberName}</div>}
                </div>

                <div>
                    <label className="block text-xs text-black">Prescriber NPI</label>
                    <input type="text" value={rxPrescriberNPI} onChange={(e) => setRxPrescriberNPI(e.target.value)} className={`mt-1 retro-input py-2 w-full ${errors.rxPrescriberNPI ? "border-red-500" : ""}`} placeholder="10 digits" />
                    {errors.rxPrescriberNPI && <div className="text-red-500 text-xs mt-1">{errors.rxPrescriberNPI}</div>}
                </div>

                <div>
                    <label className="block text-xs text-black">Prescriber DEA (for controlled)</label>
                    <input type="text" value={rxPrescriberDEA} onChange={(e) => setRxPrescriberDEA(e.target.value)} className={`mt-1 retro-input py-2 w-full ${errors.rxPrescriberDEA ? "border-red-500" : ""}`} placeholder="AB1234563" />
                    {errors.rxPrescriberDEA && <div className="text-red-500 text-xs mt-1">{errors.rxPrescriberDEA}</div>}
                </div>

                <div>
                    <label className="block text-xs text-black">Prescriber phone</label>
                    <input type="tel" value={""} onChange={() => {}} className="mt-1 retro-input py-2 w-full" placeholder="(555) 555-5555" />
                </div>

                {/* Pharmacy */}
                <div className="md:col-span-2 mt-2">
                    <h2 className="text-sm font-semibold">Pharmacy</h2>
                </div>

                <div>
                    <label className="block text-xs text-black">Pharmacy name</label>
                    <input type="text" value={rxPharmName} onChange={(e) => setRxPharmName(e.target.value)} className="mt-1 retro-input py-2 w-full" placeholder="Preferred Pharmacy" />
                </div>
                <div>
                    <label className="block text-xs text-black">Pharmacy NCPDP</label>
                    <input type="text" value={rxPharmNCPDP} onChange={(e) => setRxPharmNCPDP(e.target.value)} className="mt-1 retro-input py-2 w-full" placeholder="e.g., 1234567" />
                </div>
                <div>
                    <label className="block text-xs text-black">Pharmacy phone</label>
                    <input type="tel" value={rxPharmPhone} onChange={(e) => setRxPharmPhone(e.target.value)} className="mt-1 retro-input py-2 w-full" placeholder="(555) 555-5555" />
                </div>
                <div>
                    <label className="block text-xs text-black">Pharmacy address</label>
                    <input type="text" value={rxPharmAddr} onChange={(e) => setRxPharmAddr(e.target.value)} className="mt-1 retro-input py-2 w-full" placeholder="Street, City, ST ZIP" />
                </div>

                {/* Prescription details */}
                <div className="md:col-span-2 mt-2">
                    <h2 className="text-sm font-semibold">Prescription (dispensing) details</h2>
                </div>

                <div id="rxAlerts" className={`md:col-span-2 ${alerts.length ? "" : "hidden"} border p-3 text-sm`} aria-live="polite">
                    {alerts.map((a, i) => (
                        <div key={i} className="mb-1">
                            <strong>{a.title}:</strong> {a.text}
                        </div>
                    ))}
                </div>

                <div>
                    <label className="block text-xs text-black">Quantity to dispense</label>
                    <input type="number" min="0" step="1" value={rxQty} onChange={(e) => setRxQty(e.target.value)} className="mt-1 retro-input py-2 w-full" placeholder="e.g., 60" />
                </div>
                <div>
                    <label className="block text-xs text-black">Quantity unit</label>
                    <input type="text" value={rxQtyUnit} onChange={(e) => setRxQtyUnit(e.target.value)} className="mt-1 retro-input py-2 w-full" placeholder="tablets, mL, pens" />
                </div>
                <div>
                    <label className="block text-xs text-black">Days’ supply</label>
                    <input type="number" min="1" step="1" value={rxDaysSupply} onChange={(e) => setRxDaysSupply(e.target.value)} className="mt-1 retro-input py-2 w-full" placeholder="e.g., 30" />
                </div>
                <div>
                    <label className="block text-xs text-black">Refills</label>
                    <input type="number" min="0" step="1" value={rxRefills} onChange={(e) => setRxRefills(e.target.value)} className="mt-1 retro-input py-2 w-full" placeholder="e.g., 2" />
                </div>

                <div>
                    <label className="block text-xs text-black">DAW (Dispense As Written)</label>
                    <select value={rxDAW} onChange={(e) => setRxDAW(e.target.value)} className="mt-1 retro-input py-2 w-full" title="NCPDP DAW codes">
                        <option value="0">0 — No product selection indicated</option>
                        <option value="1">1 — Substitution not allowed by prescriber</option>
                        <option value="2">2 — Substitution allowed, patient requested product dispensed</option>
                        <option value="3">3 — Substitution allowed, pharmacist selected product dispensed</option>
                        <option value="4">4 — Substitution allowed, generic drug not in stock</option>
                        <option value="5">5 — Substitution allowed, brand drug dispensed as generic</option>
                        <option value="6">6 — Override</option>
                        <option value="7">7 — Substitution not allowed, brand mandated</option>
                        <option value="8">8 — Substitution allowed, generic not available</option>
                        <option value="9">9 — Other</option>
                    </select>
                </div>

                <div>
                    <label className="block text-xs text-black">Method</label>
                    <select value={rxMethod} onChange={(e) => setRxMethod(e.target.value)} className="mt-1 retro-input py-2 w-full">
                        <option value="eprescribe">ePrescribe</option>
                        <option value="print">Print</option>
                        <option value="phone">Phone-in</option>
                    </select>
                </div>

                <div className='col-span-2 '>
                    <label className="block text-xs text-black">Controlled schedule</label>
                    <select value={rxSchedule} onChange={(e) => setRxSchedule(e.target.value)} className="mt-1 retro-input py-2 w-full">
                        <option value="">Not controlled</option>
                        <option value="II">Schedule II</option>
                        <option value="III">Schedule III</option>
                        <option value="IV">Schedule IV</option>
                        <option value="V">Schedule V</option>
                    </select>
                </div>

                {rxSchedule && (
                    <div id="epcsBox" className="md:col-span-2">
                        <label className="block text-xs text-black">EPCS 2-Factor (demo)</label>
                        <input id="epcsCode" value={epcsCode} onChange={(e) => setEpcsCode(e.target.value)} className={`mt-1 retro-input py-2 w-full ${errors.epcsCode ? "border-red-500" : ""}`} placeholder="Enter OTP/Token" />
                        <p className="mt-1 text-xs text-black">In production, this is validated by your DEA-certified eRx vendor.</p>
                        {errors.epcsCode && <div className="text-red-500 text-xs mt-1">{errors.epcsCode}</div>}
                    </div>
                )}

                <div className="md:col-span-2">
                    <label className="block text-xs text-black">Note to pharmacist (optional)</label>
                    <input type="text" value={instructions} onChange={(e) => setInstructions(e.target.value)} className="mt-1 retro-input py-2 w-full" placeholder="e.g., OK to partial fill" />
                </div>
            </form>

            {/* EPCS confirm modal */}
            {epcsModalOpen && (
                <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-end sm:items-center justify-center p-4">
                    <div className="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden">
                        <div role="dialog" aria-modal="true" aria-labelledby="epcsTitle" className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
                            <h3 id="epcsTitle" className="font-semibold">Confirm ePrescribe</h3>
                            <button className="p-2" onClick={() => setEpcsModalOpen(false)} aria-label="Close">✕</button>
                        </div>
                        <div className="p-4 space-y-3">
                            <p className="text-sm text-slate-700">Send this prescription electronically to the selected pharmacy?</p>
                            <div className="text-xs text-black">For controlled substances a valid OTP/token is required.</div>
                            <div className="flex items-center justify-end gap-2 pt-1">
                                <button type="button" className="px-3 py-2 rounded-lg border border-slate-300" onClick={() => setEpcsModalOpen(false)}>Cancel</button>
                                <button id="btnConfirmERx" className="px-3 py-2 rounded-lg bg-emerald-600 text-white" onClick={confirmERxSend}>Send eRx</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </RetroModal>
    );
}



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
