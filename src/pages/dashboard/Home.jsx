import React, { useContext, useEffect, useState } from 'react';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import { Link } from 'react-router-dom';
import { Assignment, CalendarToday } from '@mui/icons-material';
import { TextField, Tooltip } from '@mui/material';
import Autocomplete from '@mui/material/Autocomplete';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { OpenVisits } from '../scheduling/CalenderPop';
import ReadMoreIcon from '@mui/icons-material/ReadMore';
import { BillingCodeModal, CaregiverModal, CareResultsModal, CaseManagerModal, ClientsModal, CosignersModal, CreateAlertModal, ExpiringDocumentsModal, JobChecklistModal, OpenVisitsModal, PayerModal, PhysicianModal, ReferralSourceModal, ScheduledVisitModal, SingleJobApplicationModal, SystemUsersModal } from './DashboardModals';
import { initialAlerts } from '../clients/Alerts';

import dayjs from "dayjs"; 

import InfoIcon from '@mui/icons-material/Info';
import WarningIcon from '@mui/icons-material/Warning';
import ErrorIcon from '@mui/icons-material/Error';
import { VisitsContext, getGlobalCaregivers, getGlobalClients, useUserRoles } from '../../api/FetchContextApi';
import { handleFetchUserId } from '../../api/admin';
import { AllAlerts } from '../../api/Alert';
import axios from 'axios';

const alertIcons = {
    info: <InfoIcon className="text-blue-500" />,
    warning: <WarningIcon className="text-yellow-500" />,
    urgent: <ErrorIcon className="text-red-500" />,
};

const selectOptions = [
    'John Smith', 'Mary Jane', 'Amy Smith', 'Matt Abbot', 'Kaiden Dean', 'Kaitlyn Adams'
];

const clients = [
    { name: "Acuff, Roy", status: "Active", admin: "Will Martin", gender: "Male", phone: "5555551234", email: "", location: "3315 Austin Ave., Waco, 76710", exeStatus: "Pending", class: "A", respParty1: "Party A", respParty2: "Party B" },
    { name: "Aldean, Jason", status: "Active", admin: "Will Martin", gender: "Male", phone: "2545413714", email: "", location: "1105 WOODED ACRES DR., Waco, 76710", exeStatus: "Completed", class: "B", respParty1: "Party C", respParty2: "Party D" },
    { name: "Bettis, Jerome", status: "Pending", admin: "Johnny Marketing Rep", gender: "Male", phone: "64654", email: "", location: "1105 WOODED ACRES DR., Waco, 76710", exeStatus: "In Progress", class: "C", respParty1: "Party E", respParty2: "Party F" },
    { name: "Aldean, Jason", status: "Assigned", admin: "Will Martin", gender: "Male", phone: "2545413714", email: "", location: "1105 WOODED ACRES DR., Waco, 76710", exeStatus: "Pending", class: "A", respParty1: "Party M", respParty2: "Party N" },
    { name: "Bettis, Jerome", status: "Unassigned", admin: "Johnny Marketing Rep", gender: "Male", phone: "64654", email: "", location: "1105 WOODED ACRES DR., Waco, 76710", exeStatus: "Completed", class: "B", respParty1: "Party O", respParty2: "Party P" }
];

const caregivers =[
    {
        id: 1,
        name: 'John Doe',
        status: 'Active',
        background: 'Experienced RN with 5 years in emergency care.',
        role: 'RN',
        phone: '123-456-7890',
        email: 'john@example.com',
        address: '123 Main St',
        certifications: 'CPR, CNA',
        administrator: 'Admin 1',
    },
    {
        id: 2,
        name: 'Jane Smith',
        status: 'Inactive',
        background: 'CNA with 3 years of experience, currently on leave.',
        role: 'CNA',
        phone: '234-567-8901',
        email: 'jane@example.com',
        address: '456 Elm St',
        certifications: 'CPR',
        administrator: 'Admin 2',
    },
    {
        id: 3,
        name: 'Mark Johnson',
        status: 'Active',
        background: 'Home Health Aide with expertise in elderly care.',
        role: 'Home Health Aide',
        phone: '345-678-9012',
        email: 'mark@example.com',
        address: '789 Oak St',
        certifications: 'CPR, CNA',
        administrator: 'Admin 1',
    },
];


const CardContainer = ({ count, name, icon, onCardClick }) => {
    return (
        <div onClick={() => onCardClick(name)} className={`${name === 'open visits' ? 'bg-[#c519194d]' : 'background-color'} p-2 flex justify-between items-center back-border-no-shadow cursor-pointer`}>
            <div className="flex flex-col">
                <span className="text-[15px] font-bold text-red-600">{count}</span>
                <span className="text-[13px] font-medium text-gray-600">{name}</span>
            </div>
            <div className="dark-blue-text">{icon}</div>
        </div>
    );
};

const Panel = ({ title, setShowCreateAlerts, children }) => {
    return (
        <div className="p-2 back-border-no-shadow background-color">
            <div className="back-color flex flex-row items-center justify-between text-white px-3 py-1 text-sm mb-2 rounded-[2px] top-0 left-0 sticky z-2">
                <span className='font-semibold '>{title}</span>
                {title === 'Libraries' &&
                    <Link to='/libraries'>
                        <Tooltip title='Manage Libraries'>
                            <ReadMoreIcon className='cursor-pointer'/>
                        </Tooltip>
                    </Link>
                }
            </div>
            {children}
        </div>
    );
};

const GridWrapper = ({ children, defaultColumnsLg = 3 }) => {
    const visibleChildren = React.Children.toArray(children).filter(Boolean);
    const count = visibleChildren.length;

    let gridColsClass = '';

    if (count === 3) {
        gridColsClass = 'lg:grid-cols-3';
    } else if (count === 2) {
        gridColsClass = 'lg:grid-cols-2';
    } else if (count === 1) {
        gridColsClass = 'lg:grid-cols-1';
    } else {
        gridColsClass = `lg:grid-cols-${defaultColumnsLg}`;
    }

    if (count === 0) return null;

    return (
        <div className={`grid grid-cols-1 ${gridColsClass} gap-5 py-2`}>
            {visibleChildren}
        </div>
    );
};

const Home = ({user}) => {


    const [selectedClient, setSelectedClient] = useState(null);
    const [selectedCaregiver, setSelectedCaregiver] = useState(null);
    const [selectedForm, setSelectedForm] = useState(null);
    /* modal usestates */
    const [showOpenVisits, setShowOpenVisits] = useState(false);
    const [showClientsModal, setShowClientsModal] = useState(false);
    const [showVerifiedModal, setShowVerifiedModal] = useState(false);
    const [showUnverifiedModal, setShowUnverifiedModal] = useState(false);
    const [showScheduledVisitModal, setShowScheduledVisitModal] = useState(false);
    const [showCompletedVisitModal, setShowCompletedVisitModal] = useState(false);
    const [showExpDocs, setShowExpDocs] = useState(false);
    const [showUsersModal,setShowUsersModal] = useState(false);
    const [showCosignerModal, setShowCosignerModal] = useState(false);
    const [showPhysicianModal, setShowPhysicianModal] = useState(false);
    const [showPayerModal, setShowPayerModal] = useState(false);
    const [showCaseManagerModal, setShowCaseManagerModal] = useState(false);
    const [showOpenVisitsModal, setShowOpenVisitsModal] = useState(false);
    const [showOpenJobModal, setShowOpenJobModal] = useState(false);
    const [showOpenResultsModal, setShowOpenResultsModal] = useState(false);
    const [showOpenJobChecklistModal, setShowOpenJobChecklistModal] = useState(false);
    const [showOpenReferalModal, setShowOpenReferalModal] = useState(false);
    const [showOpenBillingCodesModal, setShowOpenBillingCodesModal] = useState(false);
    const [showCreateAlerts, setShowCreateAlerts] = useState(false);


    const clientProfileRoute = selectedClient ? `/allClients/profile/${selectedClient.name}/${selectedClient.clientId}`: '#';
    const clientBillingRoute = selectedClient ? `/allClients/billing/${selectedClient.name}/${selectedClient.clientId}`: '#';
    const clientScheduleRoute = selectedClient ? `/allClients/shedule/${selectedClient.name}/${selectedClient.clientId}`: '#';

    const scheduleCaregiverToClientRoute = selectedCaregiver ? `/caregiver/calendar/${selectedCaregiver.name}/${selectedCaregiver.caregiverId}`: '#';
    const scheduleCaregiverProfileRoute = selectedCaregiver ? `/caregiver/profile/${selectedCaregiver.name}/${selectedCaregiver.caregiverId}`: '#';

    const onCardClick = (name) => {
        name === 'Clients' ? setShowClientsModal(true):
        name === 'Unverified Caregivers' ? setShowUnverifiedModal(true):
        name === 'Verified Caregivers' ? setShowVerifiedModal(true):
        name === 'Scheduled Visit' ? setShowScheduledVisitModal(true):
        name === 'Completed Visit' ? setShowCompletedVisitModal(true):
        name === 'Expiring Documents' ? setShowExpDocs(true):
        name === 'open visits' ? setShowOpenVisitsModal(true):
        null
    }
    const[applicant, setApplicant] = useState()
    const handleApprove = (data) => {
        setApplicant(data);
        setShowOpenJobModal(true);
    }
    const [currentUser, setCurrentUser] = useState(() => {
        return localStorage.getItem('UserId') || null;
    });
    
    useEffect(() => {
        if (currentUser) {
            localStorage.setItem('UserId', currentUser);
        }
    }, [currentUser]);
    const [alerts, setAlerts] = useState([]);
    const [userId, setUserId] = useState();
    useEffect(() => {
        const load = async () => {
            const currentId = await handleFetchUserId();
            setUserId(currentId);
        };

        load();
    }, []);

    function getType(item) {
        const title = item.title.toLowerCase();

        if (title.includes("late") || title.includes("missed")) return "urgent";
        if (title.includes("shift") || title.includes("clock")) return "warning";
        return "info";
    }

    useEffect(() => {
        const fetchAlerts = async () => {
            try {
                const data = await AllAlerts(userId);

                const notifications = data?.[0]?.userNotifications ?? [];

                // Sort by datetime descending (newest first)
                const sorted = [...notifications].sort(
                    (a, b) => new Date(b.sentDateTime) - new Date(a.sentDateTime)
                );

                // Keep ONLY the latest 2
                const latestTwo = sorted.slice(0, 2);

                const formatted = latestTwo.map((item, index) => {
                    const [date, timeWithMs] = item.sentDateTime.split(" ");
                    const time = timeWithMs.split(".")[0];

                    return {
                        id: item.userNotificationId,
                        type: getType(item),
                        title: item.title,
                        description: item.details,
                        date,
                        time,
                        status: item.isSeen ? "read" : "unread",
                        name: user?.fullName,
                    };
                });
                setAlerts(formatted);
            } catch (error) {
                console.error("Error formatting alerts:", error);
            }
        };

        fetchAlerts();
    }, [userId]);




    const markAsRead = async(id) => {
        try{
        const response = await axios.patch(
            `https://api.clockincare.com/UserNotification/${id}`,{isSeen:true},
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
            }
        );
        if(response.data){
            setAlerts((prev) =>
                prev.map((a) =>
                    a.id === id && a.status === 'unread' ? { ...a, status: 'read' } : a
                )
            );              
        }
        }catch(error){
            console.log(error);
        }
    };
    
    const allCaregivers = getGlobalCaregivers();
    const allClients = getGlobalClients();
    const {loading, initialVisits, fetchVisits} = useContext(VisitsContext);


    useEffect(() => {
        fetchVisits();
    },[])

    const { hasRole } = useUserRoles();

    // Define card data with required roles
    const rawCardData = [
        { count: allClients?.length, name: 'Clients', icon: <PeopleAltIcon fontSize="large" />, requiredRoles: ['Admin', 'Case Manager', 'Nurse', 'Therapist'] },
        { count: 9, name: 'Unverified Caregivers', icon: <CancelOutlinedIcon fontSize="large" />, requiredRoles: ['Admin', 'IT Support', 'Case Manager'] },
        { count: 8, name: 'Verified Caregivers', icon: <CheckCircleOutlineIcon fontSize="large" />, requiredRoles: ['Admin', 'IT Support', 'Case Manager'] },
        { count: initialVisits?.filter(v => v.type === "Scheduled").length, name: 'Scheduled Visit', icon: <CalendarMonthIcon fontSize="large" />, requiredRoles: ['Admin', 'Case Manager', 'Nurse'] },
        { count: initialVisits?.filter(v => v.type === "Unassigned").length, name: 'open visits', icon: <OpenInNewIcon fontSize="large" />, requiredRoles: ['Admin', 'Case Manager'] },
        { count: 10, name: 'Expiring Documents', icon: <DescriptionOutlinedIcon fontSize="large" />, requiredRoles: ['Admin', 'IT Support'] },
    ];
    
    // Filter cards based on user roles
    const cardData = rawCardData.filter(item => hasRole(item.requiredRoles));

    // Determine visibility of major panels
    const showClientsPanel = hasRole(['Admin', 'Case Manager', 'Physician', 'Nurse', 'Therapist']);
    const showCaregiversPanel = hasRole(['Admin', 'Case Manager']);
    const showLibrariesPanel = hasRole(['Admin', 'IT Support', 'Billing Specialist']);
    const showAlertsPanel = hasRole(['Admin', 'Case Manager', 'Nurse']);
    const showRecentApplicationsPanel = hasRole(['Admin']);
    const showOfficeFormsPanel = hasRole(['Admin', 'Case Manager', 'IT Support']);


    return (
        <div className="min-h-screen px-2">
            {/* Dashboard Header - Always Visible */}
            <div className="w-full background-color px-4 py-2 flex flex-row justify-between gap-2 top-10 sticky z-12 left-0 back-border-no-shadow ">
                <div className='flex flex-row items-center justify-center gap-2'>
                    <HomeOutlinedIcon className='text-black'/>
                    <span className="text-[15px] text-black font-[600]">Agency Dashboard</span>             
                </div>
            </div>

            <div className={`grid grid-cols-1 ${showClientsPanel ? 'lg:grid-cols-2' : 'lg:grid-cols-1'} gap-5 py-2`}>
                
                {/* Feature Cards Section: Always present if the user has permission for any card */}
                {cardData.length > 0 && (
                    <div className={`grid grid-cols-1 md:grid-cols-3  gap-2 ${!showClientsPanel ? 'lg:col-span-2' : ''}`}>
                        {cardData.map((item, index) => (
                            <CardContainer key={index} count={item.count} name={item.name} icon={item.icon} onCardClick={onCardClick} />
                        ))}
                    </div>
                )}

                {/* Clients Panel - Conditional Visibility */}
                {showClientsPanel && (
                    <Panel title="Clients">
                        <Autocomplete
                            options={allClients}
                            getOptionLabel={(option) => option.name}
                            value={selectedClient}
                            onChange={(e, newValue) => setSelectedClient(newValue)}
                            renderInput={(params) => (
                                <TextField {...params} label="Search Clients" className='retro-input mb-2' size="small" variant="outlined" />
                            )}
                        />
                        <div className="grid pt-3 grid-cols-2 gap-2 text-sm dark-blue-text">
                            <Link to={clientProfileRoute}>Client Profile</Link>
                            {/* Nested check for Billing Log */}
                            {hasRole(['Admin', 'Billing Specialist']) && (
                                <Link to={clientBillingRoute}>Billing Log</Link>
                            )}
                            <Link onClick={() => setShowOpenVisits(true)}>Add a Visit Record</Link>
                            <Link to={clientScheduleRoute}>Client Schedule</Link>
                        </div>
                    </Panel>
                )}
            </div>

            {/* --- Row 2: Caregivers, Libraries, Alerts --- */}
            <GridWrapper defaultColumnsLg={3}>
                {/* Caregivers Panel - Conditional Visibility */}
                {showCaregiversPanel && (
                    <Panel title="Caregivers">
                        <Autocomplete
                            options={allCaregivers}
                            getOptionLabel={(option) => option.name}
                            value={selectedCaregiver}
                            onChange={(e, newValue) => setSelectedCaregiver(newValue)}
                            renderInput={(params) => (
                                <TextField {...params} label="Search Caregivers" className='retro-input' size="small" variant="outlined" />
                            )}/>
                        <div className="grid grid-cols-2 pt-3 gap-2 text-sm dark-blue-text">
                            <Link to={scheduleCaregiverToClientRoute}>Schedule Cargiver to Client</Link>
                            <Link to={scheduleCaregiverProfileRoute}>Caregiver Profile</Link>
                            {hasRole(['Admin', 'Billing Specialist']) && (
                                <Link to="#">Payroll</Link>
                            )}
                        </div>
                    </Panel>
                )}

                {/* Libraries Panel - Conditional Visibility */}
                {showLibrariesPanel && (
                    <Panel title="Libraries" >
                        <div className="grid grid-cols-2 gap-2 text-sm dark-blue-text">
                            {hasRole(['Admin', 'IT Support']) && (
                                <Link onClick={() => setShowUsersModal(true)}>Users</Link>
                            )}
                            {hasRole(['Admin', 'Billing Specialist']) && (
                                <>
                                    <Link onClick={() => setShowPayerModal(true)}>Payer/Insurance</Link>
                                    <Link onClick={() => setShowOpenBillingCodesModal(true)}>Billing Code</Link>
                                </>
                            )}
                            {hasRole(['Admin', 'Case Manager', 'Physician', 'Nurse']) && (
                                <>
                                    <Link onClick={() => setShowCosignerModal(true)}>Cosigners</Link>
                                    <Link onClick={() => setShowCaseManagerModal(true)}>Case Managers Info</Link>
                                    <Link onClick={() => setShowPhysicianModal(true)}>Physicians</Link>
                                    <Link onClick={() => setShowOpenReferalModal(true)}>Referral Source</Link>
                                </>
                            )}
                        </div>
                    </Panel>
                )}

                {/* Alerts Panel - Conditional Visibility */}
                {showAlertsPanel && (
                    <Panel title="Alerts" setShowCreateAlerts={setShowCreateAlerts}>
                        <ul className="space-y-3">
                            {alerts.map((alert, index) => (
                                <li
                                key={alert.id || index}
                                className="flex justify-between items-start border-b border-b-gray-300 last:border-b-0 pb-2">
                                <div className="flex gap-2">
                                    {alertIcons[alert.type]}
                                    <div className="text-[13px] text-black">
                                        <span className="font-bold">{alert.title}</span>:&nbsp;
                                        <Link
                                            to={`/clients/alerts/${alert.name}`}
                                            className="dark-blue-text hover:underline cursor-pointer">
                                            {alert.name}
                                        </Link>
                                        <br />
                                        <span className="text-xs text-gray-600">
                                            {alert.date} at {alert.time}
                                        </span>
                                    </div>
                                </div>
                                {alert.status === 'unread' && (
                                    <button
                                    onClick={() => markAsRead(alert.id)}
                                    className="text-red-600 text-xs font-medium hover:underline whitespace-nowrap">
                                    Mark as Viewed
                                    </button>
                                )}
                                </li>
                            ))}
                        </ul>
                        <div className="pt-3 text-sm">
                            <Link to={'/alerts'} className="dark-blue-text hover:underline">View All Alerts</Link>
                        </div>
                    </Panel>
                )}
            </GridWrapper>

            {/* --- Row 3: Recent Applications and Office Forms --- */}
            <GridWrapper defaultColumnsLg={2}>
                {/* Recent Applications Panel - Conditional Visibility */}
                {showRecentApplicationsPanel && (
                    <Panel title="Recent Applications">
                        <table className="w-full text-[13px] border-collapse text-black">
                            <thead>
                                <tr className="text-left table-background-color py-2">
                                    <th className='py-[1px] px-1 border border-gray-400'>Name</th>
                                    <th className='py-[1px] px-1 border border-gray-400'>Job Title</th>
                                    <th className='py-[1px] px-1 border border-gray-400'>City</th>
                                    <th className='py-[1px] px-1 border border-gray-400'>Created</th>
                                    <th className='py-[1px] px-1 border border-gray-400'>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[{ name: 'Ankur Techsaga', job: 'STNA / HHA', city: 'Akron', date: 'Mar-24-2018', status: 'Verified' }, { name: 'Rahul Mishra', job: 'STNA / HHA', city: 'Columbus', date: 'Mar-23-2018', status: 'Verified' }, { name: 'Hemant Jain', job: 'Not Applied', city: 'Youngstown', date: 'Mar-15-2018', status: 'Not Verified' }].map((item, i) => (
                                    <tr key={i} className="border-b">
                                        <td className='py-[1px] px-1 border border-gray-400 background-color'>{item.name}</td>
                                        <td className='py-[1px] px-1 border border-gray-400 background-color'>{item.job}</td>
                                        <td className='py-[1px] px-1 border border-gray-400 background-color'>{item.city}</td>
                                        <td className='py-[1px] px-1 border border-gray-400 background-color'>{item.date}</td>
                                        <td className='py-[1px] text-nowrap px-1 border border-gray-400 background-color'>
                                            <span onClick={() => handleApprove(item)} className={`text-[10px] cursor-pointer font-[600] px-2 py-0.5 rounded text-white ${item.status === 'Verified' ? 'bg-green-500' : 'bg-red-500'}`}>{item.status}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </Panel>
                )}

                {/* Office Forms Panel - Conditional Visibility */}
                {showOfficeFormsPanel && (
                    <Panel title="Office Forms">
                        <Autocomplete
                            options={selectOptions}
                            value={selectedForm}
                            onChange={(e, newValue) => setSelectedForm(newValue)}
                            renderInput={(params) => (
                                <TextField {...params} label="Search Forms" className='retro-input mb-2' size="small" variant="outlined"  />
                            )}/>
                        <div className="grid grid-cols-2 gap-2 pt-3 text-sm dark-blue-text">
                            <Link to="/apply-online">application portal</Link>
                            <Link onClick={() => setShowOpenResultsModal(true)}>care results</Link>
                            <Link onClick={() => setShowOpenJobChecklistModal(true)}>Job Checklist</Link>
                        </div>
                    </Panel>
                )}
            </GridWrapper>

            {/* Modals and Birthdays - Layout-Independent */}
            {/** Modals */}
            <OpenVisits showOpenVisits={showOpenVisits} setShowOpenVisits={setShowOpenVisits}/>
            <ClientsModal showClientsModal={showClientsModal} setShowClientsModal={setShowClientsModal}/>
            <CaregiverModal showModal={showVerifiedModal} setShowModal={setShowVerifiedModal} type="verified"/>
            <CaregiverModal showModal={showUnverifiedModal} setShowModal={setShowUnverifiedModal} type="unverified"/>
            <ScheduledVisitModal showModal={showScheduledVisitModal} setShowModal={setShowScheduledVisitModal} type="scheduled" />
            <ScheduledVisitModal showModal={showCompletedVisitModal} setShowModal={setShowCompletedVisitModal} type="completed" />
            <SystemUsersModal showModal={showUsersModal} setShowModal={setShowUsersModal} />
            <ExpiringDocumentsModal showModal={showExpDocs} setShowModal={setShowExpDocs} />
            <CosignersModal showModal={showCosignerModal} setShowModal={setShowCosignerModal} />
            <PhysicianModal showModal={showPhysicianModal} setShowModal={setShowPhysicianModal} />
            <PayerModal showModal={showPayerModal} setShowModal={setShowPayerModal} />
            <CaseManagerModal showModal={showCaseManagerModal} setShowModal={setShowCaseManagerModal} />
            <OpenVisitsModal showModal={showOpenVisitsModal} setShowModal={setShowOpenVisitsModal} />
            <SingleJobApplicationModal showModal={showOpenJobModal} setShowModal={setShowOpenJobModal} dummyApplicant={applicant} />
            <CareResultsModal showModal={showOpenResultsModal} setShowModal={setShowOpenResultsModal}  />
            <JobChecklistModal showModal={showOpenJobChecklistModal} setShowModal={setShowOpenJobChecklistModal}  />
            <ReferralSourceModal showModal={showOpenReferalModal} setShowModal={setShowOpenReferalModal}  />
            <BillingCodeModal showModal={showOpenBillingCodesModal} setShowModal={setShowOpenBillingCodesModal}  />
            <CreateAlertModal showModal={showCreateAlerts} setShowModal={setShowCreateAlerts} />

            {/* Birthdays Section - Always takes full width */}
            <div className='py-2'>
                <Birthdays allCaregivers={allCaregivers} allClients={allClients} />
            </div>
        </div>
    );
};
export default Home;

// Remaining Components (Birthdays) are kept the same for brevity.
const Birthdays = ({ allClients, allCaregivers }) => {
    const [birthdayData, setBirthdayData] = useState([]);
    useEffect(() => {
        if (!allClients && !allCaregivers) return;

        const today = dayjs();

        const getAge = (dob) => {
            if (!dob) return null;
            return today.diff(dayjs(dob), "year");
        };

        const formatDate = (dob) => {
            if (!dob) return null;
            const date = dayjs(dob);
            if (date.isSame(today, "day") && date.isSame(today, "month")) {
                return "Today";
            }
            return date.format("MMMM D");
        };

        const upcomingBirthdays = (list, type) =>
            list
                .filter(item => item.dateOfBirth)
                .map(item => {
                    const dob = dayjs(item.dateOfBirth);
                    let thisYearBday = dob.year(today.year());

                    if (thisYearBday.isBefore(today, "day")) {
                        thisYearBday = thisYearBday.add(1, "year");
                    }

                    const daysUntil = thisYearBday.diff(today, "day");

                    if (daysUntil <= 30) {
                        return {
                            name: `${item.lastName || item.name || ""}, ${item.firstName || ""}`.toUpperCase(),
                            age: getAge(item.dateOfBirth),
                            date: formatDate(item.dateOfBirth),
                            phone: item.phone || "N/A",
                            type,
                        };
                    }
                    return null;
                })
                .filter(Boolean);

        const caregiverBirthdays = upcomingBirthdays(allCaregivers || [], "Caregiver");
        const clientBirthdays = upcomingBirthdays(allClients || [], "Client");

        // Sort soonest first
        const sorted = [...caregiverBirthdays, ...clientBirthdays].sort((a, b) => {
            if (a.date === "Today") return -1;
            if (b.date === "Today") return 1;
            return dayjs(a.date).diff(dayjs(b.date));
        });

        setBirthdayData(sorted);
    }, [allClients, allCaregivers]);

    return (
        <div className="w-full back-border-no-shadow p-3 background-color">
            <h2 className="font-semibold text-[15px] mb-4 border-b border-b-gray-300 pb-2">🎂 Client & Caregiver Birthdays</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 text-[13px]">
                {birthdayData.length > 0 ? (
                    birthdayData.map((item, index) => {
                        const isToday = item.date === "Today";
                        return (
                            <div
                                key={index}
                                className={` p-3 back-border-no-shadow transition-all ${
                                    isToday ? "bg-green-100 border border-green-400" : "background-color"}`}>
                                <div className="font-semibold text-gray-900 text-[14px]">
                                    {item.name}
                                    <span className="ml-1 text-gray-600 font-normal"> ({item.age})</span>
                                </div>
                                <div className="flex items-center text-black mt-1">
                                    <CalendarToday
                                        className={isToday ? "text-green-600 mr-1" : "text-blue-500 mr-1"}
                                        fontSize="small"/>
                                    <span className={isToday ? "text-green-700 font-medium" : ""}>{item.date}</span>
                                </div>
                                <div className="dark-blue-text mt-1">{item.phone}</div>
                                <div className="text-xs text-gray-500 mt-1 italic">{item.type}</div>
                            </div>
                        );
                    })
                ) : (
                    <p className="text-gray-500 text-sm col-span-full text-center">
                        No birthdays in the next 30 days.
                    </p>
                )}
            </div>
        </div>
    );
};