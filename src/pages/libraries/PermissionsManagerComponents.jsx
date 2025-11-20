import React, { useEffect, useState,useRef } from 'react';
import { RetroModal } from '../../components/RetroModal';
import {
    Puzzle,
    Folder,
    Lock,
    Settings,
    ScrollText,
    Edit2, 
    Users, 
    Key, 
    Grid, 
    Shield, 
    Eye, 
    Trash2
} from 'lucide-react';
import Loader from '../../components/Loader';
import axios from 'axios';
import { motion, AnimatePresence } from "framer-motion"; 

export const AllAppPermissions = [
    {
        resource: 'Dashboard',
        permissions: [
            { name: 'View Dashboard Home' },
            { name: 'View Financial Dashboard (Gross Revenue/Profit)' },
        ]
    },
    {
        resource: 'Clients',
        permissions: [
            { name: 'View All Clients List' },
            { name: 'Create Clients' },
            { name: 'Edit Clients'},
            { name: 'Delete Clients' },
            { name: 'View Referrals' },
            { name: 'View Client Vitals' },
            { name: 'View Client Calendar' },
            { name: 'View Client Alerts' },
            { name: 'View Client Healthcare' },
            { name: 'View Client Documents' },
            { name: 'View Client Services' },
        ]
    },
    {
        resource: 'Client Profile',
        permissions: [
            { name: 'View Profile Dashboard' },
            { name: 'View Profile ' },
            { name: 'View Orders' },
            { name: 'View Health History' },
            { name: 'View Med Diagnosis ' },
            { name: 'View Allergy Information' },
            { name: 'View Immune Status' },
            { name: 'View MDS (Minimum Data Set)' },
            { name: 'View Assessments' },
            { name: 'View Progress Notes' },
            { name: 'View Care Plan' },
            { name: 'View Insights' },
        ]
    },
    {
        resource: 'Client POC (Plan of Care) & Administration',
        permissions: [
            { name: 'View POC Vitals' },
            { name: 'View POC ADLs' },
            { name: 'View POC EMAR' },
            { name: 'View POC Progress Notes' },
            { name: 'View POC General Notes' },
            { name: 'View POC Incidents' },
            { name: 'View Medication Administration (Due/Overdue/PRN)' },
            { name: 'Perform Medication Administration (Give/Snooze/Verify)' },
            { name: 'Create New Incident' },
            { name: 'Edit Incident'},
            { name: 'Delete Incident'},
            { name: 'Review/Resolve Incident'},
        ]
    },
    {
        resource: 'Client Responsive Parties & Financial',
        permissions: [
            { name: 'View Family Contacts' },
            { name: 'View POA (Power of Attorney)' },
            { name: 'View Billing Contacts' },
            { name: 'Edit Responsive Parties (Add/Edit)'},
            { name: 'View Client Billing' },
            { name: 'View Client Wallet/Insurance' },
            { name: 'View Client Transactions' },
            { name: 'View Total Billed/Paid to Date/Outstanding Balance' },
        ]
    },
    {
        resource: 'Caregivers',
        permissions: [
            { name: 'View All Caregivers List' },
            { name: 'Create Caregivers'},
            { name: 'Edit Caregivers'},
            { name: 'Delete Caregivers'},
            { name: 'View Caregiver Profile (Personal Information)' },
            { name: 'View Caregiver ClockIn/Care Information' },
            { name: 'View Caregiver Certifications & Evaluations' },
            { name: 'View Caregiver Availability Blocks' },
            { name: 'View Caregiver Pay Details' },
            { name: 'View Caregiver Documents' },
            { name: 'View Caregiver Forms' },
            { name: 'View Caregiver Reports' },
        ]
    },
    {
        resource: 'Scheduling & Visits',
        permissions: [
            { name: 'View Client Schedule' },
            { name: 'View Real Time Visit View' },
            { name: 'View Scheduled Visits' },
            { name: 'Create Schedule/Visit'},
            { name: 'Edit Schedule/Visit'},
            { name: 'Export/Print Visits' },
        ]
    },
    {
        resource: 'Payroll & Billing Administration',
        permissions: [
            { name: 'View Payroll/Billing Menu' },
            { name: 'View Billing Dashboard (Overview)' },
            { name: 'View Invoices' },
            { name: 'View Service Logs' },
            { name: 'View Payers' },
            { name: 'View Billing Reports' },
            { name: 'View Payroll Dashboard' },
        ]
    },
    {
        resource: 'System Management & Settings',
        permissions: [
            { name: 'View Help' },
            { name: 'Manage System Settings' },
            { name: 'Manage System Permissions' },
            { name: 'Manage Users' },
            { name: 'Manage Payer/Insurance' },
            { name: 'Manage Cosigners' },
            { name: 'Manage Case Managers Info' },
            { name: 'Manage Physicians' },
            { name: 'Manage Pharmacy' },
            { name: 'Manage Referral Source' },
            { name: 'Manage Billing Code' },
            { name: 'Manage Services' },
        ]
    },
];

const handleFetchRoles = async (setLoading) => {
    setLoading(true);
    try{
        const response = await axios.get(
            "https://api.clockincare.com/Permission/Size1/list",
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
            }
        );
        return response.data;
    }catch(error){
        console.log(error);
    }finally{
        setLoading(false);
    }
}

export const TopNav = ({ onExport, onImportClick, onSeed }) => {
    return (
        <header className="sticky top-0 background-color border">
            <div className="mx-auto px-2 py-3 flex items-center justify-between">
                <div className="hidden md:flex items-center gap-3">
                    <div className="h-8 w-8  bg-slate-900 text-white grid place-items-center text-sm font-bold">UE</div>
                    <div>
                        <h1 className="text-lg font-semibold leading-tight">User & Employee Manager</h1>
                        <p className="text-[12px] text-slate-500 -mt-0.5">Users • Groups • Apps • Roles • Permissions • Policies • Audit</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <button id="btnExportJSON" onClick={onExport} className="retro-btn">Export JSON</button>
                    <label className="retro-btn">
                        Import JSON
                        <input type="file" accept="application/json" style={{ display: 'none' }} onChange={onImportClick} />
                    </label>
                </div>
            </div>
        </header>
    );
};

export const Sidebar = ({ activeTab, setTab}) => {
    return (
        <aside className="card h-max lg:sticky lg:max-h-[80vh] min-h-[85vh] border">
            <nav className="space-y-1 text-sm" id="leftNav">
                <button
                    data-tab="users"
                    onClick={() => setTab('users')}
                    className={`navlink w-full text-left flex items-center gap-2 px-3 py-2 ${activeTab === 'users' ? 'background-color border-t border-b font-medium' : ''}`}>
                    <Users className="w-5 h-5" /> Employees/Users
                </button>
                <button
                    data-tab="groups"
                    onClick={() => setTab('groups')}
                    className={`navlink w-full text-left flex items-center gap-2 px-3 py-2 ${activeTab === 'groups' ? 'background-color border-t border-b font-medium' : ''}`}>
                    <Puzzle className="w-5 h-5" /> Groups
                </button>
                <button
                    data-tab="apps"
                    onClick={() => setTab('apps')}
                    className={`navlink w-full text-left flex items-center gap-2 px-3 py-2 ${activeTab === 'apps' ? 'background-color border-t border-b font-medium' : ''}`}>
                    <Folder className="w-5 h-5" /> Apps & Access
                </button>
                <button
                    data-tab="roles"
                    onClick={() => setTab('roles')}
                    className={`navlink w-full text-left flex items-center gap-2 px-3 py-2 ${activeTab === 'roles' ? 'background-color border-t border-b font-medium' : ''}`}>
                    <Lock className="w-5 h-5" /> Roles & Permissions
                </button>
                <button
                    data-tab="policies"
                    onClick={() => setTab('policies')}
                    className={`navlink w-full text-left flex items-center gap-2 px-3 py-2 ${activeTab === 'policies' ? 'background-color border-t border-b font-medium' : ''}`}>
                    <Settings className="w-5 h-5" /> Policies
                </button>
                <button
                    data-tab="login"
                    onClick={() => setTab('login')}
                    className={`navlink w-full text-left flex items-center gap-2 px-3 py-2 ${activeTab === 'login' ? 'background-color border-t border-b font-medium' : ''}`}>
                    <Key className="w-5 h-5" /> Login Simulator
                </button>
                <button
                    data-tab="audit"
                    onClick={() => setTab('audit')}
                    className={`navlink w-full text-left flex items-center gap-2 px-3 py-2 ${activeTab === 'audit' ? 'background-color border-t border-b font-medium' : ''}`}>
                    <ScrollText className="w-5 h-5" /> Audit Log
                </button>
            </nav>
        </aside>
    );
};


export const UsersTable = ({
    users,
    onEdit,
    onDelete,
    openUserGroupsModal,
    openUserRolesModal,
    openUserAppsModal,
    handleOpenUserSecurity,
    handleViewUser,
    loading
}) => {
    const [openDropdownId, setOpenDropdownId] = useState(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            const anyDropdown = document.querySelector(".action-dropdown");
            if (anyDropdown && !anyDropdown.contains(event.target)) {
                setOpenDropdownId(null);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const getInitials = (name) => {
        if (!name) return "NA";
        const parts = name.split(" ");
        const first = parts[0]?.[0] || "";
        const last = parts[1]?.[0] || "";
        return (first + last).toUpperCase();
    };
    const colors = [
        "bg-red-500",
        "bg-green-500",
        "bg-blue-500",
        "bg-yellow-500",
        "bg-purple-500",
        "bg-pink-500",
        "bg-indigo-500",
        "bg-teal-500"
    ];

    return (
        <div className="mt-4">
            {loading ? (
                <div className="w-full min-h-[50vh] flex items-center justify-center">
                    <Loader type="blue" />
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-2">
                    {users.length === 0 && (
                        <div className="col-span-full text-center text-black py-10">
                            No users.
                        </div>
                    )}

                    {users.map((u) => {
                        const isOpen = openDropdownId === u.id;
                        const randomColor = colors[Math.floor(Math.random() * colors.length)];
                        return (
                            <div
                                key={u.id}
                                className="relative border p-2 table-background-color shadow-sm hover:shadow-md transition flex flex-col items-center text-center">
                                {/* Avatar centered */}
                                {u.image ? (
                                    <img
                                        src={u.image}
                                        alt={u.name}
                                        className="w-20 h-20 rounded-full object-cover mx-auto"/>
                                ) : (
                                    <div className={`w-20 h-20 rounded-full ${randomColor} text-white flex items-center justify-center text-xl font-semibold mx-auto`}>
                                        {getInitials(u.name)}
                                    </div>
                                )}

                                {/* Name + Email */}
                                <h3 className="mt-3 font-semibold text-lg text-black">{u.name}</h3>
                                <p className="text-sm text-gray-700">{u.username}</p>

                                {/* Details section */}
                                <div className="mt-4 w-full text-left text-sm text-black space-y-2">
                                    {[
                                        ["Phone", u.phone || "—"],
                                        ["Department", u.dept || "—"],
                                        ["Title", u.title || "—"],
                                        ["Employment", u.employmentType || "Full-time"],
                                        ["Start Date", u.start || "—"],
                                    ].map(([label, value]) => (
                                        <div key={label} className="flex justify-between pb-1">
                                            <span className="font-medium text-gray-700">{label}:</span>
                                            <span className="text-gray-900">{value}</span>
                                        </div>
                                    ))}

                                    {/* Status */}
                                    <div className="flex justify-between items-center pb-1">
                                        <span className="font-medium text-gray-700">Status:</span>
                                        <span className={`chip ${u.status === "Active" ? "chip-active" : "chip-inactive"}`}>
                                            {u.status || "Inactive"}
                                        </span>
                                    </div>

                                    {/* Groups */}
                                    <div className="flex justify-between pb-1">
                                        <span className="font-medium text-gray-700">Groups:</span>
                                        <span className="text-gray-900">
                                            {(u.groups || []).length > 0
                                                ? u.groups.map(g => g.name || g).join(", ")
                                                : "—"}
                                        </span>
                                    </div>

                                    {/* Roles */}
                                    <div className="flex justify-between pb-1">
                                        <span className="font-medium text-gray-700">Roles:</span>
                                        <span className="text-gray-900">{(u.roles || []).length}</span>
                                    </div>

                                    {/* Apps */}
                                    <div className="flex justify-between pb-1">
                                        <span className="font-medium text-gray-700">Apps:</span>
                                        <span className="text-gray-900">{(u.appAccess || []).length}</span>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="mt-4 w-full text-right relative">
                                    <button
                                        className="retro-btn text-white whitespace-nowrap inline-flex items-center gap-2 action-dropdown"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setOpenDropdownId(isOpen ? null : u.id);
                                        }}
                                    >
                                        Action
                                        <svg
                                            fill="#ffffff"
                                            viewBox="0 0 24 24"
                                            xmlns="http://www.w3.org/2000/svg"
                                            transform={isOpen ? "rotate(180)" : "rotate(90)"}
                                            className="w-3 h-3"
                                        >
                                            <path d="M21,21H3L12,3Z"></path>
                                        </svg>
                                    </button>

                                    <AnimatePresence>
                                        {isOpen && (
                                            <motion.div
                                                initial={{ opacity: 0, y: -10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                transition={{ duration: 0.2 }}
                                                className="absolute top-10 right-0 w-48 bg-white border rounded shadow-lg z-20 divide-y divide-gray-200 flex flex-col"
                                            >
                                                {[
                                                    { label: "Edit User", onClick: onEdit, Icon: Edit2 },
                                                    { label: "Manage Groups", onClick: openUserGroupsModal, Icon: Users },
                                                    { label: "Manage Roles", onClick: openUserRolesModal, Icon: Key },
                                                    { label: "Manage Apps", onClick: openUserAppsModal, Icon: Grid },
                                                    { label: "Security Settings", onClick: handleOpenUserSecurity, Icon: Shield },
                                                    { label: "View profile", onClick: handleViewUser, Icon: Eye },
                                                    { label: "Delete Profile", onClick: onDelete, Icon: Trash2, danger: true }
                                                ].map((item) => (
                                                    <button
                                                        key={item.label}
                                                        className={`w-full overflow-hidden text-left px-4 py-2 flex items-center gap-2 transition-colors ${
                                                            item.danger
                                                                ? "text-red-600 hover:bg-red-50"
                                                                : "text-gray-700 hover:bg-gray-100"
                                                        }`}
                                                        onClick={() => {
                                                            item.onClick(u);
                                                            setOpenDropdownId(null);
                                                        }}
                                                    >
                                                        <item.Icon className="w-4 h-4" />
                                                        {item.label}
                                                    </button>
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};




export const GroupsTable = ({ groups, onEdit, onDelete, openGroupAppsModal }) => {
    return (
        <div className="mt-4 overflow-auto scroll-slim">
            <table className="w-full text-sm border">
                <thead className='table-background-color'>
                    <tr className="text-left text-black border-b">
                        <th className="p-2">Group</th>
                        <th className="p-2">Description</th>
                        <th className="p-2">Members</th>
                        <th className="p-2 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className='background-color'>
                    {groups.length === 0 && <tr><td className="py-6 text-center text-black" colSpan={4}>No groups found.</td></tr>}
                    {groups.map(g => (
                        <tr key={g.id} className="border-b last:border-0">
                            <td className="p-2 font-medium">{g.name}</td>
                            <td className="p-2">{g.description}</td>
                            <td className="p-2">{(g.members || []).length}</td>
                            <td className="p-2 text-right">
                                <div className="inline-flex gap-1">
                                    <button className="retro-btn text-white" onClick={() => onEdit(g)}>Edit</button>
                                    <button className="retro-btn text-white" onClick={() => openGroupAppsModal(g)}>Apps</button>
                                    <button className="retro-btn bg-rose-700" onClick={() => onDelete(g)}>Delete</button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export const AppsTable = ({ apps, onEdit, onDelete, openAppRolesModal }) => {
    return (
        <div className="mt-4 overflow-auto scroll-slim">
            <table className="w-full text-sm border">
                <thead className='table-background-color'>
                    <tr className="text-left text-black border-b">
                        <th className="p-2">App</th>
                        <th className="p-2">Seats</th>
                        <th className="p-2">Assignments</th>
                        <th className="p-2">Status</th>
                        <th className="p-2 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className='background-color'>
                    {apps.length === 0 && <tr><td className="py-6 text-center text-black" colSpan={5}>No apps found.</td></tr>}
                    {apps.map(a => (
                        <tr key={a.id} className="border-b last:border-0">
                            <td className="p-2 font-medium">{a.name}<div className="text-[12px] text-black">{a.description}</div></td>
                            <td className="p-2">{a.seats?.limit || '∞'}</td>
                            <td className="p-2">0 users</td>
                            <td className="p-2">{a.status}</td>
                            <td className="p-2 text-right">
                                <div className="inline-flex gap-1">
                                    <button className="retro-btn text-white" onClick={() => onEdit(a)}>Edit</button>
                                    <button className="retro-btn text-white" onClick={() => openAppRolesModal(a)}>Role</button>
                                    <button className="retro-btn text-white bg-rose-700" onClick={() => onDelete(a)}>Delete</button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export const AuditTable = ({ audit, onDownload, onClear }) => {
    return (
        <div className="mt-4 overflow-auto max-h-[28rem] scroll-slim">
            <table className="w-full text-sm border">
                <thead className='table-background-color '>
                    <tr className="text-left text-slate-500 border-b">
                        <th className="p-2">When</th>
                        <th className="p-2">Actor</th>
                        <th className="p-2">Action</th>
                        <th className="p-2">Entity</th>
                        <th className="p-2">Details</th>
                    </tr>
                </thead>
                <tbody className='background-color'>
                    {audit.length === 0 && <tr><td className="py-6 text-center text-slate-500" colSpan={5}>No audit events yet.</td></tr>}
                    {audit.map((a, idx) => (
                        <tr className="border-b last:border-0" key={idx}>
                            <td className="p-2">{new Date(a.ts).toLocaleString()}</td>
                            <td className="p-2">{a.actor}</td>
                            <td className="p-2">{a.action}</td>
                            <td className="p-2">{a.entity || '—'}</td>
                            <td className="p-2 text-slate-600">{a.details || '—'}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};


export const RoleModal = ({ loading, setLoading, show, title, roleData, onChange, onSave, onClose }) => {


    useEffect(() => {
        handleFetchRoles(setLoading);
    },[])

    const onToggle = (uniqueName) => {
        const currentPermissions = roleData.permissions || [];
        const has = currentPermissions.includes(uniqueName);
        
        onChange({ 
            ...roleData, 
            permissions: has 
                ? currentPermissions.filter(p => p !== uniqueName) 
                : [...currentPermissions, uniqueName] 
        });
    };

    const selectAllForResource = (resource) => {
        const resourceGroup = AllAppPermissions.find(g => g.resource === resource);
        if (!resourceGroup) return;

        const uniqueNames = (resourceGroup.permissions || []).map(p => `${resource}: ${p.name}`);
        const currentPermissions = roleData.permissions || [];
        
        const allSelected = uniqueNames.every(n => currentPermissions.includes(n));
        
        let newPermissions;
        if (allSelected) {
            newPermissions = currentPermissions.filter(p => !uniqueNames.includes(p));
        } else {
            newPermissions = Array.from(new Set([...currentPermissions, ...uniqueNames]));
        }

        onChange({ ...roleData, permissions: newPermissions });
    };

    return (
        <RetroModal title={title} open={show} onSave={onSave} onClose={onClose} loading={loading}>
            <div className="p-2">
                <div>
                    
                    {/* Role Name Input Field */}
                    <div className="flex items-center">
                        <label htmlFor="r_name" className="text-sm font-medium text-gray-700 w-24 shrink-0">
                            Role Name
                        </label>
                        <input 
                            id="r_name" 
                            type="text"
                            value={roleData.name || ''} 
                            onChange={(e) => onChange({ ...roleData, name: e.target.value })} 
                            className="retro-input flex-grow ml-4" 
                            placeholder="Enter role name"/>
                    </div>

                    {/* Permissions Group Section */}
                    <div className="text-sm">
                        <div className="mb-3 font-semibold text-lg text-gray-800 border-b pb-2">Permissions</div>
                        
                        <div className="grid grid-cols-1 gap-4">
                            {AllAppPermissions?.map(group => {
                                
                                const allGroupPermissionsSelected = group.permissions.every(p => 
                                    (roleData.permissions || []).includes(`${group.resource}: ${p.name}`)
                                );
                                
                                return (
                                    <div 
                                        key={group.resource} 
                                        className="border  background-color">
                                        <div className="flex p-2 justify-between items-center table-background-color pb-3 mb-3 border-b">
                                            <div className="font-semibold text-base text-gray-800">{group.resource}</div>
                                            <button 
                                                type="button" 
                                                onClick={() => selectAllForResource(group.resource)} 
                                                className="text-[12px] px-3 py-1 rounded-full border border-blue-400 bg-blue-50 text-blue-700 hover:bg-blue-100 transition duration-150">
                                                {allGroupPermissionsSelected ? 'Deselect All' : 'Select All'}
                                            </button>
                                        </div>
                                        <div className="grid gap-1">
                                            {group.permissions.map(p => {
                                                const unique = `${group.resource}: ${p.name}`;
                                                const checked = (roleData.permissions || []).includes(unique);
                                                
                                                return (
                                                    <label 
                                                        key={unique} 
                                                        className={`flex items-start gap-3 p-2  cursor-pointer transition duration-150 ${checked ? 'bg-green-50 border border-green-200 text-green-800' : 'hover:bg-gray-50'}`}>
                                                        <input 
                                                            type="checkbox" 
                                                            checked={checked} 
                                                            onChange={() => onToggle(unique)} 
                                                            className="mt-1 h-4 w-4 text-green-600 border-gray-300 rounded focus:ring-green-500 shrink-0" 
                                                        />
                                                        <div>
                                                            <div className="text-sm font-medium text-gray-800">{p.name}</div>
                                                            {p.action && <div className="text-[12px] text-gray-500 mt-0.5">{p.action}</div>}
                                                        </div>
                                                    </label>
                                                );
                                            })}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </RetroModal>
    );
};

export const UserModal = ({ show, title, userData, onChange, onSave, onClose }) => {
    //fast name, econd and last
    return (
        <RetroModal title={title} open={show} onSave={onSave} onClose={onClose}>
            <div>
                <div className="grid sm:grid-cols-2 gap-5">
                    
                    {/* Full Name */}
                    <label className="flex flex-col text-sm font-medium text-gray-700">
                        <span className="mb-1">First Name</span>
                        <input
                            id="f_name"
                            type="text"
                            value={userData.firstName || ''}
                            onChange={(e) => onChange({ ...userData, name: e.target.value })}
                            className="retro-input w-full"
                            placeholder="Enter full name"
                        />
                    </label>
                    <label className="flex flex-col text-sm font-medium text-gray-700">
                        <span className="mb-1">Middle Name</span>
                        <input
                            id="f_name"
                            type="text"
                            value={userData.middleName || ''}
                            onChange={(e) => onChange({ ...userData, name: e.target.value })}
                            className="retro-input w-full"
                            placeholder="Enter full name"
                        />
                    </label>
                    <label className="flex flex-col text-sm font-medium text-gray-700">
                        <span className="mb-1">Last Name</span>
                        <input
                            id="f_name"
                            type="text"
                            value={userData.lastName || ''}
                            onChange={(e) => onChange({ ...userData, name: e.target.value })}
                            className="retro-input w-full"
                            placeholder="Enter full name"
                        />
                    </label>

                    {/* Username */}
                    <label className="flex flex-col text-sm font-medium text-gray-700">
                        <span className="mb-1">Username</span>
                        <input
                            id="f_username"
                            type="text"
                            value={userData.username || ''}
                            onChange={(e) => onChange({ ...userData, username: e.target.value })}
                            className="retro-input w-full"
                            placeholder="Enter username"
                        />
                    </label>

                    {/* Email */}
                    <label className="flex flex-col text-sm font-medium text-gray-700">
                        <span className="mb-1">Email</span>
                        <input
                            id="f_email"
                            type="email"
                            value={userData.email || ''}
                            onChange={(e) => onChange({ ...userData, email: e.target.value })}
                            className="retro-input w-full"
                            placeholder="Enter email address"
                        />
                    </label>

                    {/* Phone */}
                    <label className="flex flex-col text-sm font-medium text-gray-700">
                        <span className="mb-1">Phone</span>
                        <input
                            id="f_phone"
                            type="tel"
                            value={userData.phone || ''}
                            onChange={(e) => onChange({ ...userData, phone: e.target.value })}
                            className="retro-input w-full"
                            placeholder="Enter phone number"
                        />
                    </label>

                    {/* Title */}
                    <label className="flex flex-col text-sm font-medium text-gray-700">
                        <span className="mb-1">Title</span>
                        <input
                            id="f_title"
                            type="text"
                            value={userData.title || ''}
                            onChange={(e) => onChange({ ...userData, title: e.target.value })}
                            className="retro-input w-full"
                            placeholder="Enter job title"
                        />
                    </label>

                    {/* Employment Type */}
                    <label className="flex flex-col text-sm font-medium text-gray-700">
                        <span className="mb-1">Employment Type</span>
                        <select
                            id="f_employment_type"
                            value={userData.employmentType || 'Full-time'}
                            onChange={(e) => onChange({ ...userData, employmentType: e.target.value })}
                            className="retro-input w-full"
                        >
                            {['Full-time', 'Part-time', 'Contract', 'Intern', 'Temporary'].map((t) => (
                                <option key={t} value={t}>{t}</option>
                            ))}
                        </select>
                    </label>

                    {/* Start Date */}
                    <label className="flex flex-col text-sm font-medium text-gray-700">
                        <span className="mb-1">Start Date</span>
                        <input
                            id="f_start_date"
                            type="date"
                            value={userData.start || ''}
                            onChange={(e) => onChange({ ...userData, start: e.target.value })}
                            className="retro-input w-full"
                        />
                    </label>
                </div>
            </div>
        </RetroModal>
    );
};

export const GroupModal = ({ show, title, groupData, onChange, onSave, onClose,loading, allApps }) => {
    return (
        <RetroModal title={title} open={show} onSave={onSave} onClose={onClose} loading={loading}>
            <div>
                <div className="flex flex-col gap-3">
                    {/* Group Name */}
                    <label className="flex flex-col text-sm font-medium text-gray-700">
                        <span className="mb-1">Group Name</span>
                        <input
                            id="g_name"
                            type="text"
                            value={groupData.name || ''}
                            onChange={(e) => onChange({ ...groupData, name: e.target.value })}
                            className="retro-input w-full"
                            placeholder="Enter group name"
                        />
                    </label>

                    {/* Description */}
                    <label className="flex flex-col text-sm font-medium text-gray-700 sm:col-span-2">
                        <span className="mb-1">Description</span>
                        <textarea
                            id="g_desc"
                            rows={3}
                            value={groupData.description || ''}
                            onChange={(e) => onChange({ ...groupData, description: e.target.value })}
                            className="retro-input w-full resize-none"
                            placeholder="Enter group description"
                        />
                    </label>
                </div>
            </div>
        </RetroModal>
    );
};

export const AppModal = ({ show, title, appData, onChange, onSave, onClose }) => {
    return (
        <RetroModal title={title} open={show} onSave={onSave} onClose={onClose}>
            <div>
                <div className="text-black flex flex-col gap-3">
                    {/* App Name */}
                    <label className="flex flex-col">
                        <span className="mb-1">App Name</span>
                        <input
                            id="app_name"
                            type="text"
                            value={appData.name || ''}
                            onChange={(e) => onChange({ ...appData, name: e.target.value })}
                            className="retro-input w-full"
                            placeholder="Enter application name"
                        />
                    </label>

                    {/* Description */}
                    <label className="flex flex-col sm:col-span-2">
                        <span className="mb-1">Description</span>
                        <textarea
                            id="app_desc"
                            rows={2}
                            value={appData.description || ''}
                            onChange={(e) => onChange({ ...appData, description: e.target.value })}
                            className="retro-input w-full resize-none"
                            placeholder="Enter app description"
                        />
                    </label>
                </div>

                {/* App Configuration Section */}
                <div className="mt-6 border-t border-gray-300 pt-4">
                    <div className="font-semibold text-gray-800 mb-3">Configuration</div>

                    <div className="grid sm:grid-cols-3 gap-4 text-sm font-medium text-gray-700">
                        {/* Status */}
                        <label className="flex flex-col">
                            <span className="mb-1">Status</span>
                            <select
                                id="app_status"
                                value={appData.status || 'Active'}
                                onChange={(e) => onChange({ ...appData, status: e.target.value })}
                                className="retro-input w-full"
                            >
                                {['Active', 'Disabled'].map((s) => (
                                    <option key={s} value={s}>
                                        {s}
                                    </option>
                                ))}
                            </select>
                        </label>

                        {/* Seat Limit */}
                        <label className="flex flex-col">
                            <span className="mb-1">Seat Limit</span>
                            <input
                                id="app_seats"
                                type="number"
                                min={0}
                                value={appData.seats?.limit || 0}
                                onChange={(e) =>
                                    onChange({
                                        ...appData,
                                        seats: { limit: parseInt(e.target.value || '0', 10) },
                                    })
                                }
                                className="retro-input w-full"
                                placeholder="0"
                            />
                        </label>

                        {/* Auth Protocol */}
                        <label className="flex flex-col">
                            <span className="mb-1">Auth Protocol</span>
                            <select
                                id="app_proto"
                                value={appData.sso?.protocol || 'Password'}
                                onChange={(e) =>
                                    onChange({
                                        ...appData,
                                        sso: { ...(appData.sso || {}), protocol: e.target.value },
                                    })
                                }
                                className="retro-input w-full"
                            >
                                {['Password', 'OIDC', 'SAML'].map((p) => (
                                    <option key={p} value={p}>
                                        {p}
                                    </option>
                                ))}
                            </select>
                        </label>
                    </div>

                    {/* SSO Enabled */}
                    <label className="mt-5 inline-flex items-center gap-2 text-sm text-gray-700">
                        <input
                            id="app_sso"
                            type="checkbox"
                            checked={!!appData.sso?.enabled}
                            onChange={(e) =>
                                onChange({
                                    ...appData,
                                    sso: { ...(appData.sso || {}), enabled: e.target.checked },
                                })
                            }
                            className="h-4 w-4"
                        />
                        Enable SSO Authentication
                    </label>
                </div>

                {/* Footer Info */}
                <div className="mt-5 text-[12px] text-slate-600 border-t border-gray-200 pt-2">
                    App ID: <span className="font-medium">{appData.id || '— (new)'}</span> • Seats Used:{' '}
                    <span className="font-medium">{appData.seats?.used || 0}</span>
                </div>
            </div>
        </RetroModal>
    );
};

export const UserGroupsModal = ({ show, title, userData, allGroups, onChange, onSave, onClose, loading }) => {
    const assignedGroups = userData.groups || [];

    // Toggle assignment for a group
    const handleToggleGroup = (groupId, checked) => {
        const nextGroups = checked
            ? Array.from(new Set([...assignedGroups, groupId]))
            : assignedGroups.filter((id) => id !== groupId);
        onChange({ ...userData, groups: nextGroups });
    };

    return (
        <RetroModal title={title} open={show} onSave={onSave} onClose={onClose} loading={loading}>
            <div>
                {/* Groups list */}
                <div className="overflow-auto scroll-slim grid gap-3 text-sm">
                    {allGroups && allGroups.length > 0 ? (
                        allGroups.map((grp) => (
                            <label
                                key={grp.id}
                                className={`flex items-center gap-3 p-3  border ${assignedGroups.includes(grp.id) ? ' bg-blue-50' : 'background-color'}`}>
                                <input
                                    type="checkbox"
                                    checked={assignedGroups.includes(grp.id)}
                                    onChange={(e) => handleToggleGroup(grp.id, e.target.checked)}
                                    className="h-4 w-4"
                                />
                                <div>
                                    <div className="font-semibold text-gray-800">{grp.name}</div>
                                    {grp.description && (
                                        <div className="text-[12px] text-gray-500">{grp.description}</div>
                                    )}
                                </div>
                            </label>
                        ))
                    ) : (
                        <div className="text-sm text-slate-400 col-span-2">
                            No groups available. Please create groups first.
                        </div>
                    )}
                </div>

                {/* Summary */}
                <div className="mt-5 text-[12px] text-gray-600">
                    Total assigned: <b>{assignedGroups.length}</b> group{assignedGroups.length !== 1 && 's'}
                </div>
            </div>
        </RetroModal>
    );
};

export const UserRolesModal = ({ show, title, userData, allRoles, onChange, onSave, onClose, loading }) => {
    const assignedRoles = userData.roles || [];

    // Toggle a role assignment
    const handleToggleRole = (roleId, checked) => {
        const nextRoles = checked
            ? Array.from(new Set([...assignedRoles, roleId]))
            : assignedRoles.filter((id) => id !== roleId);
        onChange({ ...userData, roles: nextRoles });
    };

    return (
        <RetroModal title={title} open={show} onSave={onSave} onClose={onClose} loading={loading}>
            <div>
                {/* Roles list */}
                <div className="max-h-[24rem] overflow-auto scroll-slim grid  gap-3 text-sm">
                    {allRoles && allRoles.length > 0 ? (
                        allRoles.map((role) => (
                            <label
                                key={role.id}
                                className={`flex items-center gap-3 p-3  border transition ${
                                    assignedRoles.includes(role.id)
                                        ? 'bg-blue-50'
                                        : 'background-color'
                                }`}>
                                <input
                                    type="checkbox"
                                    checked={assignedRoles.includes(role.id)}
                                    onChange={(e) => handleToggleRole(role.id, e.target.checked)}
                                    className="h-4 w-4"
                                />
                                <div>
                                    <div className="font-semibold text-gray-800">{role.name}</div>
                                    {role.description && (
                                        <div className="text-[12px] text-gray-500">{role.description}</div>
                                    )}
                                </div>
                            </label>
                        ))
                    ) : (
                        <div className="text-sm text-slate-400 col-span-2">
                            No roles available. Please create roles first.
                        </div>
                    )}
                </div>

                {/* Summary */}
                <div className="mt-5 text-[12px] text-gray-600">
                    Total assigned: <b>{assignedRoles.length}</b> role
                    {assignedRoles.length !== 1 && 's'}
                </div>
            </div>
        </RetroModal>
    );
};

export const UserAppsModal = ({ show, title, userData, allApps, onChange, onSave, onClose, loading }) => {
    const assignedApps = userData.apps || [];

    // Toggle an app assignment
    const handleToggleApp = (appId, checked) => {
        const nextApps = checked
            ? Array.from(new Set([...assignedApps, appId]))
            : assignedApps.filter((id) => id !== appId);
        onChange({ ...userData, apps: nextApps });
    };

    return (
        <RetroModal title={title} open={show} onSave={onSave} onClose={onClose} loading={loading}>
            <div>
                {/* Apps list */}
                <div className="max-h-[24rem] overflow-auto scroll-slim grid  gap-3 text-sm">
                    {allApps && allApps.length > 0 ? (
                        allApps.map((app) => (
                            <label
                                key={app.id}
                                className={`flex items-center gap-3 p-2 border transition ${
                                    assignedApps.includes(app.id)
                                        ? 'bg-blue-50'
                                        : 'background-color'
                                }`}>
                                <input
                                    type="checkbox"
                                    checked={assignedApps.includes(app.id)}
                                    onChange={(e) => handleToggleApp(app.id, e.target.checked)}
                                    className="h-4 w-4"
                                />
                                <div>
                                    <div className="font-semibold text-gray-800">{app.name}</div>
                                    {app.description && (
                                        <div className="text-[12px] text-gray-500">{app.description}</div>
                                    )}
                                </div>
                            </label>
                        ))
                    ) : (
                        <div className="text-sm text-slate-400 col-span-2">
                            No applications available. Please add apps first.
                        </div>
                    )}
                </div>

                {/* Summary */}
                <div className="mt-5 text-[12px] text-gray-600">
                    Total assigned: <b>{assignedApps.length}</b> app
                    {assignedApps.length !== 1 && 's'}
                </div>
            </div>
        </RetroModal>
    );
};

export const GroupAppsModal = ({ show, title, groupData, allApps, onChange, onSave, onClose,loading }) => {
    const assignedApps = groupData.apps || [];

    // Toggle an app assignment for the group
    const handleToggleApp = (appId, checked) => {
        const nextApps = checked
            ? Array.from(new Set([...assignedApps, appId]))
            : assignedApps.filter((id) => id !== appId);
        onChange({ ...groupData, apps: nextApps });
    };

    return (
        <RetroModal title={title} open={show} onSave={onSave} onClose={onClose} loading={loading}>
            <div>
                {/* App list */}
                <div className="max-h-[24rem] overflow-auto scroll-slim grid  gap-3 text-sm">
                    {allApps && allApps.length > 0 ? (
                        allApps.map((app) => (
                            <label
                                key={app.id}
                                className={`flex items-center gap-3 p-3  border transition ${
                                    assignedApps.includes(app.id)
                                        ? 'bg-blue-50'
                                        : 'background-color'
                                }`}>
                                <input
                                    type="checkbox"
                                    checked={assignedApps.includes(app.id)}
                                    onChange={(e) => handleToggleApp(app.id, e.target.checked)}
                                    className="h-4 w-4"
                                />
                                <div>
                                    <div className="font-semibold text-gray-800">{app.name}</div>
                                    {app.description && (
                                        <div className="text-[12px] text-gray-500">{app.description}</div>
                                    )}
                                </div>
                            </label>
                        ))
                    ) : (
                        <div className="text-sm text-slate-400 col-span-2">
                            No applications available. Please add apps first.
                        </div>
                    )}
                </div>

                {/* Summary */}
                <div className="mt-5 text-[12px] text-gray-600">
                    Total assigned: <b>{assignedApps.length}</b> app
                    {assignedApps.length !== 1 && 's'}
                </div>
            </div>
        </RetroModal>
    );
};

export const AppRolesModal = ({ show, title, appData, allRoles, onChange, onSave, onClose,loading }) => {
    const assignedRoles = appData.roles || [];

    // Toggle assignment for a role
    const handleToggleRole = (roleId, checked) => {
        const nextRoles = checked
            ? Array.from(new Set([...assignedRoles, roleId]))
            : assignedRoles.filter((id) => id !== roleId);
        onChange({ ...appData, roles: nextRoles });
    };

    return (
        <RetroModal title={title} open={show} onSave={onSave} onClose={onClose} loading={loading}>
            <div>
                {/* Role list */}
                <div className="max-h-[24rem] overflow-auto scroll-slim grid  gap-3 text-sm">
                    {allRoles && allRoles.length > 0 ? (
                        allRoles.map((role) => (
                            <label
                                key={role.id}
                                className={`flex items-center gap-3 p-2 border transition ${
                                    assignedRoles.includes(role.id)
                                        ? 'bg-blue-50'
                                        : 'background-color'
                                }`}
                            >
                                <input
                                    type="checkbox"
                                    checked={assignedRoles.includes(role.id)}
                                    onChange={(e) => handleToggleRole(role.id, e.target.checked)}
                                    className="h-4 w-4"
                                />
                                <div>
                                    <div className="font-semibold text-gray-800">{role.name}</div>
                                    {role.description && (
                                        <div className="text-[12px] text-gray-500">{role.description}</div>
                                    )}
                                </div>
                            </label>
                        ))
                    ) : (
                        <div className="text-sm text-slate-400 col-span-2">
                            No roles defined. Please create roles first.
                        </div>
                    )}
                </div>

                {/* Summary */}
                <div className="mt-5 text-[12px] text-gray-600">
                    Total assigned: <b>{assignedRoles.length}</b> role
                    {assignedRoles.length !== 1 && 's'}
                </div>
            </div>
        </RetroModal>
    );
};

export const UserSecurityModal = ({ show, title, userData, onChange, onSave, onClose }) => {
    if (!userData) return null;

    const handleChange = (field, value) => {
        onChange({ ...userData, [field]: value });
    };

    const generateTempPassword = () => {
        const temp = Math.random().toString(36).slice(-8) + "!";
        alert(`Temporary password generated:\n${temp}`);
        // You could store it in userData.tempPassword if needed
    };

    const handleUnlock = () => {
        onChange({ ...userData, locked: false, failedAttempts: 0 });
    };

    const handleRevokeSessions = () => {
        if (!window.confirm("Revoke all sessions for this user?")) return;
        // This action should be handled in the main app logic (not persisted here)
        alert(`All sessions revoked for ${userData.username}`);
    };

    return (
        <RetroModal title={title} open={show} onSave={onSave} onClose={onClose}>
            <div className="p-4 space-y-4 text-sm">
                {/* Credentials Section */}
                <div className="border  p-3">
                    <h3 className="font-semibold text-gray-800 mb-2">Credentials</h3>
                    <div className="mb-2">
                        <span className="font-medium">Username:</span>{" "}
                        <span className="font-mono text-gray-700">{userData.username}</span>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                        <label className="inline-flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={!!userData.mustChangePassword}
                                onChange={(e) => handleChange("mustChangePassword", e.target.checked)}
                            />
                            Must change password
                        </label>
                        <button onClick={generateTempPassword} className="retro-btn bg-slate-200 text-sm">
                            Generate temp password
                        </button>
                        <button
                            onClick={handleUnlock}
                            disabled={!userData.locked}
                            className={`retro-btn text-sm ${userData.locked ? "bg-emerald-600 text-white" : "bg-slate-200"}`}
                        >
                            Unlock
                        </button>
                    </div>

                    <div className="text-xs text-slate-500 mt-2">
                        Failed attempts: {userData.failedAttempts || 0} •{" "}
                        {userData.locked ? (
                            <span className="text-rose-600 font-semibold">Locked</span>
                        ) : (
                            "Not locked"
                        )}{" "}
                        • Last login: {userData.lastLogin || "—"}
                    </div>
                </div>

                {/* MFA Section */}
                <div className="border  p-3">
                    <h3 className="font-semibold text-gray-800 mb-2">MFA</h3>
                    <div className="flex gap-4 flex-wrap">
                        <label className="inline-flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={!!userData.mfaEnabled}
                                onChange={(e) => handleChange("mfaEnabled", e.target.checked)}
                            />
                            Enabled
                        </label>
                        <label className="inline-flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={!!userData.mfaEnrolled}
                                onChange={(e) => handleChange("mfaEnrolled", e.target.checked)}
                            />
                            Enrolled
                        </label>
                    </div>
                </div>

                {/* Sessions Section */}
                <div className="border  p-3 flex justify-between items-center flex-wrap gap-3">
                    <div>
                        <h3 className="font-semibold text-gray-800 mb-1">Sessions</h3>
                        <p className="text-xs text-slate-500">
                            Active sessions listed in <b>Login</b> tab.
                        </p>
                    </div>
                    <button onClick={handleRevokeSessions} className="retro-btn bg-rose-600 text-white text-sm">
                        Revoke all for user
                    </button>
                </div>
            </div>
        </RetroModal>
    );
};

// Permissions catalog (presentational)
export const PermissionCatalog = ({ flatPermissions }) => {
    return (
        <div className="mt-3 grid p-2 sm:grid-cols-2 gap-2 text-sm max-h-[22rem] overflow-auto scroll-slim">
            {flatPermissions.map(p => (
                <label key={p.uniqueName} className="flex items-center gap-2 p-2  border  background-color">
                    <input type="checkbox" disabled className="h-4 w-4" />
                    <span className="font-medium">{p.name}</span>
                    <span className="text-[12px] text-black">({p.uniqueName})</span>
                </label>
            ))}
        </div>
    );
};

// Re-export all components as default collection
export default {
    TopNav,
    Sidebar,
    UsersTable,
    GroupsTable,
    AppsTable,
    AuditTable,
    RoleModal,
    UserModal,
    GroupModal,
    AppModal,
    PermissionCatalog,
    UserGroupsModal,
    UserSecurityModal
};


export const LoginSimulator = () => {

    const USERS = [
        { id: "u_alice", name: "Alice Johnson", username: "alice", password: "Passw0rd!" },
        { id: "u_bob", name: "Bob Smith", username: "bob", password: "Passw0rd!" },
    ];
    const APPS = [
        { id: "app_taskazon", name: "Taskazon" },
        { id: "app_clockincare", name: "ClockInCare" },
    ];
    const STORE_KEY = "device_policy_v1"; 


    const [users] = React.useState(USERS);
    const [apps] = React.useState(APPS);

    // Sign-in form
    const [loginUser, setLoginUser] = React.useState(USERS[0].id);
    const [loginApp, setLoginApp] = React.useState(APPS[0].id);
    const [loginPass, setLoginPass] = React.useState('');
    const [loginResultHtml, setLoginResultHtml] = React.useState('');

    // Device signals
    const [devFingerprint, setDevFingerprint] = React.useState('dev_corp_001');
    const [devKnownSelect, setDevKnownSelect] = React.useState('dev_corp_001');
    const [devOs, setDevOs] = React.useState('Windows 11');
    const [devBrowser, setDevBrowser] = React.useState('Chrome');
    const [devManaged, setDevManaged] = React.useState(true);
    const [devDiskEnc, setDevDiskEnc] = React.useState(true);
    const [devScreenLock, setDevScreenLock] = React.useState(true);
    const [devRooted, setDevRooted] = React.useState(false);

    const [netIp, setNetIp] = React.useState('10.0.12.34');
    const [netSsid, setNetSsid] = React.useState('Corp-WiFi');
    const [netTlsClientCert, setNetTlsClientCert] = React.useState(true);

    const [geoLat, setGeoLat] = React.useState('37.4220');
    const [geoLng, setGeoLng] = React.useState('-122.0841');
    const [geoFromBrowser, setGeoFromBrowser] = React.useState(false);

    // Policy
    const [polReqManaged, setPolReqManaged] = React.useState(true);
    const [polReqCert, setPolReqCert] = React.useState(false);
    const [polReqCorpnet, setPolReqCorpnet] = React.useState(true);
    const [polReqGeo, setPolReqGeo] = React.useState(true);
    const [polReqHours, setPolReqHours] = React.useState(false);
    const [polReqMfa, setPolReqMfa] = React.useState(false);

    const [polCidrs, setPolCidrs] = React.useState('10.0.0.0/8, 192.168.0.0/16');
    const [polSsids, setPolSsids] = React.useState('Corp-WiFi, Corp-Guest');
    const [polGeoLat, setPolGeoLat] = React.useState('37.4220');
    const [polGeoLng, setPolGeoLng] = React.useState('-122.0841');
    const [polGeoRadius, setPolGeoRadius] = React.useState('0.5');
    const [polHoursStart, setPolHoursStart] = React.useState('08:00');
    const [polHoursEnd, setPolHoursEnd] = React.useState('18:00');
    const [polTz, setPolTz] = React.useState('America/Los_Angeles');
    const [polAllowedDevices, setPolAllowedDevices] = React.useState('dev_corp_001, dev_corp_002');

    // Trace & sessions
    const [traceLines, setTraceLines] = React.useState([]); 
    const [sessions, setSessions] = React.useState([]);

    // --------------------
    // Helpers
    // --------------------
    function appendTrace(msg, ok = null) {
        setTraceLines(t => [...t, { msg, ok }]);
    }
    function clearTrace() {
        setTraceLines([]);
    }

    function parseList(str) {
        return (str || '').split(',').map(s => s.trim()).filter(Boolean).map(s => s.toLowerCase());
    }
    function ipToInt(ip) {
        const parts = ip.split('.');
        if (parts.length !== 4) return null;
        const nums = parts.map(n => parseInt(n, 10));
        if (nums.some(n => isNaN(n) || n < 0 || n > 255)) return null;
        return ((nums[0] << 24) >>> 0) + (nums[1] << 16) + (nums[2] << 8) + nums[3];
    }
    function inCidr(ip, cidr) {
        const [base, prefix] = (cidr || '').split('/');
        const p = parseInt(prefix || '32', 10);
        const ipInt = ipToInt(ip);
        const baseInt = ipToInt(base);
        if (ipInt === null || baseInt === null || isNaN(p)) return false;
        const mask = p === 0 ? 0 : (~0 << (32 - p)) >>> 0;
        return (ipInt & mask) === (baseInt & mask);
    }
    function inAnyCidr(ip, cidrs) {
        const list = parseList(cidrs);
        return list.some(c => inCidr(ip, c));
    }
    function haversineKm(lat1, lng1, lat2, lng2) {
        const toRad = (d) => d * Math.PI / 180;
        const R = 6371;
        const dLat = toRad(lat2 - lat1);
        const dLng = toRad(lng2 - lng1);
        const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
        return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    }
    function minutesInTZ(tz) {
        try {
            const now = new Date();
            const parts = new Intl.DateTimeFormat('en-GB', { hour12: false, hour: '2-digit', minute: '2-digit', timeZone: tz }).formatToParts(now);
            const h = parseInt(parts.find(p => p.type === 'hour').value, 10);
            const m = parseInt(parts.find(p => p.type === 'minute').value, 10);
            return h * 60 + m;
        } catch (e) {
            // fallback to local
            const d = new Date();
            return d.getHours() * 60 + d.getMinutes();
        }
    }
    function parseHHMM(s) { const [h, m] = (s || '0:0').split(':').map(Number); return (h * 60 + (m || 0)); }

    function savePolicy() {
        appendTrace('Policy saved (in-memory)', true);
    }
    function loadPolicy() {
        appendTrace('Policy loaded (defaults kept, no storage)', true);
    }

    function policyPresetStrict() {
        setPolReqManaged(true); setPolReqCert(true); setPolReqCorpnet(true); setPolReqGeo(true); setPolReqHours(true); setPolReqMfa(false);
        setPolCidrs('10.0.0.0/8'); setPolSsids('Corp-WiFi'); setPolGeoLat('37.4220'); setPolGeoLng('-122.0841'); setPolGeoRadius('0.5');
        setPolHoursStart('08:00'); setPolHoursEnd('18:00'); setPolTz('America/Los_Angeles'); setPolAllowedDevices('dev_corp_001, dev_corp_002');
        appendTrace('Preset: Strict applied', true);
    }


    function presetCorpLaptop() {
        setDevFingerprint('dev_corp_001'); setDevKnownSelect('dev_corp_001'); setDevOs('Windows 11'); setDevBrowser('Chrome');
        setDevManaged(true); setDevDiskEnc(true); setDevScreenLock(true); setDevRooted(false);
        setNetIp('10.0.12.34'); setNetSsid('Corp-WiFi'); setNetTlsClientCert(true);
        setGeoLat('37.4220'); setGeoLng('-122.0841'); setGeoFromBrowser(false);
        appendTrace('Preset: Corp Laptop loaded', true);
    }
    function presetPersonal() {
        setDevFingerprint('dev_personal_xyz'); setDevKnownSelect('dev_personal_xyz'); setDevOs('macOS 14'); setDevBrowser('Safari');
        setDevManaged(false); setDevDiskEnc(false); setDevScreenLock(false); setDevRooted(false);
        setNetIp('172.16.2.55'); setNetSsid('Home-WiFi'); setNetTlsClientCert(false);
        setGeoLat('37.3300'); setGeoLng('-121.8889'); setGeoFromBrowser(false);
        appendTrace('Preset: Personal Device loaded', true);
    }

    function createSession(userId, appId) {
        const s = { id: Math.random().toString(36).slice(2), userId, appId, lastActive: new Date().toISOString() };
        setSessions(prev => [s, ...prev]);
        return s;
    }
    function revokeSession(id) { setSessions(prev => prev.filter(s => s.id !== id)); appendTrace('Session revoked', true); }
    function clearExpiredSessions() { setSessions(prev => prev.filter(s => { return true; })); appendTrace('Cleared expired sessions (no-op demo)', true); }

    function simulateLogin() {
        clearTrace();
        setLoginResultHtml('');

        const user = users.find(u => u.id === loginUser);
        const app = apps.find(a => a.id === loginApp);
        if (!user) { appendTrace('User not found', false); setLoginResultHtml('<div class="mt-2 px-3 py-2  bg-rose-50 text-rose-700">User not found</div>'); return; }
        if (!app) { appendTrace('App not found', false); setLoginResultHtml('<div class="mt-2 px-3 py-2  bg-rose-50 text-rose-700">App not found</div>'); return; }

        // Password
        if (loginPass !== user.password) { appendTrace('Password verification failed', false); setLoginResultHtml('<div class="mt-2 px-3 py-2  bg-rose-50 text-rose-700">Invalid credentials.</div>'); return; }
        appendTrace('Password verified', true);

        // Gather device signals
        const devId = (devFingerprint || '').trim();
        const devManagedFlag = devManaged;
        const devEncrypted = devDiskEnc;
        const devScreen = devScreenLock;
        const devRootedFlag = devRooted;
        const ip = (netIp || '').trim();
        const ssid = (netSsid || '').trim();
        const hasCert = netTlsClientCert;

        let lat = parseFloat(geoLat);
        let lng = parseFloat(geoLng);
        const wantBrowserGeo = geoFromBrowser;

        // Policies in local object
        const P = {
            reqManaged: polReqManaged,
            reqCert: polReqCert,
            reqCorpNet: polReqCorpnet,
            reqGeo: polReqGeo,
            reqHours: polReqHours,
            reqMFA: polReqMfa,
            cidrs: polCidrs,
            ssids: parseList(polSsids),
            geoLat: parseFloat(polGeoLat),
            geoLng: parseFloat(polGeoLng),
            geoRadiusKm: parseFloat(polGeoRadius || '0') || 0,
            hoursStart: polHoursStart,
            hoursEnd: polHoursEnd,
            tz: polTz,
            allowedDevices: parseList(polAllowedDevices),
        };

        const devAllowed = !P.allowedDevices.length || P.allowedDevices.includes(devId.toLowerCase());
        const onCorpNet = ((ip && inAnyCidr(ip, P.cidrs)) || (ssid && P.ssids.includes(ssid.toLowerCase())));
        const hasGeofence = Number.isFinite(P.geoLat) && Number.isFinite(P.geoLng) && Number.isFinite(P.geoRadiusKm) && P.geoRadiusKm >= 0;
        let withinFence = true;

        // Time policy
        let inHours = true;
        if (P.reqHours) {
            const nowMin = minutesInTZ(P.tz);
            const startMin = parseHHMM(P.hoursStart);
            const endMin = parseHHMM(P.hoursEnd);
            inHours = (startMin <= endMin) ? (nowMin >= startMin && nowMin <= endMin)
                : (nowMin >= startMin || nowMin <= endMin);
        }

        // Build initial trace
        appendTrace(`Device ID present: ${devId ? 'yes' : 'no'}`, !!devId);
        if (P.allowedDevices.length) appendTrace(`Device in allowed list: ${devAllowed ? 'yes' : 'no'}`, devAllowed);
        appendTrace(`Managed/Compliant: ${devManagedFlag ? 'yes' : 'no'}`, devManagedFlag);
        appendTrace(`Disk encrypted: ${devEncrypted ? 'yes' : 'no'}`, devEncrypted);
        appendTrace(`Screen lock: ${devScreen ? 'yes' : 'no'}`, devScreen);
        appendTrace(`Jailbroken/Rooted: ${devRootedFlag ? 'yes' : 'no'}`, !devRootedFlag);

        appendTrace(`Client IP: ${ip || '—'}`);
        appendTrace(`Wi-Fi SSID: ${ssid || '—'}`);
        if (P.cidrs.trim()) appendTrace(`IP ∈ allowed CIDR: ${onCorpNet && !!ip ? 'yes' : 'no'}`, ip ? inAnyCidr(ip, P.cidrs) : null);
        if (P.ssids.length) appendTrace(`SSID ∈ allowed list: ${ssid ? (P.ssids.includes(ssid.toLowerCase()) ? 'yes' : 'no') : '—'}`, ssid ? P.ssids.includes(ssid.toLowerCase()) : null);
        appendTrace(`Device TLS client cert: ${hasCert ? 'yes' : 'no'}`, hasCert || !P.reqCert);

        function finalizeDecision() {
            if (hasGeofence) {
                const dist = Number.isFinite(lat) && Number.isFinite(lng) ? haversineKm(lat, lng, P.geoLat, P.geoLng) : Infinity;
                withinFence = dist <= P.geoRadiusKm;
                appendTrace(`Geofence distance: ${Number.isFinite(dist) ? dist.toFixed(3) + ' km' : 'n/a'}`);
                appendTrace(`Within geofence (≤ ${P.geoRadiusKm} km): ${withinFence ? 'yes' : 'no'}`, withinFence);
            } else {
                appendTrace('Geofence disabled or invalid', true);
            }

            appendTrace(`Business hours (${P.hoursStart}-${P.hoursEnd} ${P.tz}): ${inHours ? 'yes' : 'no'}`, P.reqHours ? inHours : null);

            // Hard requirements
            const hardFails = [];
            if (P.reqManaged && !devManagedFlag) hardFails.push('Require managed device');
            if (P.reqCert && !hasCert) hardFails.push('Require device certificate');
            if (P.reqCorpNet && !onCorpNet) hardFails.push('Require corporate network (CIDR/SSID)');
            if (P.reqGeo && !withinFence) hardFails.push('Require inside geofence');
            if (P.reqHours && !inHours) hardFails.push('Require business hours');
            if (devRootedFlag) hardFails.push('Device is jailbroken/rooted');

            // Risk signals (for MFA)
            const riskySignals = [];
            if (!P.reqManaged && !devManagedFlag) riskySignals.push('Unmanaged device');
            if (!P.reqCorpNet && !onCorpNet) riskySignals.push('Off corporate network');
            if (!P.reqGeo && !withinFence) riskySignals.push('Outside geofence');

            // Decision
            if (hardFails.length) {
                hardFails.forEach(f => appendTrace(`HARD REQUIREMENT FAILED — ${f}`, false));
                setLoginResultHtml(`<div class="mt-2 px-3 py-2  bg-rose-50 text-rose-700"><b>DENY</b>: ${hardFails[0]}</div>`);
                return;
            }

            if (P.reqMFA && riskySignals.length) {
                riskySignals.forEach(f => appendTrace(`RISK — ${f}`, false));
                setLoginResultHtml(`<div class="mt-2 px-3 py-2  bg-amber-50 text-amber-700"><b>CHALLENGE (MFA required)</b> — risk detected: ${riskySignals.join(', ')}</div>`);
                return;
            }

            appendTrace('All enforced conditions satisfied', true);
            setLoginResultHtml(`<div class="mt-2 px-3 py-2  bg-emerald-50 text-emerald-700"><b>ALLOW</b> — access granted to <b>${app.name}</b> for <b>${user.username}</b></div>`);

            // create a demo session
            createSession(user.id, app.id);
        }

        if (wantBrowserGeo && navigator && navigator.geolocation) {
            appendTrace('Attempting browser geolocation…');
            navigator.geolocation.getCurrentPosition(
                pos => { lat = pos.coords.latitude; lng = pos.coords.longitude; appendTrace(`Browser GPS: ${lat.toFixed(5)}, ${lng.toFixed(5)}`, true); finalizeDecision(); },
                _err => { appendTrace('Browser GPS failed; using inputs', false); finalizeDecision(); },
                { enableHighAccuracy: true, maximumAge: 5000, timeout: 3000 }
            );
        } else {
            finalizeDecision();
        }
    }

    React.useEffect(() => {
        presetCorpLaptop();
        loadPolicy();
    }, []);

    // Keep fingerprint in sync with known select
    React.useEffect(() => {
        if (devKnownSelect) {
            setDevFingerprint(devKnownSelect);
            if (devKnownSelect.startsWith('dev_corp_')) { setDevManaged(true); setDevDiskEnc(true); setDevScreenLock(true); }
        }
    }, [devKnownSelect]);


    return (
        <div className="grid lg:grid-cols-2 gap-6">
            {/* LEFT: Sign-in + Device Signals */}
            <div className="space-y-4">
                {/* Sign-in */}
                <div className="card border shadow-sm">
                    <h3 className="font-semibold mb-3 text-sm p-2 background-color border-b ">Sign In</h3>

                    <div className="grid gap-3 text-sm p-2">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
                            <div className="flex flex-col">
                                <label className="text-[12px] text-slate-600 mb-1">User</label>
                                <select value={loginUser} onChange={e => setLoginUser(e.target.value)} className="mt-1 w-full retro-input" aria-label="Select user">
                                    {users.map(u => <option key={u.id} value={u.id}>{u.name} ({u.username})</option>)}
                                </select>
                            </div>

                            <div className="flex flex-col">
                                <label className="text-[12px] text-slate-600 mb-1">App</label>
                                <select value={loginApp} onChange={e => setLoginApp(e.target.value)} className="mt-1 w-full retro-input" aria-label="Select app">
                                    {apps.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                                </select>
                            </div>
                        </div>

                        <div className="flex flex-col">
                            <label className="text-[12px] text-slate-600 mb-1">Password</label>
                            <input value={loginPass} onChange={e => setLoginPass(e.target.value)} type="password" className="mt-1 w-full retro-input" placeholder="Enter seeded password" aria-label="Password" />
                        </div>

                        <div className="grid sm:grid-cols-2 gap-2">
                            <button className="retro-btn bg-indigo-600 text-white w-full" onClick={simulateLogin}>Simulate Sign-In</button>
                            <button className="px-3 py-2  border border-slate-300 w-full" onClick={() => { setLoginPass(''); clearTrace(); setLoginResultHtml(''); }}>Reset</button>
                        </div>

                        <div id="login_result" className="text-sm mt-1" dangerouslySetInnerHTML={{ __html: loginResultHtml }} />
                    </div>
                </div>

                {/* Device Signals */}
                <div className="card border shadow-sm ">
                    <div className="flex items-center p-2 background-color border-b justify-between mb-3">
                        <h3 className="font-semibold text-sm">Device Signals (Simulated)</h3>
                        <div className="flex items-center gap-2">
                            <button className="px-2 py-1 bg-slate-200 border border-slate-100 text-[12px]" onClick={presetCorpLaptop}>Preset: Corp Laptop</button>
                            <button className="px-2 py-1 bg-slate-200 border border-slate-100 text-[12px]" onClick={presetPersonal}>Preset: Personal Device</button>
                        </div>
                    </div>

                    <div className="space-y-3 p-2 text-sm">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="flex flex-col">
                                <label className="text-[12px] text-slate-600 mb-1">Device ID / Fingerprint</label>
                                <input value={devFingerprint} onChange={e => setDevFingerprint(e.target.value)} placeholder="dev_ABC123" className="mt-1 w-full retro-input" />
                            </div>
                            <div className="flex flex-col">
                                <label className="text-[12px] text-slate-600 mb-1">Known Devices</label>
                                <select value={devKnownSelect} onChange={e => setDevKnownSelect(e.target.value)} className="mt-1 w-full retro-input">
                                    <option value="">— select —</option>
                                    <option value="dev_corp_001">Corp-Laptop-001</option>
                                    <option value="dev_corp_002">Corp-Laptop-002</option>
                                    <option value="dev_personal_xyz">Personal-MacBook</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
                            <div className="flex flex-col">
                                <label className="text-[12px] text-slate-600 mb-1">OS</label>
                                <select value={devOs} onChange={e => setDevOs(e.target.value)} className="mt-1 w-full retro-input">
                                    <option>Windows 11</option><option>macOS 14</option><option>Ubuntu 24.04</option><option>iOS</option><option>Android</option>
                                </select>
                            </div>
                            <div className="flex flex-col">
                                <label className="text-[12px] text-slate-600 mb-1">Browser</label>
                                <select value={devBrowser} onChange={e => setDevBrowser(e.target.value)} className="mt-1 w-full retro-input">
                                    <option>Chrome</option><option>Edge</option><option>Safari</option><option>Firefox</option>
                                </select>
                            </div>
                            <div className="flex items-center gap-2">
                                <input checked={devManaged} onChange={e => setDevManaged(e.target.checked)} type="checkbox" className="h-4 w-4" />
                                <div className="text-sm">Managed / Compliant</div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <label className="flex items-center gap-2">
                                <input checked={devDiskEnc} onChange={e => setDevDiskEnc(e.target.checked)} type="checkbox" className="h-4 w-4" />
                                <span className="text-sm">Disk Encrypted</span>
                            </label>
                            <label className="flex items-center gap-2">
                                <input checked={devScreenLock} onChange={e => setDevScreenLock(e.target.checked)} type="checkbox" className="h-4 w-4" />
                                <span className="text-sm">Screen Lock Enabled</span>
                            </label>
                            <label className="flex items-center gap-2">
                                <input checked={devRooted} onChange={e => setDevRooted(e.target.checked)} type="checkbox" className="h-4 w-4" />
                                <span className="text-sm">Jailbroken / Rooted</span>
                            </label>
                        </div>

                        <div className="pt-2 border-t">
                            <div className="font-medium text-sm mb-2">Network</div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
                                <div className="flex flex-col">
                                    <label className="text-[12px] text-slate-600 mb-1">Client IP</label>
                                    <input value={netIp} onChange={e => setNetIp(e.target.value)} placeholder="10.0.12.34" className="mt-1 w-full retro-input" />
                                </div>
                                <div className="flex flex-col">
                                    <label className="text-[12px] text-slate-600 mb-1">Wi-Fi SSID</label>
                                    <input value={netSsid} onChange={e => setNetSsid(e.target.value)} placeholder="Corp-WiFi" className="mt-1 w-full retro-input" />
                                </div>
                                <div className="flex items-center gap-2">
                                    <input checked={netTlsClientCert} onChange={e => setNetTlsClientCert(e.target.checked)} type="checkbox" className="h-4 w-4" />
                                    <div className="text-sm">TLS Client Cert Present</div>
                                </div>
                            </div>
                        </div>

                        <div className="pt-2 border-t">
                            <div className="font-medium text-sm mb-2">Location</div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
                                <div className="flex flex-col">
                                    <label className="text-[12px] text-slate-600 mb-1">Latitude</label>
                                    <input value={geoLat} onChange={e => setGeoLat(e.target.value)} placeholder="37.4220" className="mt-1 w-full retro-input" />
                                </div>
                                <div className="flex flex-col">
                                    <label className="text-[12px] text-slate-600 mb-1">Longitude</label>
                                    <input value={geoLng} onChange={e => setGeoLng(e.target.value)} placeholder="-122.0841" className="mt-1 w-full retro-input" />
                                </div>
                                <div className="flex items-center gap-2">
                                    <input checked={geoFromBrowser} onChange={e => setGeoFromBrowser(e.target.checked)} type="checkbox" className="h-4 w-4" />
                                    <div className="text-sm">Use Browser GPS (simulated)</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* RIGHT: Policy & Decision */}
            <div className="space-y-4">
                {/* Policy */}
                <div className="card  border  shadow-sm">
                    <div className="flex items-center justify-between mb-3 p-2 background-color border-b">
                        <h3 className="font-semibold text-sm">Device / Context Policy</h3>
                        <div className="text-[12px] text-slate-500">Enforced by the simulator.</div>
                    </div>

                    <div className="space-y-3 text-sm p-2">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <label className="flex items-center gap-2"><input checked={polReqManaged} onChange={e => setPolReqManaged(e.target.checked)} type="checkbox" className="h-4 w-4" /> <span className="text-sm">Require Managed Device</span></label>
                            <label className="flex items-center gap-2"><input checked={polReqCert} onChange={e => setPolReqCert(e.target.checked)} type="checkbox" className="h-4 w-4" /> <span className="text-sm">Require Device Certificate</span></label>
                            <label className="flex items-center gap-2"><input checked={polReqCorpnet} onChange={e => setPolReqCorpnet(e.target.checked)} type="checkbox" className="h-4 w-4" /> <span className="text-sm">Require Corp Network</span></label>
                            <label className="flex items-center gap-2"><input checked={polReqGeo} onChange={e => setPolReqGeo(e.target.checked)} type="checkbox" className="h-4 w-4" /> <span className="text-sm">Enforce Geofence</span></label>
                            <label className="flex items-center gap-2"><input checked={polReqHours} onChange={e => setPolReqHours(e.target.checked)} type="checkbox" className="h-4 w-4" /> <span className="text-sm">Business Hours Only</span></label>
                            <label className="flex items-center gap-2"><input checked={polReqMfa} onChange={e => setPolReqMfa(e.target.checked)} type="checkbox" className="h-4 w-4" /> <span className="text-sm">Require MFA for Risky Signals</span></label>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="flex flex-col">
                                <label className="text-[12px] text-slate-600 mb-1">Allowed IP / CIDR (comma-sep)</label>
                                <textarea value={polCidrs} onChange={e => setPolCidrs(e.target.value)} rows={2} className="mt-1 w-full retro-input" />
                            </div>
                            <div className="flex flex-col">
                                <label className="text-[12px] text-slate-600 mb-1">Allowed SSIDs (comma-sep)</label>
                                <input value={polSsids} onChange={e => setPolSsids(e.target.value)} className="mt-1 w-full retro-input" />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div className="flex flex-col">
                                <label className="text-[12px] text-slate-600 mb-1">Geofence Lat</label>
                                <input value={polGeoLat} onChange={e => setPolGeoLat(e.target.value)} className="mt-1 w-full retro-input" />
                            </div>
                            <div className="flex flex-col">
                                <label className="text-[12px] text-slate-600 mb-1">Geofence Lng</label>
                                <input value={polGeoLng} onChange={e => setPolGeoLng(e.target.value)} className="mt-1 w-full retro-input" />
                            </div>
                            <div className="flex flex-col">
                                <label className="text-[12px] text-slate-600 mb-1">Radius (km)</label>
                                <input value={polGeoRadius} onChange={e => setPolGeoRadius(e.target.value)} type="number" className="mt-1 w-full retro-input" />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div className="flex flex-col">
                                <label className="text-[12px] text-slate-600 mb-1">Business Start (HH:MM)</label>
                                <input value={polHoursStart} onChange={e => setPolHoursStart(e.target.value)} className="mt-1 w-full retro-input" />
                            </div>
                            <div className="flex flex-col">
                                <label className="text-[12px] text-slate-600 mb-1">Business End (HH:MM)</label>
                                <input value={polHoursEnd} onChange={e => setPolHoursEnd(e.target.value)} className="mt-1 w-full retro-input" />
                            </div>
                            <div className="flex flex-col">
                                <label className="text-[12px] text-slate-600 mb-1">Timezone</label>
                                <select value={polTz} onChange={e => setPolTz(e.target.value)} className="mt-1 w-full retro-input">
                                    <option>America/Los_Angeles</option>
                                    <option>America/New_York</option>
                                    <option>Europe/London</option>
                                    <option>Asia/Singapore</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex flex-col">
                            <label className="text-[12px] text-slate-600 mb-1">Allowed Device IDs (comma-sep)</label>
                            <textarea value={polAllowedDevices} onChange={e => setPolAllowedDevices(e.target.value)} rows={2} className="mt-1 w-full retro-input" />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <button className="retro-btn bg-slate-900 text-white w-full" onClick={savePolicy}>Save Device Policy</button>
                            <button className="px-3 py-2  border border-slate-300 w-full" onClick={policyPresetStrict}>Preset: Strict (On-site only)</button>
                        </div>
                    </div>
                </div>

                {/* Decision Trace */}
                <div className="card  border  shadow-sm ">
                    <div className="flex items-center justify-between mb-3 p-2 background-color border-b">
                        <h3 className="font-semibold text-sm">Decision Trace</h3>
                        <button className="px-2 py-1  border border-slate-300 text-[12px]" onClick={() => { clearTrace(); setLoginResultHtml(''); }}>Clear</button>
                    </div>

                    <div className="mt-2 text-[12px] text-slate-700table-background-color  p-2 h-64 overflow-auto">
                        {traceLines.length === 0 && <div className="text-slate-500">No trace yet — simulate a sign-in.</div>}
                        {traceLines.map((l, idx) => (
                            <div key={idx} className={`trace-line ${l.ok === true ? 'ok' : l.ok === false ? 'err' : ''} py-1`}>
                                {l.msg}
                            </div>
                        ))}
                    </div>

                    <div className="mt-3 ">
                        <div className="text-[12px] text-slate-500 mb-2">Active sessions</div>
                        <div className="overflow-auto max-h-40">
                            <table className="w-full border-t text-sm">
                                <thead className="table-background-color">
                                    <tr className="text-left text-slate-500 border-b">
                                        <th className="p-2">User</th>
                                        <th className="p-2">App</th>
                                        <th className="p-2">Last Active</th>
                                        <th className="p-2 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y background-color">
                                    {sessions.length === 0 && <tr><td colSpan={4} className="py-6 text-center text-slate-500">No active sessions.</td></tr>}
                                    {sessions.map(s => {
                                        const u = users.find(x => x.id === s.userId);
                                        const a = apps.find(x => x.id === s.appId);
                                        return (
                                            <tr key={s.id} className="border-b last:border-0">
                                                <td className="py-2 pr-2">{u ? u.username : '?'}</td>
                                                <td className="py-2 pr-2">{a ? a.name : '?'}</td>
                                                <td className="py-2 pr-2">{s.lastActive ? new Date(s.lastActive).toLocaleString() : '—'}</td>
                                                <td className="py-2 pr-2 text-right"><button className="px-2 py-1 rounded border border-slate-300 text-[12px]" onClick={() => revokeSession(s.id)}>Revoke</button></td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};


