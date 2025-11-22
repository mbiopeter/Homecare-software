import React, { useState, useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import ClearIcon from '@mui/icons-material/Clear';

import jsPDF from 'jspdf';
import LeaderboardIcon from '@mui/icons-material/Leaderboard';


//client icons
import PersonIcon from '@mui/icons-material/Person';
import CakeIcon from '@mui/icons-material/Cake';
import FingerprintIcon from '@mui/icons-material/Fingerprint';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import EventIcon from '@mui/icons-material/Event';
import MedicalInformationIcon from '@mui/icons-material/MedicalInformation';

//logs icons
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import AssignmentIcon from '@mui/icons-material/Assignment';
import MedicalInformationOutlinedIcon from '@mui/icons-material/MedicalInformationOutlined';

//payer icons
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import GavelIcon from '@mui/icons-material/Gavel';

//settings icons
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import HistoryIcon from '@mui/icons-material/History';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import DescriptionIcon from '@mui/icons-material/Description';
import EditIcon from '@mui/icons-material/Edit';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import { RetroModal } from '../../components/RetroModal';
import { Bar, Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    LineElement,
    PointElement,
    Tooltip,
    Legend
} from 'chart.js';
import { BarChart, ResponsiveContainer } from 'recharts';

// Register the necessary components for Chart.js
ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Tooltip, Legend);

const tabs = [
    "Dashboard",
    "Clients",
    "Invoices",
    "Service Logs",
    "Payers",
    "Reports",
    "Settings"
];

export default function BillingPage() {
    const [activeTab, setActiveTab] = useState("Dashboard");
    const [showInvoiceModal, setShowInvoiceModal] = useState(false);
    const chartRef = useRef(null);
    const [showPayerModal, setShowPayerModal] = useState(false);

    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    // Chart 1: Revenue and Hours Billed (Bar + Line)
    const revenueAndHoursData = {
        labels: months,
        datasets: [
            {
            type: 'bar',
            label: 'Revenue ($)',
            data: [100000, 110000, 105000, 115000, 120000, 200000, 400000, 600000, 580000, 590000, 300000, 0],
            backgroundColor: '#0B659DFF',
            yAxisID: 'y',
            },
            {
            type: 'line',
            label: 'Hours Billed',
            data: [5000, 5200, 5100, 5300, 5400, 8000, 12000, 18000, 17500, 17000, 10000, 0],
            borderColor: '#333',
            yAxisID: 'y1',
            },
        ],
    };
    // Chart 2: Gross Profit and Margin (%)
    const profitAndMarginData = {
        labels: months,
        datasets: [
            {
            type: 'line',
            label: 'Gross Profit ($)',
            data: [0, 0, 0, 200000, 400000, 300000, 500000, 600000, 600000, 610000, 620000, 630000],
            borderColor: '#0B659DFF',
            yAxisID: 'y',
            },
            {
            type: 'line',
            label: 'Gross Margin (%)',
            data: [0, 0, 0, 30, 40, 38, 42, 45, 45, 46, 47, 48],
            borderColor: '#A9A9A9',
            borderDash: [5, 5],
            yAxisID: 'y1',
            },
        ],
    };
    // Chart 3: Revenue Change %
    const revenueChangeData = {
        labels: months,
        datasets: [
            {
            label: 'Revenue Change (%)',
            data: [0, 10, -5, 9, 4, 67, 100, 50, -3, 1, -49, -100],
            backgroundColor: [0, 10, -5, 9, 4, 67, 100, 50, -3, 1, -49, -100].map(val =>
                val >= 0 ? '#0D830DFF' : '#90130CFF'
            ),
            },
        ],
    };
    // Chart 4: Profit Change %
    const profitChangeData = {
        labels: months,
        datasets: [
            {
            label: 'Profit Change (%)',
            data: [-100, 0, 0, 100, 100, -25, 66, 20, 0, 1, 2, -3],
            backgroundColor: [-100, 0, 0, 100, 100, -25, 66, 20, 0, 1, 2, -3].map(val =>
                val >= 0 ? '#0D830DFF' : '#90130CFF'
            ),
            },
        ],
    };
    // Shared chart options for dual-axis charts
    const dualAxisOptions = {
        responsive: true,
        interaction: {
            mode: 'index',
            intersect: false,
        },
        scales: {
            y: {
            position: 'left',
            title: { display: true, text: 'Amount ($)' },
            },
            y1: {
            position: 'right',
            grid: { drawOnChartArea: false },
            title: { display: true, text: 'Hours / %' },
            },
        },
    };

    const dashData = [
        {
            revenue: '13,99,200',
            hours: '2,532'
        },
        {
            revenue: '10,45,700',
            hours: '1,890'
        },
        {
            revenue: '15,20,300',
            hours: '2,740'
        },
        {
            revenue: '12,33,100',
            hours: '2,120'
        }
    ];

    const renderContent = () => {
        switch (activeTab) {
        case "Dashboard":
            return (
                <section>
                    <h2 className="text-[16px] font-bold items-stretch p-2 mb-2 border background-color">Billing Overview</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-2">
                        <Card title="Total Billed" value="$14,560.00" color="text-blue-700" />
                        <Card title="Paid to Date" value="$10,000.00" color="text-green-600" />
                        <Card title="Outstanding Balance" value="$4,560.00" color="text-red-500" />
                    </div>
                    <div className="grid grid-col-1 md:grid-cols-4 gap-2 ">
                        {/* Chart 1: Revenue & Hours */}
                        <div className=" background-color  border ">
                            <h2 className=" p-2 back-color text-white text-[14px] font-semibold mb-2 text-gray-700">Revenue & Hours Billed Over Time</h2>
                            <Bar data={revenueAndHoursData} options={dualAxisOptions} />
                        </div>
                
                        {/* Chart 2: Gross Profit & Margin */}
                        <div className=" background-color border ">
                            <h2 className=" p-2 back-color text-white text-[14px] font-semibold mb-2 text-gray-700">Gross Profit & Margin Over Time</h2>
                            <Line data={profitAndMarginData} options={dualAxisOptions} />
                        </div>
                
                        {/* Chart 3: Revenue Change % */}
                        <div className=" background-color border ">
                            <h2 className=" p-2 back-color text-white text-[14px] font-semibold mb-2 text-gray-700">Revenue Change from Previous Month</h2>
                            <Bar data={revenueChangeData} options={{ responsive: true }} />
                        </div>
                
                        {/* Chart 4: Profit Change % */}
                        <div className=" background-color  border ">
                            <h2 className=" p-2 back-color text-white text-[14px] font-semibold mb-2 text-gray-700">Profit Change from Previous Month</h2>
                            <Bar data={profitChangeData} options={{ responsive: true }} />
                        </div>
                    </div>
                </section>
            );
        case "Clients":
            return (
                <section>
                    <h2 className="text-[16px] font-bold text-black mt-2 items-stretch p-2 mb-2 border background-color">
                        <PersonIcon className="mr-2 text-blue-700" fontSize='medium' />
                        Client Information
                    </h2>
                    <Client fullName="Maria Garcia" dob="11/03/1965" ssnOrMedicaidId="555-88-1234" primaryPayer="Medicare" secondaryPayer="Humana" admissionDate="01/20/2024" dischargeDate="02/05/2024" icd10Code="E66.9"/>
                </section>
            );
        case "Invoices":
            return (
                <Invoices />
            );
        case "Service Logs":
            return (
            <section >
                <h2 className="text-[18px] font-bold text-black flex flex-col mt-2 md:flex-row items-stretch md:items-center  p-2 mb-2 border background-color">
                    <MedicalInformationOutlinedIcon className="mr-2 text-blue-700" fontSize='medium' />
                    Service Logs
                </h2>
                <Logs />
            </section>
            );
        case "Payers":
            return (
            <section >
                <div className="flex flex-col mt-2 md:flex-row items-stretch md:items-center justify-between p-2 mb-2 border background-color">
                    <h2 className="text-[18px] font-semibold text-gray-800 flex items-center gap-2">
                        🗂 Invoice History
                    </h2>
                    <button onClick={() => setShowPayerModal(true)} className="retro-btn back-color text-white ">
                        Create Payer Information
                    </button>
                </div>
                <Payer showPayerModal={showPayerModal} setShowPayerModal={setShowPayerModal}/>
            </section>
            );
        case "Reports":
            return (
            <section >
                <Reports />
            </section>
            );
        case "Settings":
            return (
            <section>
                <h2 className="text-[18px] font-bold text-black items-stretch p-2 mb-2 border background-color">
                    <SettingsOutlinedIcon className="mr-2 text-blue-700" fontSize='medium' />
                    Compliance & Audit Tools
                </h2>
                <Settings />
            </section>
            );
        default:
            return null;
        }
    };
    const pathSegments = window.location.pathname.split('/');
    const secondItem = pathSegments[2];

    return (
        <div className="h-[90vh]">
            {/* Navigation Bar */}
            <nav className="w-full sticky top-0 z-3 flex overflow-x-auto whitespace-nowrap retro-tab-container flex-row">
                {tabs.map(tab => (
                    <button key={tab} onClick={() => setActiveTab(tab)} className={`px-3 py-1 font-medium  whitespace-nowrap text-sm ${activeTab === tab ? 'retro-tab-active' : 'retro-tab-inactive'}`}>
                        {tab}
                    </button>
                ))}
            </nav>

            <div className={`overflow-auto p-2`}>
                {renderContent()}
            </div>
        </div>
    );
}

const Card = ({ title, value, color }) => (
    <div className="background-color p-4 border">
        <p className="text-black">{title}</p>
        <h2 className={`text-xl font-bold ${color}`}>{value}</h2>
    </div>
);

const InfoRow = ({ label, value, count }) => (
    <div
        className={`
            flex justify-between items-center w-full px-4 py-3
            ${count % 2 === 0 ? 'table-background-color' : 'bg-white'}
        `}>
        <div className="text-sm font-semibold text-gray-800 w-1/3">
            {label}:
        </div>

        <div className="text-sm text-gray-900 w-2/3 text-right break-words">
            {value || "—"}
        </div>
    </div>
);




const Client = ({
    fullName,
    dob,
    ssnOrMedicaidId,
    primaryPayer,
    secondaryPayer,
    admissionDate,
    dischargeDate,
    icd10Code,
}) => {
    const rows = [
        { label: "Full Name", value: fullName },
        { label: "DOB", value: dob },
        { label: "SSN / Medicaid ID", value: ssnOrMedicaidId },
        { label: "Primary Payer", value: primaryPayer },
        secondaryPayer ? { label: "Secondary Payer", value: secondaryPayer } : null,
        { label: "Admission Date", value: admissionDate },
        dischargeDate ? { label: "Discharge Date", value: dischargeDate } : null,
        { label: "ICD-10 Code", value: icd10Code },
    ].filter(Boolean);

    return (
        <div className="border shadow mb-6 overflow-hidden w-full">

            {/* TITLE BAR LIKE YOUR SCREENSHOT */}
            <div className="px-4 py-2 background-color border-b text-sm font-semibold text-gray-700">
                Client Information
            </div>

            {/* ROWS */}
            <div>
                {rows.map((row, index) => (
                    <InfoRow
                        key={index}
                        label={row.label}
                        value={row.value}
                        count={index}
                    />
                ))}
            </div>
        </div>
    );
};


const Invoices = () => {
    const [showInvoiceModal, setShowInvoiceModal] = useState(false);
    const [invoiceList, setInvoiceList] = useState([
        {
            id: 'INV-1023',
            date: '2025-05-30',
            service: 'Nursing Visit',
            serviceDate: '2025-05-30',
            duration: '3 hours',
            diagnosis: 'J18.9',
            providerName: 'Jane Smith, RN',
            npi: '1234567890',
            amount: 600.0,
            status: 'Paid',
        },
        {
            id: 'INV-1024',
            date: '2025-05-25',
            service: 'Therapy Session',
            serviceDate: '2025-05-25',
            duration: '1 hour',
            diagnosis: 'F32.0',
            providerName: 'Therapist Lee',
            npi: '9876543210',
            amount: 200.0,
            status: 'Pending',
        },
    ]);

    const invoiceInputs = [
        { name: 'service', label: 'Service Provided', required: true },
        { name: 'serviceDate', label: 'Service Date', required: true },
        { name: 'duration', label: 'Duration / Quantity', required: false },
        { name: 'diagnosis', label: 'Diagnosis (ICD-10)', required: true },
        { name: 'providerName', label: 'Caregiver Name', required: true },
        { name: 'npi', label: 'Provider NPI', required: false },
        { name: 'amount', label: 'Amount ($)', required: true },
        { name: 'status', label: 'Payment Status', required: true }
    ];

    const [invoice, setInvoice] = useState({
        service: '',
        serviceDate: '',
        duration: '',
        diagnosis: '',
        providerName: '',
        npi: '',
        amount: '',
        status: 'unpaid'
    });

    const [errors, setErrors] = useState({});

    const getStatusColor = (status) => {
        switch (status.toLowerCase()) {
            case 'paid':
                return 'text-green-600';
            case 'pending':
                return 'text-yellow-600';
            case 'unpaid':
                return 'text-red-600';
            default:
                return 'text-gray-600';
        }
    };

    const handleInvoiceOnChange = (key, value) => {
        setInvoice(prev => ({
            ...prev,
            [key]: value
        }));
        // Clear the specific error when the user starts typing
        if (errors[key]) {
            setErrors(prev => ({ ...prev, [key]: null }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        let isValid = true;
        invoiceInputs.forEach(input => {
            if (input.required && !invoice[input.name].toString().trim()) {
                newErrors[input.name] = `${input.label} is required.`;
                isValid = false;
            }
        });
        setErrors(newErrors);
        return isValid;
    };

    const handleGenerateInvoice = () => {
        if (!validateForm()) {
            return;
        }
        
        const newInvoice = {
            ...invoice,
            id: `INV-${Date.now()}`,
            date: invoice.serviceDate,
            amount: parseFloat(invoice.amount)
        };
        setInvoiceList(prev => [...prev, newInvoice]);
        setShowInvoiceModal(false);
        setInvoice({
            service: '',
            serviceDate: '',
            duration: '',
            diagnosis: '',
            providerName: '',
            npi: '',
            amount: '',
            status: 'unpaid'
        });
    };

    const handleDownload = (invoice) => {
        const headers = [
            'Invoice ID', 'Date', 'Service', 'Service Date', 'Duration',
            'Diagnosis', 'Provider Name', 'NPI', 'Amount', 'Status'
        ];
        const row = [
            invoice.id, invoice.date, invoice.service, invoice.serviceDate,
            invoice.duration, invoice.diagnosis, invoice.providerName,
            invoice.npi, `$${invoice.amount.toFixed(2)}`, invoice.status
        ];
        const csvContent = [headers.join(','), row.join(',')].join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${invoice.id}.csv`;
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <section>
            <div className="flex flex-col mt-2 md:flex-row items-stretch md:items-center justify-between p-2 mb-2 border background-color">
                <h2 className="text-lg font-semibold text-gray-800">🧾 Payment Invoice History</h2>
                <button
                    className="text-white back-color retro-btn"
                    onClick={() => setShowInvoiceModal(true)}>
                    + Generate Invoice
                </button>
            </div>

            <div className="overflow-x-auto ">
                <table className="w-full text-sm text-left border">
                    <thead className="table-background-color text-black">
                        <tr>
                            <th className="px-4 py-3 border-b">Date</th>
                            <th className="px-4 py-3 border-b">Invoice #</th>
                            <th className="px-4 py-3 border-b">Service</th>
                            <th className="px-4 py-3 border-b">ICD-10</th>
                            <th className="px-4 py-3 border-b">Caregiver</th>
                            <th className="px-4 py-3 border-b text-right">Amount</th>
                            <th className="px-4 py-3 border-b">Status</th>
                            <th className="px-4 py-3 border-b">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y background-color">
                        {invoiceList.map((invoice) => (
                            <tr key={invoice.id} className="hover:bg-gray-50">
                                <td className="px-4 py-3">{invoice.date}</td>
                                <td className="px-4 py-3">{invoice.id}</td>
                                <td className="px-4 py-3">{invoice.service}</td>
                                <td className="px-4 py-3">{invoice.diagnosis}</td>
                                <td className="px-4 py-3">{invoice.providerName}</td>
                                <td className="px-4 py-3 text-right">${invoice.amount.toFixed(2)}</td>
                                <td className={`px-4 py-3 ${getStatusColor(invoice.status)}`}>
                                    {invoice.status}
                                </td>
                                <td className="px-4 py-3">
                                    <button onClick={() => handleDownload(invoice)} className="text-blue-600hover:underline">
                                        Download CSV
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            <RetroModal open={showInvoiceModal} onSave={handleGenerateInvoice} onClose={() => setShowInvoiceModal(false)} title="Invoice">  
                <div className='flex flex-col h-full'>
                    <div className='flex flex-col gap-3 p-4 overflow-y-auto'>
                        {invoiceInputs.map((input, index) => (
                            <div key={index} className='flex flex-col'>
                                <label className='text-sm text-black'>
                                    {input.label} {input.required && <span className='text-red-600'>*</span>}
                                </label>
                                {input.name === 'status' ? (
                                    <select
                                        value={invoice[input.name]}
                                        onChange={(e) => handleInvoiceOnChange(input.name, e.target.value)}
                                        className={`retro-input ${errors[input.name] ? 'border-red-500' : 'border'}`}>
                                        <option value="unpaid">Unpaid</option>
                                        <option value="pending">Pending</option>
                                        <option value="paid">Paid</option>
                                    </select>
                                ) : (
                                    <input
                                        type={input.name.includes('Date') ? 'date' : input.name === 'amount' ? 'number' : 'text'}
                                        value={invoice[input.name]}
                                        onChange={(e) => handleInvoiceOnChange(input.name, e.target.value)}
                                        className={`retro-input ${errors[input.name] ? 'border-red-500' : 'border'}`}
                                    />
                                )}
                                {errors[input.name] && <p className="text-red-500 text-xs mt-1">{errors[input.name]}</p>}
                            </div>
                        ))}
                    </div>
                </div>
            </RetroModal>


        </section>
    );
};


const Logs = () => {
    const logs = [
        {
            serviceType: "Nursing Visit",
            staff: "Jane Doe, RN",
            time: "2025-05-30 10:00 AM - 11:00 AM",
            billableCode: "T1002",
            physicianOrder: "PO-2025-0387",
        },
        {
            serviceType: "Physical Therapy",
            staff: "John Smith, PT",
            time: "2025-05-29 2:00 PM - 3:00 PM",
            billableCode: "G0151",
            physicianOrder: "PO-2025-0354",
        },
        {
            serviceType: "Occupational Therapy",
            staff: "Emily Clark, OT",
            time: "2025-05-28 1:00 PM - 2:30 PM",
            billableCode: "G0152",
            physicianOrder: "PO-2025-0320",
        },
    ];

    return (
        <div className="overflow-x-auto border">
            <table className="w-full text-sm border-collapse">
                
                {/* HEADER */}
                <thead className="table-background-color border-b">
                    <tr>
                        <th className="px-4 py-2 text-left font-semibold">Service Type</th>
                        <th className="px-4 py-2 text-left font-semibold">Staff</th>
                        <th className="px-4 py-2 text-left font-semibold">Time</th>
                        <th className="px-4 py-2 text-left font-semibold">Billable Code</th>
                        <th className="px-4 py-2 text-left font-semibold">Physician Order</th>
                    </tr>
                </thead>

                {/* BODY */}
                <tbody>
                    {logs.map((log, index) => (
                        <tr
                            key={index}
                            className="background-color border-b">
                            <td className="px-4 py-2">{log.serviceType}</td>
                            <td className="px-4 py-2">{log.staff}</td>
                            <td className="px-4 py-2">{log.time}</td>
                            <td className="px-4 py-2">{log.billableCode}</td>
                            <td className="px-4 py-2">{log.physicianOrder}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};



const PayerTable = ({ payers }) => {
    return (
        <div className="border border-black overflow-x-auto">
            <table className="min-w-full background-color border-collapse">
                {/* Table Header mimicking the style of the image */}
                <thead>
                    <tr className="table-background-color border-b text-left text-sm font-bold text-black uppercase">
                        <th className="py-2 px-4 ">Plan ID</th>
                        <th className="py-2 px-4 ">Coverage</th>
                        <th className="py-2 px-4 ">Auth ID</th>
                        <th className="py-2 px-4 ">Billing Rules</th>
                        <th className="py-2 px-4">Actions</th>
                    </tr>
                </thead>
                {/* Table Body */}
                <tbody>
                    {payers.map((payer, index) => (
                        <tr key={index} className={`border-t text-sm text-black background-color`}>
                            <td className="py-2 px-4 ">{payer.planId}</td>
                            <td className="py-2 px-4 ">{payer.coverage}</td>
                            <td className="py-2 px-4 ">{payer.authId}</td>
                            <td className="py-2 px-4 ">{payer.billingRules}</td>
                            <td className="py-2 px-4">
                                <button className="text-blue-700 hover:text-blue-900 font-medium text-[12px]">
                                    Download CSV
                                </button>
                            </td>
                        </tr>
                    ))}
                    {payers.length === 0 && (
                        <tr className="bg-[#e0e0e0]">
                            <td colSpan="5" className="py-4 px-4 text-center text-gray-500">
                                No Payer Information Available.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};


const CreatePayerModalContent = ({ payerDetails, handlePayerOnChange, payerInputs, errors }) => (
    <div className='flex flex-col gap-3 p-2'>
        {payerInputs.map((input, index) => (
            <div key={index} className='flex flex-col gap-1'>
                <label htmlFor={input.name} className='text-[14px] text-black font-medium'>
                    {input.label} {input.required && <span className='text-red-700'>*</span>}
                </label>
                <input
                    id={input.name}
                    type="text"
                    value={payerDetails[input.name]}
                    onChange={(e) => handlePayerOnChange(input.name, e.target.value)}
                    className={`border border-black py-1 text-black text-[14px] px-2 outline-none ${errors[input.name] ? 'border-red-500' : ''}`}
                />
                {errors[input.name] && <p className="text-red-500 text-xs mt-1">{errors[input.name]}</p>}
            </div>
        ))}
    </div>
);

// --- Payer Component (Updated) ---
const Payer = ({ showPayerModal, setShowPayerModal }) => {
    // Initial data and state... (Same as provided)
    const [payers, setPayers] = useState([
        {
            planId: 'PLN-22345-A',
            coverage: '80% after deductible',
            authId: 'AUTH-90112',
            billingRules: 'Weekly billing, prior auth required',
        },
        {
            planId: 'PLN-77891-B',
            coverage: '100% for home health',
            authId: 'AUTH-34789',
            billingRules: 'Monthly billing, retro auth accepted',
        },
        {
            planId: 'PLN-99221-C',
            coverage: '70% with co-pay',
            authId: 'AUTH-65732',
            billingRules: 'No billing on weekends',
        },
    ]);

    const [payerDetails, setPayerDetails] = useState({
        planId: '',
        coverage: '',
        authId: '',
        billingRules: ''
    });

    const [errors, setErrors] = useState({});

    const payerInputs = [
        {
            name: 'planId',
            label: 'Plan ID',
            required: true
        },
        {
            name: 'coverage',
            label: 'Coverage',
            required: true
        },
        {
            name: 'authId',
            label: 'Auth ID',
            required: true
        },
        {
            name: 'billingRules',
            label: 'Billing Rules',
            required: true
        },
    ];

    const handlePayerOnChange = (key, value) => {
        setPayerDetails(prev => ({
            ...prev,
            [key]: value
        }));
        // Clear the specific error when the user starts typing
        if (errors[key]) {
            setErrors(prev => ({ ...prev, [key]: null }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        let isValid = true;
        payerInputs.forEach(input => {
            if (input.required && !payerDetails[input.name].toString().trim()) {
                newErrors[input.name] = `${input.label} is required.`;
                isValid = false;
            }
        });
        setErrors(newErrors);
        return isValid;
    };

    const handleSavePayer = () => {
        if (!validateForm()) {
            return;
        }

        const newPayer = {
            ...payerDetails,
            authId: payerDetails.authId.trim(),
            billingRules: payerDetails.billingRules.trim(),
        };

        setPayers(prev => [...prev, newPayer]);
        setShowPayerModal(false); // Close the modal
        setPayerDetails({ // Clear the form
            planId: '',
            coverage: '',
            authId: '',
            billingRules: ''
        });
        setErrors({}); // Clear any residual errors
    };

    return (
        <section className="">
            <PayerTable payers={payers} />

            {/* RetroModal for New Payer */}
            <RetroModal
                open={showPayerModal}
                onClose={() => setShowPayerModal(false)}
                title="Create a New Payer"
                onSave={handleSavePayer}
                large={false}>
                <CreatePayerModalContent
                    payerDetails={payerDetails}
                    handlePayerOnChange={handlePayerOnChange}
                    payerInputs={payerInputs}
                    errors={errors}
                />
            </RetroModal>
        </section>
    );
};
const Reports = () => {
    const reportTable = [
        { arAging: '30 Days', payer: 'Aetna', client: 'John Doe', serviceType: 'Nursing', amount: '$6,000' },
        { arAging: '60 Days', payer: 'Medicare', client: 'Jane Smith', serviceType: 'PT', amount: '$5,200' },
        { arAging: '90+ Days', payer: 'BCBS', client: 'Emily Clark', serviceType: 'OT', amount: '$7,800' },
    ];
    
    const monthlyCollections = [
        { month: 'Jan', amount: 12000 },
        { month: 'Feb', amount: 15000 },
        { month: 'Mar', amount: 18000 },
        { month: 'Apr', amount: 14000 },
        { month: 'May', amount: 16000 },
    ];
    
    const denialTrends = [
        { month: 'Jan', denials: 5 },
        { month: 'Feb', denials: 8 },
        { month: 'Mar', denials: 6 },
        { month: 'Apr', denials: 10 },
        { month: 'May', denials: 7 },
    ];
    
    const exportToCSV = () => {
        const header = ['AR Aging', 'Payer', 'Client', 'Service Type', 'Amount'];
        const rows = reportTable.map(r => [r.arAging, r.payer, r.client, r.serviceType, r.amount]);
        const csvContent = [header, ...rows].map(row => row.join(',')).join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.setAttribute('download', 'reports.csv');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };
    
    const exportToPDF = () => {
        const doc = new jsPDF();
        doc.text('Reports & Analytics', 10, 10);
        let y = 20;
        reportTable.forEach(r => {
            doc.text(`${r.arAging} | ${r.payer} | ${r.client} | ${r.serviceType} | ${r.amount}`, 10, y);
            y += 10;
        });
        doc.save('reports.pdf');
    };
    
    return (
        <section >
            <div className='flex flex-col mt-2 md:flex-row items-stretch md:items-center justify-between p-2 mb-2 border background-color'>
                <h2 className="text-[18px] font-semibold text-gray-800">
                    <LeaderboardIcon  className="mr-2 text-blue-700" fontSize='medium'  /> 
                    Reports & Analytics
                </h2>
                <div className="flex justify-end gap-3 ">
                    <button onClick={exportToCSV} className="bg-blue-600 retro-btn hover:bg-blue-700">
                        Export CSV
                    </button>
                    <button onClick={exportToPDF} className="bg-green-600 retro-btn hover:bg-green-700">
                        Export PDF
                    </button>
                </div>
            </div>
            <section className="border overflow-y-auto">
                {/* Table */}
                <div className="overflow-x-auto ">
                    <table className="min-w-full rounded-md shadow text-sm max-h-[50vh] overflow-auto text-left">
                        <thead className="table-background-color  text-black">
                            <tr>
                                <th className="px-4 py-3 border-b">AR Aging</th>
                                <th className="px-4 py-3 border-b">Payer</th>
                                <th className="px-4 py-3 border-b">Client</th>
                                <th className="px-4 py-3 border-b">Service Type</th>
                                <th className="px-4 py-2 border-b text-right">Amount</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y background-color">
                            {reportTable.map((item, idx) => (
                                <tr key={idx} className="border-t ">
                                    <td className="px-4 py-3">{item.arAging}</td>
                                    <td className="px-4 py-3">{item.payer}</td>
                                    <td className="px-4 py-3">{item.client}</td>
                                    <td className="px-4 py-3">{item.serviceType}</td>
                                    <td className="px-4 py-2 text-right">{item.amount}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </section>
    );
};


const Settings = () => {
    const [checklist, setChecklist] = useState({
        physicianOrder: true,
        notesMatch: false,
        icdMatches: true,
    });

    const [showSettingsModal, setShowSettingsModal] = useState(false);
    const [uploadedFiles, setUploadedFiles] = useState([]);

    const handleChecklistChange = (field) => {
        setChecklist({ ...checklist, [field]: !checklist[field] });
    };

    const handleUpload = (e) => {
        const files = Array.from(e.target.files);
        setUploadedFiles([...uploadedFiles, ...files]);
    };

    const handleSaveSettings = () => {
        setShowSettingsModal(false);
    };

    const checklistInputs = [
        { name: 'physicianOrder', label: 'Physician order uploaded?' },
        { name: 'notesMatch', label: 'Daily notes match billed services?' },
        { name: 'icdMatches', label: 'ICD matches CPT codes?' },
    ];

    return (
        <section className="p-2 border relative mb-2">
            <div className="mb-8">
                <div className="flex flex-col mt-2 md:flex-row items-stretch md:items-center justify-between p-2 mb-2 border background-color">
                    <h3 className="text-lg font-medium text-black flex items-center gap-2">
                        <AssignmentTurnedInIcon className="text-blue-600" /> Compliance Checklist
                    </h3>
                    <button onClick={() => setShowSettingsModal(true)} className="text-white rounded-full retro-btn back-color">
                        <EditIcon fontSize="extra-small" /> Edit
                    </button>
                </div>
                <ul className="space-y-3 text-sm">
                    <li className="flex items-center gap-3">
                        <CheckCircleIcon className={checklist.physicianOrder ? 'text-green-600' : 'text-gray-400'} />
                        Physician order uploaded?
                    </li>
                    <li className="flex items-center gap-3">
                        <CheckCircleIcon className={checklist.notesMatch ? 'text-green-600' : 'text-gray-400'} />
                        Daily notes match billed services?
                    </li>
                    <li className="flex items-center gap-3">
                        <CheckCircleIcon className={checklist.icdMatches ? 'text-green-600' : 'text-gray-400'} />
                        ICD matches CPT codes?
                    </li>
                </ul>
            </div>
    
            {/* Audit Logs */}
            <div className="mb-8 ">
                <h3 className="text-[17px] font-medium text-black mb-4 flex items-center gap-2">
                    <HistoryIcon className="text-amber-500" /> Internal Audit Logs
                </h3>
                <div className="background-color flex flex-col gap-2 p-4 border text-sm text-gray-600">
                    <p>🕒 2025-06-01 – Audit triggered: Services vs. Notes mismatch.</p>
                    <p>🕒 2025-05-28 – Physician order verified for Jane Smith.</p>
                    <p>🕒 2025-05-25 – ICD code updated for INV-1032.</p>
                </div>
            </div>
    
            {/* File Upload */}
            <div>
            <h3 className="text-lg font-medium text-black mb-4 flex items-center gap-2">
                <UploadFileIcon className="text-purple-600" /> Secure Document Uploads
            </h3>
            <input type="file" multiple onChange={handleUpload} className="block mb-4 text-sm text-gray-600"/>
                {uploadedFiles.length > 0 && (
                    <ul className="text-sm text-black space-y-1">
                        {uploadedFiles.map((file, index) => (
                            <li key={index} className="flex items-center gap-2">
                                <DescriptionIcon className="text-gray-500" />
                                {file.name}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
    
            {/* Settings Modal */}
            <RetroModal open={showSettingsModal} onSave={handleSaveSettings} onClose={() => setShowSettingsModal(false)} title="Billing Settings">  
                <div className='flex flex-col overflow-hidden text-nowrap'>
                    <div className='flex flex-col gap-2 p-4'>
                        {checklistInputs.map((input, index) => (
                        <div key={index} className='flex items-center gap-2'>
                            <input type="checkbox" checked={checklist[input.name]} onChange={() => handleChecklistChange(input.name)}/>
                            <label className='text-sm text-black'>{input.label}</label>
                        </div>
                        ))}
                    </div>
                </div>
            </RetroModal>
        </section>
        );
};