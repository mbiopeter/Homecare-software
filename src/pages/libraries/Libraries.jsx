import React, { useState, useMemo, useEffect } from 'react';
import {
    AccountCircle as AccountCircleIcon,
    LocalAtm as LocalAtmIcon,
    Group as GroupIcon,
    SupportAgent as SupportAgentIcon,
    LocalHospital as LocalHospitalIcon,
    Share as ShareIcon,
    Receipt as ReceiptIcon,
    Search as SearchIcon,
    WorkOutline as WorkOutlineIcon,
    Apartment as ApartmentIcon,
    Badge as BadgeIcon,
    AdminPanelSettings as AdminPanelSettingsIcon,
} from '@mui/icons-material';
import LegendToggleIcon from '@mui/icons-material/LegendToggle';
import { CreateCaseManagerModal, CreateCosignerModal, CreatePhysicianModal, CreateReferralSourceModal, EditCaseManagerModal, EditCosignerModal, EditPayerModal, EditPhysicianModal, EditReferralSourceModal, EditUserModal, NewPayerModal, NewUserModal, RolesModal } from './LibarariesModal';
import { handleFetchSpecificUser, userRolesAndPermissions } from '../../Roles';
import MedicalInformationOutlinedIcon from '@mui/icons-material/MedicalInformationOutlined';
import ServicesPage from '../service/ServicesPage';

const DataTable = ({ columns, rows, enableSelection = false, selected, setSelected }) => {

    const isRowSelected = (row) => selected.some(sel => sel.id === row.id);

    const handleSelectAllClick = (e) => {
        setSelected(e.target.checked ? [...rows] : []);
    };

    const handleRowClick = (row) => {
        setSelected((prev) => {
            const exists = prev.find((r) => r.id === row.id);
            return exists ? prev.filter((r) => r.id !== row.id) : [...prev, row];
        });
    };

    return (
        <div className="w-full">
            <div className="overflow-auto h-[60vh] rounded-sm shadow border border-gray-200">
                <table className="min-w-full text-sm text-left">
                    <thead className="font-semibold sticky top-0 left-0 z-2 text-gray-600">
                        <tr className="bg-gray-200 capitalize">
                            {enableSelection && (
                                <th className="p-2">
                                    <input
                                        type="checkbox"
                                        checked={selected.length === rows.length}
                                        onChange={handleSelectAllClick}
                                        className="accent-blue-600"
                                    />
                                </th>
                            )}
                            {columns.map((col) => (
                                <th key={col.key} className="p-2 text-[13px] whitespace-nowrap">
                                    {col.label}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row) => {
                            const selectedRow = isRowSelected(row);
                            return (
                                <tr
                                    key={row.id}
                                    className={`border-t border-gray-200 hover:bg-blue-50 ${selectedRow ? 'bg-purple-100' : ''}`}
                                    onClick={() => enableSelection && handleRowClick(row)}>
                                    {enableSelection && (
                                        <td className="p-2">
                                            <input
                                                type="checkbox"
                                                checked={selectedRow}
                                                onChange={() => handleRowClick(row)}
                                                className="accent-blue-600"/>
                                        </td>
                                    )}
                                    {columns.map((col) => (
                                        <td key={col.key} className="p-2">
                                            {row[col.key]}
                                        </td>
                                    ))}
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};


const DataTableWithFilters = ({
    columns,
    rows,
    filterableKeys = [],
    iconMap = {},
    colorMap = {},
    enableSelection = true,
    selected, 
    setSelected
}) => {
    const [filters, setFilters] = useState({ search: '', ...Object.fromEntries(filterableKeys.map(k => [k, ''])) });

    const updateFilter = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));

    const filteredRows = useMemo(() => {
        return rows.filter((row) => {
        const matchesSearch = Object.values(row)
            .join(' ')
            .toLowerCase()
            .includes(filters.search.toLowerCase());

        const matchesFilters = filterableKeys.every((key) =>
            filters[key] ? row[key] === filters[key] : true
        );

        return matchesSearch && matchesFilters;
        });
    }, [filters, rows, filterableKeys]);

    const unique = (key) => [...new Set(rows.map((row) => row[key]))];

    return (
        <div className="w-full space-y-4">
            {/* Filter Controls */}
            <div className="grid grid-cols-1 md:flex flex-wrap items-end gap-4">
                {/* Global Search */}
                <div className="relative ">
                    <SearchIcon className="absolute left-2 top-2.5 text-blue-500" />
                    <input
                        type="text"
                        value={filters.search}
                        onChange={(e) => updateFilter('search', e.target.value)}
                        placeholder="Search..."
                        className="pl-8 pr-4 py-2 outline-blue-500 border border-gray-300 rounded-md text-sm w-full md:w-64"/>
                </div>
                <div className='grid grid-cols-2 gap-2 md:flex md:flex-row md:gap-4'>
                    {filterableKeys.map((key) => {
                        const icon = iconMap[key];
                        const color = colorMap[key] || 'text-gray-500';
                        return (
                            <div key={key} className="flex items-center gap-2">
                                {icon && React.cloneElement(icon, { className: color })}
                                <select
                                    value={filters[key]}
                                    onChange={(e) => updateFilter(key, e.target.value)}
                                    className="p-2 text-sm outline-blue-500 border border-gray-300 rounded-sm">
                                    <option value="">{`All ${key}`}</option>
                                    {unique(key).map((value) => (
                                    <option key={value} value={value}>{value}</option>
                                    ))}
                                </select>
                            </div>
                        );
                    })}
                </div>
            </div>

            <DataTable columns={columns} rows={filteredRows} enableSelection={enableSelection} selected={selected} setSelected={setSelected}/>
        </div>
    );
};


const userColumns = [
    { key: "role", label: "Role" },
    { key: "firstName", label: "First Name" },
    { key: "lastName", label: "Last Name" },
    { key: "userId", label: "User ID" },
    { key: "department", label: "Department" },
    { key: "location", label: "Location" },
    { key: "status", label: "Status" },
    { key: "lastLogin", label: "Last Login" },
    { key: "accessLevel", label: "Access Level" },
];

const userRows = [
    {
      id: 1,
      role: "Nurse",
      firstName: "Michelle",
      lastName: "Anderson",
      userId: "usr1001",
      department: "Nursing",
      location: "Chicago North",
      status: "Active",
      lastLogin: "2025-06-28 09:12 AM",
      accessLevel: "Clinical",
    },
    {
      id: 2,
      role: "Therapist",
      firstName: "Eric",
      lastName: "Johnson",
      userId: "usr1002",
      department: "Rehabilitation",
      location: "South Suburban",
      status: "Active",
      lastLogin: "2025-06-27 04:45 PM",
      accessLevel: "Clinical",
    },
    {
      id: 3,
      role: "Physician",
      firstName: "Olivia",
      lastName: "Martinez",
      userId: "usr1003",
      department: "Medicine",
      location: "Downtown",
      status: "Inactive",
      lastLogin: "2025-05-19 10:30 AM",
      accessLevel: "Administrative",
    },
    {
      id: 4,
      role: "Admin",
      firstName: "Liam",
      lastName: "Brown",
      userId: "usr1004",
      department: "HR",
      location: "Chicago North",
      status: "Active",
      lastLogin: "2025-06-25 02:15 PM",
      accessLevel: "Full",
    },
    {
      id: 5,
      role: "Therapist",
      firstName: "Emily",
      lastName: "Wilson",
      userId: "usr1005",
      department: "Rehabilitation",
      location: "West Campus",
      status: "Active",
      lastLogin: "2025-06-26 08:50 AM",
      accessLevel: "Clinical",
    },
    {
      id: 6,
      role: "Case Manager",
      firstName: "Noah",
      lastName: "Davis",
      userId: "usr1006",
      department: "Case Management",
      location: "South Suburban",
      status: "Pending",
      lastLogin: "2025-06-21 11:00 AM",
      accessLevel: "Restricted",
    },
    {
      id: 7,
      role: "Nurse",
      firstName: "Ava",
      lastName: "Garcia",
      userId: "usr1007",
      department: "Nursing",
      location: "Downtown",
      status: "Active",
      lastLogin: "2025-06-28 06:30 AM",
      accessLevel: "Clinical",
    },
    {
      id: 8,
      role: "IT Support",
      firstName: "William",
      lastName: "Martins",
      userId: "usr1008",
      department: "IT",
      location: "HQ",
      status: "Active",
      lastLogin: "2025-06-27 01:10 PM",
      accessLevel: "Technical",
    },
    {
      id: 9,
      role: "Billing Specialist",
      firstName: "Sophia",
      lastName: "Lee",
      userId: "usr1009",
      department: "Finance",
      location: "West Campus",
      status: "Inactive",
      lastLogin: "2025-06-10 03:45 PM",
      accessLevel: "Billing",
    },
    {
      id: 10,
      role: "Admin",
      firstName: "James",
      lastName: "White",
      userId: "usr1010",
      department: "Administration",
      location: "Chicago North",
      status: "Active",
      lastLogin: "2025-06-29 09:00 AM",
      accessLevel: "Full",
    },
    {
      id: 11,
      role: "Therapist",
      firstName: "Charlotte",
      lastName: "Moore",
      userId: "usr1011",
      department: "Therapy",
      location: "South Suburban",
      status: "Active",
      lastLogin: "2025-06-27 08:25 AM",
      accessLevel: "Clinical",
    },
    {
      id: 12,
      role: "Physician",
      firstName: "Benjamin",
      lastName: "Taylor",
      userId: "usr1012",
      department: "Medicine",
      location: "Downtown",
      status: "Active",
      lastLogin: "2025-06-28 12:05 PM",
      accessLevel: "Clinical",
    },
    {
      id: 13,
      role: "Nurse",
      firstName: "Amelia",
      lastName: "Jackson",
      userId: "usr1013",
      department: "Nursing",
      location: "Northwest Center",
      status: "Pending",
      lastLogin: "2025-06-24 07:40 AM",
      accessLevel: "Clinical",
    },
    {
      id: 14,
      role: "Admin",
      firstName: "Lucas",
      lastName: "Martin",
      userId: "usr1014",
      department: "HR",
      location: "Downtown",
      status: "Active",
      lastLogin: "2025-06-22 03:20 PM",
      accessLevel: "Full",
    },
    {
      id: 15,
      role: "Case Manager",
      firstName: "Mia",
      lastName: "Thompson",
      userId: "usr1015",
      department: "Case Management",
      location: "HQ",
      status: "Active",
      lastLogin: "2025-06-27 02:00 PM",
      accessLevel: "Restricted",
    },
    {
      id: 16,
      role: "Nurse",
      firstName: "Ethan",
      lastName: "Andrews",
      userId: "usr1016",
      department: "Nursing",
      location: "South Suburban",
      status: "Active",
      lastLogin: "2025-06-29 08:00 AM",
      accessLevel: "Clinical",
    },
    {
      id: 17,
      role: "Therapist",
      firstName: "Grace",
      lastName: "Lopez",
      userId: "usr1017",
      department: "Rehabilitation",
      location: "Chicago North",
      status: "Active",
      lastLogin: "2025-06-28 10:00 AM",
      accessLevel: "Clinical",
    },
    {
      id: 18,
      role: "Billing Specialist",
      firstName: "Logan",
      lastName: "Harris",
      userId: "usr1018",
      department: "Finance",
      location: "Downtown",
      status: "Inactive",
      lastLogin: "2025-06-01 09:30 AM",
      accessLevel: "Billing",
    },
    {
      id: 19,
      role: "Case Manager",
      firstName: "Isabella",
      lastName: "Clark",
      userId: "usr1019",
      department: "Case Management",
      location: "West Campus",
      status: "Pending",
      lastLogin: "2025-06-20 10:10 AM",
      accessLevel: "Restricted",
    },
    {
      id: 20,
      role: "Admin",
      firstName: "Henry",
      lastName: "Lewis",
      userId: "usr1020",
      department: "Administration",
      location: "HQ",
      status: "Active",
      lastLogin: "2025-06-28 04:15 PM",
      accessLevel: "Full",
    },
    {
      id: 21,
      role: "Physician",
      firstName: "Ella",
      lastName: "Walker",
      userId: "usr1021",
      department: "Medicine",
      location: "Chicago North",
      status: "Active",
      lastLogin: "2025-06-26 11:30 AM",
      accessLevel: "Clinical",
    },
    {
      id: 22,
      role: "IT Support",
      firstName: "Daniel",
      lastName: "Young",
      userId: "usr1022",
      department: "IT",
      location: "HQ",
      status: "Active",
      lastLogin: "2025-06-29 09:10 AM",
      accessLevel: "Technical",
    },
    {
      id: 23,
      role: "Billing Specialist",
      firstName: "Aria",
      lastName: "Allen",
      userId: "usr1023",
      department: "Finance",
      location: "South Suburban",
      status: "Active",
      lastLogin: "2025-06-28 02:50 PM",
      accessLevel: "Billing",
    },
    {
      id: 24,
      role: "Therapist",
      firstName: "Sebastian",
      lastName: "Scott",
      userId: "usr1024",
      department: "Therapy",
      location: "Downtown",
      status: "Inactive",
      lastLogin: "2025-05-18 12:00 PM",
      accessLevel: "Clinical",
    },
    {
      id: 25,
      role: "Case Manager",
      firstName: "Scarlett",
      lastName: "King",
      userId: "usr1025",
      department: "Case Management",
      location: "West Campus",
      status: "Active",
      lastLogin: "2025-06-28 01:45 PM",
      accessLevel: "Restricted",
    },
    {
      id: 26,
      role: "Admin",
      firstName: "Jack",
      lastName: "Wright",
      userId: "usr1026",
      department: "HR",
      location: "Downtown",
      status: "Active",
      lastLogin: "2025-06-29 10:25 AM",
      accessLevel: "Full",
    },
    {
      id: 27,
      role: "Nurse",
      firstName: "Luna",
      lastName: "Hill",
      userId: "usr1027",
      department: "Nursing",
      location: "South Suburban",
      status: "Active",
      lastLogin: "2025-06-28 07:15 AM",
      accessLevel: "Clinical",
    },
    {
      id: 28,
      role: "Physician",
      firstName: "Owen",
      lastName: "Baker",
      userId: "usr1028",
      department: "Medicine",
      location: "Chicago North",
      status: "Active",
      lastLogin: "2025-06-29 08:30 AM",
      accessLevel: "Clinical",
    },
    {
      id: 29,
      role: "IT Support",
      firstName: "Chloe",
      lastName: "Green",
      userId: "usr1029",
      department: "IT",
      location: "HQ",
      status: "Active",
      lastLogin: "2025-06-29 10:50 AM",
      accessLevel: "Technical",
    },
    {
      id: 30,
      role: "Billing Specialist",
      firstName: "Matthew",
      lastName: "Adams",
      userId: "usr1030",
      department: "Finance",
      location: "West Campus",
      status: "Inactive",
      lastLogin: "2025-06-15 03:05 PM",
      accessLevel: "Billing",
    }
];


const insuranceColumns = [
    { key: "name", label: "Payer Name" },
    { key: "payerId", label: "Payer ID" },
    { key: "type", label: "Insurance Type" },
    { key: "contact", label: "Contact Person" },
    { key: "phone", label: "Phone" },
    { key: "email", label: "Email" },
    { key: "status", label: "Status" },
];

const insuranceRows = [
    {
        id: 1,
        name: "Blue Cross Blue Shield",
        payerId: "BCBS123",
        type: "Commercial",
        contact: "Linda Carter",
        phone: "312-555-1234",
        email: "linda@bcbs.com",
        status: "Active"
    },
    {
        id: 2,
        name: "Medicare",
        payerId: "MCARE456",
        type: "Government",
        contact: "Mark Evans",
        phone: "800-633-4227",
        email: "support@medicare.gov",
        status: "Active"
    }
];

const cosignerColumns = [
    { key: "name", label: "Full Name" },
    { key: "employeeId", label: "Employee ID" },
    { key: "designation", label: "Designation" },
    { key: "department", label: "Department" },
    { key: "status", label: "Status" },
];

const cosignerRows = [
    {
        id: 1,
        name: "Dr. Rachel Adams",
        employeeId: "EMP2001",
        designation: "Senior Therapist",
        department: "Rehabilitation",
        status: "Active"
    },
    {
        id: 2,
        name: "Dr. Tom Bradley",
        employeeId: "EMP2002",
        designation: "Consultant",
        department: "Nursing",
        status: "Inactive"
    }
];

const caseManagerColumns = [
    { key: "name", label: "Name" },
    { key: "caseId", label: "Case ID" },
    { key: "assignedFacility", label: "Assigned Facility" },
    { key: "email", label: "Email" },
    { key: "phone", label: "Phone" },
    { key: "status", label: "Status" },
];

const caseManagerRows = [
    {
        id: 1,
        name: "Sarah Bennett",
        caseId: "CMGR001",
        assignedFacility: "Chicago North",
        email: "sarah.b@hospital.org",
        phone: "773-123-9876",
        status: "Active"
    },
    {
        id: 2,
        name: "George Lewis",
        caseId: "CMGR002",
        assignedFacility: "South Suburban",
        email: "george.l@hospital.org",
        phone: "773-222-6789",
        status: "Inactive"
    }
];

const physicianColumns = [
    { key: "name", label: "Name" },
    { key: "physicianId", label: "Physician ID" },
    { key: "specialty", label: "Specialty" },
    { key: "facility", label: "Facility" },
    { key: "email", label: "Email" },
    { key: "phone", label: "Phone" },
    { key: "status", label: "Status" },
];

const physicianRows = [
    {
        id: 1,
        name: "Dr. Emily Zhang",
        physicianId: "PHY1001",
        specialty: "Cardiology",
        facility: "Chicago North",
        email: "emily.z@clinic.com",
        phone: "312-222-3344",
        status: "Active"
    },
    {
        id: 2,
        name: "Dr. James King",
        physicianId: "PHY1002",
        specialty: "Orthopedics",
        facility: "South Suburban",
        email: "james.k@clinic.com",
        phone: "312-999-7788",
        status: "Active"
    }
];

const referralColumns = [
    { key: "name", label: "Referral Name" },
    { key: "referralId", label: "Referral ID" },
    { key: "type", label: "Type" },
    { key: "organization", label: "Organization" },
    { key: "contact", label: "Contact Person" },
    { key: "status", label: "Status" },
];

const referralRows = [
    {
        id: 1,
        name: "Family Health Network",
        referralId: "REF001",
        type: "Clinic",
        organization: "FHN",
        contact: "Nina Wells",
        status: "Active"
    },
    {
        id: 2,
        name: "South End Hospital",
        referralId: "REF002",
        type: "Hospital",
        organization: "SEH",
        contact: "Michael Reed",
        status: "Inactive"
    }
];

const billingColumns = [
    { key: "code", label: "Code" },
    { key: "description", label: "Description" },
    { key: "category", label: "Category" },
    { key: "rate", label: "Rate ($)" },
    { key: "status", label: "Status" },
];

const billingRows = [
    {
        id: 1,
        code: "BIL100",
        description: "Initial Consultation",
        category: "General",
        rate: 150,
        status: "Active"
    },
    {
        id: 2,
        code: "BIL200",
        description: "Follow-up Visit",
        category: "General",
        rate: 100,
        status: "Active"
    }
];

const libraryMap = {
    "Users": {
        columns: userColumns,
        rows: userRows,
        filterableKeys: ["role", "department", "status", "accessLevel"],
        iconMap: {
            role: <WorkOutlineIcon />,
            department: <ApartmentIcon />,
            status: <BadgeIcon />,
            accessLevel: <AdminPanelSettingsIcon />
        },
        colorMap: {
            role: "text-green-600",
            department: "text-indigo-500",
            status: "text-red-500",
            accessLevel: "text-amber-600"
        }
    },
    "Payer/Insurance": {
        columns: insuranceColumns,
        rows: insuranceRows,
        filterableKeys: ["type", "status"],
        iconMap: {
            type: <LocalAtmIcon />,
            status: <BadgeIcon />
        },
        colorMap: {
            type: "text-blue-600",
            status: "text-green-500"
        }
    },
    "Cosigners": {
        columns: cosignerColumns,
        rows: cosignerRows,
        filterableKeys: ["designation", "status"],
        iconMap: {
            designation: <WorkOutlineIcon />,
            status: <BadgeIcon />
        },
        colorMap: {
            designation: "text-purple-500",
            status: "text-green-600"
        }
    },
    "Case Managers Info": {
        columns: caseManagerColumns,
        rows: caseManagerRows,
        filterableKeys: ["assignedFacility", "status"],
        iconMap: {
            assignedFacility: <ApartmentIcon />,
            status: <BadgeIcon />
        },
        colorMap: {
            assignedFacility: "text-orange-500",
            status: "text-teal-600"
        }
    },
    "Physicians": {
        columns: physicianColumns,
        rows: physicianRows,
        filterableKeys: ["specialty", "facility", "status"],
        iconMap: {
            specialty: <LocalHospitalIcon />,
            facility: <ApartmentIcon />,
            status: <BadgeIcon />
        },
        colorMap: {
            specialty: "text-red-600",
            facility: "text-indigo-600",
            status: "text-green-600"
        }
    },
    "Referral Source": {
        columns: referralColumns,
        rows: referralRows,
        filterableKeys: ["type", "status"],
        iconMap: {
            type: <ShareIcon />,
            status: <BadgeIcon />
        },
        colorMap: {
            type: "text-teal-600",
            status: "text-orange-600"
        }
    },
    "Billing Code": {
        columns: billingColumns,
        rows: billingRows,
        filterableKeys: ["category", "status"],
        iconMap: {
            category: <ReceiptIcon />,
            status: <BadgeIcon />
        },
        colorMap: {
            category: "text-indigo-600",
            status: "text-green-600"
        }
    }
};

const librariesData = [
    { name: 'services', icon: <MedicalInformationOutlinedIcon fontSize='small' className='text-blue-500' /> },
    { name: 'Users', icon: <AccountCircleIcon fontSize='small' className='text-blue-500' /> },
    { name: 'Payer/Insurance', icon: <LocalAtmIcon fontSize='small' className='text-green-500' /> },
    { name: 'Cosigners', icon: <GroupIcon fontSize='small' className='text-purple-500' /> },
    { name: 'Case Managers Info', icon: <SupportAgentIcon fontSize='small' className='text-orange-500' /> },
    { name: 'Physicians', icon: <LocalHospitalIcon fontSize='small' className='text-red-500' /> },
    { name: 'Referral Source', icon: <ShareIcon fontSize='small' className='text-teal-500' /> },
    { name: 'Billing Code', icon: <ReceiptIcon fontSize='small' className='text-indigo-500' /> }
];

const Libraries = () => {
    const [selected, setSelected] = useState([]);
    const [activeTab, setActiveTab] = useState('Users');
    const [rows, setRows] = useState(userRows);
    const [columns, setColumns] = useState(userColumns);
    const [filterableKeys, setFilterableKeys] = useState(["role", "department", "status", "accessLevel"]);
    const [iconMap, setIconMap] = useState(libraryMap["Users"].iconMap);
    const [colorMap, setColorMap] = useState(libraryMap["Users"].colorMap);

    const [showRoleModal, setShowRoleModal] = useState(false);
    const [showNewUseModal, setShowNewUserModal] = useState(false);
    const [showEditUserModal, setShowEditUserModal] = useState(false);
    const [showNewPayerModal, setShowNewPayerModal] = useState(false);
    const [showEditPayerModal, setShowEditPayerModal] = useState(false);
    const [showNewCosignerModal, setShowNewCosignerModal] = useState(false);
    const [showEditCosignerModal, setShowEditCosignerModal] = useState(false);
    const [showNewCaseManagerModal, setShowNewCaseManagerModal] = useState(false);
    const [showEditCaseManagerModal, setShowEditCaseManagerModal] = useState(false);
    const [showNewPhysicianModal, setShowNewPhysicianModal] = useState(false);
    const [showEditPhysicianModal, setShowEditPhysicianModal] = useState(false);
    const [showNewReferralModal, setShowNewReferralModal] = useState(false);
    const [showEditReferralModal, setShowEditReferralModal] = useState(false);

    const handleChangeLibrary = (name) => {
        setActiveTab(name);
        const library = libraryMap[name];
        if (!library) return;

        setRows(library.rows);
        setColumns(library.columns);
        setFilterableKeys(library.filterableKeys || []);
        setIconMap(library.iconMap || {});
        setColorMap(library.colorMap || {});
    };

    
    const handleCreateNew = () => {
        activeTab === 'Users' ? setShowNewUserModal(true):
        activeTab === 'Payer/Insurance' ? setShowNewPayerModal(true):
        activeTab === 'Cosigners' ? setShowNewCosignerModal(true):
        activeTab === 'Case Managers Info' ? setShowNewCaseManagerModal(true):
        activeTab === 'Physicians' ? setShowNewPhysicianModal(true):
        activeTab === 'Referral Source' ? setShowNewReferralModal(true):
        null
    }
    const handleEdit = () => {
        activeTab === 'Users' ? setShowEditUserModal(true):
        activeTab === 'Payer/Insurance' ? setShowEditPayerModal(true):
        activeTab === 'Cosigners' ? setShowEditCosignerModal(true):
        activeTab === 'Case Managers Info' ? setShowEditCaseManagerModal(true):
        activeTab === 'Physicians' ? setShowEditPhysicianModal(true):
        activeTab === 'Referral Source' ? setShowEditReferralModal(true):
        null
    }

    const [isOpen , setIsOpen] = useState(false);


    return (
        <div className="w-full p-4 space-y-4">
            {/* Navigation Icons */}
            <nav className="w-full border-b border-gray-200 bg-white fixed top-10.5 z-30">
                {/* Desktop Navigation */}
                <ul className="hidden md:flex gap-2 px-4 py-2">
                    {librariesData.map((item, index) => (
                    <li key={index}>
                        <button
                        onClick={() => handleChangeLibrary(item.name)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${activeTab === item.name ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-gray-900'}`}>
                            <span >{item.icon}</span>
                            <span className="text-[13px]">{item.name}</span>
                        </button>
                    </li>
                    ))}
                </ul>

                {/* Mobile Menu Button */}
                <div className="flex md:hidden py-2"> 
                    <button
                    onClick={() => setIsOpen(true)}
                    className="flex items-center gap-2 text-gray-700 hover:text-gray-900">
                        <span className="text-xl">☰</span> 
                        <span className="text-sm font-medium">Menu</span>
                    </button>
                </div>

            {/* Mobile Drawer */}
            <div
                className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-50 
                ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex justify-between items-center px-4 py-3 border-b">
                <span className="font-semibold text-gray-800">Navigation</span>
                <button
                    onClick={() => setIsOpen(false)}
                    className="text-xl text-gray-600 hover:text-gray-900">
                    ✕
                </button>
                </div>

                <ul className="flex flex-col gap-2 p-4">
                {librariesData.map((item, index) => (
                    <li key={index}>
                    <button
                        onClick={() => {
                        handleChangeLibrary(item.name);
                        setIsOpen(false);
                        }}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200
                        ${activeTab === item.name ? 'bg-blue-50 text-blue-600': 'text-gray-700 hover:bg-gray-100'}`}>
                        <span className="text-lg">{item.icon}</span>
                        <span>{item.name}</span>
                    </button>
                    </li>
                ))}
                </ul>
            </div>

            {/* Overlay */}
            {isOpen && (
                <div
                onClick={() => setIsOpen(false)}
                className="fixed inset-0 bg-black/40 z-40"
                />
            )}
            </nav>
    
            {activeTab === 'services' ? <ServicesPage />:
                <>
                    {/* Filtered Table */}
                    <DataTableWithFilters
                        columns={columns}
                        rows={rows}
                        filterableKeys={filterableKeys}
                        iconMap={iconMap}
                        colorMap={colorMap}
                        selected={selected} 
                        setSelected={setSelected}/>
                    
                    <div className='w-full  flex items-center justify-between'>
                        <div className='flex flex-row items-center gap-2'>
                            <LegendToggleIcon  className='text-red-600'/>
                            <span className='text-blue-700 font-bold'>Legend</span>
                        </div>
                        <div className='flex flex-row gap-2 items-center'>

                            {activeTab === 'Users' && userRolesAndPermissions?.manageUsers && (
                                <button onClick={() => setShowRoleModal(true)} className='px-2 py-1 text-[14px] text-white font-[600] bg-yellow-500 cursor-pointer rounded-sm'>Roles</button>
                            )}
                            <button onClick={handleCreateNew} 
                            className={`${activeTab === 'Users' && !userRolesAndPermissions?.manageUsers && 'hidden'} 
                            px-2 py-1 text-[14px] text-white font-[600] bg-green-500 cursor-pointer rounded-sm`}>
                            New</button>
                            <button onClick={handleEdit} 
                            className={`
                                ${activeTab === 'Users' && !userRolesAndPermissions?.manageUsers && 'hidden'} 
                                px-2 py-1 text-[14px] text-white font-[600] bg-blue-500 cursor-pointer rounded-sm`}>Edit</button>
                            <button className='px-2 py-1 text-[14px] text-white font-[600] bg-red-500 cursor-pointer rounded-sm'>Close</button>
                        </div>
                    </div>
                </>
            }
            <RolesModal showModal={showRoleModal} setShowModal={setShowRoleModal} users={selected} />
            <NewUserModal showModal={showNewUseModal} setShowModal={setShowNewUserModal}/>
            <EditUserModal showModal={showEditUserModal} setShowModal={setShowEditUserModal} users={selected} />
            <NewPayerModal showModal={showNewPayerModal} setShowModal={setShowNewPayerModal}/>
            <EditPayerModal showModal={showEditPayerModal} setShowModal={setShowEditPayerModal} payers={selected} />
            <CreateCosignerModal showModal={showNewCosignerModal} setShowModal={setShowNewCosignerModal}/>
            <EditCosignerModal showModal={showEditCosignerModal} setShowModal={setShowEditCosignerModal} cosigners={selected} />
            <CreateCaseManagerModal showModal={showNewCaseManagerModal} setShowModal={setShowNewCaseManagerModal}/>
            <EditCaseManagerModal showModal={showEditCaseManagerModal} setShowModal={setShowEditCaseManagerModal} caseManagers={selected} />
            <CreatePhysicianModal showModal={showNewPhysicianModal} setShowModal={setShowNewPhysicianModal}/>
            <EditPhysicianModal showModal={showEditPhysicianModal} setShowModal={setShowEditPhysicianModal} physicians={selected} />
            <CreateReferralSourceModal showModal={showNewReferralModal} setShowModal={setShowNewReferralModal}/>
            <EditReferralSourceModal showModal={showEditReferralModal} setShowModal={setShowEditReferralModal} referrals={selected} />
        </div>
    );
};

export default Libraries;
