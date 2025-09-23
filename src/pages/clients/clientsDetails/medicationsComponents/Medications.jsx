import React, { useEffect, useMemo, useState , useRef,useCallback, createContext, useContext} from 'react';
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
import ArrowDownTrayIcon from '@mui/icons-material/ArrowDownward';
import ArrowPathIcon from '@mui/icons-material/Refresh';
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import {PlusIcon, PrinterIcon } from "@heroicons/react/24/outline";
import { ConfirmationModal } from '../../../../components/ConfirmationModal';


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

const orderData = [
            {
                orderId: "MO-2025-01428",
                medicationName: "Metformin",
                genericName: "Metformin HCl",
                brandName: "Glucophage",
                dosageValue: "500",
                dosageUnit: "mg",
                form: "tablet",
                sig: "Take one tablet by mouth twice a day with meals. Refills available until next appointment.",
                type: "Scheduled",
                route: "PO",
                frequency: "BID",
                dateStart: "2025-09-01",
                dateEnd: null,
                status: "Active",
                refillsUsed: 2,
                refillsTotal: 5,
                prescriber: {
                    name: "Dr. J. Lee",
                    npi: "1234567890",
                    dea: "AB1234567",
                    phone: "(555) 111-2222",
                    address: "100 Medical Plaza, Suite 200, Healthville, CA 90210"
                },
                pharmacy: {
                    name: "CVS Pharmacy",
                    ncpdp: "1234567",
                    phone: "(555) 333-4444",
                    fax: "(555) 333-4445",
                    address: "200 Main Street, Healthville, CA 90210"
                },
                lastActivity: {
                    timestamp: "2025-09-18T09:32:00Z",
                    action: "eRx sent",
                    who: "J. Lee"
                },
                client: {
                    fullName: "John Doe",
                    mrn: "JD12345",
                    dateOfBirth: "1985-06-15",
                    sex: "Male",
                    weight: "78kg",
                    address: "123 Main St, Springfield, USA",
                    phone: "(555) 987-6543"
                },
                additionalInstructions: "Monitor blood glucose levels regularly. Avoid skipping doses.",
                sideEffects: "Nausea, diarrhea, stomach upset.",
                notes: "Patient reports good tolerance to medication. No side effects noted.",
                rxCUI: "6980",
                ndc: "51672-4029-1",
                dispensing: {
                    quantityToDispense: "60",
                    daysSupply: "30",
                    refills: "3",
                    daw: "0 — No product selection indicated",
                    controlledSchedule: "Not controlled",
                    noteToPharmacist: "Dispense in original bottle. Please counsel on common side effects."
                },
                // 👇 Adjusted dateFilled so that next refill date = 2025-09-25 (3 days from today 2025-09-22)
                dateFilled: "2025-08-26",
                time: "morning and evening",
                allergies: ["Penicillin", "Sulfa drugs"],
                fromName: "ClockInCare Family Practice",
                fromPhone: "(555) 123-4567"
            },
            {
                orderId: "MO-2025-01429",
                medicationName: "Albuterol",
                genericName: "Albuterol Sulfate",
                brandName: "Ventolin",
                dosageValue: "90",
                dosageUnit: "mcg",
                form: "HFA",
                sig: "Inhale 2 puffs every 4 to 6 hours as needed for shortness of breath.",
                type: "PRN",
                route: "Inhalation",
                frequency: "PRN",
                dateStart: "2025-09-10",
                dateEnd: null,
                status: "Hold",
                refillsUsed: 0,
                refillsTotal: 2,
                prescriber: {
                    name: "Dr. Amina Patel",
                    npi: "6677889900",
                    dea: "CD2345678",
                    phone: "(555) 222-3333",
                    address: "300 Asthma Center, Suite 150, Breatherton, CA 90211"
                },
                pharmacy: {
                    name: "Walgreens Pharmacy",
                    ncpdp: "8765432",
                    phone: "(555) 555-6666",
                    fax: "(555) 555-6667",
                    address: "400 Pine Street, Breatherton, CA 90211"
                },
                lastActivity: {
                    timestamp: "2025-09-19T10:00:00Z",
                    action: "Order placed Hold",
                    who: "M. White"
                },
                client: {
                    fullName: "Jane Smith",
                    mrn: "JS67890",
                    dateOfBirth: "1995-03-20",
                    sex: "Female",
                    weight: "65kg",
                    address: "456 Oak Ave, Lakeland, USA",
                    phone: "(555) 999-8888"
                },
                additionalInstructions: "Use a spacer for better drug delivery. Do not exceed 8 puffs in 24 hours.",
                sideEffects: "Tremors, headache, palpitations.",
                notes: "Patient is traveling, requested hold until return.",
                rxCUI: "10091",
                ndc: "00054-2009-11",
                dispensing: {
                    quantityToDispense: "1",
                    daysSupply: "90",
                    refills: "1",
                    daw: "1 — Substitution not allowed by prescriber",
                    controlledSchedule: "Not controlled",
                    noteToPharmacist: "Please confirm insurance coverage before dispensing."
                },
                dateFilled: "2025-09-10",
                time: "as needed",
                allergies: ["Aspirin"],
                fromName: "ClockInCare Family Practice",
                fromPhone: "(555) 123-4567"
            },
            {
                orderId: "MO-2025-01430",
                medicationName: "Lisinopril",
                genericName: "Lisinopril",
                brandName: "Zestril",
                dosageValue: "10",
                dosageUnit: "mg",
                form: "tablet",
                sig: "Take one tablet once daily.",
                type: "Scheduled",
                route: "PO",
                frequency: "Daily",
                dateStart: "2025-08-10",
                dateEnd: "2025-09-15",
                status: "Discontinued",
                refillsUsed: 1,
                refillsTotal: 1,
                prescriber: {
                    name: "Dr. Amina Patel",
                    npi: "6677889900",
                    dea: "CD2345678",
                    phone: "(555) 222-3333",
                    address: "300 Asthma Center, Suite 150, Breatherton, CA 90211"
                },
                pharmacy: {
                    name: "City Medical Pharmacy",
                    ncpdp: "9988776",
                    phone: "(555) 777-8888",
                    fax: "(555) 777-8889",
                    address: "500 Downtown Blvd, Metropolis, USA"
                },
                lastActivity: {
                    timestamp: "2025-09-15T14:20:00Z",
                    action: "Order discontinued",
                    who: "A. Patel"
                },
                client: {
                    fullName: "Peter Jones",
                    mrn: "PJ45678",
                    dateOfBirth: "1975-11-05",
                    sex: "Male",
                    weight: "85kg",
                    address: "789 River Rd, Riverton, USA",
                    phone: "(555) 444-5555"
                },
                additionalInstructions: "Take in the morning with or without food. Avoid potassium supplements.",
                sideEffects: "Dizziness, dry cough.",
                notes: "Switched to a different blood pressure medication.",
                rxCUI: "6363",
                ndc: "00093-0857-01",
                dispensing: {
                    quantityToDispense: "30",
                    daysSupply: "30",
                    refills: "0",
                    daw: "0 — No product selection indicated",
                    controlledSchedule: "Not controlled",
                    noteToPharmacist: "Discontinued, do not fill."
                },
                dateFilled: "2025-08-10",
                time: "once daily",
                allergies: ["Captopril"],
                fromName: "ClockInCare Family Practice",
                fromPhone: "(555) 123-4567"
            },
            {
                orderId: "MO-2025-01431",
                medicationName: "Atorvastatin",
                genericName: "Atorvastatin Calcium",
                brandName: "Lipitor",
                dosageValue: "20",
                dosageUnit: "mg",
                form: "tablet",
                sig: "Take one tablet by mouth at bedtime.",
                type: "Scheduled",
                route: "PO",
                frequency: "Daily",
                dateStart: "2025-08-01",
                dateEnd: null,
                status: "Active",
                refillsUsed: 1,
                refillsTotal: 3,
                prescriber: {
                    name: "Dr. Jane Smith",
                    npi: "9876543210",
                    dea: "EF4567890",
                    phone: "(555) 888-9999",
                    address: "600 Cardiology Way, Heartburg, USA"
                },
                pharmacy: {
                    name: "Good Health Pharmacy",
                    ncpdp: "1234567",
                    phone: "(555) 999-0000",
                    fax: "(555) 999-0001",
                    address: "700 Main St, Goodtown, USA"
                },
                lastActivity: {
                    timestamp: "2025-09-12T11:00:00Z",
                    action: "Refill requested",
                    who: "P. Jones"
                },
                client: {
                    fullName: "Peter Jones",
                    mrn: "PJ45678",
                    dateOfBirth: "1975-11-05",
                    sex: "Male",
                    weight: "85kg",
                    address: "789 River Rd, Riverton, USA",
                    phone: "(555) 444-5555"
                },
                additionalInstructions: "Take at the same time each day, preferably at night.",
                sideEffects: "Muscle pain, liver enzyme abnormalities.",
                notes: "Follow-up lipid panel scheduled in 3 months.",
                rxCUI: "31093",
                ndc: "0071-0155-23",
                dispensing: {
                    quantityToDispense: "90",
                    daysSupply: "90",
                    refills: "2",
                    daw: "0 — No product selection indicated",
                    controlledSchedule: "Not controlled",
                    noteToPharmacist: "No generic substitution."
                },
                dateFilled: "2025-08-01",
                time: "at bedtime",
                allergies: ["None"],
                fromName: "ClockInCare Family Practice",
                fromPhone: "(555) 123-4567"
            }
]
export const Medications = ({ setCurrentMedicationPage }) => {
    const [showMedicalDetails, setShowMedicalDetails] = useState(false);
    const [showAddMedicalDetails, setShowAddMedicalDetails] = useState(false);
    const [showViewRefills, setShowViewRefills] = useState(false);
    const [showAddRefills, setShowAddRefills] = useState(false);
    const [details, setDetails] = useState({});
    const [medicationsData, setMedicationsData] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');
    
    const handleShowMedicalDetails = (details) => {
        setDetails(details);
        setShowMedicalDetails(true);
    };

    const handleShowAddMedicalDetails = () => {
        setShowAddMedicalDetails(true);
    };

    const handleShowViewRefills = (details) => {
        setDetails(details);
        setShowViewRefills(true);
    };
    const handleRefill = (details) => {
        setDetails(details);
        setShowAddRefills(true);
    };

    const getStatus = (item) => {
        const now = new Date();
        if (item.dateDiscontinued && new Date(item.dateDiscontinued) <= now) {
            return 'Discontinued';
        }
        return 'Active';
    };

    const calculateNextEligibleRefillDate = (item) => {
        if (!item?.dateFilled || !item?.dispensing?.daysSupply) return null;

        const daysSupply = Number(item.dispensing.daysSupply);
        if (!Number.isFinite(daysSupply) || daysSupply <= 0) return null;

        const filledDate = new Date(item.dateFilled);
        if (isNaN(filledDate)) return null;

        // If dateFilled represents the last fill, next eligible refill = last fill + daysSupply
        const nextRefillDate = new Date(filledDate);
        nextRefillDate.setDate(nextRefillDate.getDate() + daysSupply);
        return nextRefillDate;
    };

    useEffect(() => {
        const dummyMeds = orderData;
        setMedicationsData(dummyMeds);
    }, []);

    const filteredMeds = useMemo(() => {
        return medicationsData.filter((item) => {
            const medicationNameMatch = item.medicationName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (item.brandName && item.brandName.toLowerCase().includes(searchQuery.toLowerCase())) ||
                item.client.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.pharmacy.name.toLowerCase().includes(searchQuery.toLowerCase());
            const statusMatch = statusFilter === 'All' || item.status.toLowerCase() === statusFilter.toLowerCase();
            const dateFromMatch = !dateFrom || new Date(item.dateStart) >= new Date(dateFrom);
            const dateToMatch = !dateTo || (item.dateEnd && new Date(item.dateEnd) <= new Date(dateTo));
            return medicationNameMatch && statusMatch && dateFromMatch && dateToMatch;
        });
    }, [medicationsData, searchQuery, statusFilter, dateFrom, dateTo]);

    const totalOrders = filteredMeds.length;
    const totalActive = medicationsData.filter((item) => item.status === 'Active').length;
    const totalDiscontinued = medicationsData.filter((item) => item.status === 'Discontinued').length;
    const totalHold = medicationsData.filter((item) => item.status === 'Hold').length;
    const totalPendingRefills = medicationsData.filter(item => parseInt(item.refillsTotal) > parseInt(item.refillsUsed)).length;


    const resetFilters = () => {
        setSearchQuery('');
        setStatusFilter('All');
        setDateFrom('');
        setDateTo('');
    };

    const exportToCsv = (data) => {
        const header = [
            'Order ID',
            'Medication',
            'SIG',
            'Type',
            'Route / Freq',
            'Start Date',
            'End Date',
            'Status',
            'Refills',
            'Prescriber',
            'Pharmacy',
            'Last Activity',
        ];

        const rows = data.map((item) => [
            `"${item.orderId}"`,
            `"${item.medicationName} (${item.brandName}) ${item.dosageValue} ${item.dosageUnit} ${item.form}"`,
            `"${item.sig.replace(/"/g, '""')}"`,
            `"${item.type}"`,
            `"${item.route} • ${item.frequency}"`,
            `"${item.dateStart}"`,
            `"${item.dateEnd || 'Active'}"`,
            `"${item.status}"`,
            `"${item.refillsUsed}/${item.refillsTotal}"`,
            `"${item.prescriber.name}"`,
            `"${item.pharmacy.name}"`,
            `"${item.lastActivity.action} • ${new Date(item.lastActivity.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} by ${item.lastActivity.who}"`,
        ].join(',')).join('\n');

        const csvContent = 'data:text/csv;charset=utf-8,' + header.join(',') + '\n' + rows;
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement('a');
        link.setAttribute('href', encodedUri);
        link.setAttribute('download', 'medications.csv');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Active':
                return 'bg-blue-600 text-white';
            case 'Discontinued':
                return 'bg-gray-500 text-white';
            case 'Hold':
                return 'bg-orange-500 text-white';
            case 'Expired':
                return 'bg-red-500 text-white';
            case 'Sent':
                return 'bg-green-600 text-white';
            case 'Failed':
                return 'bg-red-700 text-white';
            case 'Draft':
                return 'bg-yellow-500 text-black';
            default:
                return 'bg-gray-400 text-white';
        }
    };

    return (
        isLoading ? (
            <div className='h-[90vh] w-full flex justify-center items-center'>
                <CircularProgress sx={{ color: '#0516FF' }} size={40} />
            </div>
        ) : (
            <div className="flex flex-col p-4 items-center">
                <div className="w-full">
                    {/* Filters and Action Buttons */}
                    <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between p-2 mb-6 border background-color">
                        <div className="flex flex-wrap gap-4 items-center mb-4 md:mb-0">
                            <div>
                                <label className="text-[12px] font-medium text-gray-700 block">
                                    Search
                                </label>
                                <input
                                    type="text"
                                    placeholder="Search patient, medication, pharmacy..."
                                    className="w-48 retro-input"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="text-[12px] font-medium text-gray-700 block">
                                    Status
                                </label>
                                <select
                                    className="w-36 retro-input py-[6px]"
                                    value={statusFilter}
                                    onChange={(e) => setStatusFilter(e.target.value)}
                                >
                                    <option value="All">All</option>
                                    <option value="Active">Active</option>
                                    <option value="Hold">Hold</option>
                                    <option value="Discontinued">Discontinued</option>
                                    <option value="Expired">Expired</option>
                                    <option value="Sent">Sent (eRx)</option>
                                    <option value="Failed">Failed (eRx)</option>
                                    <option value="Draft">Draft</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-[12px] font-medium text-gray-700 block">
                                    From
                                </label>
                                <input
                                    type="date"
                                    className="w-36 retro-input"
                                    value={dateFrom}
                                    onChange={(e) => setDateFrom(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="text-[12px] font-medium text-gray-700 block">
                                    To
                                </label>
                                <input
                                    type="date"
                                    className="w-36 retro-input"
                                    value={dateTo}
                                    onChange={(e) => setDateTo(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="flex flex-row gap-2 items-center mt-4 md:mt-0">
                            <button
                                className="text-[12px] flex flex-row items-center gap-1 py-2 retro-btn"
                                onClick={() => exportToCsv(filteredMeds)}
                            >
                                <ArrowDownTrayIcon className="h-4 w-4 mr-1" />
                                Export CSV
                            </button>
                            <button
                                className="text-[12px] flex flex-row items-center gap-1 py-2 retro-btn"
                                onClick={resetFilters}
                            >
                                <ArrowPathIcon className="h-4 w-4 mr-1" />
                                Reset
                            </button>
                            <button
                                onClick={handleShowAddMedicalDetails}
                                className="text-[12px] flex flex-row items-center gap-1 py-2 retro-btn"
                            >
                                <PlusIcon className="h-4 w-4 mr-1" />
                                New Order
                            </button>
                        </div>
                    </div>
                    {/* Status Counters (arranged in a single row) */}
                    <div className="flex flex-wrap gap-4 mb-6 w-full">
                        <div className="flex items-center gap-2 p-2 background-color border">
                            <span className="text-xs font-medium text-gray-500">
                                Total Orders:
                            </span>
                            <span className="text-sm font-bold text-gray-900">
                                {totalOrders}
                            </span>
                        </div>
                        <div className="flex items-center gap-2 p-2 background-color border">
                            <span className="text-xs font-medium text-gray-500">
                                Active:
                            </span>
                            <span className="text-sm font-bold text-gray-900">
                                {totalActive}
                            </span>
                        </div>
                        <div className="flex items-center gap-2 p-2 background-color border">
                            <span className="text-xs font-medium text-gray-500">
                                Hold:
                            </span>
                            <span className="text-sm font-bold text-gray-900">
                                {totalHold }
                            </span>
                        </div>
                        <div className="flex items-center gap-2 p-2 background-color border">
                            <span className="text-xs font-medium text-gray-500">
                                Discontinued:
                            </span>
                            <span className="text-sm font-bold text-gray-900">
                                {totalDiscontinued}
                            </span>
                        </div>
                        <div className="flex items-center gap-2 p-2 background-color border">
                            <span className="text-xs font-medium text-gray-500">
                                Pending Refills:
                            </span>
                            <span className="text-sm font-bold text-gray-900">
                                {totalPendingRefills}
                            </span>
                        </div>
                    </div>
                    {/* Medication Table */}
                    <div className="overflow-x-auto border">
                        <table className="min-w-full divide-y divide-gray-black">
                            <thead className="table-background-color">
                                <tr>
                                    <th className="px-4 py-2 text-left text-[11px] font-semibold text-gray-500 uppercase whitespace-nowrap">
                                        ORDER ID
                                    </th>
                                    <th className="px-4 py-2 text-left text-[11px] font-semibold text-gray-500 uppercase whitespace-nowrap">
                                        MEDICATION
                                    </th>
                                    <th className="px-4 py-2 text-left text-[11px] font-semibold text-gray-500 uppercase whitespace-nowrap">
                                        SIG
                                    </th>
                                    <th className="px-4 py-2 text-left text-[11px] font-semibold text-gray-500 uppercase whitespace-nowrap">
                                        TYPE
                                    </th>
                                    <th className="px-4 py-2 text-left text-[11px] font-semibold text-gray-500 uppercase whitespace-nowrap">
                                        ROUTE / FREQ
                                    </th>
                                    <th className="px-4 py-2 text-left text-[11px] font-semibold text-gray-500 uppercase whitespace-nowrap">
                                        START → END
                                    </th>
                                    <th className="px-4 py-2 text-left text-[11px] font-semibold text-gray-500 uppercase whitespace-nowrap">
                                        STATUS
                                    </th>
                                    <th className="px-4 py-2 text-left text-[11px] font-semibold text-gray-500 uppercase whitespace-nowrap">
                                        REFILLS
                                    </th>
                                    <th className="px-4 py-2 text-left text-[11px] font-semibold text-gray-500 uppercase whitespace-nowrap">
                                        PRESCRIBER
                                    </th>
                                    <th className="px-4 py-2 text-left text-[11px] font-semibold text-gray-500 uppercase whitespace-nowrap">
                                        PHARMACY
                                    </th>
                                    <th className="px-4 py-2 text-left text-[11px] font-semibold text-gray-500 uppercase whitespace-nowrap">
                                        LAST ACTIVITY
                                    </th>
                                    <th className="px-4 py-2 text-left text-[11px] font-semibold text-gray-500 uppercase whitespace-nowrap">
                                        ACTIONS
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="background-color">
                                {filteredMeds.length > 0 ? (
                                    filteredMeds.map((item, index) => (
                                        <tr key={index} className="border-b border-t border-gray-black">
                                            <td className="px-4 py-4 text-sm whitespace-nowrap" title="Click to copy">
                                                {item.orderId}
                                            </td>
                                            <td className="px-4 py-4 text-sm whitespace-nowrap">
                                                <p className="font-semibold">{item.medicationName} ({item.brandName})</p>
                                                <p className="text-xs text-gray-500">{item.dosageValue} {item.dosageUnit} {item.form}</p>
                                            </td>
                                            <td className="px-4 py-4 text-sm whitespace-nowrap overflow-hidden max-w-[150px] text-ellipsis" title={item.sig}>
                                                {item.sig.length > 80 ? `${item.sig.substring(0, 77)}...` : item.sig}
                                            </td>
                                            <td className="px-4 py-4 text-sm whitespace-nowrap">
                                                <span className={`px-2 py-1 rounded-[2px] text-xs font-semibold ${item.type === 'Scheduled' ? 'bg-blue-200 text-blue-800' : 'bg-gray-200 text-gray-800'}`}>
                                                    {item.type}
                                                </span>
                                            </td>
                                            <td className="px-4 py-4 text-sm whitespace-nowrap" title={`${item.route} - ${item.frequency}`}>
                                                {item.route} • {item.frequency}
                                            </td>
                                            <td className="px-4 py-4 text-sm whitespace-nowrap">
                                                {item.dateStart} → {item.dateEnd || 'Active'}
                                            </td>
                                            <td className="px-4 py-4 text-sm font-semibold whitespace-nowrap">
                                                <span className={`px-2 py-1 rounded-[2px] text-xs font-semibold ${getStatusColor(item.status)}`}>
                                                    {item.status}
                                                </span>
                                            </td>
                                            <td className="px-4 py-4 text-sm whitespace-nowrap">
                                                <div className="flex items-center gap-2">
                                                    <span>{item.refillsUsed}/{item.refillsTotal}</span>

                                                    {item.refillsTotal > item.refillsUsed && (() => {
                                                        const nextRefillDate = calculateNextEligibleRefillDate(item);
                                                        if (!nextRefillDate) return null;

                                                        const today = new Date();
                                                        const diffDays = Math.ceil((nextRefillDate - today) / (1000 * 60 * 60 * 24));

                                                        return (
                                                            diffDays <= 5 && diffDays >= 0 && (
                                                                <button className="bg-yellow-100 text-yellow-800 text-xs px-2 py-0.5 rounded">
                                                                    Upcoming Refill
                                                                </button>
                                                            )
                                                        );
                                                    })()}
                                                </div>

                                                {item.refillsTotal > item.refillsUsed && (
                                                    <p className="text-xs text-gray-500">
                                                        Next: {calculateNextEligibleRefillDate(item)?.toLocaleDateString("en-US")}
                                                    </p>
                                                )}
                                            </td>


                                            <td className="px-4 py-4 text-sm whitespace-nowrap" title={`NPI: ${item.prescriber.npi}`}>
                                                {item.prescriber.name}
                                            </td>
                                            <td className="px-4 py-4 text-sm whitespace-nowrap" title={`NCPDP: ${item.pharmacy.ncpdp}`}>
                                                {item.pharmacy.name}
                                            </td>
                                            <td className="px-4 py-4 text-sm whitespace-nowrap">
                                                <p>{item.lastActivity.action} • {new Date(item.lastActivity.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                                <p className="text-xs text-gray-500">by {item.lastActivity.who}</p>
                                            </td>
                                            <td className="px-4 py-4 text-sm space-x-2 flex flex-row items-center gap-3">
                                                <button
                                                    onClick={() => handleShowMedicalDetails(item)}
                                                    className="dark-blue-text retro-btn">
                                                    Details
                                                </button>
                                                <button
                                                    onClick={() => handleShowViewRefills(item)}
                                                    className="dark-blue-text retro-btn flex items-center">
                                                    Print
                                                </button>
                                                {item.refillsTotal > item.refillsUsed && (
                                                    <button
                                                        onClick={() => handleRefill(item)}
                                                        className="dark-blue-text retro-btn flex items-center">
                                                        Refill
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="12" className="px-6 py-4 text-center text-gray-500">
                                            No medications found matching filters.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
                <MedicalDetails
                    setShowMedicalDetails={setShowMedicalDetails}
                    showMedicalDetails={showMedicalDetails}
                    details={details}
                />
                <AddMedicalDetails
                    setShowAddMedicalDetails={setShowAddMedicalDetails}
                    showAddMedicalDetails={showAddMedicalDetails}
                />
                <ViewRefillsModal
                    setShowViewRefills={setShowViewRefills}
                    showViewRefills={showViewRefills}
                    details={details}
                />
                <AddRefillsModal
                    setShowAddRefills={setShowAddRefills}
                    showAddRefills={showAddRefills}
                    details={details}
                />
            </div>
        )
    );
};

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


const MedicalDetails = ({ setShowMedicalDetails, showMedicalDetails, details, setMedicationsData, setShowViewRefills }) => {
    const [confirmationAlert, setConfirmationAlert] = useState(false);
    const [confirmationMessage, setConfirmationMessage] = useState('');
    const [confirmationTitle, setConfirmationTitle] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const [popupTitle, setPopupTitle] = useState('');
    const [popupMessage, setPopupMessage] = useState('');

    const { clientId } = useParams();

    const isDiscontinued = (item) => {
        return item?.status?.toLowerCase() === 'discontinued';
    };

    const payload = {
        orderId: details?.orderId,
        status: 'Discontinued',
        lastActivity: {
            timestamp: new Date().toISOString(),
            action: 'Order discontinued',
            who: 'User Name', 
        },
    };

    const handleDiscontinueMedications = async () => {
        try {
            setIsLoading(true);
            const response = await axios.patch(
                `https://api.clockincare.com/medications/${details.orderId}`,
                payload,
                { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
            );

            if (response) {
                setMedicationsData(prevData =>
                    prevData.map(item =>
                        item.orderId === details.orderId ? { ...item, ...response.data } : item
                    )
                );
                setShowPopup(true);
                setPopupTitle('Medication Discontinued!');
                setPopupMessage(`${details.medicationName} was discontinued successfully!`);
            }
        } catch (error) {
            console.error(error);
            setShowPopup(true);
            setPopupTitle('Error!');
            setPopupMessage(`Failed to discontinue ${details.medicationName}!`);
        } finally {
            setIsLoading(false);
        }
    };

    const CategorySection = ({ title, children }) => (
        <div className="border">
            <div className="border-b p-2 table-background-color">
                <h2 className="text-[14px] font-semibold text-black">{title}</h2>
            </div>
            <div className="p-2">
                {children}
            </div>
        </div>
    );

    const DetailItem = ({ label, value }) =>
        value ? (
            <div className="flex flex-row gap-5">
                <div className='w-1/3'>
                    <span className="text-black font-bold text-[12px]">{label}</span>
                </div>
                <span className="text-black font-normal text-[12px] break-words">{value}</span>
            </div>
        ) : null;

    const getStatusColor = (status) => {
        switch (status?.toLowerCase()) {
            case 'active':
                return 'bg-blue-600 text-white';
            case 'discontinued':
                return 'bg-gray-500 text-white';
            case 'Hold':
                return 'bg-orange-500 text-white';
            case 'expired':
                return 'bg-red-500 text-white';
            case 'sent':
                return 'bg-green-600 text-white';
            case 'failed':
                return 'bg-red-700 text-white';
            case 'draft':
                return 'bg-yellow-500 text-black';
            default:
                return 'bg-gray-400 text-white';
        }
    };

    const calculateNextEligibleRefillDate = (item) => {
        if (!item.dateFilled || !item.dispensing.daysSupply || parseInt(item.refillsTotal) <= parseInt(item.refillsUsed)) {
            return 'No next refill';
        }
        const filledDate = new Date(item.dateStart);
        const nextRefillDate = new Date(filledDate);
        nextRefillDate.setDate(filledDate.getDate() + parseInt(item.dispensing.daysSupply));
        return nextRefillDate.toLocaleDateString('en-US');
    };

    return (
        <>
            {showPopup && (
                <ToastModal
                    title={popupTitle}
                    message={popupMessage}
                    onClose={() => setShowPopup(false)}/>
            )}

            <RetroModal
                open={showMedicalDetails}
                onClose={() => setShowMedicalDetails(false)}
                title="Medication Details">
                <div className="flex flex-col gap-3">
                    {isLoading ? (
                        <div className='flex justify-center items-center py-10'>
                            <CircularProgress sx={{ color: '#0516FF' }} size={40} />
                        </div>
                    ) : (
                        <>
                            {/* Action Buttons */}
                            <div className="flex flex-row gap-2">
                                {details.status !== 'Hold' && (
                                    <button 
                                        onClick={() => {
                                            setConfirmationAlert(true)
                                            setConfirmationTitle('Hold');
                                            setConfirmationMessage('Are you sure you want to hold this medication? click OK to complete the action');
                                        }}
                                        className="retro-btn text-sm px-4" >
                                        Hold
                                    </button>
                                )}

                                {!isDiscontinued(details) && (
                                    <button 
                                        onClick={() => {
                                            setConfirmationAlert(true);
                                            setConfirmationTitle('Discontinue');
                                            setConfirmationMessage('Are you sure you want to discontinue this medication? click OK to complete the action');
                                        }}
                                        className="retro-btn text-sm px-4">
                                        Discontinue
                                    </button>
                                )}

                            </div>

                            {/* Discontinue Confirmation */}
                            {confirmationAlert && (
                                <ConfirmationModal 
                                    title={confirmationTitle} 
                                    message={confirmationMessage} 
                                    onClose={() => setConfirmationAlert(false)}
                                    onSave={() => {
                                        if(confirmationTitle === 'Discontinue'){
                                            handleDiscontinueMedications();
                                            setConfirmationAlert(false);                                            
                                        }else{
                                            setConfirmationAlert(false);  
                                        }

                                    }}/>
                            )}

                            {/* Patient Section */}
                            {details?.client && (
                                <CategorySection title="Patient">
                                    <DetailItem label="Full Name" value={details.client.fullName} />
                                    <DetailItem label="MRN" value={details.client.mrn} />
                                    <DetailItem label="Date of Birth" value={details.client.dateOfBirth} />
                                    <DetailItem label="Sex" value={details.client.sex} />
                                    <DetailItem label="Weight (kg)" value={details.client.weight} />
                                    <DetailItem label="Address" value={details.client.address} />
                                    <DetailItem label="Phone" value={details.client.phone} />
                                    {details.allergies?.length > 0 && (
                                        <DetailItem label="Allergies" value={details.allergies.join(", ")} />
                                    )}
                                </CategorySection>
                            )}

                            {/* Order Details */}
                            {details && (
                                <CategorySection title="Order Details">
                                    <DetailItem label="Order ID" value={details.orderId} />
                                    <DetailItem label="Status" value={
                                        <span className={`px-2 py-1 rounded-[2px] text-xs font-semibold ${getStatusColor(details.status)}`}>
                                            {details.status}
                                        </span>
                                    } />
                                    <DetailItem label="Type" value={
                                        <span className={`px-2 py-1 rounded-[2px] text-xs font-semibold ${details.type === 'Scheduled' ? 'bg-blue-200 text-blue-800' : 'bg-gray-200 text-gray-800'}`}>
                                            {details.type}
                                        </span>
                                    } />
                                    <DetailItem label="Date Filled" value={details.dateFilled} />
                                    <DetailItem label="Start Date" value={details.dateStart} />
                                    <DetailItem label="End Date" value={details.dateEnd} />
                                </CategorySection>
                            )}

                            {/* Prescriber Section */}
                            {details?.prescriber && (
                                <CategorySection title="Prescriber">
                                    <DetailItem label="Prescriber Name" value={details.prescriber.name} />
                                    <DetailItem label="NPI" value={details.prescriber.npi} />
                                    <DetailItem label="DEA" value={details.prescriber.dea} />
                                    <DetailItem label="Phone" value={details.prescriber.phone} />
                                    <DetailItem label="Address" value={details.prescriber.address} />
                                </CategorySection>
                            )}

                            {/* Pharmacy Section */}
                            {details?.pharmacy && (
                                <CategorySection title="Pharmacy">
                                    <DetailItem label="Pharmacy Name" value={details.pharmacy.name} />
                                    <DetailItem label="NCPDP" value={details.pharmacy.ncpdp} />
                                    <DetailItem label="Phone" value={details.pharmacy.phone} />
                                    <DetailItem label="Address" value={details.pharmacy.address} />
                                </CategorySection>
                            )}

                            {/* Medication Section */}
                            {details && (
                                <CategorySection title="Medication">
                                    <DetailItem label="Medication" value={`${details.medicationName} (${details.brandName})`} />
                                    <DetailItem label="Dosage" value={`${details.dosageValue} ${details.dosageUnit} ${details.form}`} />
                                    <DetailItem label="SIG" value={details.sig} />
                                    <DetailItem label="Route" value={details.route} />
                                    <DetailItem label="Frequency" value={details.frequency} />
                                    <DetailItem label="Notes" value={details.notes} />
                                </CategorySection>
                            )}

                            {/* Dispensing Section */}
                            {details?.dispensing && (
                                <CategorySection title="Dispensing">
                                    <DetailItem label="Quantity to Dispense" value={details.dispensing.quantityToDispense} />
                                    <DetailItem label="Days' Supply" value={details.dispensing.daysSupply} />
                                    <DetailItem label="Refills" value={`${details.refillsUsed} used of ${details.refillsTotal}`} />
                                    <DetailItem label="Next Refill Date" value={calculateNextEligibleRefillDate(details)} />
                                    <DetailItem label="DAW" value={details.dispensing.daw} />
                                    <DetailItem label="Controlled Schedule" value={details.dispensing.controlledSchedule} />
                                    <DetailItem label="Note to Pharmacist" value={details.dispensing.noteToPharmacist} />
                                </CategorySection>
                            )}

                            {/* Last Activity Section */}
                            {details?.lastActivity && (
                                <CategorySection title="Last Activity">
                                    <DetailItem label="Timestamp" value={new Date(details.lastActivity.timestamp).toLocaleString()} />
                                    <DetailItem label="Action" value={details.lastActivity.action} />
                                    <DetailItem label="By" value={details.lastActivity.who} />
                                </CategorySection>
                            )}
                        </>
                    )}
                </div>
            </RetroModal>
        </>
    );
};

export function AddMedicalDetails ({
    onSaved = () => {},
    authToken = null,
    showAddMedicalDetails,
    setShowAddMedicalDetails,
    setMedicationsData
}) {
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

  // --- form state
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
    const [endAt, setEndAt] = useState("");
    const [instructions, setInstructions] = useState("");

    const [indication, setIndication] = useState('');
    const [minIntervalMins, setMinIntervalMins] = useState('');
    const [maxDailyDoseMg, setMaxDailyDoseMg] = useState('');

    // prescription
    const [rxDAW, setRxDAW] = useState("0");
    const [rxMethod, setRxMethod] = useState("eprescribe");
    const [rxSchedule, setRxSchedule] = useState("");
    const [rxQuantity, setRxQuantity] = useState(0);
    const [rxDaySupply, setRxDaySupply] = useState();
    const [rxRefills, setRxRefills] = useState();

    // Prescriber / Pharmacy names (now use simple lists/datalist)
    const [rxPrescriberName, setRxPrescriberName] = useState(AUTH.name || "");
    const [prescriberSuggestions, setPrescriberSuggestions] = useState([]); 
    const [prescriberOpen, setPrescriberOpen] = useState(false);

    // Pharmacy search states
    const [rxPharmName, setRxPharmName] = useState(""); 
    const [pharmacySuggestions, setPharmacySuggestions] = useState([]); 
    const [pharmacyOpen, setPharmacyOpen] = useState(false);  

    // diagnosis stuff
    const [diagnosisText, setDiagnosisText] = useState("");
    const [icd10, setIcd10] = useState("");
    const [site, setSite] = useState("");
    const [vitalsRequired, setVitalsRequired] = useState("");

    // do not give if BP above 100 checkbox
    const [doNotGiveIfBPAbove100, setDoNotGiveIfBPAbove100] = useState(false);

    // side effects textarea
    const [sideEffects, setSideEffects] = useState("");

    // allergies as chips
    const [allergies, setAllergies] = useState([]);
    const allergyInputRef = useRef(null);


    // misc UI
    const [sigPreview, setSigPreview] = useState("—");
    const [suggestions, setSuggestions] = useState([]);
    const [listboxOpen, setListboxOpen] = useState(false);
    const [alerts, setAlerts] = useState([]);
    const [epcsModalOpen, setEpcsModalOpen] = useState(false);
    const [toast, setToast] = useState("");
    const [banner, setBanner] = useState(null);
    const [epcsCode, setEpcsCode] = useState("");
    const [errors, setErrors] = useState({});

    // refs for keyboard navigation
    const listboxRef = useRef(null);
    const drugInputRef = useRef(null);

    // dummy lists for prescribers & pharmacies (you can replace with real data later)
    const dummyPrescribers = [
        "Dr. Jane Smith",
        "Dr. John Doe",
        "Dr. Amina Patel",
        "Dr. Samuel Johnson"
    ];
    const dummyPharmacies = [
        "HealthPlus Pharmacy",
        "CityCare Pharmacy",
        "GoodHealth Pharmacy",
        "Community Pharmacy"
    ];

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

    function showBannerMsg(msg, level = "info") {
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

    // flatten helper same as original
    const flattenRxTerms = (json) => {
        const names = json?.[1] || [];
        const extra = json?.[2] || {};
        const strengths = extra?.STRENGTHS_AND_FORMS || [];
        const rxcuis = extra?.RXCUIS || [];
        return names.flatMap((name, i) =>
            (strengths[i] || []).map((s, j) => ({ name, strength: String(s).trim(), rxcui: (rxcuis?.[i]?.[j]) || null }))
        );
    };

    // search using NLM clinicaltables (same approach as original)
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
            const proxyUrl = `/api/proxy/rxterms?terms=${encodeURIComponent(q)}&count=20&df=DISPLAY_NAME&ef=STRENGTHS_AND_FORMS,RXCUIS`;
            await tryRender(await fetch(proxyUrl));
        } catch (e1) {
        try {
            const directUrl = `https://clinicaltables.nlm.nih.gov/api/rxterms/v3/search?terms=${encodeURIComponent(q)}&count=20&df=DISPLAY_NAME&ef=STRENGTHS_AND_FORMS,RXCUIS`;
            await tryRender(await fetch(directUrl));
        } catch (e2) {
            showBannerMsg("Drug search failed (proxy and direct). Check network or enable the proxy endpoint.", "error");
            setSuggestions([]);
            setListboxOpen(false);
        }
        }
    }, 220);

    useEffect(() => {
        doSearch(drugInput.trim());
    }, [drugInput]);

    // keyboard nav for listbox - close on outside click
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

        // simple dose prefill heuristic
        const doseMatch = item.strength.match(/^\s*(\d+(?:\.\d+)?)\s*([A-Za-zµ\/]+)\b/);
        if (doseMatch) {
            setDoseAmount(doseMatch[1]);
            setDoseUnit(doseMatch[2]);
        }

        // route hint in parentheses in product name
        const routeMatch = item.name.match(/\(([^)]+)\)/);
        if (routeMatch) {
        const hint = routeMatch[1].toLowerCase();
        const candidates = ["oral", "subcutaneous", "intravenous", "topical", "ophthalmic", "inhalation", "otic", "nasal"];
        const idx = candidates.findIndex(t => hint.includes(t));
        if (idx >= 0) setRoute(candidates[idx][0].toUpperCase() + candidates[idx].slice(1));
        }
    }

    async function fetchNDCsForRxcui(rxcui) {
        if (!rxcui) {
            showBannerMsg("No product selected to fetch NDCs for.", "error");
            return;
        }
        setNdcLoading(true);
        setNdcList([]);
        setSelectedNdc("");
        try {
            console.log('peter',rxcui)
            const res = await axios.get(`https://rxnav.nlm.nih.gov/REST/rxcui/${encodeURIComponent(rxcui)}/ndcs.json`);
            const list = res.data.ndcGroup?.ndcList?.ndc || []; 
            setNdcList(list);
            
            if (!list.length) {
                showBannerMsg("No NDCs found for the selected product.", "info");
            }
        } catch (err) {
            showBannerMsg("Could not fetch NDCs (proxy).", "error");
        } finally {
            setNdcLoading(false);
        }
    }

    // Time selection helpers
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

    // SIG preview - updated so PRN fallback uses Diagnosis value (diagnosisText)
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
            const reason = indication || (diagnosisText ? diagnosisText : "symptoms");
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
    }, [
        productLabel, drugInput, doseAmount, doseUnit, route, frequency, timesSelected, indication, prnMinInterval, prnMaxPerDay, orderType, diagnosisText
    ]);

    useEffect(() => {
        if (orderType === 'prn') {
            setFrequency('as needed');
        }
    }, [orderType]);

    const createdOrderRef = useRef(null);

    async function confirmERxSend() {
        const id = createdOrderRef.current;
        if (!id) {
            setEpcsModalOpen(false);
            showBannerMsg("No order to send eRx for.", "error");
            return;
        }
        try {
            await axios.post(`/api/med-orders/${id}/erx`, { otp: epcsCode || "" }, { headers: getAuthHeaders() });
            setEpcsModalOpen(false);
            showToast("eRx submitted");
            showBannerMsg("Prescription sent electronically.", "ok");
            onSaved({ id });
        } catch (err) {
            showBannerMsg(`eRx failed: ${err?.message || err}`, "error");
        }
    }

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

    function searchPrescribers(q) {
        if (!q) return [];
        return dummyPrescribers.filter(p => p.toLowerCase().includes(q.toLowerCase()));
    }

    function searchPharmacies(q) {
        if (!q) return [];
        return dummyPharmacies.filter(p => p.toLowerCase().includes(q.toLowerCase()));
    }

    function handleSubmit() {

        const data = {
            drugInput,
            productRxcui,
            productLabel,
            selectedNdc,
            ndcList,
            orderType,
            doseAmount,
            doseUnit,
            route,
            frequency,
            timesSelected,
            customTime,
            prnReason,
            prnMinInterval,
            prnMaxPerDay,
            indication,
            minIntervalMins,
            maxDailyDoseMg,
            startAt,
            endAt,
            instructions,
            sigPreview,
            site,
            vitalsRequired,
            diagnosisText,
            icd10,
            doNotGiveIfBPAbove100,
            allergies,
            sideEffects,
            rxPrescriberName,
            rxPharmName,
            rxDAW,
            rxMethod,
            rxSchedule,
            rxQuantity,
            rxDaySupply,
            rxRefills,
            epcsCode,
            alerts,
        };

        console.log("📦 Final JSON Payload:", JSON.stringify(data, null, 4));
    }



    return (
        <RetroModal
        open={showAddMedicalDetails}
        onSave={handleSubmit}
        onClose={() => setShowAddMedicalDetails(false)}
        large={true}
        title="Medication">
        <form className="grid grid-cols-2 gap-4 border p-4">
            {/* Drug input / typeahead */}
            <div className="col-span-2 relative">
            <label className="block text-xs text-black">Medication (type to search)</label>
            <div className="mt-1 relative">
                <input
                    ref={drugInputRef}
                    type="text"
                    value={drugInput}
                    onChange={(e) => { setDrugInput(e.target.value); setProductLabel(""); setProductRxcui(""); }}
                    autoComplete="off"
                    className={`retro-input py-2 w-full`}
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
                        data-strength={r.strength}
                        >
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
            <div className="flex col-span-2 gap-5 items-center">
                <div className="flex-1">
                    <label className="block text-xs text-black">NDC (optional)</label>
                    <select value={selectedNdc} onChange={(e) => setSelectedNdc(e.target.value)} className="mt-1 retro-input py-2 w-full" disabled={ndcLoading || !productRxcui}>
                    <option value="">{ndcLoading ? "Loading…" : (ndcList.length ? "Select NDC…" : "Fetch NDCs…")}</option>
                    {ndcList.map(n => <option key={n} value={n}>{n}</option>)}
                    </select>
                </div>
                <div>
                    <label className="block text-xs text-black py-2.5"> </label>
                    <button
                        type="button"
                        onClick={() => fetchNDCsForRxcui(productRxcui)}
                        className="retro-btn"
                        disabled={!productRxcui || ndcLoading}>
                        Fetch NDCs
                    </button>
                </div>
            </div>

            {/* Order type */}
            <div className="col-span-2">
                <fieldset className="flex flex-wrap items-center gap-4">
                    <legend className="block text-xs text-black">Order type</legend>
                    <label className="flex items-center gap-2 text-sm"><input type="radio" name="ordertype" value="scheduled" checked={orderType === "scheduled"} onChange={() => setOrderType("scheduled")} /> Scheduled</label>
                    <label className="flex items-center gap-2 text-sm"><input type="radio" name="ordertype" value="prn" checked={orderType === "prn"} onChange={() => setOrderType("prn")} /> PRN</label>
                </fieldset>
            </div>

            {/* Dose */}
            <div>
                <label className="block text-xs text-black">Dose</label>
                <div className="mt-1 flex flex-wrap gap-2">
                    <input type="number" min="0" step="0.5" value={doseAmount} onChange={(e) => setDoseAmount(e.target.value)} className={`w-28 retro-input py-2`} placeholder="e.g., 500" />
                    <input type="text" value={doseUnit} onChange={(e) => setDoseUnit(e.target.value)} className={`w-40 retro-input py-2 `} placeholder="mg, mL, units" />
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
            <div className="col-span-2">
                <label className="block text-xs text-black">Additional instructions</label>
                <input type="text" value={instructions} onChange={(e) => setInstructions(e.target.value)} className="mt-1 retro-input py-2 w-full" placeholder="e.g., with food, hold if BG < 80" />
            </div>

            {/* Scheduled times */}
            <div id="scheduledFields" className={`col-span-2 ${orderType === "prn" ? "hidden" : ""}`}>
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

            {/* PRN fields (compact group) */}
            <div className={`col-span-2 grid grid-cols-3 gap-2  ${orderType !== "prn" ? "hidden" : ""}`}>
                <div className="flex flex-col gap-1">
                    <label className="block text-xs text-black">PRN Reason<span className="text-red-700">*</span></label>
                    <input
                    type="text"
                    value={indication}
                    onChange={(e) => setIndication(e.target.value)}
                    className={`retro-input `}
                    />
                </div>

                <div className="flex flex-col gap-1">
                    <label className="block text-xs text-black">Min Interval (mins)<span className="text-red-700">*</span></label>
                    <input
                    type="number"
                    value={minIntervalMins}
                    onChange={(e) => setMinIntervalMins(e.target.value)}
                    className={`retro-input `}
                    />
                </div>

                <div className="flex flex-col gap-1">
                    <label className="block text-xs text-black">Max Dose / 24h<span className="text-red-700">*</span></label>
                    <input
                    type="number"
                    value={maxDailyDoseMg}
                    onChange={(e) => setMaxDailyDoseMg(e.target.value)}
                    className={`retro-input `}
                    />
                </div>
            </div>

            {/* SIG Preview */}
            <div className="col-span-2">
            <div className="border  bg-slate-300 p-3">
                <div className="text-xs text-black">SIG Preview</div>
                <div id="sigPrev" className="mt-1 text-sm font-medium">{sigPreview}</div>
            </div>
            </div>

            {/* Context: site, vitals, diagnosis, icd10, allergies */}
            <div className='col-span-2 '>
                <label className="block text-xs text-black">Site</label>
                <input type="text" value={site} onChange={(e) => setSite(e.target.value)} className="mt-1 retro-input py-2 w-full" placeholder="e.g., Lower abdomen" />
            </div>

            <div>
                <label className="block text-xs text-black">Vitals Required</label>
                <select value={vitalsRequired} onChange={(e) => setVitalsRequired(e.target.value)} className="mt-1 retro-input py-2 w-full" title="Vitals required flag">
                    <option value="">Select…</option>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                </select>
            </div>

            <div>
                <label className="block text-xs text-black">Diagnosis/Indication</label>
                <input type="text" value={diagnosisText} onChange={(e) => setDiagnosisText(e.target.value)} className="mt-1 retro-input py-2 w-full" placeholder="e.g., Type 2 diabetes mellitus" />
            </div>

            {/**Pessure */}
            <div>
                <label className="block text-xs text-black">Blood Presure</label>
                <div className="flex items-center gap-2 mt-1">
                    <input id="doNotGiveBP" type="checkbox" checked={doNotGiveIfBPAbove100} onChange={(e) => setDoNotGiveIfBPAbove100(e.target.checked)} />
                    <label htmlFor="doNotGiveBP" className="text-xs">Do not give if bloodpressure above 100</label>
                </div>
            </div>

            <div className='col-span-2 '>
                <label className="block text-xs text-black">ICD-10 (optional)</label>
                <input type="text" value={icd10} onChange={(e) => setIcd10(e.target.value)} className="mt-1 retro-input py-2 w-full" placeholder="e.g., E11.9" />
            </div>

            <div className="col-span-2">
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

            {/* Side effects textarea (new) */}
            <div className="col-span-2">
                <label className="block text-xs text-black">Side effects (optional)</label>
                <textarea
                    value={sideEffects}
                    onChange={(e) => setSideEffects(e.target.value)}
                    placeholder="eg may cause fever"
                    className="mt-1 retro-input py-2 w-full"
                    rows={3}
                />
            </div>
            
            <div>
                <h1 className='font-[500]'>Prescriber</h1>
            </div>
            {/* Prescriber */}
            <div className="col-span-2 relative">
                <label className="block text-sm text-black">Prescriber</label>
                <input
                    type="text"
                    value={rxPrescriberName}
                    onChange={(e) => {
                        const val = e.target.value;
                        setRxPrescriberName(val);
                        const results = searchPrescribers(val);
                        console.log("Search results:", results); // 👈 check console
                        setPrescriberSuggestions(results);
                        setPrescriberOpen(true);
                    }}
                    className="retro-input w-full"
                    placeholder="Search prescriber..."
                />
                {prescriberOpen && prescriberSuggestions.length > 0 && (
                    <div className="popover bg-white mt-1 w-full">
                        {prescriberSuggestions.map((p, i) => (
                            <button
                                key={i}
                                type="button"
                                className="w-full text-left px-3 py-2 hover:bg-slate-200"
                                onClick={() => {
                                    setRxPrescriberName(p);
                                    setPrescriberOpen(false);
                                }}>
                                {p}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            <div>
                <h1 className='font-[500]'>Pharmacy</h1>
            </div>
            {/* Pharmacy */}
            <div className="col-span-2 relative">
                <label className="block text-sm text-black">Pharmacy</label>
                <input
                    type="text"
                    value={rxPharmName}
                    onChange={(e) => {
                        setRxPharmName(e.target.value);
                        setPharmacySuggestions(searchPharmacies(e.target.value));
                        setPharmacyOpen(true);
                    }}
                    className="retro-input w-full"
                    placeholder="Search pharmacy..."
                />
                {pharmacyOpen && pharmacySuggestions.length > 0 && (
                    <div className="popover bg-white mt-1 w-full">
                        {pharmacySuggestions.map((p, i) => (
                            <button
                                key={i}
                                type="button"
                                className="w-full text-left px-3 py-2 hover:bg-slate-200"
                                onClick={() => {
                                    setRxPharmName(p);
                                    setPharmacyOpen(false);
                                }}
                            >
                                {p}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* Prescription details */}
            <div className="col-span-2 mt-2">
            <h2 className="text-sm font-semibold">Prescription (dispensing) details</h2>
            </div>

            <div id="rxAlerts" className={`col-span-2 ${alerts.length ? "" : "hidden"} border p-3 text-sm`} aria-live="polite">
            {alerts.map((a, i) => (
                <div key={i} className="mb-1">
                <strong>{a.title}:</strong> {a.text}
                </div>
            ))}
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
            <div id="epcsBox" className="col-span-2">
                <label className="block text-xs text-black">EPCS 2-Factor (demo)</label>
                <input id="epcsCode" value={epcsCode} onChange={(e) => setEpcsCode(e.target.value)} className={`mt-1 retro-input py-2 w-full ${errors.epcsCode ? "border-red-500" : ""}`} placeholder="Enter OTP/Token" />
                <p className="mt-1 text-xs text-black">In production, this is validated by your DEA-certified eRx vendor.</p>
                {errors.epcsCode && <div className="text-red-500 text-xs mt-1">{errors.epcsCode}</div>}
            </div>
            )}

            <div className="col-span-1">
                <label className="block text-xs text-black">Quantity</label>
                <input type="text" value={rxQuantity} onChange={(e) => setRxQuantity(e.target.value)} className="mt-1 retro-input py-2 w-full" placeholder="e.g.,10" />
            </div>
            <div className="col-span-1">
                <label className="block text-xs text-black">Days Supply</label>
                <input type="text" value={rxDaySupply} onChange={(e) => setRxDaySupply(e.target.value)} className="mt-1 retro-input py-2 w-full" placeholder="e.g., 30" />
            </div>
            <div className="col-span-2">
                <label className="block text-xs text-black">Refills</label>
                <input type="text" value={rxRefills} onChange={(e) => setRxRefills(e.target.value)} className="mt-1 retro-input py-2 w-full" placeholder="e.g., 2" />
            </div>
            <div className="col-span-2">
                <label className="block text-xs text-black">Note to pharmacist (optional)</label>
                <input type="text" value={instructions} onChange={(e) => setInstructions(e.target.value)} className="mt-1 retro-input py-2 w-full" placeholder="e.g., OK to partial fill" />
            </div>
        </form>
        </RetroModal>
    );
}


const FormContext = createContext();
const useFormData = (initialData) => {
    const [formData, setFormData] = useState(initialData || {});

    const handleChange = useCallback((section, field, value) => {
        setFormData((prev) => {
            if (!section) return { ...prev, [field]: value };
            return {
                ...prev,
                [section]: {
                    ...(prev[section] || {}),
                    [field]: value,
                },
            };
        });
    }, []);

    return { formData, setFormData, handleChange };
};

const CategorySection = ({ title, children }) => (
    <div className="border mb-3">
        <div className="border-b p-2 table-background-color">
            <h2 className="text-[14px] font-semibold text-black">{title}</h2>
        </div>
        <div className="p-2">{children}</div>
    </div>
);

const DetailItem = ({ label, section = null, field = null, textarea = false, select=false, options=[] }) => {
    const { formData, handleChange, isEditing } = useContext(FormContext);

    const inputValue = section
        ? formData?.[section]?.[field] ?? ""
        : formData?.[field] ?? "";

    const handleInput = (e) => handleChange(section, field, e.target.value);

    return (
        <div className="flex flex-row gap-5 mb-2">
            <div className="w-1/3">
                <span className="text-black font-bold text-[12px]">{label}</span>
            </div>
            <div className="flex-1 w-3/4">
                {isEditing ? (
                    textarea ? (
                        <textarea
                            className="retro-input w-full text-[12px]"
                            value={inputValue}
                            onChange={handleInput}
                            rows={3}
                        />
                    ) :select ? (
                        <select value={inputValue} onChange={handleInput} className='retro-input w-full text-[12px]'>
                            {options.map((item, index) => (
                                <option key={index} value={item}>{item}</option>
                            ))}
                        </select>
                    ):(
                        <input
                            className="retro-input w-full text-[12px]"
                            value={inputValue}
                            onChange={handleInput}
                        />
                    )
                ) : (
                    <span className="text-black text-[12px] whitespace-pre-wrap">
                        {inputValue || "—"}
                    </span>
                )}
            </div>
        </div>
    );
};

const ViewRefillsModal = ({ setShowViewRefills, showViewRefills, details }) => {
    const [isEditing, setIsEditing] = useState(false);
    const { formData, setFormData, handleChange } = useFormData({});

    // initialize only when modal opens
    useEffect(() => {
        if (showViewRefills) {
            setFormData(details ? JSON.parse(JSON.stringify(details)) : {});
        }
    }, [showViewRefills, details, setFormData]);

    const handleClose = () => setShowViewRefills(false);

    const handlePrint = () => {
        const doc = new jsPDF("p", "pt", "a4");
        const now = new Date();
        const timestamp = now.toISOString().slice(0, 16).replace("T", " ");

        const drawHeader = () => {
            doc.setFillColor(5, 90, 70);
            doc.rect(0, 0, doc.internal.pageSize.width, 36, "F");

            doc.setFontSize(14);
            doc.setTextColor(255, 255, 255);
            doc.text("ClockInCare: Medication  Fax", 36, 24);

            doc.setFontSize(10);
            doc.setTextColor(255, 255, 255); // Keep text white for header
            doc.text(timestamp, doc.internal.pageSize.width - 36, 24, {
                align: "right",
            });

            doc.setTextColor(0, 0, 0);
        };

        drawHeader();

        const disclaimer = [
            "Faxed prescriptions are accepted at pharmacist’s discretion and per federal/state regulations.",
            "For controlled substances, use EPCS or other permitted methods.",
            "• This fax contains confidential patient information (PHI). If you are not the intended recipient,",
            "  please contact the sender and destroy all copies.",
            "• For Schedule II controlled substances, electronic prescribing (EPCS) or a valid written",
            "  prescription is required per federal regulations."
        ];

        const commonOpts = {
            theme: "grid",
            styles: { fontSize: 10, cellPadding: 6 },
        };

        autoTable(doc, {
            ...commonOpts,
            startY: 70,
            head: [["To", "Fax", "From", "Phone", "Date", "Pages", "Re"]],
            body: [[
                formData?.pharmacy?.name || "",
                formData?.pharmacy?.fax || formData?.pharmacy?.phone || "",
                formData?.fromName || "ClockInCare Family Practice",
                formData?.fromPhone || "(555) 123-4567",
                now.toISOString().slice(0, 10),
                "2",
                `Medication order for ${formData?.client?.fullName || ""}`.trim()
            ]],
        });

        // ✅ Patient Info (vertical / row layout)
        const patient = formData?.client || {
            fullName: "John Doe",
            dateOfBirth: "1985-06-15",
            sex: "Male",
            weight: "78kg",
            address: "123 Main St, Springfield, USA",
            phone: "(555) 987-6543",
        };
        const allergies = formData?.allergies?.length
            ? formData.allergies.join(", ")
            : "None";

        autoTable(doc, {
            ...commonOpts,
            startY: doc.lastAutoTable.finalY + 14,
            head: [["Patient Information", ""]],
            body: [
                ["Full Name", patient.fullName],
                ["Date of Birth", patient.dateOfBirth],
                ["Sex", patient.sex],
                ["Weight", patient.weight],
                ["Address", patient.address],
                ["Phone", patient.phone],
                ["Allergies", allergies],
            ],
        });

        // Prescriber
        autoTable(doc, {
            ...commonOpts,
            startY: doc.lastAutoTable.finalY + 12,
            head: [["Prescriber"]],
            body: [[
                `Name: ${formData?.prescriber?.name || ""}\n` +
                `NPI: ${formData?.prescriber?.npi || ""}\n` +
                `DEA: ${formData?.prescriber?.dea || ""}\n` +
                `Phone: ${formData?.prescriber?.phone || ""}\n` +
                `Address: ${formData?.prescriber?.address || ""}`
            ]],
        });

        // Pharmacy
        autoTable(doc, {
            ...commonOpts,
            startY: doc.lastAutoTable.finalY + 12,
            head: [["Pharmacy"]],
            body: [[
                `Name: ${formData?.pharmacy?.name || ""}\n` +
                `NCPDP: ${formData?.pharmacy?.ncpdp || ""}\n` +
                `Phone: ${formData?.pharmacy?.phone || ""}\n` +
                `Address: ${formData?.pharmacy?.address || ""}`
            ]],
        });

        // Medication
        autoTable(doc, {
            ...commonOpts,
            startY: doc.lastAutoTable.finalY + 20,
            head: [["Product", "SIG / Notes", "Date/Times"]],
            body: [[
                `${formData?.medicationName || ""} ${
                    formData?.dosageValue
                        ? `— ${formData.dosageValue}${formData.dosageUnit || ""}`
                        : ""
                }`,
                formData?.additionalInstructions || "",
                `${formData?.dateFilled || ""} ${formData?.time || ""}`,
            ]],
        });

        autoTable(doc, {
            ...commonOpts,
            startY: doc.lastAutoTable.finalY + 10,
            head: [["Medication Details", ""]],
            body: [
                ["RxCUI", formData?.rxCUI || ""],
                ["NDC", formData?.ndc || ""],
                ["Dose", formData?.dosageValue ? `${formData.dosageValue} ${formData.dosageUnit || ""}` : ""],
                ["Route", formData?.route || ""],
                ["Frequency", formData?.frequency || ""],
                ["Times", formData?.times || ""],
                ["Instructions", formData?.additionalInstructions || ""],
                ["Side Effects", formData?.sideEffects || ""],
                ["Notes", formData?.notes || ""],
            ],
        });

        // Dispensing
        autoTable(doc, {
            ...commonOpts,
            startY: doc.lastAutoTable.finalY + 12,
            head: [["Dispensing"]],
            body: [[
                `Quantity: ${formData?.dispensing?.quantityToDispense || ""}\n` +
                `Days' supply: ${formData?.dispensing?.daysSupply || ""}\n` +
                `Refills: ${formData?.dispensing?.refills || ""}\n` +
                `DAW: ${formData?.dispensing?.daw || ""}\n` +
                `Schedule: ${formData?.dispensing?.controlledSchedule || ""}\n` +
                `Note: ${formData?.dispensing?.noteToPharmacist || ""}`
            ]],
        });

        // ✅ Footer & signature stay on SAME PAGE
        const sigY = doc.lastAutoTable.finalY + 40;
        doc.setFontSize(10);
        doc.setTextColor(0, 0, 0);
        doc.text("Prescriber signature", 80, sigY);
        doc.text("Date", 360, sigY);
        doc.text("______________________________", 60, sigY + 18);
        doc.text("____/____/______", 360, sigY + 18);

        const disclaimerY = sigY + 50;
        doc.setFontSize(8);
        doc.setTextColor(80);
        disclaimer.forEach((line, i) => {
            doc.text(line, 36, disclaimerY + i * 12);
        });

        doc.save(
            `${(formData?.medicationName || "rx").replace(/\s+/g, "")}.pdf`
        );
    };

    return (
        <RetroModal
            open={showViewRefills}
            onClose={handleClose}
            isEditing={isEditing}
            onPrint={handlePrint}
            onEdit={() => setIsEditing((prev) => !prev)}
            title="Refills">
            <FormContext.Provider value={{ formData, handleChange, isEditing }}>
                {/* Content sections */}
                <div className="flex flex-col gap-3 p-2">
                    {/* Prescriber */}
                    <CategorySection title="Prescriber">
                        <DetailItem label="Name" section="prescriber" field="name" select={true} options={[
                            "Dr. Jane Smith",
                            "Dr. John Doe",
                            "Dr. Amina Patel",
                            "Dr. Samuel Johnson"
                        ]} />
                        <DetailItem label="NPI" section="prescriber" field="npi" />
                        <DetailItem label="DEA" section="prescriber" field="dea" />
                        <DetailItem label="Phone" section="prescriber" field="phone" />
                        <DetailItem label="Address" section="prescriber" field="address" textarea />
                    </CategorySection>

                    {/* Pharmacy */}
                    <CategorySection title="Pharmacy">
                        <DetailItem label="Name" section="pharmacy" field="name" select={true} options={['HealthPlus Pharmacy', 'CityCare Pharmacy', 'GoodHealth Pharmacy', 'Community Pharmacy']} />
                        <DetailItem label="NCPDP" section="pharmacy" field="ncpdp" />
                        <DetailItem label="Phone" section="pharmacy" field="phone" />
                        <DetailItem label="Address" section="pharmacy" field="address" textarea />
                    </CategorySection>

                    {/* Medication */}
                    <CategorySection title="Medication">
                        <DetailItem label="Medication Name" field="medicationName" />
                        <DetailItem label="Generic Name" field="genericName" />
                        <DetailItem label="Date Filled" field="dateFilled" />
                        <DetailItem label="Date Discontinued" field="dateDiscontinued" />
                        <DetailItem label="Frequency" field="frequency" />
                        <DetailItem label="Times" field="times" />
                        <DetailItem label="Route" field="route" />
                        <DetailItem label="Additional Instructions" field="additionalInstructions" textarea />
                        <DetailItem label="Side Effects" field="sideEffects" textarea />
                        <DetailItem label="Notes" field="notes" textarea />
                        <DetailItem label="RxCUI" field="rxCUI" />
                        <DetailItem label="NDC" field="ndc" />
                    </CategorySection>

                    {/* Dispensing */}
                    <CategorySection title="Dispensing">
                        <DetailItem label="Quantity" section="dispensing" field="quantityToDispense" />
                        <DetailItem label="Days' Supply" section="dispensing" field="daysSupply" />
                        <DetailItem label="Refills" section="dispensing" field="refills" />
                        <DetailItem label="DAW" section="dispensing" field="daw" select={true} options={[
                            '0 — No product selection indicated',
                            '1 — Substitution not allowed by prescriber',
                            '2 — Substitution allowed, patient requested product dispensed',
                            '3 — Substitution allowed, pharmacist selected product dispensed',
                            '4 — Substitution allowed, generic drug not in stock',
                            '5 — Substitution allowed, brand drug dispensed as generic',
                            '6 — Override',
                            '7 — Substitution not allowed, brand mandated',
                            '8 — Substitution allowed, generic not available',
                            '9 — Other'
                        ]} />
                        <DetailItem label="Controlled Schedule" section="dispensing" field="controlledSchedule" select={true} options={[
                            'Not controlled',
                            'Schedule II',
                            'Schedule IV',
                            'Schedule V'
                        ]} />
                        <DetailItem label="Note to Pharmacist" section="dispensing" field="noteToPharmacist" textarea />
                    </CategorySection>
                </div>
            </FormContext.Provider>
        </RetroModal>
    );
};

const AddRefillsModal = ({ setShowAddRefills, showAddRefills, details }) => {
    const [isEditing, setIsEditing] = useState(false);
    const { formData, setFormData, handleChange } = useFormData({});

    // initialize only when modal opens
    useEffect(() => {
        if (showAddRefills) {
            setFormData(details ? JSON.parse(JSON.stringify(details)) : {});
        }
    }, [showAddRefills, details, setFormData]);

    const handleClose = () => setShowAddRefills(false);
;

    return (
        <RetroModal
            open={showAddRefills}
            onClose={handleClose}
            isEditing={isEditing}
            onEdit={() => setIsEditing((prev) => !prev)}
            title="Update Refills">
            <FormContext.Provider value={{ formData, handleChange, isEditing }}>
                {/* Content sections */}
                <div className="flex flex-col gap-3 p-2">
                    {/* Prescriber */}
                    <CategorySection title="Prescriber">
                        <DetailItem label="Name" section="prescriber" field="name" select={true} options={[
                            "Dr. Jane Smith",
                            "Dr. John Doe",
                            "Dr. Amina Patel",
                            "Dr. Samuel Johnson"
                        ]} />
                        <DetailItem label="NPI" section="prescriber" field="npi" />
                        <DetailItem label="DEA" section="prescriber" field="dea" />
                        <DetailItem label="Phone" section="prescriber" field="phone" />
                        <DetailItem label="Address" section="prescriber" field="address" textarea />
                    </CategorySection>

                    {/* Pharmacy */}
                    <CategorySection title="Pharmacy">
                        <DetailItem label="Name" section="pharmacy" field="name" select={true} options={['HealthPlus Pharmacy', 'CityCare Pharmacy', 'GoodHealth Pharmacy', 'Community Pharmacy']} />
                        <DetailItem label="NCPDP" section="pharmacy" field="ncpdp" />
                        <DetailItem label="Phone" section="pharmacy" field="phone" />
                        <DetailItem label="Address" section="pharmacy" field="address" textarea />
                    </CategorySection>

                    {/* Medication */}
                    <CategorySection title="Medication">
                        <DetailItem label="Medication Name" field="medicationName" />
                        <DetailItem label="Generic Name" field="genericName" />
                        <DetailItem label="Date Filled" field="dateFilled" />
                        <DetailItem label="Date Discontinued" field="dateDiscontinued" />
                        <DetailItem label="Frequency" field="frequency" />
                        <DetailItem label="Times" field="times" />
                        <DetailItem label="Route" field="route" />
                        <DetailItem label="Additional Instructions" field="additionalInstructions" textarea />
                        <DetailItem label="Side Effects" field="sideEffects" textarea />
                        <DetailItem label="Notes" field="notes" textarea />
                        <DetailItem label="RxCUI" field="rxCUI" />
                        <DetailItem label="NDC" field="ndc" />
                    </CategorySection>

                    {/* Dispensing */}
                    <CategorySection title="Dispensing">
                        <DetailItem label="Quantity" section="dispensing" field="quantityToDispense" />
                        <DetailItem label="Days' Supply" section="dispensing" field="daysSupply" />
                        <DetailItem label="Refills" section="dispensing" field="refills" />
                        <DetailItem label="DAW" section="dispensing" field="daw" select={true} options={[
                            '0 — No product selection indicated',
                            '1 — Substitution not allowed by prescriber',
                            '2 — Substitution allowed, patient requested product dispensed',
                            '3 — Substitution allowed, pharmacist selected product dispensed',
                            '4 — Substitution allowed, generic drug not in stock',
                            '5 — Substitution allowed, brand drug dispensed as generic',
                            '6 — Override',
                            '7 — Substitution not allowed, brand mandated',
                            '8 — Substitution allowed, generic not available',
                            '9 — Other'
                        ]} />
                        <DetailItem label="Controlled Schedule" section="dispensing" field="controlledSchedule" select={true} options={[
                            'Not controlled',
                            'Schedule II',
                            'Schedule IV',
                            'Schedule V'
                        ]} />
                        <DetailItem label="Note to Pharmacist" section="dispensing" field="noteToPharmacist" textarea />
                    </CategorySection>
                </div>
            </FormContext.Provider>
        </RetroModal>
    );
};


