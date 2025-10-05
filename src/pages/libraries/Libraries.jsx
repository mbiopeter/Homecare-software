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
import { CreateCaseManagerModal, CreateCosignerModal, CreatePhysicianModal, CreateReferralSourceModal, EditCaseManagerModal, EditCosignerModal, EditPayerModal, EditPhysicianModal,CreatePharmacyModal, EditReferralSourceModal, EditUserModal, NewPayerModal, NewUserModal, RolesModal } from './LibarariesModal';
import { handleFetchSpecificUser, userRolesAndPermissions } from '../../Roles';
import MedicalInformationOutlinedIcon from '@mui/icons-material/MedicalInformationOutlined';
import ServicesPage from '../service/ServicesPage';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import { ArrowDownTrayIcon, ArrowPathIcon, PlusIcon } from '@heroicons/react/24/outline';
import Permisions from './Permisions';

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
            <div className="overflow-auto h-[60vh] ">
                <table className="min-w-full text-sm border text-left">
                    <thead className="font-semibold table-background-color sticky top-0 left-0 z-2 text-gray-600">
                        <tr className=" capitalize">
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
                    <tbody className='background-color '>
                        {rows.map((row) => {
                            const selectedRow = isRowSelected(row);
                            return (
                                <tr
                                    key={row.id}
                                    className={`border-t border-gray-700 hover:bg-blue-50 ${selectedRow ? 'bg-purple-100' : ''}`}
                                    onClick={() => enableSelection && handleRowClick(row)}>
                                    {enableSelection && (
                                        <td className="p-2">
                                            <input
                                                type="checkbox"
                                                checked={selectedRow}
                                                onChange={() => {
                                                    e.stopPropagation(); 
                                                    handleRowClick(row)}
                                                }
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

    const resetFilters = () => {
        setFilters({ search: '', ...Object.fromEntries(filterableKeys.map(k => [k, ''])) });
    };

    const exportToCsv = () => {
        const header = columns.map(col => col.key);
        const rowsToExport = filteredRows.map(row => header.map(key => {
            const value = row[key];
            if (Array.isArray(value)) {
                return `"${value.join(', ')}"`;
            }
            return `"${value}"`;
        }).join(',')).join('\n');

        const csvContent = "data:text/csv;charset=utf-8," + header.join(',') + '\n' + rowsToExport;
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "data_export.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="flex flex-col items-center p-2 ">
            <div className="w-full">
                {/* Header and Filters Section */}
                <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between p-2 mb-6 border background-color">
                    <div className="flex flex-wrap gap-4 items-center mb-4 md:mb-0">
                        {/* Search Input */}
                        <div>
                            <label className="text-[12px] font-medium text-black block">Search</label>
                            <input
                                type="text"
                                placeholder="Search all notes..."
                                className="retro-input w-35 text-[12px]"
                                value={filters.search}
                                onChange={(e) => updateFilter('search', e.target.value)}
                            />
                        </div>
                        {/* Dynamic Filters */}
                        {filterableKeys.map((key) => (
                            <div key={key}>
                                <label className="text-[12px] font-medium text-black block capitalize">{key}</label>
                                <select
                                    className="retro-input w-35 text-[12px]"
                                    value={filters[key]}
                                    onChange={(e) => updateFilter(key, e.target.value)}>
                                    <option value="">All</option>
                                    {unique(key).map((value) => (
                                        <option key={value} value={value}>{value}</option>
                                    ))}
                                </select>
                            </div>
                        ))}
                    </div>
                    {/* Action Buttons */}
                    <div className="flex flex-row gap-4 items-center mt-4 md:mt-0">
                        <button className="flex items-center retro-btn text-[12px]" onClick={exportToCsv}>
                            <ArrowDownTrayIcon className="h-4 w-4 mr-2" />
                            Export CSV
                        </button>
                        <button className="flex items-center retro-btn text-[12px]" onClick={resetFilters}>
                            <ArrowPathIcon className="h-4 w-4 mr-1" />
                            Reset
                        </button>
                    </div>
                </div>

                {/* Main Table Section */}
                <div className="overflow-hidden">
                    <DataTable
                        columns={columns}
                        rows={filteredRows}
                        enableSelection={enableSelection}
                        selected={selected}
                        setSelected={setSelected}
                    />
                </div>
            </div>
        </div>
    );
};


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
    { key: "prescriberName", label: "Prescriber Name" },
    { key: "name", label: "Name" },
    { key: "npi", label: "NPI" },
    { key: "dea", label: "DEA" },
    { key: "phone", label: "Phone" },
    { key: "address", label: "Address" }
];

const physicianRows = [
    {
        id: 1,
        prescriberName: "Dr. Emily Zhang",
        name: "Emily Zhang",
        npi: "NPI1001",
        dea: "DEA1001",
        phone: "312-222-3344",
        address: "Chicago North"
    },
    {
        id: 2,
        prescriberName: "Dr. James King",
        name: "James King",
        npi: "NPI1002",
        dea: "DEA1002",
        phone: "312-999-7788",
        address: "South Suburban"
    }
];

// Columns
const pharmacyColumns = [
    { key: "name", label: "Name" },
    { key: "ncpdp", label: "NCPDP" },
    { key: "phone", label: "Phone" },
    { key: "address", label: "Address" }
];

// Example Rows
const pharmacyRows = [
    {
        id: 1,
        name: "CVS Pharmacy",
        ncpdp: "NCPDP1001",
        phone: "312-555-1212",
        address: "123 Main St, Chicago, IL"
    },
    {
        id: 2,
        name: "Walgreens",
        ncpdp: "NCPDP1002",
        phone: "312-555-3434",
        address: "456 Oak St, Chicago, IL"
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
    "Pharmacy": {
        columns: pharmacyColumns,
        rows: pharmacyRows,
        filterableKeys: ["specialty", "facility", "status"],
        iconMap: {
            specialty: <LocalHospitalIcon />,
            facility: <ApartmentIcon />,
            status: <BadgeIcon />
        },
        colorMap: {
            specialty: "text-green-600",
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
    { name: 'services', icon: <MedicalInformationOutlinedIcon fontSize='small' className='text-yellow-500' /> },
    { name: 'Users', icon: <AccountCircleIcon fontSize='small' className='text-green-500' /> },
    { name: 'Payer/Insurance', icon: <LocalAtmIcon fontSize='small' className='text-green-500' /> },
    { name: 'Cosigners', icon: <GroupIcon fontSize='small' className='text-purple-500' /> },
    { name: 'Case Managers Info', icon: <SupportAgentIcon fontSize='small' className='text-orange-500' /> },
    { name: 'Physicians', icon: <LocalHospitalIcon fontSize='small' className='text-red-500' /> },
    { name: 'Pharmacy', icon: <LocalHospitalIcon fontSize='small' className='text-red-500' /> },
    { name: 'Referral Source', icon: <ShareIcon fontSize='small' className='text-teal-500' /> },
    { name: 'Billing Code', icon: <ReceiptIcon fontSize='small' className='text-yellow-500' /> },
];

const Libraries = () => {
    const [selected, setSelected] = useState([]);
    const [activeTab, setActiveTab] = useState(
        localStorage.getItem("settingsTab") || "Users"
    );
    const [rows, setRows] = useState(pharmacyRows);
    const [columns, setColumns] = useState(pharmacyColumns);

    const [filterableKeys, setFilterableKeys] = useState([
        "role",
        "department",
        "status",
    ]);
    const [iconMap, setIconMap] = useState(libraryMap["Pharmacy"].iconMap);
    const [colorMap, setColorMap] = useState(libraryMap["Pharmacy"].colorMap);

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
    const [showNewPharmacyModal, setShowNewPharmacyModal] = useState(false);
    const [showNewReferralModal, setShowNewReferralModal] = useState(false);
    const [showEditReferralModal, setShowEditReferralModal] = useState(false);


    const handleCreateNew = () => {
        switch (activeTab) {
            case "Users":
                setShowNewUserModal(true);
                break;
            case "Payers":
                setShowNewPayerModal(true);
                break;
            case "Cosigners":
                setShowNewCosignerModal(true);
                break;
            case "Case Managers":
                setShowNewCaseManagerModal(true);
                break;
            case "Physicians":
                setShowNewPhysicianModal(true);
                break;
            case "Pharmacy":
                setShowNewPharmacyModal(true);
                break;
            case "Referral Sources":
                setShowNewReferralModal(true);
                break;
            default:
                console.warn(`No "New" modal defined for ${activeTab}`);
        }
    };

    const handleEdit = () => {
        switch (activeTab) {
            case "Users":
                setShowEditUserModal(true);
                break;
            case "Payers":
                setShowEditPayerModal(true);
                break;
            case "Cosigners":
                setShowEditCosignerModal(true);
                break;
            case "Case Managers":
                setShowEditCaseManagerModal(true);
                break;
            case "Physicians":
                setShowEditPhysicianModal(true);
                break;
            case "Referral Sources":
                setShowEditReferralModal(true);
                break;
            default:
                console.warn(`No "Edit" modal defined for ${activeTab}`);
        }
    };


    const handleChangeLibrary = (name) => {
        setActiveTab(name);
        localStorage.setItem("settingsTab", name);
        const library = libraryMap[name];
        if (!library) return;

        setRows(library.rows);
        setColumns(library.columns);
        setFilterableKeys(library.filterableKeys || []);
        setIconMap(library.iconMap || {});
        setColorMap(library.colorMap || {});
    };


    return (
        <div className="w-full flex">

            <div className="flex-1 flex-col">
                {/* Navbar at the top */}
                <nav className="w-full border-b border-gray-200 bg-white fixed top-10.5 z-30">
                    <ul className="w-full sticky top-0 z-3 flex overflow-x-auto whitespace-nowrap retro-tab-container flex-row">
                        {librariesData.map((item, index) => (
                            <li key={index}>
                                <button
                                    onClick={() => handleChangeLibrary(item.name)}
                                    className={`px-3 py-1 flex items-center gap-2 font-medium dark-blue-text whitespace-nowrap text-xs ${
                                        activeTab === item.name
                                            ? "retro-tab-active"
                                            : "retro-tab-inactive"
                                    }`}>
                                    <span>{item.icon}</span>
                                    <span className="text-[13px]">{item.name}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Content below navbar */}
                <div className="flex w-full pt-12">
                    {/* Main Display */}
                    <main className="flex-1 p-4">
                        {activeTab === "services" ? (
                            <ServicesPage />
                        ) : activeTab === "Users" ? (
                            <Permisions />
                        ):(
                            <>
                                <DataTableWithFilters
                                    columns={columns}
                                    rows={rows}
                                    filterableKeys={filterableKeys}
                                    iconMap={iconMap}
                                    colorMap={colorMap}
                                    selected={selected}
                                    setSelected={setSelected}/>

                                <div className="flex items-center justify-between mt-4">
                                    <div className="flex flex-row items-center gap-2">
                                        <LegendToggleIcon className="text-red-600" />
                                        <span className="text-blue-700 font-bold">Legend</span>
                                    </div>
                                    <div className="flex flex-row gap-2 items-center">
                                        {activeTab === "Users" &&
                                            <button
                                                onClick={() => setShowRoleModal(true)}
                                                className="retro-btn">
                                                Roles
                                            </button>
                                        }
                                        <button
                                            onClick={handleCreateNew}
                                            className={`retro-btn`}>
                                            New
                                        </button>
                                        <button
                                            onClick={handleEdit}
                                            className={`retro-btn`}>
                                            Edit
                                        </button>
                                        <button className="retro-btn">
                                            Close
                                        </button>
                                    </div>
                                </div>
                            </>
                        )}
                    </main>
                </div>
            </div>


            {/* Modals */}
            <RolesModal
                showModal={showRoleModal}
                setShowModal={setShowRoleModal}
                users={selected}
            />
            <NewUserModal
                showModal={showNewUseModal}
                setShowModal={setShowNewUserModal}
            />
            <EditUserModal
                showModal={showEditUserModal}
                setShowModal={setShowEditUserModal}
                users={selected}
            />
            <NewPayerModal
                showModal={showNewPayerModal}
                setShowModal={setShowNewPayerModal}
            />
            <EditPayerModal
                showModal={showEditPayerModal}
                setShowModal={setShowEditPayerModal}
                payers={selected}
            />
            <CreateCosignerModal
                showModal={showNewCosignerModal}
                setShowModal={setShowNewCosignerModal}
            />
            <EditCosignerModal
                showModal={showEditCosignerModal}
                setShowModal={setShowEditCosignerModal}
                cosigners={selected}
            />
            <CreateCaseManagerModal
                showModal={showNewCaseManagerModal}
                setShowModal={setShowNewCaseManagerModal}
            />
            <EditCaseManagerModal
                showModal={showEditCaseManagerModal}
                setShowModal={setShowEditCaseManagerModal}
                caseManagers={selected}
            />
            <CreatePhysicianModal
                showModal={showNewPhysicianModal}
                setShowModal={setShowNewPhysicianModal}
            />
            <EditPhysicianModal
                showModal={showEditPhysicianModal}
                setShowModal={setShowEditPhysicianModal}
                physicians={selected}
            />
            <CreatePharmacyModal
                showModal={showNewPharmacyModal}
                setShowModal={setShowNewPharmacyModal}
                physicians={selected}
            />
            <CreateReferralSourceModal
                showModal={showNewReferralModal}
                setShowModal={setShowNewReferralModal}
            />
            <EditReferralSourceModal
                showModal={showEditReferralModal}
                setShowModal={setShowEditReferralModal}
                referrals={selected}
            />
        </div>
    );
};

export default Libraries;