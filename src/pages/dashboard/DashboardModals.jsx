import React, { useContext, useEffect, useState } from 'react';
import ClearIcon from '@mui/icons-material/Clear';
import SearchIcon from '@mui/icons-material/Search';
import PersonIcon from '@mui/icons-material/Person';
import HomeIcon from '@mui/icons-material/Home';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import WcIcon from '@mui/icons-material/Wc';
import FavoriteIcon from '@mui/icons-material/Favorite';
import AssignmentIcon from '@mui/icons-material/Assignment';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import GroupIcon from '@mui/icons-material/Group';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import InfoIcon from '@mui/icons-material/Info';

import LocationOnIcon from '@mui/icons-material/LocationOn';
import BadgeIcon from '@mui/icons-material/Badge';
import TranslateIcon from '@mui/icons-material/Translate';
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';
import PeopleIcon from '@mui/icons-material/People';
import CancelIcon from '@mui/icons-material/Cancel';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

import AccessTimeIcon from '@mui/icons-material/AccessTime';
import RepeatIcon from '@mui/icons-material/Repeat';
import PendingActionsIcon from '@mui/icons-material/PendingActions';

import WarningAmberIcon from '@mui/icons-material/WarningAmber';

import WorkIcon from '@mui/icons-material/Work';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

import BusinessIcon from '@mui/icons-material/Business';

import DomainIcon from '@mui/icons-material/Domain';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import PriorityHighIcon from '@mui/icons-material/PriorityHigh';
import DescriptionIcon from '@mui/icons-material/Description';
import LocationCityIcon from '@mui/icons-material/LocationCity';
import EventIcon from '@mui/icons-material/Event';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';

import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';

import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import TaskAltIcon from '@mui/icons-material/TaskAlt';

import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import CategoryIcon from '@mui/icons-material/Category';


import CallIcon from '@mui/icons-material/Call';
import IconButton from '@mui/material/IconButton';
import MessageIcon from '@mui/icons-material/Message';
import Tooltip from '@mui/material/Tooltip';

import SendIcon from '@mui/icons-material/Send';

import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { ItemsContext } from '../../api/FetchContextApi';


export const ClientsModal = ({ showClientsModal, setShowClientsModal }) => {
    const { loading, allClients, initialVisits } = useContext(ItemsContext);
    const [dummyClients, setDummyClients] = useState([]);

    useEffect(() => {
    if (allClients && allClients.length > 0) {
        const mapped = allClients.map((client, index) => {

        return {
                id: client.clientId ?? index + 1,
                name: `${client.firstName ?? "N/A"} ${client.lastName ?? "N/A"}`.trim(),
                dob: client.dateOfBirth ?? "N/A",
                gender: client.gender ?? "N/A",
                address: `${client.street ?? "N/A"}, ${client.city ?? "N/A"}, ${client.state ?? "N/A"} ${client.zip ?? "N/A"}`.trim(),
                phone: client.phone ?? "N/A",
                email: client.email ?? "N/A",
                medicalConditions: client.clientHealthHistory
                ? [client.clientHealthHistory.presentingHealthStatus ?? "None"]
                : [],
                medications: client.clientHealthHistory
                ? [client.clientHealthHistory.recreationalDrugDescription ?? "None"]
                : [],
                carePlan: client.clientHealthHistory
                ? client.clientHealthHistory.reasonForSeekingHomeCare ?? "N/A"
                : "N/A",
                emergencyContact: {
                name: client.emergencyContactName ?? "N/A",
                relationship: "Unknown",
                phone: client.emergencyContactPhone ?? "N/A"
                },
            };
        });

        setDummyClients(mapped);
    }
    }, [allClients, initialVisits]);



    const [searchTerm, setSearchTerm] = useState('');

    const filteredClients = dummyClients.filter(client =>
        client.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showClientsModal ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all ease-linear duration-300 ${showClientsModal ? 'w-full sm:w-1/2 md:w-1/3 lg:w-1/4' : 'w-0'}`}>
                
                {/* Header */}
                <div className='w-full shadow-lg border-l sticky top-0 right-0 border-l-gray-200 flex flex-row gap-2 items-center justify-between p-2 bg-[#272727FF]'>
                    <div className='flex flex-row gap-1 items-center'>
                        <ClearIcon className='text-white cursor-pointer p-1' onClick={() => setShowClientsModal(false)} />
                        <h6 className='text-white text-nowrap text-[14px] font-bold'>Clients</h6>
                    </div>
                </div>

                {/* Search Bar */}
                <div className="p-2 border-b border-gray-200 sticky shadow left-0 top-10 bg-inherit">
                    <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
                        <SearchIcon className="text-gray-400 mx-1" />
                        <input
                            type="text"
                            placeholder="Search clients..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full px-2 py-1 outline-none"/>
                    </div>
                </div>

                {/* Client Content */}
                <div className="p-4 grid gap-4">
                    {!searchTerm ? (
                        <div className="flex flex-col items-center justify-center text-gray-500 mt-10 text-center">
                            <InfoIcon fontSize="large" className="text-gray-400 mb-2" />
                            <p className="text-sm">Client information will appear here when you start searching.</p>
                        </div>
                    ) : filteredClients.length > 0 ? (
                            filteredClients.map(client => (
                                <div key={client.id} className="border border-gray-200 rounded-lg shadow p-4 bg-gray-50 hover:shadow-md transition-shadow space-y-3">
                                    <div className="flex items-center gap-2 text-md font-semibold text-[#272727]">
                                        <PersonIcon className='text-blue-500'/>
                                        <span>{client.name}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-gray-700">
                                        <CalendarTodayIcon className='text-blue-500' fontSize="small" />
                                        <span>DOB: {client.dob}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-gray-700">
                                        <WcIcon className='text-blue-500' fontSize="small" />
                                        <span>Gender: {client.gender}</span>
                                    </div>

                                    <div className="pt-2 border-t border-gray-300  text-sm text-gray-700">
                                        <div className="flex items-center gap-2 mb-1">
                                            <HomeIcon className='text-blue-500' fontSize="small" />
                                            <span>{client.address}</span>
                                        </div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <PhoneIcon className='text-blue-500' fontSize="small" />
                                            <span>{client.phone}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <EmailIcon className='text-blue-500' fontSize="small" />
                                            <span>{client.email}</span>
                                        </div>
                                    </div>

                                    <div className="pt-2 border-t border-gray-300 text-sm text-gray-700 space-y-1">
                                        <div className="flex items-center gap-2 font-medium">
                                            <FavoriteIcon className='text-blue-500' fontSize="small" />
                                            <span>Medical Conditions:</span>
                                        </div>
                                        <ul className="ml-6 list-disc">
                                            {client.medicalConditions.map((cond, i) => <li key={i}>{cond}</li>)}
                                        </ul>

                                        <div className="flex items-center gap-2 font-medium mt-2">
                                            <LocalHospitalIcon className='text-blue-500' fontSize="small" />
                                            <span>Medications:</span>
                                        </div>
                                        <ul className="ml-6 list-disc">
                                            {client.medications.map((med, i) => <li key={i}>{med}</li>)}
                                        </ul>
                                    </div>

                                    <div className="pt-2 border-t border-gray-300 text-sm text-gray-700">
                                        <div className="flex items-center gap-2 font-medium mb-1">
                                            <AssignmentIcon className='text-blue-500' fontSize="small" />
                                            <span>Care Plan:</span>
                                        </div>
                                        <p className="ml-6">{client.carePlan}</p>
                                    </div>

                                    <div className="pt-2 border-t border-gray-300 text-sm text-gray-700">
                                        <div className="flex items-center gap-2 font-medium mb-1">
                                            <GroupIcon className='text-blue-500' fontSize="small" />
                                            <span>Emergency Contact:</span>
                                        </div>
                                        <p className="ml-6">{client.emergencyContact.name} ({client.emergencyContact.relationship})</p>
                                        <p className="ml-6">{client.emergencyContact.phone}</p>
                                    </div>
                                </div>
                            ))
                    ) : (
                        <p className="text-center text-sm text-gray-500 mt-4">No clients found.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

const dummyCaregivers = [
    {
        id: 1,
        name: 'Emily Nurse',
        dob: '1985-08-20',
        gender: 'Female',
        email: 'emily.nurse@example.com',
        phone: '+1 777 888 999',
        address: '12 Care St, Wellness City, CA',
        experience: 8,
        caregiverClass: 'Class B',
        certifications: ['CPR', 'First Aid', 'Home Health Aide'],
        languages: ['English', 'Spanish'],
        availability: 'Mon–Fri, 9am–5pm',
        assignedClients: ['John Doe', 'Alice Johnson'],
        communication: 'Strong in medication handling and dementia care.',
        verified: true
    },
    {
        id: 2,
        name: 'Mark Caregiver',
        dob: '1990-04-12',
        gender: 'Male',
        email: 'mark.care@example.com',
        phone: '+1 111 222 3333',
        address: '34 Hope Blvd, Healthtown, NY',
        experience: 5,
        caregiverClass: 'Class A',
        certifications: ['CNA'],
        languages: ['English'],
        availability: 'Weekends only',
        assignedClients: [],
        communication: 'Pending background check. Good with elderly mobility assistance.',
        verified: false
    },
    {
        id: 3,
        name: 'Sophia Helper',
        dob: '1992-09-01',
        gender: 'Female',
        email: 'sophia.helper@example.com',
        phone: '+1 444 555 6666',
        address: '78 Assist Ave, Careville, TX',
        experience: 10,
        caregiverClass: 'Class C',
        certifications: ['RN', 'CPR', 'Medication Management'],
        languages: ['English', 'French'],
        availability: 'Full time (24/7 on-call)',
        assignedClients: ['Alice Johnson'],
        communication: 'Excellent bedside manner, fluent in French for bilingual clients.',
        verified: true
    },
    {
        id: 4,
        name: 'Lucas Aid',
        dob: '1988-11-30',
        gender: 'Male',
        email: 'lucas.aid@example.com',
        phone: '+1 999 000 1234',
        address: '22 Relief Rd, Support City, FL',
        experience: 3,
        caregiverClass: 'Class A',
        certifications: ['HHA'],
        languages: ['English', 'Creole'],
        availability: 'Evenings and nights',
        assignedClients: [],
        communication: 'Recently joined, strong in nighttime monitoring.',
        verified: false
    }
];

export const CaregiverModal = ({ showModal, setShowModal, type }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [caregivers, setCaregivers] = useState(dummyCaregivers);
    const filteredCaregivers = caregivers
        .filter(cg => cg.verified === (type === 'verified'))
        .filter(cg => cg.name.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showModal ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all ease-linear duration-300 ${showModal ? 'w-full sm:w-1/2 md:w-1/3 lg:w-1/4' : 'w-0'}`}>
    
            {/* Header */}
            <div className='w-full shadow-lg border-l sticky top-0 right-0 border-l-gray-200 flex items-center justify-between p-2 bg-[#272727FF]'>
                <div className='flex items-center gap-1'>
                <ClearIcon className='text-white cursor-pointer p-1' onClick={() => setShowModal(false)} />
                <h6 className='text-white text-sm font-bold'>
                    {type === 'verified' ? 'Verified' : 'Unverified'} Caregivers
                </h6>
                </div>
            </div>
    
            {/* Search Bar */}
            <div className="p-2 border-b border-gray-200 sticky shadow left-0 top-10 bg-inherit">
                <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
                <SearchIcon className="text-gray-400 mx-1" />
                <input
                    type="text"
                    placeholder="Search caregivers..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-2 py-1 outline-none"/>
                </div>
            </div>
    
            {/* Caregiver Content */}
            <div className="p-4 grid gap-4">
                {!searchTerm ? (
                <div className="flex flex-col items-center justify-center text-gray-500 mt-10 text-center">
                    <InfoIcon fontSize="large" className="text-gray-400 mb-2" />
                    <p className="text-sm">Caregiver information will appear here when you start searching.</p>
                </div>
                ) : filteredCaregivers.length > 0 ? (
                filteredCaregivers.map(cg => (
                    <div key={cg.id} className="border border-gray-200 rounded-lg shadow p-4 bg-gray-50 hover:shadow-md transition-shadow space-y-3 text-sm text-gray-700">
    
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 font-semibold text-[#272727]">
                                <PersonIcon className='text-blue-500' />
                                <span>{cg.name}</span>
                                {cg.verified ? <CheckCircleIcon className='text-green-600' fontSize="small" /> : <CancelIcon className='text-red-500' fontSize="small" />}
                            </div>
                            <span className={`text-xs px-2 py-1 rounded-full ${cg.caregiverClass === 'Class A' ? 'bg-red-100 text-red-600' : cg.caregiverClass === 'Class B' ? 'bg-yellow-100 text-yellow-600' : 'bg-green-100 text-green-600'}`}>
                            {cg.caregiverClass}
                            </span>
                        </div>
        
                        <div className="flex items-center gap-2">
                            <CalendarTodayIcon className='text-blue-500' fontSize="small" />
                            <span>DOB: {cg.dob}</span>
                        </div>
        
                        <div className="flex items-center gap-2">
                            <EmailIcon className='text-blue-500' fontSize="small" />
                            <span>{cg.email}</span>
                        </div>
        
                        <div className="flex items-center gap-2">
                            <PhoneIcon className='text-blue-500' fontSize="small" />
                            <span>{cg.phone}</span>
                        </div>
        
                        <div className="flex items-center gap-2">
                            <LocationOnIcon className='text-blue-500' fontSize="small" />
                            <span>{cg.address}</span>
                        </div>
        
                        <div className="flex items-center gap-2">
                            <BadgeIcon className='text-blue-500' fontSize="small" />
                            <span>Experience: {cg.experience} yrs</span>
                        </div>
        
                        <div className="flex items-center gap-2">
                            <TranslateIcon className='text-blue-500' fontSize="small" />
                            <span>Languages: {cg.languages.join(', ')}</span>
                        </div>
        
                        <div className="pt-2 border-t border-gray-300">
                            <div className="flex items-center gap-2 font-medium mb-1">
                                <AssignmentIndIcon className='text-blue-500' fontSize="small" />
                                <span>Certifications:</span>
                            </div>
                            <ul className="ml-6 list-disc">
                            {cg.certifications.map((cert, i) => <li key={i}>{cert}</li>)}
                            </ul>
                        </div>
        
                        <div className="pt-2 border-t border-gray-300">
                            <div className="flex items-center gap-2 font-medium mb-1">
                                <PeopleIcon className='text-blue-500' fontSize="small" />
                                <span>Assigned Clients:</span>
                            </div>
                            {cg.assignedClients.length > 0 ? (
                            <ul className="ml-6 list-disc">
                                {cg.assignedClients.map((client, i) => <li key={i}>{client}</li>)}
                            </ul>
                            ) : (
                            <p className="ml-6 text-gray-500 italic">No clients assigned</p>
                            )}
                        </div>
        
                        <div className="pt-2 border-t border-gray-300">
                            <p><span className="font-medium">Availability:</span> {cg.availability}</p>
                            <p><span className="font-medium">communication:</span> {cg.communication}</p>
                        </div>
                        </div>
                    ))
                    ) : (
                    <p className="text-center text-sm text-gray-500 mt-4">No caregivers found.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export const ScheduledVisitModal = ({ showModal, setShowModal, type }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const { initialVisits, allCaregivers, allClients } = useContext(ItemsContext);
    const [schedule, setSchedule] = useState([]);

    useEffect(() => {
        if (!initialVisits || initialVisits.length === 0) return;

        const mapped = initialVisits
            .filter(v => v.type === "Scheduled")
            .map((visit, index) => {
                const client = allClients?.find(c => c.clientId === visit.clientId);
                const caregiver = allCaregivers?.find(cg => cg.caregiverId === visit.caregiverId);

                return {
                    id: visit.id ?? index + 1,
                    clientName: client ? `${client.firstName ?? "N/A"} ${client.lastName ?? "N/A"}`: (visit.client ?? "N/A"),
                    caregiverName: caregiver ? `${caregiver.firstName ?? "N/A"} ${caregiver.lastName ?? "N/A"}` : (visit.caregiver ?? "Unassigned"),
                    date: visit.date ?? "N/A",
                    time: visit.time ?? "N/A",
                    location: visit.clientRegion ?? "N/A",
                    status: visit.type ?? "Pending",
                    purpose: visit.service ?? "N/A",
                    communication: visit.reasonForModification ?? "N/A",
                    visitType: visit.visitType ?? visit.shiftType?.label ?? "N/A",
                    recurring: false,
                    caregiverClass: caregiver?.caregiverClass ?? visit.caregiverClass ?? "N/A",
                    completed: visit.isPaid ?? false
                };
            });

        setSchedule(mapped);
    }, [initialVisits, allCaregivers, allClients]);

    console.log(schedule);
    const filteredVisits = schedule
    .filter(visit => visit.completed === (type === 'completed'))
    .filter(
        visit =>
            visit.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            visit.caregiverName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const classColors = {
        'Class A': 'bg-red-100 text-red-600',
        'Class B': 'bg-yellow-100 text-yellow-600',
        'Class C': 'bg-green-100 text-green-600'
    };

    const statusIcons = {
        Confirmed: <CheckCircleIcon className='text-green-600' fontSize='small' />,
        Pending: <PendingActionsIcon className='text-yellow-600' fontSize='small' />,
        Cancelled: <CancelIcon className='text-red-500' fontSize='small' />,
        Completed: <CheckCircleIcon className='text-blue-600' fontSize='small' />
    };

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showModal ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all ease-linear duration-300 ${showModal ? 'w-full sm:w-1/2 md:w-1/3 lg:w-1/4' : 'w-0'}`}>
                
                {/* Header */}
                <div className='w-full shadow-lg border-l sticky top-0 right-0 border-l-gray-200 flex items-center justify-between p-2 bg-[#272727FF]'>
                    <div className='flex items-center gap-1'>
                    <ClearIcon className='text-white cursor-pointer p-1' onClick={() => setShowModal(false)} />
                    <h6 className='text-white text-sm font-bold'>
                        {type === 'completed' ? 'Completed' : 'Scheduled'} Visits
                    </h6>
                    </div>
                </div>
    
                {/* Search Bar */}
                <div className="p-2 border-b border-gray-200 sticky shadow left-0 top-10 bg-inherit">
                    <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
                    <SearchIcon className="text-gray-400 mx-1" />
                    <input
                        type="text"
                        placeholder="Search by caregiver or client..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full px-2 py-1 outline-none"/>
                    </div>
                </div>
    
                {/* Content */}
                <div className="p-4 grid gap-4">
                    {!searchTerm ? (
                    <div className="flex flex-col items-center justify-center text-gray-500 mt-10 text-center">
                        <InfoIcon fontSize="large" className="text-gray-400 mb-2" />
                        <p className="text-sm">Visit information will appear here when you start searching.</p>
                    </div>
                    ) : filteredVisits.length > 0 ? (
                    filteredVisits.map(visit => (
                        <div key={visit.id} className="border border-gray-200 rounded-lg shadow p-4 bg-gray-50 hover:shadow-md transition-shadow space-y-3 text-sm text-gray-700">
        
                        {/* Top Line */}
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 font-semibold text-[#272727]">
                                <AssignmentIcon className="text-blue-500" />
                                <span>{visit.purpose}</span>
                            </div>
                            <span className={`text-xs px-2 text-nowrap py-1 rounded-full ${classColors[visit.caregiverClass]}`}>
                                {visit.caregiverClass}
                            </span>
                        </div>
        
                        <div className="flex items-center gap-2">
                            <CalendarTodayIcon className='text-blue-500' fontSize="small" />
                            <span>{visit.date}</span>
                        </div>
        
                        <div className="flex items-center gap-2">
                            <AccessTimeIcon className='text-blue-500' fontSize="small" />
                            <span>{visit.time}</span>
                        </div>
        
                        <div className="flex items-center gap-2">
                            <HomeIcon className='text-blue-500' fontSize="small" />
                            <span>{visit.location}</span>
                        </div>
        
                        <div className="flex items-center gap-2">
                            <PersonIcon className='text-blue-500' fontSize="small" />
                            <span>Caregiver: {visit.caregiverName}</span>
                        </div>
        
                        <div className="flex items-center gap-2">
                            <GroupIcon className='text-blue-500' fontSize="small" />
                            <span>Client: {visit.clientName}</span>
                        </div>
        
                        <div className="flex items-center gap-2">
                            <RepeatIcon className='text-blue-500' fontSize="small" />
                            <span>{visit.recurring ? 'Recurring Visit' : 'One-time Visit'}</span>
                        </div>
        
                        <div className="flex items-center gap-2">
                            {statusIcons[visit.status]}
                            <span>Status: {visit.status}</span>
                        </div>
        
                        <div className="pt-2 border-t border-gray-300">
                            <p><span className="font-medium">communication:</span> {visit.communication}</p>
                        </div>
        
                        </div>
                    ))
                    ) : (
                        <p className="text-center text-sm text-gray-500 mt-4">No visits found.</p>
                    )}
                </div>
            </div>
        </div>
    );
};


const dummyExpiringDocuments = [
    {
        id: 1,
        caregiverName: 'Emily Nurse',
        documentName: 'CPR Certification',
        expiryDate: '2025-07-01',
        status: 'upcoming',
        issuedBy: 'American Heart Association',
        documentType: 'Certification',
        communication: 'Needs renewal within 5 days',
    },
    {
        id: 2,
        caregiverName: 'Mark Caregiver',
        documentName: 'CNA License',
        expiryDate: '2025-05-30',
        status: 'expired',
        issuedBy: 'State Board of Nursing',
        documentType: 'License',
        communication: 'Expired last month, awaiting renewal submission',
    },
    {
        id: 3,
        caregiverName: 'Sophia Helper',
        documentName: 'Driver\'s License',
        expiryDate: '2025-06-29',
        status: 'upcoming',
        issuedBy: 'DMV Texas',
        documentType: 'ID',
        communication: 'Required for transportation tasks',
    },
    {
        id: 4,
        caregiverName: 'Lucas Aid',
        documentName: 'First Aid Certification',
        expiryDate: '2024-12-12',
        status: 'expired',
        issuedBy: 'HealthPro Academy',
        documentType: 'Certification',
        communication: 'Missing from caregiver record',
    }
];

export const ExpiringDocumentsModal = ({ showModal, setShowModal }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredDocs = dummyExpiringDocuments.filter(doc =>
        doc.caregiverName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.documentName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const statusIcon = (status) =>
        status === 'expired'
            ? <CancelIcon className="text-red-500" fontSize="small" />
            : <WarningAmberIcon className="text-yellow-500" fontSize="small" />;

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showModal ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all ease-linear duration-300 ${showModal ? 'w-full sm:w-1/2 md:w-1/3 lg:w-1/4' : 'w-0'}`}>
                {/* Header */}
                <div className='w-full shadow-lg border-l sticky top-0 right-0 border-l-gray-200 flex items-center justify-between p-2 bg-[#272727FF]'>
                    <div className='flex items-center gap-1'>
                    <ClearIcon className='text-white cursor-pointer p-1' onClick={() => setShowModal(false)} />
                    <h6 className='text-white text-sm font-bold'>Expiring Documents</h6>
                    </div>
                </div>
        
                {/* Search */}
                <div className="p-2 border-b border-gray-200 sticky shadow left-0 top-10 bg-inherit">
                    <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
                    <SearchIcon className="text-gray-400 mx-1" />
                    <input
                        type="text"
                        placeholder="Search caregiver or document..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full px-2 py-1 outline-none"/>
                    </div>
                </div>
        
                {/* Content */}
                <div className="p-4 grid gap-4">
                    {!searchTerm && filteredDocs.length === 0 ? (
                    <div className="flex flex-col items-center justify-center text-gray-500 mt-10 text-center">
                        <InfoIcon fontSize="large" className="text-gray-400 mb-2" />
                        <p className="text-sm">Expiring document records will appear here.</p>
                    </div>
                    ) : filteredDocs.length > 0 ? (
                        filteredDocs.map(doc => (
                            <div key={doc.id} className="border border-gray-200 rounded-lg shadow p-4 bg-gray-50 hover:shadow-md transition-shadow space-y-3 text-sm text-gray-700">
            
                            {/* Header */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 font-semibold text-[#272727]">
                                <AssignmentIcon className="text-blue-500" />
                                <span>{doc.documentName}</span>
                                </div>
                                {statusIcon(doc.status)}
                            </div>
            
                            <div className="flex items-center gap-2">
                                <PersonIcon className='text-blue-500' fontSize="small" />
                                <span>Caregiver: {doc.caregiverName}</span>
                            </div>
            
                            <div className="flex items-center gap-2">
                                <AssignmentIcon className='text-blue-500' fontSize="small" />
                                <span>Type: {doc.documentType}</span>
                            </div>
            
                            <div className="flex items-center gap-2">
                                <CalendarTodayIcon className='text-blue-500' fontSize="small" />
                                <span>Expires: {doc.expiryDate}</span>
                            </div>
            
                            <div className="flex items-center gap-2">
                                <AccessTimeIcon className='text-blue-500' fontSize="small" />
                                <span>Issued by: {doc.issuedBy}</span>
                            </div>
            
                            <div className="pt-2 border-t border-gray-300">
                                <p><span className="font-medium">communication:</span> {doc.communication}</p>
                            </div>
            
                            </div>
                        ))
                    ) : (
                        <p className="text-center text-sm text-gray-500 mt-4">No matching documents found.</p>
                    )}
                </div>
            </div>
        </div>
    );
};
/* 
const dummySystemUsers = [
    {
        id: 1,
        name: 'Alice Manager',
        email: 'alice.manager@carehub.com',
        phone: '+1 555 123 4567',
        role: 'Administrator',
        status: 'active',
        department: 'Operations',
        joinedDate: '2022-03-15',
    },
    {
        id: 2,
        name: 'Bob Support',
        email: 'bob.support@carehub.com',
        phone: '+1 555 987 6543',
        role: 'Support Staff',
        status: 'inactive',
        department: 'Support',
        joinedDate: '2021-08-12',
    },
    {
        id: 3,
        name: 'Chloe Admin',
        email: 'chloe.admin@carehub.com',
        phone: '+1 555 321 0000',
        role: 'Admin Assistant',
        status: 'active',
        department: 'HR',
        joinedDate: '2023-05-01',
    },
    {
        id: 4,
        name: 'David Tech',
        email: 'david.tech@carehub.com',
        phone: '+1 555 654 7890',
        role: 'IT Support',
        status: 'active',
        department: 'Technology',
        joinedDate: '2020-11-22',
    }
]; */

export const SystemUsersModal = ({ showModal, setShowModal }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const { loading, allClients, allCaregivers } = useContext(ItemsContext);

    const [dummySystemUsers, setDummyUsers] = useState([]);

    useEffect(() => {
        if (allCaregivers && allClients) {
            const caregiverData = allCaregivers.map(cg => ({
                id: cg.caregiverId,
                type: "Caregiver",
                name: cg.name,
                email: cg.email,
                phone: cg.phone,
                gender: cg.gender,
                country: cg.countryName,
                city: cg.city,
                state: cg.state,
                status: cg.isActive ? "active" : "inactive",
                specialization: cg.visits?.[0]?.service || "N/A",
                joinedDate: cg.dateOfBirth,
            }));

            const clientData = allClients.map(cl => ({
                id: cl.clientId,
                type: "Client",
                name: cl.name,
                email: cl.email,
                phone: cl.phone,
                gender: cl.gender,
                country: cl.countryName,
                city: cl.city,
                state: cl.state,
                status: cl.isActive ? "active" : "inactive",
                insuranceProvider: cl.insuranceProvider,
                joinedDate: cl.dateOfBirth,
            }));

            setDummyUsers([...caregiverData, ...clientData]);
        }
    }, [allCaregivers, allClients]);

    const filteredUsers = dummySystemUsers.filter(user =>
        (user.name?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
        (user.email?.toLowerCase() || "").includes(searchTerm.toLowerCase())
    );


    const statusBadge = (status) =>
        status === 'active' ? (
            <span className="flex items-center gap-1 text-green-600 text-xs bg-green-100 px-2 py-0.5 rounded-full">
            <CheckCircleIcon fontSize="inherit" /> Active
            </span>
        ) : (
            <span className="flex items-center gap-1 text-red-500 text-xs bg-red-100 px-2 py-0.5 rounded-full">
            <CancelIcon fontSize="inherit" /> Inactive
            </span>
        );

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showModal ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all ease-linear duration-300 ${showModal ? 'w-full sm:w-1/2 md:w-1/3 lg:w-1/4' : 'w-0'}`}>
    
                {/* Header */}
                <div className='w-full shadow-lg border-l sticky top-0 right-0 border-l-gray-200 flex items-center justify-between p-2 bg-[#272727FF]'>
                    <div className='flex items-center gap-1'>
                    <ClearIcon className='text-white cursor-pointer p-1' onClick={() => setShowModal(false)} />
                    <h6 className='text-white text-sm font-bold'>System Users</h6>
                    </div>
                </div>
    
                {/* Search */}
                <div className="p-2 border-b border-gray-200 sticky shadow left-0 top-10 bg-inherit">
                    <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
                    <SearchIcon className="text-gray-400 mx-1" />
                    <input
                        type="text"
                        placeholder="Search users..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full px-2 py-1 outline-none"/>
                    </div>
                </div>
    
                {/* User List */}
                <div className="p-4 grid gap-4">
                    {!searchTerm && filteredUsers.length === 0 ? (
                    <div className="flex flex-col items-center justify-center text-gray-500 mt-10 text-center">
                        <InfoIcon fontSize="large" className="text-gray-400 mb-2" />
                        <p className="text-sm">System user records will appear here.</p>
                    </div>
                    ) : filteredUsers.length > 0 ? (
                        filteredUsers.map(user => (
                            <div key={user.id} className="border border-gray-200 rounded-lg shadow p-4 bg-gray-50 hover:shadow-md transition-shadow space-y-3 text-sm text-gray-700">
            
                                {/* Header */}
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2 font-semibold text-[#272727]">
                                        <AccountCircleIcon className="text-blue-500" />
                                        <span>{user.name}</span>
                                    </div>
                                    {statusBadge(user.status)}
                                </div>
                
                                <div className="flex items-center gap-2">
                                    <EmailIcon className='text-blue-500' fontSize="small" />
                                    <span>{user.email}</span>
                                </div>
                
                                <div className="flex items-center gap-2">
                                    <PhoneIcon className='text-blue-500' fontSize="small" />
                                    <span>{user.phone}</span>
                                </div>
                
                                <div className="flex items-center gap-2">
                                    <WorkIcon className='text-blue-500' fontSize="small" />
                                    <span>Role: {user.role}</span>
                                </div>
                
                                <div className="flex items-center gap-2">
                                    <GroupIcon className='text-blue-500' fontSize="small" />
                                    <span>Department: {user.department}</span>
                                </div>
                
                                <div className="flex items-center gap-2">
                                    <CalendarTodayIcon className='text-blue-500' fontSize="small" />
                                    <span>Joined: {user.joinedDate}</span>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-center text-sm text-gray-500 mt-4">No matching users found.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

const dummyCosigners = [
    {
        id: 1,
        name: 'Sarah Cooper',
        email: 'sarah.cooper@example.com',
        phone: '+1 555 111 2222',
        address: '45 Promise Lane, Trustville, NY',
        relationship: 'Daughter',
        verified: true,
        dob: '1975-04-22',
        idType: 'Driver License',
        idNumber: 'D123456789',
    },
    {
        id: 2,
        name: 'Thomas Wright',
        email: 'thomas.wright@example.com',
        phone: '+1 555 333 4444',
        address: '90 Guardian St, Caretown, CA',
        relationship: 'Nephew',
        verified: false,
        dob: '1982-09-18',
        idType: 'Passport',
        idNumber: 'P987654321',
    },
    {
        id: 3,
        name: 'Emily Patel',
        email: 'emily.patel@example.com',
        phone: '+1 555 777 8888',
        address: '21 Support Blvd, Watchfield, TX',
        relationship: 'Sister',
        verified: true,
        dob: '1968-11-02',
        idType: 'State ID',
        idNumber: 'TX-44556677',
    }
];

export const CosignersModal = ({ showModal, setShowModal }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredCosigners = dummyCosigners.filter(
        c =>
            c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            c.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showModal ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all ease-linear duration-300 ${showModal ? 'w-full sm:w-1/2 md:w-1/3 lg:w-1/4' : 'w-0'}`}>
    
                {/* Header */}
                <div className='w-full shadow-lg border-l sticky top-0 right-0 border-l-gray-200 flex items-center justify-between p-2 bg-[#272727FF]'>
                    <div className='flex items-center gap-1'>
                    <ClearIcon className='text-white cursor-pointer p-1' onClick={() => setShowModal(false)} />
                    <h6 className='text-white text-sm font-bold'>Cosigners</h6>
                    </div>
                </div>
    
                {/* Search */}
                <div className="p-2 border-b border-gray-200 sticky shadow left-0 top-10 bg-inherit">
                    <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
                        <SearchIcon className="text-gray-400 mx-1" />
                        <input
                            type="text"
                            placeholder="Search cosigners..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full px-2 py-1 outline-none"/>
                    </div>
                </div>
        
                {/* Cosigners Content */}
                <div className="p-4 grid gap-4">
                    {!searchTerm && filteredCosigners.length === 0 ? (
                    <div className="flex flex-col items-center justify-center text-gray-500 mt-10 text-center">
                        <InfoIcon fontSize="large" className="text-gray-400 mb-2" />
                        <p className="text-sm">Cosigner data will appear here.</p>
                    </div>
                    ) : filteredCosigners.length > 0 ? (
                    filteredCosigners.map(c => (
                        <div key={c.id} className="border border-gray-200 rounded-lg shadow p-4 bg-gray-50 hover:shadow-md transition-shadow space-y-3 text-sm text-gray-700">
        
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 font-semibold text-[#272727]">
                                    <PersonIcon className='text-blue-500' />
                                    <span>{c.name}</span>
                                    {c.verified ? <CheckCircleIcon className='text-green-600' fontSize="small" /> : <CancelIcon className='text-red-500' fontSize="small" />}
                                </div>
                                <span className="text-xs text-gray-500">{c.relationship}</span>
                            </div>
            
                            <div className="flex items-center gap-2">
                                <EmailIcon className='text-blue-500' fontSize="small" />
                                <span>{c.email}</span>
                            </div>
            
                            <div className="flex items-center gap-2">
                                <PhoneIcon className='text-blue-500' fontSize="small" />
                                <span>{c.phone}</span>
                            </div>
            
                            <div className="flex items-center gap-2">
                                <LocationOnIcon className='text-blue-500' fontSize="small" />
                                <span>{c.address}</span>
                            </div>
            
                            <div className="flex items-center gap-2">
                                <CalendarTodayIcon className='text-blue-500' fontSize="small" />
                                <span>DOB: {c.dob}</span>
                            </div>
            
                            <div className="flex items-center gap-2">
                                <BadgeIcon className='text-blue-500' fontSize="small" />
                                <span>{c.idType}: {c.idNumber}</span>
                            </div>
                        </div>
                    ))
                    ) : (
                    <p className="text-center text-sm text-gray-500 mt-4">No cosigners found.</p>
                    )}
                </div>
            </div>
        </div>
    );
};


const dummyPhysicians = [
    {
        id: 1,
        name: 'Dr. Maria Thompson',
        email: 'maria.thompson@healthpro.com',
        phone: '+1 555 123 4567',
        address: '100 Medical Plaza, Suite 5A, MedCity, CA',
        verified: true,
        specialty: 'Geriatrics',
        licenseNumber: 'CA-MD-003456',
        licenseExpiry: '2026-05-12',
        organization: 'HealthPro Clinic',
        yearsOfExperience: 12,
    },
    {
        id: 2,
        name: 'Dr. James Carter',
        email: 'james.carter@docnow.org',
        phone: '+1 555 987 6543',
        address: '212 Clinic Rd, WellnessTown, TX',
        verified: false,
        specialty: 'Internal Medicine',
        licenseNumber: 'TX-INT-445566',
        licenseExpiry: '2025-01-08',
        organization: 'Wellness Now',
        yearsOfExperience: 8,
    },
    {
        id: 3,
        name: 'Dr. Aisha Rahman',
        email: 'aisha.rahman@unitycare.org',
        phone: '+1 555 888 9999',
        address: '78 Health Loop, Careville, NY',
        verified: true,
        specialty: 'Palliative Care',
        licenseNumber: 'NY-PAL-112233',
        licenseExpiry: '2027-10-20',
        organization: 'UnityCare Network',
        yearsOfExperience: 15,
    }
];

export const PhysicianModal = ({ showModal, setShowModal }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredPhysicians = dummyPhysicians.filter(
        p =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.specialty.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showModal ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all ease-linear duration-300 ${showModal ? 'w-full sm:w-1/2 md:w-1/3 lg:w-1/4' : 'w-0'}`}>
        
                {/* Header */}
                <div className='w-full shadow-lg border-l sticky top-0 right-0 border-l-gray-200 flex items-center justify-between p-2 bg-[#272727FF]'>
                    <div className='flex items-center gap-1'>
                    <ClearIcon className='text-white cursor-pointer p-1' onClick={() => setShowModal(false)} />
                    <h6 className='text-white text-sm font-bold'>Physicians</h6>
                    </div>
                </div>
    
                {/* Search Bar */}
                <div className="p-2 border-b border-gray-200 sticky shadow left-0 top-10 bg-inherit">
                    <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
                        <SearchIcon className="text-gray-400 mx-1" />
                        <input
                            type="text"
                            placeholder="Search physicians..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full px-2 py-1 outline-none"/>
                    </div>
                </div>
    
                {/* Physician Content */}
                <div className="p-4 grid gap-4">
                    {!searchTerm && filteredPhysicians.length === 0 ? (
                    <div className="flex flex-col items-center justify-center text-gray-500 mt-10 text-center">
                        <InfoIcon fontSize="large" className="text-gray-400 mb-2" />
                        <p className="text-sm">Physician records will appear here.</p>
                    </div>
                    ) : filteredPhysicians.length > 0 ? (
                    filteredPhysicians.map(p => (
                        <div key={p.id} className="border border-gray-200 rounded-lg shadow p-4 bg-gray-50 hover:shadow-md transition-shadow space-y-3 text-sm text-gray-700">
        
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 font-semibold text-[#272727]">
                                <PersonIcon className='text-blue-500' />
                                <span>{p.name}</span>
                                {p.verified ? <CheckCircleIcon className='text-green-600' fontSize="small" /> : <CancelIcon className='text-red-500' fontSize="small" />}
                                </div>
                                <span className="text-xs text-gray-500">{p.specialty}</span>
                            </div>
        
                            <div className="flex items-center gap-2">
                                <EmailIcon className='text-blue-500' fontSize="small" />
                                <span>{p.email}</span>
                            </div>
            
                            <div className="flex items-center gap-2">
                                <PhoneIcon className='text-blue-500' fontSize="small" />
                                <span>{p.phone}</span>
                            </div>
            
                            <div className="flex items-center gap-2">
                                <LocationOnIcon className='text-blue-500' fontSize="small" />
                                <span>{p.address}</span>
                            </div>
            
                            <div className="flex items-center gap-2">
                                <LocalHospitalIcon className='text-blue-500' fontSize="small" />
                                <span>{p.organization}</span>
                            </div>
            
                            <div className="flex items-center gap-2">
                                <BadgeIcon className='text-blue-500' fontSize="small" />
                                <span>License: {p.licenseNumber}</span>
                            </div>
            
                            <div className="flex items-center gap-2">
                                <CalendarTodayIcon className='text-blue-500' fontSize="small" />
                                <span>Expires: {p.licenseExpiry}</span>
                            </div>
            
                            <div className="flex items-center gap-2">
                                <AssignmentIndIcon className='text-blue-500' fontSize="small" />
                                <span>Experience: {p.yearsOfExperience} yrs</span>
                            </div>
        
                        </div>
                    ))
                    ) : (
                    <p className="text-center text-sm text-gray-500 mt-4">No physicians found.</p>
                    )}
                </div>
            </div>
        </div>
    );
};


const dummyPayers = [
    {
        id: 1,
        name: 'BlueCross Health',
        contactEmail: 'support@bluecross.com',
        phone: '+1 800 123 4567',
        address: '123 Blue Street, Boston, MA',
        policyNumber: 'BC-99887766',
        startDate: '2021-04-01',
        endDate: '2025-03-31',
        verified: true,
        assignedClients: ['John Doe', 'Emma Lee'],
    },
    {
        id: 2,
        name: 'WellCare Insurance',
        contactEmail: 'info@wellcare.org',
        phone: '+1 800 555 7890',
        address: '44 Health Ave, Caretown, TX',
        policyNumber: 'WC-55443322',
        startDate: '2023-01-01',
        endDate: '2024-12-31',
        verified: false,
        assignedClients: [],
    },
    {
        id: 3,
        name: 'United Shield',
        contactEmail: 'clientcare@unitedshield.com',
        phone: '+1 888 321 9000',
        address: '789 Secure Blvd, Shield City, CA',
        policyNumber: 'US-11223344',
        startDate: '2022-06-01',
        endDate: '2026-05-31',
        verified: true,
        assignedClients: ['Alice Johnson'],
    },
];

export const PayerModal = ({ showModal, setShowModal }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredPayers = dummyPayers.filter(
        p =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.policyNumber.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showModal ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all ease-linear duration-300 ${showModal ? 'w-full sm:w-1/2 md:w-1/3 lg:w-1/4' : 'w-0'}`}>
    
                {/* Header */}
                <div className='w-full shadow-lg border-l sticky top-0 right-0 border-l-gray-200 flex items-center justify-between p-2 bg-[#272727FF]'>
                    <div className='flex items-center gap-1'>
                    <ClearIcon className='text-white cursor-pointer p-1' onClick={() => setShowModal(false)} />
                    <h6 className='text-white text-sm font-bold'>Insurance / Payers</h6>
                    </div>
                </div>
        
                {/* Search Bar */}
                <div className="p-2 border-b border-gray-200 sticky shadow left-0 top-10 bg-inherit">
                    <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
                        <SearchIcon className="text-gray-400 mx-1" />
                        <input
                            type="text"
                            placeholder="Search by name or policy number..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full px-2 py-1 outline-none"/>
                    </div>
                </div>
    
                {/* Payer Content */}
                <div className="p-4 grid gap-4">
                    {!searchTerm && filteredPayers.length === 0 ? (
                    <div className="flex flex-col items-center justify-center text-gray-500 mt-10 text-center">
                        <InfoIcon fontSize="large" className="text-gray-400 mb-2" />
                        <p className="text-sm">Insurance providers will appear here.</p>
                    </div>
                    ) : filteredPayers.length > 0 ? (
                    filteredPayers.map(p => (
                        <div key={p.id} className="border border-gray-200 rounded-lg shadow p-4 bg-gray-50 hover:shadow-md transition-shadow space-y-3 text-sm text-gray-700">
        
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 font-semibold text-[#272727]">
                                    <BusinessIcon className='text-blue-500' />
                                    <span>{p.name}</span>
                                    {p.verified ? <CheckCircleIcon className='text-green-600' fontSize="small" /> : <CancelIcon className='text-red-500' fontSize="small" />}
                                </div>
                            </div>
        
                            <div className="flex items-center gap-2">
                                <EmailIcon className='text-blue-500' fontSize="small" />
                                <span>{p.contactEmail}</span>
                            </div>
            
                            <div className="flex items-center gap-2">
                                <PhoneIcon className='text-blue-500' fontSize="small" />
                                <span>{p.phone}</span>
                            </div>
            
                            <div className="flex items-center gap-2">
                                <LocationOnIcon className='text-blue-500' fontSize="small" />
                                <span>{p.address}</span>
                            </div>
            
                            <div className="flex items-center gap-2">
                                <BadgeIcon className='text-blue-500' fontSize="small" />
                                <span>Policy #: {p.policyNumber}</span>
                            </div>
            
                            <div className="flex items-center gap-2">
                                <CalendarTodayIcon className='text-blue-500' fontSize="small" />
                                <span>Start: {p.startDate}</span>
                            </div>
            
                            <div className="flex items-center gap-2">
                                <CalendarTodayIcon className='text-blue-500' fontSize="small" />
                                <span>End: {p.endDate}</span>
                            </div>
            
                            <div className="pt-2 border-t border-gray-300">
                                <div className="flex items-center gap-2 font-medium mb-1">
                                <AssignmentIcon className='text-blue-500' fontSize="small" />
                                <span>Assigned Clients:</span>
                                </div>
                                {p.assignedClients.length > 0 ? (
                                <ul className="ml-6 list-disc">
                                    {p.assignedClients.map((client, i) => <li key={i}>{client}</li>)}
                                </ul>
                                ) : (
                                <p className="ml-6 text-gray-500 italic">No clients assigned</p>
                                )}
                            </div>
                        </div>
                    ))
                    ) : (
                    <p className="text-center text-sm text-gray-500 mt-4">No payers found.</p>
                    )}
                </div>
            </div>
        </div>
    );
};


const dummyCaseManagers = [
    {
        id: 1,
        name: 'Jessica Taylor',
        email: 'jessica.taylor@healthcare.org',
        phone: '+1 888 456 7890',
        address: '123 Wellness Way, Harmony City, NY',
        department: 'Geriatric',
        status: 'Active',
        caseload: 24,
        assignedClients: ['Alice Johnson', 'John Doe', 'Michael Smith'],
    },
    {
        id: 2,
        name: 'David Chen',
        email: 'david.chen@caregroup.com',
        phone: '+1 888 987 6543',
        address: '456 Health Blvd, Metroville, CA',
        department: 'Mental Health',
        status: 'Inactive',
        caseload: 0,
        assignedClients: [],
    },
    {
        id: 3,
        name: 'Amira Hassan',
        email: 'amira.hassan@supportnet.org',
        phone: '+1 888 222 3333',
        address: '789 Care Cir, Phoenix, AZ',
        department: 'Pediatrics',
        status: 'Active',
        caseload: 18,
        assignedClients: ['Emma Lee', 'Sophie Grant'],
    }
];

export const CaseManagerModal = ({ showModal, setShowModal }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredManagers = dummyCaseManagers.filter(
        cm =>
            cm.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            cm.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showModal ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all ease-linear duration-300 ${showModal ? 'w-full sm:w-1/2 md:w-1/3 lg:w-1/4' : 'w-0'}`}>
        
                {/* Header */}
                <div className='w-full shadow-lg border-l sticky top-0 right-0 border-l-gray-200 flex items-center justify-between p-2 bg-[#272727FF]'>
                    <div className='flex items-center gap-1'>
                    <ClearIcon className='text-white cursor-pointer p-1' onClick={() => setShowModal(false)} />
                    <h6 className='text-white text-sm font-bold'>Case Managers</h6>
                    </div>
                </div>
    
                {/* Search */}
                <div className="p-2 border-b border-gray-200 sticky shadow left-0 top-10 bg-inherit">
                    <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
                        <SearchIcon className="text-gray-400 mx-1" />
                        <input
                            type="text"
                            placeholder="Search case managers..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full px-2 py-1 outline-none"/>
                    </div>
                </div>
    
                {/* Content */}
                <div className="p-4 grid gap-4">
                    {!searchTerm && filteredManagers.length === 0 ? (
                    <div className="flex flex-col items-center justify-center text-gray-500 mt-10 text-center">
                        <InfoIcon fontSize="large" className="text-gray-400 mb-2" />
                        <p className="text-sm">Case manager information will appear here.</p>
                    </div>
                    ) : filteredManagers.length > 0 ? (
                        filteredManagers.map(cm => (
                            <div key={cm.id} className="border border-gray-200 rounded-lg shadow p-4 bg-gray-50 hover:shadow-md transition-shadow space-y-3 text-sm text-gray-700">
            
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2 font-semibold text-[#272727]">
                                        <PersonIcon className='text-blue-500' />
                                        <span>{cm.name}</span>
                                        {cm.status === 'Active' ? (
                                            <CheckCircleIcon className='text-green-600' fontSize="small" />
                                        ) : (
                                            <CancelIcon className='text-red-500' fontSize="small" />
                                        )}
                                    </div>
                                    <span className="text-xs px-2 py-1 bg-gray-200 rounded-full">{cm.department}</span>
                                </div>
            
                                <div className="flex items-center gap-2">
                                    <EmailIcon className='text-blue-500' fontSize="small" />
                                    <span>{cm.email}</span>
                                </div>
                
                                <div className="flex items-center gap-2">
                                    <PhoneIcon className='text-blue-500' fontSize="small" />
                                    <span>{cm.phone}</span>
                                </div>
                
                                <div className="flex items-center gap-2">
                                    <LocationOnIcon className='text-blue-500' fontSize="small" />
                                    <span>{cm.address}</span>
                                </div>
                
                                <div className="flex items-center gap-2">
                                    <AssignmentIcon className='text-blue-500' fontSize="small" />
                                    <span>Caseload: {cm.caseload}</span>
                                </div>
                
                                <div className="pt-2 border-t border-gray-300">
                                    <div className="flex items-center gap-2 font-medium mb-1">
                                    <GroupIcon className='text-blue-500' fontSize="small" />
                                    <span>Assigned Clients:</span>
                                    </div>
                                    {cm.assignedClients.length > 0 ? (
                                    <ul className="ml-6 list-disc">
                                        {cm.assignedClients.map((client, i) => <li key={i}>{client}</li>)}
                                    </ul>
                                    ) : (
                                    <p className="ml-6 text-gray-500 italic">No clients assigned</p>
                                    )}
                                </div>
                            </div>
                        ))
                    ) : (
                    <p className="text-center text-sm text-gray-500 mt-4">No case managers found.</p>
                    )}
                </div>
            </div>
        </div>
    );
};


const caregivers = [
    { name: 'Emily Nurse', duration: 45, mileage: 12 },
    { name: 'Sophia Helper', duration: 50, mileage: 14 },
    { name: 'Daniel Care', duration: 42, mileage: 11 },
    { name: 'Rachel Support', duration: 55, mileage: 13 },
    { name: 'Tom Health', duration: 60, mileage: 10 },
    { name: 'Mark Caregiver', duration: 25, mileage: 10 },
    { name: 'Laura Nurse', duration: 38, mileage: 9 },
    { name: 'Jake Assist', duration: 32, mileage: 7 },
    { name: 'Olivia Aid', duration: 39, mileage: 8 },
    { name: 'Ethan Supporter', duration: 30, mileage: 5 }
];

export const OpenVisitsModal = ({ showModal, setShowModal }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [expandedVisitId, setExpandedVisitId] = useState(null);
    const [scheduleFormData, setScheduleFormData] = useState({});

    const durationThreshold = 40;
    const mileageThreshold = 6;

    const { initialVisits, allClients, allCaregivers } = useContext(ItemsContext);
    const [unassigned, setUnassigned] = useState([]);

    useEffect(() => {
        if (!initialVisits || initialVisits.length === 0) return;

        // helper: convert "1:00 PM" -> "13:00"
        const to24Hour = (timeStr) => {
            if (!timeStr) return "N/A";

            const [time, modifier] = timeStr.trim().split(" ");
            let [hours, minutes] = time.split(":").map(Number);

            if (modifier.toUpperCase() === "PM" && hours !== 12) {
                hours += 12;
            }
            if (modifier.toUpperCase() === "AM" && hours === 12) {
                hours = 0;
            }

            return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}`;
        };

        const mapped = initialVisits
            .filter(v => v.type === "Unassigned")
            .map((visit, index) => {
                const client = allClients?.find(c => c.clientId === visit.clientId);

                // split API time "1:00 PM – 4:58 PM"
                let startTime = "N/A";
                let endTime = "N/A";
                if (visit.time) {
                    const [startStr, endStr] = visit.time.split("–").map(str => str.trim());
                    startTime = to24Hour(startStr);
                    endTime = to24Hour(endStr);
                }

                return {
                    id: visit.visitId ?? index + 1,
                    clientName: client
                        ? `${client.firstName ?? "N/A"} ${client.lastName ?? "N/A"}`
                        : (visit.client ?? "N/A"),
                    dob: client?.dateOfBirth ?? "N/A",
                    gender: client?.gender ?? "N/A",
                    address: client
                        ? `${client.street ?? "N/A"}, ${client.city ?? ""}, ${client.state ?? ""}`.trim()
                        : "N/A",
                    phone: client?.phone ?? "N/A",
                    email: client?.email ?? "N/A",
                    medicalConditions: client?.medicalConditions ?? [],
                    carePlanSummary: visit.carePlan ?? client?.carePlan ?? "N/A",
                    serviceType: visit.service ?? "N/A",
                    preferredGender: client?.preferredGender ?? "N/A",
                    priority: client?.priority ?? "Normal",
                    recurring: true, // 🔹 default assumption
                    visitWindow: visit.time ?? "N/A",
                    communication: visit.reasonForModification ?? "N/A",
                    date: visit.date,
                    startTime,
                    endTime,
                };
            });

        setUnassigned(mapped);
    }, [initialVisits, allClients]);

    const filteredVisits = unassigned.filter(visit =>
        visit.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        visit.serviceType.toLowerCase().includes(searchTerm.toLowerCase()) ||
        visit.address.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const toggleVisit = (id) => {
        setExpandedVisitId(expandedVisitId === id ? null : id);
    };

    const handleChange = (id, field, value) => {
        setScheduleFormData(prev => ({
            ...prev,
            [id]: { ...prev[id], [field]: value }
        }));
    };

    const handleSuggest = (visitId) => {
        const eligibleCaregivers = caregivers.filter(
            c => c.duration >= durationThreshold && c.mileage >= mileageThreshold
        );

        if (eligibleCaregivers.length > 0) {
            const randomIndex = Math.floor(Math.random() * eligibleCaregivers.length);
            const suggested = eligibleCaregivers[randomIndex];
            handleChange(visitId, 'caregiver', suggested.name);
        }
    };

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showModal ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all ease-linear duration-300 ${showModal ? 'w-full sm:w-1/2 md:w-1/3 lg:w-1/4' : 'w-0'}`}>
                
                {/* Header */}
                <div className='w-full shadow-lg border-l sticky top-0 right-0 border-l-gray-200 flex items-center justify-between p-2 bg-[#272727FF]'>
                    <div className='flex items-center gap-1'>
                        <ClearIcon className='text-white cursor-pointer p-1' onClick={() => setShowModal(false)} />
                        <h6 className='text-white text-sm font-bold'>Open Visits</h6>
                    </div>
                </div>

                {/* Search Bar */}
                <div className="p-2 border-b border-gray-200 sticky shadow left-0 top-10 bg-inherit">
                    <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
                        <SearchIcon className="text-gray-400 mx-1" />
                        <input
                            type="text"
                            placeholder="Search by client, service or address..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full px-2 py-1 outline-none text-sm"/>
                    </div>
                </div>

                {/* Visit Cards */}
                <div className="p-4 grid gap-4">
                    {filteredVisits.length === 0 ? (
                        <div className="flex flex-col items-center justify-center text-gray-500 mt-10 text-center">
                            <InfoIcon fontSize="large" className="text-gray-400 mb-2" />
                            <p className="text-sm">Open visits will appear here.</p>
                        </div>
                    ) : filteredVisits.map(visit => {
                        const formData = scheduleFormData[visit.id] || {};
                        return (
                            <div key={visit.id} className="border border-gray-200 rounded-lg shadow p-4 bg-gray-50 hover:shadow-md transition-shadow space-y-2 text-sm text-gray-700">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2 font-semibold text-[#272727]">
                                        <PersonIcon className='text-blue-500' />
                                        {visit.clientName}
                                    </div>
                                    <button
                                        onClick={() => toggleVisit(visit.id)}
                                        className="flex items-center text-blue-600 text-xs px-2 py-1 border border-blue-600 rounded hover:bg-blue-50">
                                        {expandedVisitId === visit.id ? 'Cancel' : 'Schedule'}
                                        {expandedVisitId === visit.id
                                            ? <ExpandLessIcon fontSize="small" />
                                            : <ExpandMoreIcon fontSize="small" />}
                                    </button>
                                </div>

                                <div className="flex items-center gap-2">
                                    <HomeIcon className="text-blue-500" fontSize="small" />
                                    <span>{visit.address}</span>
                                </div>

                                <div className="flex items-center gap-2">
                                    <AssignmentIndIcon className="text-blue-500" fontSize="small" />
                                    <span>{visit.serviceType}</span>
                                </div>

                                <div className="flex items-center gap-2">
                                    <PriorityHighIcon className="text-blue-500" fontSize="small" />
                                    <span>Priority: {visit.priority}</span>
                                </div>

                                <div className="flex items-center gap-2">
                                    <RepeatIcon className="text-blue-500" fontSize="small" />
                                    <span>Recurring: {visit.recurring ? 'Yes' : 'No'}</span>
                                </div>

                                <div className="flex items-center gap-2">
                                    <AccessTimeIcon className="text-blue-500" fontSize="small" />
                                    <span>Window: {visit.visitWindow}</span>
                                </div>

                                {expandedVisitId === visit.id && (
                                    <div className="border-t border-gray-300 pt-3 space-y-2">
                                        <div className="font-medium text-gray-800">Schedule Visit</div>

                                        {/* Caregiver Dropdown */}
                                        <div>
                                            <label className="text-xs font-semibold flex items-center justify-between">
                                                <span>Caregiver</span>
                                                <button
                                                    onClick={() => handleSuggest(visit.id)}
                                                    className="text-blue-600 text-xs underline hover:text-blue-800">
                                                    Suggest
                                                </button>
                                            </label>
                                            <select
                                                value={formData.caregiver || ''}
                                                onChange={e => handleChange(visit.id, 'caregiver', e.target.value)}
                                                className="mt-1 w-full border border-gray-300 outline-blue-500 rounded px-2 py-1 text-xs">
                                                <option value="">— Select —</option>
                                                {allCaregivers.map(c => (
                                                    <option key={c.caregiverId} value={c.name}>
                                                        {`${c?.name} (Dur: ${c?.user?.travelTimeInMinutes || '0'}min, Mi: ${c?.visits?.usedMileage || '0'}mi)`}
                                                    </option>
                                                ))}
                                            </select>

                                            {formData.caregiver && (
                                                <div className="mt-1 flex justify-between items-center border border-gray-200 rounded px-2 py-1 bg-white shadow-sm">
                                                    <div className="text-xs font-medium text-gray-700">
                                                        {formData.caregiver}
                                                    </div>
                                                    <div className="flex gap-2 text-gray-500">
                                                        <Tooltip title="Call Caregiver">
                                                            <IconButton size="small" className="text-blue-500 hover:text-blue-700">
                                                                <PhoneIcon fontSize="small" />
                                                            </IconButton>
                                                        </Tooltip>
                                                        <Tooltip title="Message Caregiver">
                                                            <IconButton size="small" className="text-green-500 hover:text-green-700">
                                                                <MessageIcon fontSize="small" />
                                                            </IconButton>
                                                        </Tooltip>
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        {/* Date & Time */}
                                        <div>
                                            <label className="text-xs font-semibold">Date</label>
                                            <input
                                                type="date"
                                                readOnly
                                                value={visit.date || ''}
                                                onChange={e => handleChange(visit.id, 'date', e.target.value)}
                                                className="mt-1 border-gray-300 outline-none cursor-not-allowed w-full border rounded px-2 py-1 text-xs"
                                            />
                                        </div>

                                        <div className="flex gap-2">
                                            <div className="w-1/2">
                                                <label className="text-xs font-semibold">From</label>
                                                <input
                                                    readOnly
                                                    type="time"
                                                    value={visit.startTime || ''}
                                                    onChange={e => handleChange(visit.id, 'timeFrom', e.target.value)}
                                                    className="mt-1 border-gray-300 outline-none cursor-not-allowed w-full border rounded px-2 py-1 text-xs"
                                                />
                                            </div>
                                            <div className="w-1/2">
                                                <label className="text-xs font-semibold">To</label>
                                                <input
                                                    readOnly
                                                    type="time"
                                                    value={visit.endTime || ''}
                                                    onChange={e => handleChange(visit.id, 'timeTo', e.target.value)}
                                                    className="mt-1 border-gray-300 outline-none cursor-not-allowed w-full border rounded px-2 py-1 text-xs"
                                                />
                                            </div>
                                        </div>

                                        {/* Instructions */}
                                        <div>
                                            <label className="text-xs font-semibold">Instructions</label>
                                            <textarea
                                                value={formData.instructions || ''}
                                                onChange={e => handleChange(visit.id, 'instructions', e.target.value)}
                                                className="mt-1 w-full border border-gray-300 outline-blue-500 rounded px-2 py-1 text-xs"
                                                rows={2}
                                            />
                                        </div>

                                        {/* Action Buttons */}
                                        <div className="space-y-2 mt-4">
                                        <button
                                                onClick={() => alert(`Sent visit info to ${formData.caregiver}`)}
                                                className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition disabled:opacity-50 text-sm font-medium flex flex-row gap-2 justify-center">
                                                <SendIcon />
                                                Send to Caregiver
                                            </button>
                                            <button
                                                disabled={!formData.caregiver || !formData.date || !formData.timeFrom || !formData.timeTo}
                                                onClick={() =>
                                                    alert(`Scheduled ${visit.clientName} on ${formData.date} from ${formData.timeFrom} to ${formData.timeTo}`)
                                                }
                                                className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition disabled:opacity-50 text-sm font-medium">
                                                Confirm Schedule
                                            </button>

                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};
export const SingleJobApplicationModal = ({ showModal, setShowModal, dummyApplicant={} }) => {
    const [expanded, setExpanded] = useState(false);
    const [action, setAction] = useState({ decision: '', remarks: '' });

    const toggle = () => setExpanded(!expanded);
    const handleChange = (field, value) => {
        setAction(prev => ({ ...prev, [field]: value }));
    };

    const handleConfirm = () => {
        alert(`${action.decision === 'approved' ? 'Approved' : 'Rejected'} ${dummyApplicant.name}.\nRemarks: ${action.remarks}`);
        setExpanded(false);
        setAction({ decision: '', remarks: '' });
        setShowModal(false);
    };

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showModal ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all ease-linear duration-300 ${showModal ? 'w-full sm:w-1/2 md:w-1/3 lg:w-1/4' : 'w-0'}`}>
    
                {/* Header */}
                <div className='w-full shadow-lg border-l sticky top-0 right-0 border-l-gray-200 flex items-center justify-between p-2 bg-[#272727FF]'>
                    <div className='flex items-center gap-1'>
                    <ClearIcon className='text-white cursor-pointer p-1' onClick={() => setShowModal(false)} />
                    <h6 className='text-white text-sm font-bold'>Job Application</h6>
                    </div>
                </div>
    
                {/* Applicant Details */}
                <div className="p-4 space-y-3 text-sm text-gray-700">
                    <div className="border border-gray-200 rounded-lg shadow p-4 bg-gray-50 hover:shadow-md transition-shadow space-y-2">
        
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 font-semibold text-[#272727]">
                            <PersonIcon className='text-blue-500' />
                            {dummyApplicant.name}
                        </div>
                        {dummyApplicant.status === 'Not Verified' && <button
                            onClick={toggle}
                            className="flex items-center text-blue-600 text-xs px-2 py-1 border border-blue-600 rounded hover:bg-blue-50">
                            {expanded ? 'Cancel' : 'Review'}
                            {expanded ? <ExpandLessIcon fontSize="small" /> : <ExpandMoreIcon fontSize="small" />}
                        </button>}
                    </div>
        
                    <div className="flex items-center gap-2">
                        <WorkIcon className="text-blue-500" fontSize="small" />
                        <span>{dummyApplicant.job}</span>
                    </div>
        
                    <div className="flex items-center gap-2">
                        <LocationCityIcon className="text-blue-500" fontSize="small" />
                        <span>{dummyApplicant.city}</span>
                    </div>
        
                    <div className="flex items-center gap-2">
                        <EventIcon className="text-blue-500" fontSize="small" />
                        <span>Applied: {dummyApplicant.date}</span>
                    </div>
        
                    <div className="flex items-center gap-2">
                        <VerifiedUserIcon className={`font-medium ${dummyApplicant.status === 'Verified' ? 'text-green-600' : 'text-red-500'}`} />
                        <span>{dummyApplicant.status}</span>
                    </div>
        
                    {/* Review Form */}
                    {expanded &&  (
                        <div className="border-t border-gray-300 pt-3 space-y-2">
                            <div className="font-medium text-gray-800">Review Application</div>
            
                            <div>
                                <label className="text-xs font-semibold">Decision</label>
                                <select
                                value={action.decision}
                                onChange={e => handleChange('decision', e.target.value)}
                                className="mt-1 w-full border border-gray-300 outline-blue-500 rounded px-2 py-1">
                                    <option value="">— Select —</option>
                                    <option value="approved">Approve</option>
                                    <option value="rejected">Reject</option>
                                </select>
                            </div>
            
                            <div>
                                <label className="text-xs font-semibold">Remarks</label>
                                <textarea
                                    value={action.remarks}
                                    onChange={e => handleChange('remarks', e.target.value)}
                                    className="mt-1 w-full border border-gray-300 outline-blue-500 rounded px-2 py-1"
                                    rows={2}/>
                            </div>
            
                            <button
                                disabled={!action.decision}
                                onClick={handleConfirm}
                                className="w-full bg-blue-600 text-white py-2 rounded disabled:opacity-50 hover:bg-blue-700">
                                Confirm Decision
                            </button>
                        </div>
                    )}
                    </div>
                </div>
            </div>
        </div>
    );
};


const dummyCareResults = [
    {
        id: 1,
        clientName: 'John Doe',
        caregiver: 'Nancy Hart',
        careDate: '2025-06-01',
        visitTime: '10:00 AM - 12:00 PM',
        status: 'Completed',
        summary: 'Administered medication and assisted with mobility.',
    },
    {
        id: 2,
        clientName: 'Emma Lee',
        caregiver: 'Sam Waters',
        careDate: '2025-06-25',
        visitTime: '02:00 PM - 04:00 PM',
        status: 'Pending',
        summary: '',
    },
    {
        id: 3,
        clientName: 'Alice Johnson',
        caregiver: 'Derek Cruz',
        careDate: '2025-06-15',
        visitTime: '09:00 AM - 10:30 AM',
        status: 'Completed',
        summary: 'Routine check-up, hygiene assistance, and vitals monitoring.',
    },
];

export const CareResultsModal = ({ showModal, setShowModal }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredResults = dummyCareResults.filter(
        (r) =>
            r.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            r.caregiver.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-[9999] bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showModal ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all ease-linear duration-300 ${showModal ? 'w-full sm:w-1/2 md:w-1/3 lg:w-1/4' : 'w-0'}`}>
    
                {/* Header */}
                <div className='w-full shadow-lg border-l sticky top-0 right-0 border-l-gray-200 flex items-center justify-between p-2 bg-[#272727FF]'>
                    <div className='flex items-center gap-1'>
                    <ClearIcon className='text-white cursor-pointer p-1' onClick={() => setShowModal(false)} />
                    <h6 className='text-white text-sm font-bold'>Care Results</h6>
                    </div>
                </div>
    
                {/* Search */}
                <div className="p-2 border-b border-gray-200 sticky shadow left-0 top-10 bg-inherit">
                    <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
                        <SearchIcon className="text-gray-400 mx-1" />
                        <input
                            type="text"
                            placeholder="Search by client or caregiver..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full px-2 py-1 outline-none"/>
                    </div>
                </div>
    
                {/* Results */}
                <div className="p-4 grid gap-4">
                    {filteredResults.length === 0 ? (
                    <div className="flex flex-col items-center justify-center text-gray-500 mt-10 text-center">
                        <InfoIcon fontSize="large" className="text-gray-400 mb-2" />
                        <p className="text-sm">Care visit summaries will appear here.</p>
                    </div>
                    ) : (
                    filteredResults.map((result) => (
                        <div key={result.id} className="border border-gray-200 rounded-lg shadow p-4 bg-gray-50 hover:shadow-md transition-shadow space-y-3 text-sm text-gray-700">
                            
                            <div className="flex items-center gap-2 text-[#272727] font-semibold">
                                <LocalHospitalIcon className="text-purple-500" />
                                <span>{result.clientName}</span>
                            </div>
            
                            <div className="flex items-center gap-2">
                                <AssignmentIcon className="text-blue-500" fontSize="small" />
                                <span>Caregiver: {result.caregiver}</span>
                            </div>
            
                            <div className="flex items-center gap-2">
                                <CalendarMonthIcon className="text-blue-500" fontSize="small" />
                                <span>Date: {result.careDate}</span>
                            </div>
            
                            <div className="flex items-center gap-2">
                                <AccessTimeIcon className="text-blue-500" fontSize="small" />
                                <span>Time: {result.visitTime}</span>
                            </div>
            
                            <div className="flex items-center gap-2">
                                {result.status === 'Completed' ? (
                                <CheckCircleIcon className="text-green-600" fontSize="small" />
                                ) : (
                                <CancelIcon className="text-orange-500" fontSize="small" />
                                )}
                                <span>Status: {result.status}</span>
                            </div>
            
                            <div className="pt-2 border-t border-gray-300">
                                <div className="text-sm font-medium mb-1 text-gray-600">Summary:</div>
                                {result.summary ? (
                                <p className="text-gray-700">{result.summary}</p>
                                ) : (
                                <p className="text-gray-500 italic">No summary provided yet.</p>
                                )}
                            </div>
                        </div>
                    ))
                    )}
                </div>
            </div>
        </div>
    );
};


const dummyJobs = [
    {
        id: 101,
        clientName: 'John Doe',
        caregiver: 'Nancy Hart',
        date: '2025-06-27',
        tasks: [
            { id: 1, description: 'Check vital signs', completed: true },
            { id: 2, description: 'Administer morning medication', completed: false },
        ],
    },
    {
        id: 102,
        clientName: 'Emma Lee',
        caregiver: 'James Smith',
        date: '2025-06-28',
        tasks: [
            { id: 3, description: 'Assist with hygiene', completed: false },
            { id: 4, description: 'Prepare lunch', completed: true },
        ],
    },
    {
        id: 103,
        clientName: 'Alice Johnson',
        caregiver: 'Rachel Green',
        date: '2025-06-26',
        tasks: [
            { id: 5, description: 'Document patient behavior', completed: false },
        ],
    },
];

export const JobChecklistModal = ({ showModal, setShowModal }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [jobs, setJobs] = useState(dummyJobs);

    const toggleTask = (jobId, taskId) => {
        const updatedJobs = jobs.map((job) =>
        job.id === jobId
            ? {
                ...job,
                tasks: job.tasks.map((t) =>
                    t.id === taskId ? { ...t, completed: !t.completed } : t
                ),
                }
            : job
        );
        setJobs(updatedJobs);
    };

    const filteredJobs = jobs.filter((job) => {
        const jobMatch =
            job.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.caregiver.toLowerCase().includes(searchTerm.toLowerCase());
    
        const taskMatch = job.tasks.some((t) =>
            t.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
    
        return jobMatch || taskMatch;
    });

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-[9999] bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showModal ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all ease-linear duration-300 ${showModal ? 'w-full sm:w-1/2 md:w-1/3 lg:w-1/4' : 'w-0'}`}>
    
                {/* Header */}
                <div className='w-full shadow-lg border-l sticky top-0 right-0 border-l-gray-200 flex items-center justify-between p-2 bg-[#272727FF] z-10'>
                    <div className='flex items-center gap-1'>
                    <ClearIcon className='text-white cursor-pointer p-1' onClick={() => setShowModal(false)} />
                    <h6 className='text-white text-sm font-bold'>Job Checklists</h6>
                    </div>
                </div>
    
                {/* Global Search */}
                <div className="p-2 border-b border-gray-200 sticky top-[42px] bg-white z-10">
                    <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
                        <SearchIcon className="text-gray-400 mx-1" />
                        <input
                            type="text"
                            placeholder="Search client, caregiver, or task..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full px-2 py-1 outline-none"/>
                    </div>
                </div>
    
                {/* Job List */}
                <div className="p-4 grid gap-4">
                    {filteredJobs.length === 0 ? (
                    <div className="flex flex-col items-center justify-center text-gray-500 mt-10 text-center">
                        <InfoIcon fontSize="large" className="text-gray-400 mb-2" />
                        <p className="text-sm">No jobs found for that search.</p>
                    </div>
                    ) : (
                    filteredJobs.map((job) => (
                        <div
                        key={job.id}
                        className="border border-gray-200 rounded-lg shadow p-4 bg-gray-50 hover:shadow-md transition-shadow space-y-3 text-sm text-gray-700">
                            {/* Job Info */}
                            <div className="space-y-1 text-gray-800">
                                <div className="flex items-center gap-2 font-medium">
                                    <LocalHospitalIcon className="text-purple-600" fontSize="small" />
                                    <span>Client: {job.clientName}</span>
                                </div>
                                <div className="flex items-center gap-2 font-medium">
                                    <PersonIcon className="text-blue-500" fontSize="small" />
                                    <span>Caregiver: {job.caregiver}</span>
                                </div>
                                <div className="flex items-center gap-2 font-medium">
                                    <CalendarMonthIcon className="text-green-500" fontSize="small" />
                                    <span>Date: {job.date}</span>
                                </div>
                            </div>
            
                            {/* Task List */}
                            <div className="pt-2 border-t border-gray-300 space-y-2">
                                {job.tasks.map((task) => (
                                <div
                                    key={task.id}
                                    className={`flex items-center justify-between border border-gray-200 rounded-md p-2 shadow-sm hover:shadow transition cursor-pointer ${task.completed ? 'bg-green-50' : 'bg-white'}`}
                                    onClick={() => toggleTask(job.id, task.id)}>
                                        <div className="flex items-center gap-2">
                                            <TaskAltIcon className="text-blue-400" fontSize="small" />
                                            <span>{task.description}</span>
                                        </div>
                                        {task.completed ? (
                                            <CheckCircleIcon className="text-green-600" fontSize="small" />
                                        ) : (
                                            <CancelIcon className="text-red-400" fontSize="small" />
                                        )}
                                </div>
                                ))}
                            </div>
                        </div>
                    ))
                    )}
                </div>
            </div>
        </div>
    );
};

const dummyReferralSources = [
    {
        id: 1,
        name: 'Dr. Amanda Kim',
        organization: 'St. Joseph Hospital',
        phone: '+1 888 123 4567',
        email: 'amanda.kim@stjoseph.org',
        address: '101 Health Blvd, San Diego, CA',
        referredClients: ['John Doe', 'Emma Lee'],
        dateAdded: '2024-11-20',
    },
    {
        id: 2,
        name: 'Mason Carter',
        organization: 'Carter Family Clinic',
        phone: '+1 800 444 2222',
        email: 'mason@carterclinic.com',
        address: '303 Family Care Rd, Houston, TX',
        referredClients: ['Alice Johnson'],
        dateAdded: '2025-01-10',
    },
    {
        id: 3,
        name: 'WellCare Outreach',
        organization: 'WellCare Insurance',
        phone: '+1 877 555 9090',
        email: 'outreach@wellcare.org',
        address: '22 Outreach Ln, Caretown, TX',
        referredClients: [],
        dateAdded: '2024-08-05',
    },
];

export const ReferralSourceModal = ({ showModal, setShowModal }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredSources = dummyReferralSources.filter(
        (src) =>
            src.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            src.organization.toLowerCase().includes(searchTerm.toLowerCase()) ||
            src.referredClients.some((c) =>
            c.toLowerCase().includes(searchTerm.toLowerCase())
        )
    );

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-[9999] bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showModal ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all ease-linear duration-300 ${showModal ? 'w-full sm:w-1/2 md:w-1/3 lg:w-1/4' : 'w-0'}`}>
        
                {/* Header */}
                <div className='w-full shadow-lg border-l sticky top-0 right-0 border-l-gray-200 flex items-center justify-between p-2 bg-[#272727FF] z-10'>
                    <div className='flex items-center gap-1'>
                    <ClearIcon className='text-white cursor-pointer p-1' onClick={() => setShowModal(false)} />
                    <h6 className='text-white text-sm font-bold'>Referral Sources</h6>
                    </div>
                </div>
        
                {/* Search Bar */}
                <div className="p-2 border-b border-gray-200 sticky top-[42px] bg-white z-10">
                    <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
                        <SearchIcon className="text-gray-400 mx-1" />
                        <input
                            type="text"
                            placeholder="Search by name, organization, or client..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full px-2 py-1 outline-none"/>
                    </div>
                </div>
    
                {/* Referral Source List */}
                <div className="p-4 grid gap-4">
                    {filteredSources.length === 0 ? (
                    <div className="flex flex-col items-center justify-center text-gray-500 mt-10 text-center">
                        <InfoIcon fontSize="large" className="text-gray-400 mb-2" />
                        <p className="text-sm">No referral sources found.</p>
                    </div>
                    ) : (
                    filteredSources.map((src) => (
                        <div
                        key={src.id}
                        className="border border-gray-200 rounded-lg shadow p-4 bg-gray-50 hover:shadow-md transition-shadow space-y-3 text-sm text-gray-700">
                            <div className="flex items-center gap-2 font-semibold text-[#272727]">
                                <PersonIcon className='text-blue-500' />
                                <span>{src.name}</span>
                            </div>
            
                            <div className="flex items-center gap-2">
                                <BusinessIcon className='text-purple-600' fontSize="small" />
                                <span>{src.organization}</span>
                            </div>
            
                            <div className="flex items-center gap-2">
                                <PhoneIcon className='text-blue-500' fontSize="small" />
                                <span>{src.phone}</span>
                            </div>
            
                            <div className="flex items-center gap-2">
                                <EmailIcon className='text-blue-500' fontSize="small" />
                                <span>{src.email}</span>
                            </div>
            
                            <div className="flex items-center gap-2">
                                <LocationOnIcon className='text-blue-500' fontSize="small" />
                                <span>{src.address}</span>
                            </div>
            
                            <div className="flex items-center gap-2">
                                <CalendarTodayIcon className='text-blue-500' fontSize="small" />
                                <span>Added: {src.dateAdded}</span>
                            </div>
            
                            <div className="pt-2 border-t border-gray-300">
                                <div className="flex items-center gap-2 font-medium mb-1">
                                    <PersonIcon className='text-blue-500' fontSize="small" />
                                    <span>Referred Clients:</span>
                                </div>
                                {src.referredClients.length > 0 ? (
                                    <ul className="ml-6 list-disc">
                                        {src.referredClients.map((client, i) => (
                                        <li key={i}>{client}</li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="ml-6 text-gray-500 italic">No clients yet</p>
                                )}
                            </div>
                        </div>
                    ))
                    )}
                </div>
            </div>
        </div>
    );
};

const dummyBillingCodes = [
    {
        id: 1,
        code: 'HCPCS-T1002',
        description: 'RN Services, up to 15 mins',
        rateType: 'Per Visit',
        amount: '$65.00',
        status: 'Active',
    },
    {
        id: 2,
        code: 'HCPCS-T1003',
        description: 'LPN Services, up to 15 mins',
        rateType: 'Hourly',
        amount: '$45.00',
        status: 'Active',
    },
    {
        id: 3,
        code: 'H0032',
        description: 'Care Coordination',
        rateType: 'Per Event',
        amount: '$30.00',
        status: 'Inactive',
    },
];

export const BillingCodeModal = ({ showModal, setShowModal }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredCodes = dummyBillingCodes.filter(
        (b) =>
            b.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
            b.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-[9999] bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showModal ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all ease-linear duration-300 ${showModal ? 'w-full sm:w-1/2 md:w-1/3 lg:w-1/4' : 'w-0'}`}>
    
                {/* Header */}
                <div className='w-full shadow-lg border-l sticky top-0 right-0 border-l-gray-200 flex items-center justify-between p-2 bg-[#272727FF] z-10'>
                    <div className='flex items-center gap-1'>
                    <ClearIcon className='text-white cursor-pointer p-1' onClick={() => setShowModal(false)} />
                    <h6 className='text-white text-sm font-bold'>Billing Codes</h6>
                    </div>
                </div>
    
                {/* Search Bar */}
                <div className="p-2 border-b border-gray-200 sticky top-[42px] bg-white z-10">
                    <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
                    <SearchIcon className="text-gray-400 mx-1" />
                    <input
                        type="text"
                        placeholder="Search code or description..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full px-2 py-1 outline-none"
                    />
                    </div>
                </div>
    
                {/* Billing Code List */}
                <div className="p-4 grid gap-4">
                    {filteredCodes.length === 0 ? (
                    <div className="flex flex-col items-center justify-center text-gray-500 mt-10 text-center">
                        <InfoIcon fontSize="large" className="text-gray-400 mb-2" />
                        <p className="text-sm">No billing codes found.</p>
                    </div>
                    ) : (
                    filteredCodes.map((b) => (
                        <div key={b.id} className="border border-gray-200 rounded-lg shadow p-4 bg-gray-50 hover:shadow-md transition-shadow space-y-3 text-sm text-gray-700">
                            <div className="flex items-center gap-2 font-semibold text-[#272727]">
                                <CategoryIcon className="text-blue-600" />
                                <span>{b.code}</span>
                                {b.status === 'Active' ? (
                                    <CheckCircleIcon className="text-green-600" fontSize="small" />
                                ) : (
                                    <CancelIcon className="text-red-500" fontSize="small" />
                                )}
                            </div>
            
                            <div className="flex items-center gap-2">
                                <DescriptionIcon className="text-blue-500" fontSize="small" />
                                <span>{b.description}</span>
                            </div>
            
                            <div className="flex items-center gap-2">
                                <MonetizationOnIcon className="text-green-600" fontSize="small" />
                                <span>{b.amount}</span>
                            </div>
            
                            <div className="flex items-center gap-2">
                                <CategoryIcon className="text-purple-600" fontSize="small" />
                                <span>Rate Type: {b.rateType}</span>
                            </div>
                        </div>
                    ))
                    )}
                </div>
            </div>
        </div>
    );
};




export const NewCommunicationModal = ({ showModal, setShowModal }) => {
    const getToday = () => new Date().toISOString().split('T')[0];

    const [communications, setCommunications] = useState([
        {
            id: Date.now(),
            date: getToday(),
            name: 'John Doe',
            role: '',
            description: '',
            afterDate: '',
        },
    ]);

    const handleChange = (id, field, value) => {
        setCommunications((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, [field]: value } : item
            )
        );
    };

    const addCommunication = () => {
        setCommunications((prev) => [
            ...prev,
            {
                id: Date.now() + Math.random(),
                date: getToday(),
                name: 'John Doe',
                role: '',
                description: '',
                afterDate: '',
            },
        ]);
    };

    const removeCommunication = (id) => {
        setCommunications((prev) => prev.filter((item) => item.id !== id));
    };

    const handleSubmit = () => {
        console.log('Submitted Communication:', communications);
        setShowModal(false);
    };

    return (
        <div
            className={`fixed inset-0 bg-[#ffffff09] z-[9999] bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showModal ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div
                className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all ease-linear duration-300 ${showModal ? 'w-full sm:w-1/2 md:w-1/3 lg:w-1/4' : 'w-0'}`}>
                {/* Header */}
                <div className="w-full shadow-lg border-l sticky top-0 right-0 border-l-gray-200 flex items-center justify-between p-2 bg-[#272727FF] z-10">
                    <div className="flex items-center gap-1">
                        <ClearIcon className="text-white cursor-pointer p-1" onClick={() => setShowModal(false)} />
                        <h6 className="text-white text-sm font-bold">Create Communication</h6>
                    </div>
                </div>

                {/* Add Communication Button */}
                <div className="flex justify-end p-2 bg-gray-50 border-b border-gray-200">
                    <button
                        onClick={addCommunication}
                        className="text-blue-600 text-sm font-medium flex items-center gap-1 hover:underline"
                    >
                        <AddIcon fontSize="small" /> Add Communication
                    </button>
                </div>

                {/* Communication Form List */}
                <div className="p-3 space-y-4">
                    {communications.map((item) => (
                        <div
                            key={item.id}
                            className="border border-gray-200 rounded-md bg-gray-50 p-3 shadow-sm space-y-2 relative text-sm text-gray-700">
                            {communications.length > 1 && (
                                <DeleteIcon
                                    style={{ padding: 1 }}
                                    className="absolute top-2 right-2 cursor-pointer text-xs text-red-500 hover:underline"
                                    onClick={() => removeCommunication(item.id)}
                                />
                            )}

                            <div className="flex justify-between pr-2">
                                <div>
                                    <span className="text-gray-500 text-[13px]">Date:</span> {item.date}
                                </div>
                            </div>

                            {/* Name Input */}
                            <div className="flex flex-col gap-1">
                                <label className="text-gray-600">Name</label>
                                <input
                                    type="text"
                                    readOnly
                                    placeholder="Created By"
                                    value={item.name}
                                    onChange={(e) => handleChange(item.id, 'name', e.target.value)}
                                    className="p-1 border cursor-not-allowed border-gray-300 outline-none rounded-sm w-full text-sm"
                                />
                            </div>

                            {/* Role & After Date */}
                            <div className="flex gap-2">
                                <div className="flex-1 flex flex-col gap-1">
                                    <label className="text-gray-600">Position</label>
                                    <input
                                        type='text'
                                        value={item.role}
                                        onChange={(e) => handleChange(item.id, 'role', e.target.value)}
                                        className="p-1 w-full border border-gray-300 outline-blue-500 rounded-sm text-sm"/>
                                </div>

                                <div className="flex-1 flex flex-col gap-1">
                                    <label className="text-gray-600">Don't Show After</label>
                                    <input
                                        type="date"
                                        value={item.afterDate}
                                        onChange={(e) => handleChange(item.id, 'afterDate', e.target.value)}
                                        className="p-1 border border-gray-300 outline-blue-500 rounded-sm text-sm"
                                    />
                                </div>
                            </div>

                            {/* Message */}
                            <div className="flex flex-col gap-1">
                                <label className="text-gray-600">Message</label>
                                <textarea
                                    placeholder="Enter message details..."
                                    value={item.description}
                                    onChange={(e) => handleChange(item.id, 'description', e.target.value)}
                                    className="p-1 border border-gray-300 outline-blue-500 rounded-sm w-full text-sm"
                                    rows={2}
                                />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Submit Button */}
                <div className="p-3 mt-auto border-t border-gray-200 bg-white">
                    <button
                        onClick={handleSubmit}
                        className="w-full bg-blue-600 text-white py-2 text-sm rounded hover:bg-blue-700 font-semibold"
                    >
                        Save Communication
                    </button>
                </div>
            </div>
        </div>
    );
};


export const CreateAlertModal = ({ showModal, setShowModal }) => {
    const getToday = () => new Date().toISOString().split('T')[0];

    const [alerts, setAlerts] = useState([
        {
            id: Date.now(),
            type: 'license',
            name: '',
            title: '',
            number: '',
            date: getToday(),
            description:''
        },
    ]);

    const handleChange = (id, field, value) => {
        setAlerts((prev) =>
            prev.map((alert) =>
                alert.id === id ? { ...alert, [field]: value } : alert
            )
        );
    };

    const addAlert = () => {
        setAlerts((prev) => [
            ...prev,
            {
                id: Date.now() + Math.random(),
                type: 'license',
                name: '',
                title: '',
                number: '',
                date: getToday(),
                description:''
            },
        ]);
    };

    const removeAlert = (id) => {
        setAlerts((prev) => prev.filter((a) => a.id !== id));
    };

    const handleSubmit = () => {
        console.log('Submitted Alerts:', alerts);
        setShowModal(false);
    };

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-[9999] bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showModal ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all ease-linear duration-300 ${showModal ? 'w-full sm:w-1/2 md:w-1/3 lg:w-1/4' : 'w-0'}`}>

                {/* Header */}
                <div className='w-full shadow-lg border-l sticky top-0 right-0 border-l-gray-200 flex items-center justify-between p-2 bg-[#272727FF] z-10'>
                    <div className='flex items-center gap-1'>
                        <ClearIcon className='text-white cursor-pointer p-1' onClick={() => setShowModal(false)} />
                        <h6 className='text-white text-sm font-bold'>Create Alert</h6>
                    </div>
                </div>

                {/* Add Alert Button */}
                <div className="flex justify-end p-2 bg-gray-50 border-b border-gray-200">
                    <button
                        onClick={addAlert}
                        className="text-blue-600 text-sm font-medium flex items-center gap-1 hover:underline">
                        <AddIcon fontSize="small" /> Add Alert
                    </button>
                </div>

                {/* Alert Form */}
                <div className="p-3 space-y-4">
                    {alerts.map((alert) => (
                        <div key={alert.id} className="border border-gray-200 rounded-md bg-gray-50 p-3 shadow-sm space-y-2 relative text-sm text-gray-700">

                            {alerts.length > 1 && (
                                <DeleteIcon
                                    style={{ padding: 4 }}
                                    className="absolute top-0 cursor-pointer right-[1px] text-xs text-red-500 hover:underline"
                                    onClick={() => removeAlert(alert.id)} />
                            )}

                            <div className="flex flex-col gap-1">
                                <label className="text-gray-600">Name</label>
                                <input
                                    type="text"
                                    value={alert.name}
                                    onChange={(e) => handleChange(alert.id, 'name', e.target.value)}
                                    className="p-1 border border-gray-300 outline-blue-500 rounded-sm text-sm"
                                    placeholder="e.g. MATT ABBOT"/>
                            </div>

                            <div className="flex flex-col gap-1">
                                <label className="text-gray-600">Title</label>
                                <input
                                    type="text"
                                    value={alert.title}
                                    onChange={(e) => handleChange(alert.id, 'title', e.target.value)}
                                    className="p-1 border border-gray-300 outline-blue-500 rounded-sm text-sm"
                                    placeholder="e.g. LPN License"/>
                            </div>

                            <div className="flex flex-col gap-1">
                                <label className="text-gray-600">License Number</label>
                                <input
                                    type="text"
                                    value={alert.number}
                                    onChange={(e) => handleChange(alert.id, 'number', e.target.value)}
                                    className="p-1 border border-gray-300 outline-blue-500 rounded-sm text-sm"
                                    placeholder="e.g. #212315364654"/>
                            </div>

                            <div className="flex flex-col gap-1">
                                <label className="text-gray-600">Date</label>
                                <input
                                    type="date"
                                    value={alert.date}
                                    onChange={(e) => handleChange(alert.id, 'date', e.target.value)}
                                    className="p-1 border border-gray-300 outline-blue-500 rounded-sm text-sm"/>
                            </div>

                            <div className="flex flex-col gap-1">
                                <label className="text-gray-600">Description</label>
                                <textarea
                                    value={alert.description}
                                    onChange={(e) => handleChange(alert.id, 'description', e.target.value)}
                                    className="p-1 border border-gray-300 outline-blue-500 rounded-sm text-sm"></textarea>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Submit Button */}
                <div className="p-3 mt-auto border-t border-gray-200 bg-white">
                    <button
                        onClick={handleSubmit}
                        className="w-full bg-blue-600 text-white py-2 text-sm rounded hover:bg-blue-700 font-semibold">
                        Save Alerts
                    </button>
                </div>
            </div>
        </div>
    );
};