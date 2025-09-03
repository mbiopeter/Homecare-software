import React, { useState, useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import ClearIcon from '@mui/icons-material/Clear';

import { BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line, ResponsiveContainer } from 'recharts';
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

    useEffect(() => {
        let chartInstance;

        if (chartRef.current && activeTab === "Dashboard") {
            const ctx = chartRef.current.getContext("2d");
        
            chartInstance = new Chart(ctx, {
                type: 'line',
                data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Payments Received ($)',
                    data: [1200, 1000, 1450, 1300, 1800, 1600],
                    fill: true,
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    tension: 0.4
                }]
                },
                options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                    beginAtZero: true
                    }
                }
            }
          });
        }
        return () => {
            if (chartInstance) {
                chartInstance.destroy();
            }
        };
    }, [activeTab]);

    const renderContent = () => {
        switch (activeTab) {
        case "Dashboard":
            return (
                <section>
                    <h2 className="text-[18px] font-bold mb-4">🧾 Billing Overview</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                        <Card title="Total Billed" value="$14,560.00" color="text-blue-700" />
                        <Card title="Paid to Date" value="$10,000.00" color="text-green-600" />
                        <Card title="Outstanding Balance" value="$4,560.00" color="text-red-500" />
                    </div>
                    <div className="h-[50vh]">
                        <canvas ref={chartRef} className="w-full h-full" />
                    </div>
                </section>
            );
        case "Clients":
            return (
                <section>
                    <h2 className="text-[18px] font-bold text-gray-700 mb-6 flex items-center">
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
            <section>
                <h2 className="text-[18px] font-bold text-gray-700 mb-6 flex items-center">
                    <MedicalInformationOutlinedIcon className="mr-2 text-blue-700" fontSize='medium' />
                    Service Logs
                </h2>
                <Logs />
            </section>
            );
        case "Payers":
            return (
            <section >
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-[18px] font-semibold text-gray-800 flex items-center gap-2">
                        🗂 Invoice History
                    </h2>
                    <button onClick={() => setShowPayerModal(true)} className="bg-blue-600 hover:bg-blue-700 text-white px-2 cursor-pointer py-1 rounded-md transition">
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
                <h2 className="text-[18px] font-bold text-gray-700 mb-6 flex items-center">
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
        <div className="bg-gray-100 h-[90vh] font-sans">
            {/* Navigation Bar */}
            <nav className="mb-6 sticky top-0 left-0  flex gap-4 bg-white py-4 px-6 rounded shadow">
                {tabs.map(tab => (
                    <button key={tab} onClick={() => setActiveTab(tab)} className={`text-[16px] font-medium ${activeTab === tab ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'}`}>
                        {tab}
                    </button>
                ))}
            </nav>

            <div className={`overflow-auto p-6`}>
                {renderContent()}
            </div>
        </div>
    );
}

const Card = ({ title, value, color }) => (
    <div className="bg-white p-4 rounded-sm border border-gray-200 shadow-md">
        <p className="text-gray-700">{title}</p>
        <h2 className={`text-xl font-bold ${color}`}>{value}</h2>
    </div>
);

const InfoRow = ({ icon, label, value }) => (
    <div className="flex flex-col p-4 bg-gray-50 rounded-md shadow-sm">
        <div className="flex items-center mb-1 text-gray-600">
            <span className="mr-2">{icon}</span>
            <span className="text-sm font-semibold">{label}</span>
        </div>
        <div className="text-base text-gray-900">{value}</div>
    </div>
);
const Client = ({fullName, dob, ssnOrMedicaidId, primaryPayer, secondaryPayer, admissionDate, dischargeDate, icd10Code,}) => {
    return (
        <div className="w-full p-6 bg-white rounded-md shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <InfoRow icon={<PersonIcon className="text-blue-600" />} label="Full Name" value={fullName}/>
                <InfoRow icon={<CakeIcon className="text-pink-500" />} label="DOB" value={dob}/>
                <InfoRow icon={<FingerprintIcon className="text-indigo-600" />} label="SSN/Medicaid ID" value={ssnOrMedicaidId}/>
                <InfoRow icon={<LocalHospitalIcon className="text-green-600" />} label="Primary Payer" value={primaryPayer}/>
                {secondaryPayer && (<InfoRow icon={<LocalHospitalIcon className="text-green-600" />} label="Secondary Payer" value={secondaryPayer}/>)}
                <InfoRow icon={<EventIcon className="text-orange-500" />} label="Admission Date" value={admissionDate}/>
                {dischargeDate && (<InfoRow icon={<EventIcon className="text-orange-500" />} label="Discharge Date" value={dischargeDate}/>)}
                <InfoRow icon={<MedicalInformationIcon className="text-red-500" />} label="ICD-10 Code" value={icd10Code}/>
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
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-semibold text-gray-800">🧾 Payment Invoice History</h2>
                <button
                    className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-md"
                    onClick={() => setShowInvoiceModal(true)}
                >
                    + Generate Invoice
                </button>
            </div>

            <div className="overflow-x-auto rounded shadow">
                <table className="w-full text-sm text-left border border-gray-200 bg-white">
                    <thead className="bg-gray-100 text-gray-700">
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
                    <tbody className="divide-y divide-gray-200">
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
            <div className={`fixed inset-0 bg-[#fff0] bg-opacity-30 z-9999 flex justify-end transition-opacity duration-300 ${showInvoiceModal ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                <div className={`h-full bg-white shadow-lg transition-all duration-300 ${showInvoiceModal ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'} overflow-x-hidden`}>
                    <div className='flex flex-col h-full'>
                        <div className='flex items-center gap-2 p-3 bg-gray-800'>
                            <ClearIcon className='text-white cursor-pointer' onClick={() => setShowInvoiceModal(false)} />
                            <h6 className='text-white font-medium'>Generate Invoice</h6>
                        </div>
                        <div className='flex flex-col gap-3 p-4 overflow-y-auto'>
                            {invoiceInputs.map((input, index) => (
                                <div key={index} className='flex flex-col'>
                                    <label className='text-sm text-gray-700'>
                                        {input.label} {input.required && <span className='text-red-600'>*</span>}
                                    </label>
                                    {input.name === 'status' ? (
                                        <select
                                            value={invoice[input.name]}
                                            onChange={(e) => handleInvoiceOnChange(input.name, e.target.value)}
                                            className={`border rounded px-2 py-2 text-sm ${errors[input.name] ? 'border-red-500' : 'border-gray-300'}`}
                                        >
                                            <option value="unpaid">Unpaid</option>
                                            <option value="pending">Pending</option>
                                            <option value="paid">Paid</option>
                                        </select>
                                    ) : (
                                        <input
                                            type={input.name.includes('Date') ? 'date' : input.name === 'amount' ? 'number' : 'text'}
                                            value={invoice[input.name]}
                                            onChange={(e) => handleInvoiceOnChange(input.name, e.target.value)}
                                            className={`border rounded px-2 py-2 text-sm ${errors[input.name] ? 'border-red-500' : 'border-gray-300'}`}
                                        />
                                    )}
                                    {errors[input.name] && <p className="text-red-500 text-xs mt-1">{errors[input.name]}</p>}
                                </div>
                            ))}
                            <button onClick={handleGenerateInvoice} className='mt-4 bg-blue-700 hover:bg-blue-800 text-white py-2 rounded text-sm font-semibold'>
                                Generate Invoice
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Logs = () => {
    const logs = [
        {
            serviceType: 'Nursing Visit',
            staff: 'Jane Doe, RN',
            time: '2025-05-30 10:00 AM - 11:00 AM',
            billableCode: 'T1002',
            physicianOrder: 'PO-2025-0387',
        },
        {
            serviceType: 'Physical Therapy',
            staff: 'John Smith, PT',
            time: '2025-05-29 2:00 PM - 3:00 PM',
            billableCode: 'G0151',
            physicianOrder: 'PO-2025-0354',
        },
        {
            serviceType: 'Occupational Therapy',
            staff: 'Emily Clark, OT',
            time: '2025-05-28 1:00 PM - 2:30 PM',
            billableCode: 'G0152',
            physicianOrder: 'PO-2025-0320',
        },
    ];

    return (
        <section className="p-6 bg-white rounded-xl shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {logs.map((log, index) => (
                <div key={index} className="bg-gray-50 border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition">
                    <div className="grid grid-cols-1 gap-2 text-sm text-gray-700">
                        <div className="flex items-center gap-3">
                            <MedicalServicesIcon className="text-blue-600" />
                            <span className="font-medium">{log.serviceType}</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <PersonIcon className="text-green-600" />
                            <span>{log.staff}</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <AccessTimeIcon className="text-purple-600" />
                            <span>{log.time}</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <AttachMoneyIcon className="text-amber-600" />
                            <span>{log.billableCode}</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <AssignmentIcon className="text-pink-600" />
                            <span>{log.physicianOrder}</span>
                        </div>
                    </div>
                </div>
            ))}
            </div>
        </section>
    );
};

const Payer = ({ showPayerModal, setShowPayerModal }) => {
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
        setShowPayerModal(false);
        setPayerDetails({
            planId: '',
            coverage: '',
            authId: '',
            billingRules: ''
        });
    };

    return (
        <section className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-semibold text-gray-800">🏛️ Payer Information</h2>
                <button
                    className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-md"
                    onClick={() => setShowPayerModal(true)}
                >
                    + Add New Payer
                </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {payers.map((payer, index) => (
                    <div key={index} className="bg-gray-50 border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition">
                        <div className="grid grid-cols-1 gap-2 text-sm text-gray-700">
                            <div className="flex items-center gap-3">
                                <AssignmentIndIcon className="text-blue-600" />
                                <span className="font-medium">Plan ID:</span>
                                <span>{payer.planId}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <VerifiedUserIcon className="text-green-600" />
                                <span className="font-medium">Coverage:</span>
                                <span>{payer.coverage}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <FingerprintIcon className="text-purple-600" />
                                <span className="font-medium">Auth ID:</span>
                                <span>{payer.authId}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <GavelIcon className="text-amber-600" />
                                <span className="font-medium">Billing Rules:</span>
                                <span>{payer.billingRules}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/** Payer Modal */}
            <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showPayerModal ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                <div className={`h-full bg-white shadow-lg flex flex-col justify-between transition-all ease-linear duration-300 ${showPayerModal ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'} overflow-x-hidden`}>
                    <div className='flex flex-col'>
                        <div className='w-full flex flex-row gap-2 items-center p-2 bg-[#4D4D4DFF]'>
                            <ClearIcon className='text-white cursor-pointer' onClick={() => setShowPayerModal(false)} />
                            <h6 className='text-white text-nowrap'>Create a new payer</h6>
                        </div>
                        <div className='flex flex-col gap-2 p-4'>
                            {payerInputs.map((input, index) => (
                                <div key={index} className='flex flex-col gap-1'>
                                    <span className='text-[14px] text-gray-700'>{input.label} {input.required && <span className='text-red-700'>*</span>}</span>
                                    <input
                                        type="text"
                                        value={payerDetails[input.name]}
                                        onChange={(e) => handlePayerOnChange(input.name, e.target.value)}
                                        className={`border py-2 text-gray-700 text-[14px] px-2 rounded outline-none ${errors[input.name] ? 'border-red-500' : 'border-gray-200'}`}
                                    />
                                    {errors[input.name] && <p className="text-red-500 text-xs mt-1">{errors[input.name]}</p>}
                                </div>
                            ))}
                            <button onClick={handleSavePayer} className='p-2 mt-4 rounded-sm bg-blue-900 cursor-pointer font-[700] text-[14px] text-white'>Create payer</button>
                        </div>
                    </div>
                </div>
            </div>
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
            <div className='flex flex-row justify-between items-center'>
                <h2 className="text-[18px] font-semibold text-gray-800 mb-4">
                    <LeaderboardIcon  className="mr-2 text-blue-700" fontSize='medium'  /> 
                    Reports & Analytics
                </h2>
                <div className="flex justify-end gap-3 mb-4">
                    <button onClick={exportToCSV} className="bg-blue-600 text-white px-2 cursor-pointer py-1 rounded hover:bg-blue-700">
                        Export CSV
                    </button>
                    <button onClick={exportToPDF} className="bg-green-600 text-white px-2 cursor-pointer py-1 rounded hover:bg-green-700">
                        Export PDF
                    </button>
                </div>
            </div>
            <section className="p-6 bg-white rounded-md shadow-sm overflow-y-auto h-[70vh]">
                {/* Table */}
                <div className="overflow-x-auto mb-8">
                    <table className="min-w-full bg-white border border-gray-200 rounded-md shadow text-sm max-h-[50vh] overflow-auto text-left">
                        <thead className="bg-gray-100  text-gray-700">
                            <tr>
                                <th className="px-4 py-3 border-b">AR Aging</th>
                                <th className="px-4 py-3 border-b">Payer</th>
                                <th className="px-4 py-3 border-b">Client</th>
                                <th className="px-4 py-3 border-b">Service Type</th>
                                <th className="px-4 py-2 border-b text-right">Amount</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {reportTable.map((item, idx) => (
                                <tr key={idx} className="border-t hover:bg-gray-50">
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
        
                {/* Charts */}
                <div className="grid md:grid-cols-2 gap-6">
                    {/* Monthly Collections Bar Chart */}
                    <div className="bg-gray-50 p-4 rounded border border-gray-200 shadow">
                        <h3 className="text-[18px] font-medium mb-2">📈 Monthly Collections</h3>
                        <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={monthlyCollections}>
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="amount" fill="#3B82F6" />
                        </BarChart>
                        </ResponsiveContainer>
                    </div>
        
                    {/* Denials Trend Line Chart */}
                    <div className="bg-gray-50 p-4 rounded border border-gray-200 shadow">
                        <h3 className="text-[18px] font-medium mb-2">📉 Denials Trend</h3>
                        <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={denialTrends}>
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip />
                            <Line type="monotone" dataKey="denials" stroke="#EF4444" strokeWidth={2} />
                        </LineChart>
                        </ResponsiveContainer>
                    </div>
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
        <section className="p-6 bg-white rounded-xl shadow-sm relative mb-2">
            <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-medium text-gray-700 flex items-center gap-2">
                        <AssignmentTurnedInIcon className="text-blue-600" /> Compliance Checklist
                    </h3>
                    <button onClick={() => setShowSettingsModal(true)} className="text-white rounded-full px-2 py-1 bg-blue-600 cursor-pointer text-[12px] font-bold flex items-center gap-1 hover:bg-blue-400">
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
                <h3 className="text-[17px] font-medium text-gray-700 mb-4 flex items-center gap-2">
                    <HistoryIcon className="text-amber-500" /> Internal Audit Logs
                </h3>
                <div className="bg-gray-50 shadow rounded-md flex flex-col gap-2 p-4 border border-gray-200  text-sm text-gray-600">
                    <p>🕒 2025-06-01 – Audit triggered: Services vs. Notes mismatch.</p>
                    <p>🕒 2025-05-28 – Physician order verified for Jane Smith.</p>
                    <p>🕒 2025-05-25 – ICD code updated for INV-1032.</p>
                </div>
            </div>
    
            {/* File Upload */}
            <div>
            <h3 className="text-lg font-medium text-gray-700 mb-4 flex items-center gap-2">
                <UploadFileIcon className="text-purple-600" /> Secure Document Uploads
            </h3>
            <input type="file" multiple onChange={handleUpload} className="block mb-4 text-sm text-gray-600"/>
                {uploadedFiles.length > 0 && (
                    <ul className="text-sm text-gray-700 space-y-1">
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
            <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showSettingsModal ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                <div className={`h-full bg-white  shadow-lg flex flex-col justify-between transition-all ease-linear duration-300 ${showSettingsModal ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'} overflow-x-hidden`}>
                    <div className='flex flex-col overflow-hidden text-nowrap'>
                        <div className='w-full  flex flex-row gap-2 items-center p-2 bg-[#4D4D4DFF]'>
                            <ClearIcon className='text-white cursor-pointer' onClick={() => setShowSettingsModal(false)} />
                            <h6 className='text-white text-nowrap'>Edit Compliance Settings</h6>
                        </div>
                        <div className='flex flex-col gap-2 p-4'>
                            {checklistInputs.map((input, index) => (
                            <div key={index} className='flex items-center gap-2'>
                                <input type="checkbox" checked={checklist[input.name]} onChange={() => handleChecklistChange(input.name)}/>
                                <label className='text-sm text-gray-700'>{input.label}</label>
                            </div>
                            ))}
                            <button onClick={handleSaveSettings} className='p-2 mt-4 rounded-sm bg-blue-900 cursor-pointer font-[700] text-[14px] text-white'>
                                Save Settings
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        );
};