import React, { useEffect, useState } from 'react';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import { Link } from 'react-router-dom';
import { Assignment, CalendarToday } from '@mui/icons-material';
import { TextField, MenuItem, Select, Tooltip } from '@mui/material';
import Autocomplete from '@mui/material/Autocomplete';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { OpenVisits } from '../scheduling/CalenderPop';
import ReadMoreIcon from '@mui/icons-material/ReadMore';
import { BillingCodeModal, CaregiverModal, CareResultsModal, CaseManagerModal, ClientsModal, CosignersModal, CreateAlertModal, CreateNotesModal, ExpiringDocumentsModal, JobChecklistModal, OpenVisitsModal, PayerModal, PhysicianModal, ReferralSourceModal, ScheduledVisitModal, SingleJobApplicationModal, SystemUsersModal } from './DashboardModals';
import { handleFetchRoles, handleFetchSpecificUser } from '../../Roles';
import { permissionSchema } from '../libraries/LibarariesModal';
import { FilterList } from '@mui/icons-material';
import FilterListOffIcon from '@mui/icons-material/FilterListOff';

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

const cardData = [
    { count: 8, name: 'Clients', icon: <PeopleAltIcon fontSize="large" /> },
    { count: 9, name: 'Unverified Caregivers', icon: <CancelOutlinedIcon fontSize="large" /> },
    { count: 8, name: 'Verified Caregivers', icon: <CheckCircleOutlineIcon fontSize="large" /> },
    { count: 3, name: 'Scheduled Visit', icon: <CalendarMonthIcon fontSize="large" /> },
    { count: 2, name: 'open visits', icon: <OpenInNewIcon fontSize="large" /> },
    { count: 10, name: 'Expiring Documents', icon: <DescriptionOutlinedIcon fontSize="large" /> },
];

const alerts = [
    {
        id: 1,
        type: 'license',
        name: 'MATT ABBOT',
        title: "LPN License",
        number: "#212315364654",
        date: "04/30/2021",
    },
    {
        id: 2,
        type: 'certification',
        name: 'MATT ABBOT',
        title: "CPR Certification",
        number: "#13654789",
        date: "04/29/2021",
    },
    {
        id: 3,
        type: 'clockin',
        name: 'MARY ANN',
        shiftWith: 'Amy Smith',
        date: '01/30/2021',
        employeeContact: '(305) 454-5400',
        clientContact: '(212) 111-3213',
    },
    {
        id: 4,
        type: 'clockin',
        name: 'MARY ANN',
        shiftWith: 'Amy Smith',
        date: '01/12/2021',
        employeeContact: '(305) 454-5400',
        clientContact: '(212) 111-3213',
    },
];

const birthdayData = [
    { name: "WEST, ADAM", age: 28, date: "Today", phone: "(214) 821-0913" },
    { name: "ADAMS, KAITLYN", age: 36, date: "Today", phone: "(465) 886-8565" },
    { name: "DENT, JOE", age: 60, date: "February 4", phone: "(876) 545-8787" },
    { name: "KHOD, SHAHIRA", age: 75, date: "February 6", phone: "(465) 444-7778" },
    { name: "KRINGLE, CHRIS", age: 43, date: "February 6", phone: "(987) 654-0123" },
];

const Home = () => {

    const[userRoles, setUserRoles] = useState(handleFetchRoles());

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
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showCreateAlerts, setShowCreateAlerts] = useState(false);

    const clientProfileRoute = selectedClient ? `/clients/profile/${selectedClient}`: '#';
    const clientBillingRoute = selectedClient ? `/clients/billing/${selectedClient}`: '#';
    const clientScheduleRoute = selectedClient ? `/clients/shedule/${selectedClient}`: '#';

    const scheduleCaregiverToClientRoute = selectedCaregiver ? `/caregiver/calendar/${selectedCaregiver}`: '#';
    const scheduleCaregiverProfileRoute = selectedCaregiver ? `/caregiver/profile/${selectedCaregiver}`: '#';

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


    const resetToMichelleOnly = () => {
        const LOCAL_STORAGE_KEY = 'userRolesPermissions';
        const michelle = {
            id: 1,
            name: "Michelle Anderson",
            role: "Nurse"
        };
        
        const allPermissionKeys = Object.values(permissionSchema)
            .flat()
            .reduce((acc, { key }) => {
                acc[key] = true;
                return acc;
            }, {});
    
        const michelleWithAllPermissions = {
            ...michelle,
            permissions: allPermissionKeys
        };
    
        // Set only Michelle to localStorage
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify([michelleWithAllPermissions]));
        setUserRoles([]);
        localStorage.setItem('UserId', 1);
    }
    const [userRolesAndPermissions, setUserRolesAndPermissions] = useState(handleFetchSpecificUser())

    useEffect(() => {setUserRolesAndPermissions(handleFetchSpecificUser())},[currentUser])
    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="w-full px-4 py-2 flex flex-row justify-between gap-2 top-10.5 sticky z-12 left-0 shadow-md border-b border-gray-200 bg-white">
                <div className='flex flex-row items-center justify-center gap-2'>
                    <HomeOutlinedIcon className='text-gray-700'/>
                    <span className="text-[15px] text-gray-700 font-[600]">Agency Dashboard</span>                    
                </div>
                <div className='flex flex-row gap-2 items-center'>
                    <span className="text-[14px] text-gray-700 ">Users</span>
                    <select
                        value={currentUser}
                        onChange={(e) => {
                            const selectedId = e.target.value;
                            
                            if (selectedId == 1) {
                                resetToMichelleOnly();
                            }

                            setCurrentUser(selectedId);
                        }}
                        className='border border-gray-300 shadow px-2 py-1 text-[14px] rounded-sm text-gray-700 outline-blue-700 min-w-[200px]'>
                        <option selected value="">Select</option>
                        <option value={1}>Michelle Anderson</option>

                        {userRoles
                            .filter((user) => user.id !== 1)
                            .map((item, index) => (
                            <option key={index} value={item.id}>
                                {item.name}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className={` ${userRolesAndPermissions?.clients ? 'grid grid-cols-1 lg:grid-cols-2':'grid grid-cols-1 lg:grid-cols-1'} gap-5 px-4 py-2`}>
                <div className={`${userRolesAndPermissions?.clients ? 'grid grid-cols-1 md:grid-cols-2': 'grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6'}  gap-2`}>
                    {cardData.map((item, index) => (
                        <CardContainer key={index} count={item.count} name={item.name} icon={item.icon} onCardClick={onCardClick} />
                    ))}
                </div>

                {userRolesAndPermissions?.clients && <Panel title="Clients">
                    <Autocomplete
                        options={clients.map(client => client.name)}
                        value={selectedClient}
                        onChange={(e, newValue) => setSelectedClient(newValue)}
                        renderInput={(params) => (
                            <TextField {...params} label="Search Clients" size="small" variant="outlined" className="mb-2" />
                        )}/>
                    <div className="grid pt-3 grid-cols-2 gap-2 text-sm text-blue-600">
                        <Link to={clientProfileRoute}>Client Profile</Link>
                        <Link onClick={() => setShowOpenVisits(true)}>Add a Visit Record</Link>
                        <Link to={clientBillingRoute}>Billing Log</Link>
                        <Link to={clientScheduleRoute}>Client Schedule</Link>
                    </div>
                </Panel>}

            </div>

            <div className={`${userRolesAndPermissions?.alerts && userRolesAndPermissions?.caregivers ? 'grid grid-cols-1 lg:grid-cols-3':userRolesAndPermissions?.caregivers || userRolesAndPermissions?.alerts ? 'grid grid-cols-1 lg:grid-cols-2': 'grid grid-cols-1 lg:grid-cols-1'} gap-5 px-4 py-2`}>
                {userRolesAndPermissions?.caregivers &&<Panel title="Caregivers">
                    <Autocomplete
                        options={caregivers.map(caregiver => caregiver.name)}
                        value={selectedCaregiver}
                        onChange={(e, newValue) => setSelectedCaregiver(newValue)}
                        renderInput={(params) => (
                            <TextField {...params} label="Search Caregivers" size="small" variant="outlined" />
                        )}/>
                    <div className="grid grid-cols-2 pt-3 gap-2 text-sm text-blue-600">
                        <Link to={scheduleCaregiverToClientRoute}>Schedule Cargiver to Client</Link>
                        <Link to={scheduleCaregiverProfileRoute}>Caregiver Profile</Link>
                        <Link to="#">Payroll</Link>
                    </div>
                </Panel>}

                <Panel title="Libraries" userRolesAndPermissions={userRolesAndPermissions}>
                    <div className="grid grid-cols-2 gap-2 text-sm text-blue-600">
                        <Link onClick={() => setShowUsersModal(true)}>Users</Link>
                        <Link onClick={() => setShowPayerModal(true)}>Payer/Insurance</Link>
                        <Link onClick={() => setShowCosignerModal(true)}>Cosigners</Link>
                        <Link onClick={() => setShowCaseManagerModal(true)}>Case Managers Info</Link>
                        <Link onClick={() => setShowPhysicianModal(true)}>Physicians</Link>
                        <Link onClick={() => setShowOpenReferalModal(true)}>Referral Source</Link>
                        <Link onClick={() => setShowOpenBillingCodesModal(true)}>Billing Code</Link>
                    </div>
                </Panel>

                {userRolesAndPermissions?.alerts &&<Panel title="Alerts" setShowCreateAlerts={setShowCreateAlerts}>
                    <ul className="space-y-3">
                        {alerts.map((alert) => (
                            <li key={alert.id} className="flex justify-between items-start border-b border-b-gray-300 last:border-b-0 pb-2">
                                <div className="flex gap-2">
                                    {alert.type === 'clockin' ? (
                                        <CalendarToday fontSize="small" className="text-gray-600 mt-[2px]" />
                                    ) : (
                                        <Assignment fontSize="small" className="text-blue-600 mt-[2px]" />
                                    )}
                                    <div className="text-[13px]">
                                        {alert.type === 'clockin' ? (
                                            <>
                                                <span className="text-gray-700 font-bold">{alert.name}</span> has still not clocked into their 8:00 AM shift with{' '}
                                                <span className="text-blue-600">{alert.shiftWith}</span> on {alert.date}.
                                                <br />
                                                <span className="text-xs text-gray-700">
                                                    Employee Contact: {alert.employeeContact} <br />
                                                    Client Contact: {alert.clientContact}
                                                </span>
                                            </>
                                        ) : (
                                            <>
                                                <span className="text-gray-700 font-bold">{alert.name}</span>'s {alert.title} (
                                                <span className="text-blue-600 hover:underline cursor-pointer">{alert.number}</span>) expires on {alert.date}.
                                            </>
                                        )}
                                    </div>
                                </div>
                                <button className="text-red-600 text-xs font-medium hover:underline whitespace-nowrap">Mark as Viewed</button>
                            </li>
                        ))}
                    </ul>
                    <div className="pt-3 text-sm">
                        <button className="text-blue-600 hover:underline">View All Alerts</button>
                    </div>
                </Panel>}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 px-4 py-2">
                <Panel title="Recent Applications">
                    <table className="w-full text-[13px] border-collapse text-gray-700">
                        <thead>
                            <tr className="text-left">
                                <th className='py-[1px] px-1 border border-gray-300'>Name</th>
                                <th className='py-[1px] px-1 border border-gray-300'>Job Title</th>
                                <th className='py-[1px] px-1 border border-gray-300'>City</th>
                                <th className='py-[1px] px-1 border border-gray-300'>Created</th>
                                <th className='py-[1px] px-1 border border-gray-300'>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[{ name: 'Ankur Techsaga', job: 'STNA / HHA', city: 'Akron', date: 'Mar-24-2018', status: 'Verified' }, { name: 'Rahul Mishra', job: 'STNA / HHA', city: 'Columbus', date: 'Mar-23-2018', status: 'Verified' }, { name: 'Hemant Jain', job: 'Not Applied', city: 'Youngstown', date: 'Mar-15-2018', status: 'Not Verified' }].map((item, i) => (
                                <tr key={i} className="border-b">
                                    <td className='py-[1px] px-1 border border-gray-300'>{item.name}</td>
                                    <td className='py-[1px] px-1 border border-gray-300'>{item.job}</td>
                                    <td className='py-[1px] px-1 border border-gray-300'>{item.city}</td>
                                    <td className='py-[1px] px-1 border border-gray-300'>{item.date}</td>
                                    <td className='py-[1px] text-nowrap px-1 border border-gray-300'>
                                        <span onClick={() => handleApprove(item)} className={`text-[10px] cursor-pointer font-[600] px-2 py-0.5 rounded text-white ${item.status === 'Verified' ? 'bg-green-500' : 'bg-red-500'}`}>{item.status}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Panel>

                <NotesPanel showCreateModal={showCreateModal} setShowCreateModal={setShowCreateModal}/>

                <Panel title="Office Forms">
                    <Autocomplete
                        options={selectOptions}
                        value={selectedForm}
                        onChange={(e, newValue) => setSelectedForm(newValue)}
                        renderInput={(params) => (
                            <TextField {...params} label="Search Forms" size="small" variant="outlined" className="mb-2" />
                        )}/>
                    <div className="grid grid-cols-2 gap-2 pt-3 text-sm text-blue-600">
                        <Link to="/apply-online">application portal</Link>
                        <Link onClick={() => setShowOpenResultsModal(true)}>care results</Link>
                        <Link onClick={() => setShowOpenJobChecklistModal(true)}>Job Checklist</Link>
                    </div>
                </Panel>
            </div>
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
            <CreateNotesModal showModal={showCreateModal} setShowModal={setShowCreateModal} />
            <CreateAlertModal showModal={showCreateAlerts} setShowModal={setShowCreateAlerts} />

            <div className='px-4 py-2'>
                <Birthdays />
            </div>
        </div>
    );
};
export default Home;

// Components
const CardContainer = ({ count, name, icon, onCardClick }) => {
    return (
        <div onClick={() => onCardClick(name)} className={`${name === 'open visits' ? 'bg-[#c519194d]' : 'bg-white'} p-2 flex justify-between items-center shadow-sm rounded-sm border border-gray-200 `}>
            <div className="flex flex-col">
                <span className="text-[15px] font-bold text-red-600">{count}</span>
                <span className="text-[13px] font-medium text-gray-600">{name}</span>
            </div>
            <div className="text-blue-600">{icon}</div>
        </div>
    );
};

const Panel = ({ title,userRolesAndPermissions,setShowCreateAlerts, children }) => {
    return (
        <div className="p-2 shadow-sm rounded-[2px] border border-gray-200 bg-white max-h-[200px] overflow-auto">
            <div className="bg-blue-500 flex flex-row items-center justify-between text-white px-3 py-1 text-sm mb-2 rounded-[2px] top-0 left-0 sticky z-2">
                <span className='font-semibold '>{title}</span>
                {title === 'Libraries' && userRolesAndPermissions?.manageLibraries &&
                    <Link to='/libraries'>
                        <Tooltip title='Manage Libraries'>
                            <ReadMoreIcon className='cursor-pointer'/>
                        </Tooltip>
                    </Link>
                }
                {title === 'Alerts' &&<button onClick={() => setShowCreateAlerts(true)} className='px-2 py-[2px] text-gray-700 text-[12px] cursor-pointer rounded-sm bg-gray-200'>New</button>}
            </div>
            {children}
        </div>
    );
};

const Birthdays = () => {
    return (
        <div className="w-full rounded-md shadow-md border border-gray-200 p-3 bg-white">
            <h2 className="font-semibold text-[14px] mb-2">Client Birthdays</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 text-[13px]">
                {birthdayData.map((item, index) => (
                    <div key={index} className="border border-gray-200 rounded p-2 shadow-[12px] h-full">
                        <div className="font-medium text-gray-900">
                            {item.name}: {item.age}
                        </div>
                        <div className="flex items-center text-gray-700">
                            <CalendarToday className="text-blue-500 mr-1" fontSize="small" />
                            {item.date}
                        </div>
                        <div className="text-blue-600">{item.phone}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};



const dummyNotes = [
    {
        id: 1,
        date: '2025-07-01',
        name: 'John Doe',
        role: 'Client',
        description: 'Assistance provided with morning hygiene.',
        shift: 'DAY',
    },
    {
        id: 2,
        date: '2025-07-01',
        name: 'Mary Ann',
        role: 'Caregiver',
        description: 'Late arrival reported.',
        shift: 'EVE',
    },
    {
        id: 3,
        date: '2025-06-30',
        name: 'David Smith',
        role: 'Client',
        description: 'Refused medication.',
        shift: 'NOC',
    },
];

const NotesPanel = ({showCreateModal, setShowCreateModal}) => {
    const [selectedDate, setSelectedDate] = useState('');
    const [selectedShift, setSelectedShift] = useState('');
    const [checkedItems, setCheckedItems] = useState({});

    const [filter,setFilter] = useState(false);

    const handleCheckboxChange = (id) => {
        setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    const filteredNotes = dummyNotes.filter((note) => {
        const matchDate = selectedDate ? note.date === selectedDate : true;
        const matchShift = selectedShift ? note.shift === selectedShift : true;
        return matchDate && matchShift;
    });

    return (
        <div className=" max-h-[200px] overflow-auto bg-white p-2 rounded-md shadow-md border border-gray-200">
            <div className="flex top-0 left-0 sticky z-2 items-center rounded-sm justify-between mb-4 bg-blue-500 ">
                <h2 className="text-[14px] font-semibold text-white px-2">Notes</h2>
                <div className="flex items-center py-1 gap-2 pr-2">
                    {!filter &&<FilterList className="text-white cursor-pointer" onClick={() => setFilter(!filter)} />}
                    {filter &&<FilterListOffIcon className="text-white cursor-pointer" onClick={() => setFilter(!filter)} />}
                    {filter &&<input
                        type="date"
                        className="border outline-none  border-gray-200 px-2 text-white rounded-sm "
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}/>}
                    {filter &&<select
                        className="border border-gray-200 outline-none px-2 text-white rounded-sm "
                        value={selectedShift}
                        onChange={(e) => setSelectedShift(e.target.value)}>
                        <option className='text-gray-700' value="">All Shifts</option>
                        <option className='text-gray-700' value="DAY">DAY</option>
                        <option className='text-gray-700' value="EVE">EVE</option>
                        <option className='text-gray-700' value="NOC">NOC</option>
                    </select>}
                    {!filter &&<button onClick={() => setShowCreateModal(true)} className='px-2 py-[2px] text-gray-700 text-[12px] cursor-pointer rounded-sm bg-gray-200'>New</button>}
                </div>                
            </div>
    
            <ul className="divide-y divide-gray-200 max-h-[400px] overflow-y-auto">
                {filteredNotes.map((note) => (
                    <li key={note.id} className="py-1 flex items-start gap-2">
                        <input
                            type="checkbox"
                            checked={!!checkedItems[note.id]}
                            onChange={() => handleCheckboxChange(note.id)}
                            className="mt-1"/>
                        <div className="flex-1">
                            <div className="flex justify-between text-sm text-gray-600">
                                <span className='text-[13px]'>{note.date}</span>
                                <span className="font-medium text-blue-600 text-[13px]">{note.shift}</span>
                            </div>
                            <div className="font-semibold text-[13px] text-gray-800">
                                {note.name} <span className="text-[12px] text-gray-500">({note.role})</span>
                            </div>
                            <p className="text-[13px] text-gray-700">{note.description}</p>
                        </div>
                    </li>
                ))}
                {filteredNotes.length === 0 && (
                    <li className="text-[13px] text-gray-700 pY-1">No notes match your filters.</li>
                )}
            </ul>
        </div>
    );
};

