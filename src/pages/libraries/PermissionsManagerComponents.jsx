import React from 'react';
import { RetroModal } from '../../components/RetroModal';
import {
    Users,
    Puzzle,
    Folder,
    Lock,
    Settings,
    Key,
    ScrollText,
    UserPlus,
    PackagePlus,
    ShieldPlus,
    AppWindow,
} from 'lucide-react';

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
            { name: 'Create Clients', action: 'create' },
            { name: 'Edit Clients', action: 'edit' },
            { name: 'Delete Clients', action: 'delete' },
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
            { name: 'Perform Medication Administration (Give/Snooze/Verify)', action: 'create' },
            { name: 'Create New Incident', action: 'create' },
            { name: 'Edit Incident', action: 'edit' },
            { name: 'Delete Incident', action: 'delete' },
            { name: 'Review/Resolve Incident', action: 'edit' },
        ]
    },
    {
        resource: 'Client Responsive Parties & Financial',
        permissions: [
            { name: 'View Family Contacts' },
            { name: 'View POA (Power of Attorney)' },
            { name: 'View Billing Contacts' },
            { name: 'Edit Responsive Parties (Add/Edit)', action: 'edit' },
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
            { name: 'Create Caregivers', action: 'create' },
            { name: 'Edit Caregivers', action: 'edit' },
            { name: 'Delete Caregivers', action: 'delete' },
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
            { name: 'Create Schedule/Visit', action: 'create' },
            { name: 'Edit Schedule/Visit', action: 'edit' },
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

export const TopNav = ({ onExport, onImportClick, onSeed }) => {
    return (
        <header className="sticky top-0 background-color border">
            <div className="mx-auto px-2 py-3 flex items-center justify-between">
                <div className="hidden md:flex items-center gap-3">
                    <div className="h-8 w-8  bg-slate-900 text-white grid place-items-center text-sm font-bold">AD</div>
                    <div>
                        <h1 className="text-lg font-semibold leading-tight">Directory & Access Manager</h1>
                        <p className="text-xs text-slate-500 -mt-0.5">Users • Groups • Apps • Roles • Permissions • Policies • Audit</p>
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

export const Sidebar = ({ activeTab, setTab, onNewUser, onNewGroup, onNewRole, onNewApp }) => {
    return (
        <aside className="card h-max lg:sticky lg:max-h-[70vh] min-h-[70vh] border">
            <nav className="space-y-1 text-sm" id="leftNav">
                <button
                    data-tab="users"
                    onClick={() => setTab('users')}
                    className={`navlink w-full text-left flex items-center gap-2 px-3 py-2 ${activeTab === 'users' ? 'background-color border-t border-b font-medium' : ''}`}>
                    <Users className="w-5 h-5" /> Users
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

                <div className="pt-3 mt-3 border-t border-slate-200">
                    <div className="grid gap-2 px-2">
                        <button id="btnNewUser" onClick={onNewUser} className="retro-btn py-1 bg-indigo-600 text-white flex items-center justify-center gap-1">
                            <UserPlus className="w-5 h-5" /> New User
                        </button>
                        <button id="btnNewGroup" onClick={onNewGroup} className="retro-btn py-1 bg-teal-600 text-white flex items-center justify-center gap-1">
                            <PackagePlus className="w-5 h-5" /> New Group
                        </button>
                        <button id="btnNewRole" onClick={onNewRole} className="retro-btn py-1 bg-amber-600 text-white flex items-center justify-center gap-1">
                            <ShieldPlus className="w-5 h-5" /> New Role
                        </button>
                        <button id="btnNewApp" onClick={onNewApp} className="retro-btn py-1 bg-fuchsia-600 mb-2 text-white flex items-center justify-center gap-1">
                            <AppWindow className="w-5 h-5" /> New App
                        </button>
                    </div>
                </div>
            </nav>
        </aside>
    );
};

export const UsersTable = ({ users, onEdit, onDelete, openUserGroupsModal, openUserRolesModal, openUserAppsModal }) => {
    return (
        <div className="mt-4 overflow-auto scroll-slim">
            <table className="w-full border text-sm">
                <thead className="table-background-color px-2">
                    <tr className="text-left text-black border-b">
                        <th className="p-2">Name</th>
                        <th className="p-2">Username</th>
                        <th className="p-2">Email</th>
                        <th className="p-2">Status</th>
                        <th className="p-2">Groups</th>
                        <th className="p-2">Roles</th>
                        <th className="p-2">Apps</th>
                        <th className="p-2 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className='background-color'>
                    {users.length === 0 && <tr><td className="py-6 text-center text-black" colSpan={8}>No users.</td></tr>}
                    {users.map(u => (
                        <tr key={u.id} className="border-b last:border-0">
                            <td className="p-2 font-medium">{u.name}</td>
                            <td className="p-2">{u.username}</td>
                            <td className="p-2">{u.email}</td>
                            <td className="p-2"><span className="chip">{u.status}</span></td>
                            <td className="p-2">{(u.groups || []).length}</td>
                            <td className="p-2">{(u.roles || []).length}</td>
                            <td className="p-2">{(u.appAccess || []).length}</td>
                            <td className="p-2 text-right">
                                <div className="inline-flex gap-1">
                                    <button className="retro-btn text-white" onClick={() => onEdit(u)}>Edit</button>
                                    <button className="retro-btn text-white" onClick={() => {openUserGroupsModal(u)}}>Groups</button>
                                    <button className="retro-btn text-white" onClick={() => openUserRolesModal(u)}>Roles</button>
                                    <button className="retro-btn text-white" onClick={() => openUserAppsModal(u)}>Apps</button>
                                    <button className="retro-btn text-white bg-rose-700" onClick={() => onDelete(u)}>Delete</button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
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
                            <td className="p-2 font-medium">{a.name}<div className="text-xs text-black">{a.description}</div></td>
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


export const RoleModal = ({ show, title, roleData, onChange, onSave, onClose }) => {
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
        <RetroModal title={title} open={show} onSave={onSave} onClose={onClose}>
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
                                                className="text-xs px-3 py-1 rounded-full border border-blue-400 bg-blue-50 text-blue-700 hover:bg-blue-100 transition duration-150">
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
                                                            {p.action && <div className="text-xs text-gray-500 mt-0.5">{p.action}</div>}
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
    return (
        <RetroModal title={title} open={show} onSave={onSave} onClose={onClose}>
            <div>
                <div className="grid sm:grid-cols-2 gap-5">
                    
                    {/* Full Name */}
                    <label className="flex flex-col text-sm font-medium text-gray-700">
                        <span className="mb-1">Full Name</span>
                        <input
                            id="f_name"
                            type="text"
                            value={userData.name || ''}
                            onChange={(e) => onChange({ ...userData, name: e.target.value })}
                            className="retro-input w-full"
                            placeholder="Enter full name"/>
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
                            placeholder="Enter username"/>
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
                            placeholder="Enter email address"/>
                    </label>

                    {/* Status */}
                    <label className="flex flex-col text-sm font-medium text-gray-700">
                        <span className="mb-1">Status</span>
                        <select
                            id="f_status"
                            value={userData.status || 'Active'}
                            onChange={(e) => onChange({ ...userData, status: e.target.value })}
                            className="retro-input w-full">
                            {['Active', 'Disabled', 'Locked'].map((s) => (
                                <option key={s} value={s}>{s}</option>
                            ))}
                        </select>
                    </label>
                </div>

            </div>
        </RetroModal>
    );
};

export const GroupModal = ({ show, title, groupData, onChange, onSave, onClose, allApps }) => {
    return (
        <RetroModal title={title} open={show} onSave={onSave} onClose={onClose}>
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
                <div className="mt-5 text-xs text-slate-600 border-t border-gray-200 pt-2">
                    App ID: <span className="font-medium">{appData.id || '— (new)'}</span> • Seats Used:{' '}
                    <span className="font-medium">{appData.seats?.used || 0}</span>
                </div>
            </div>
        </RetroModal>
    );
};

export const UserGroupsModal = ({ show, title, userData, allGroups, onChange, onSave, onClose }) => {
    const assignedGroups = userData.groups || [];

    // Toggle assignment for a group
    const handleToggleGroup = (groupId, checked) => {
        const nextGroups = checked
            ? Array.from(new Set([...assignedGroups, groupId]))
            : assignedGroups.filter((id) => id !== groupId);
        onChange({ ...userData, groups: nextGroups });
    };

    return (
        <RetroModal title={title} open={show} onSave={onSave} onClose={onClose}>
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
                                        <div className="text-xs text-gray-500">{grp.description}</div>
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
                <div className="mt-5 text-xs text-gray-600">
                    Total assigned: <b>{assignedGroups.length}</b> group{assignedGroups.length !== 1 && 's'}
                </div>
            </div>
        </RetroModal>
    );
};

export const UserRolesModal = ({ show, title, userData, allRoles, onChange, onSave, onClose }) => {
    const assignedRoles = userData.roles || [];

    // Toggle a role assignment
    const handleToggleRole = (roleId, checked) => {
        const nextRoles = checked
            ? Array.from(new Set([...assignedRoles, roleId]))
            : assignedRoles.filter((id) => id !== roleId);
        onChange({ ...userData, roles: nextRoles });
    };

    return (
        <RetroModal title={title} open={show} onSave={onSave} onClose={onClose}>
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
                                        <div className="text-xs text-gray-500">{role.description}</div>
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
                <div className="mt-5 text-xs text-gray-600">
                    Total assigned: <b>{assignedRoles.length}</b> role
                    {assignedRoles.length !== 1 && 's'}
                </div>
            </div>
        </RetroModal>
    );
};

export const UserAppsModal = ({ show, title, userData, allApps, onChange, onSave, onClose }) => {
    const assignedApps = userData.apps || [];

    // Toggle an app assignment
    const handleToggleApp = (appId, checked) => {
        const nextApps = checked
            ? Array.from(new Set([...assignedApps, appId]))
            : assignedApps.filter((id) => id !== appId);
        onChange({ ...userData, apps: nextApps });
    };

    return (
        <RetroModal title={title} open={show} onSave={onSave} onClose={onClose}>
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
                                        <div className="text-xs text-gray-500">{app.description}</div>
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
                <div className="mt-5 text-xs text-gray-600">
                    Total assigned: <b>{assignedApps.length}</b> app
                    {assignedApps.length !== 1 && 's'}
                </div>
            </div>
        </RetroModal>
    );
};

export const GroupAppsModal = ({ show, title, groupData, allApps, onChange, onSave, onClose }) => {
    const assignedApps = groupData.apps || [];

    // Toggle an app assignment for the group
    const handleToggleApp = (appId, checked) => {
        const nextApps = checked
            ? Array.from(new Set([...assignedApps, appId]))
            : assignedApps.filter((id) => id !== appId);
        onChange({ ...groupData, apps: nextApps });
    };

    return (
        <RetroModal title={title} open={show} onSave={onSave} onClose={onClose}>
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
                                        <div className="text-xs text-gray-500">{app.description}</div>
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
                <div className="mt-5 text-xs text-gray-600">
                    Total assigned: <b>{assignedApps.length}</b> app
                    {assignedApps.length !== 1 && 's'}
                </div>
            </div>
        </RetroModal>
    );
};

export const AppRolesModal = ({ show, title, appData, allRoles, onChange, onSave, onClose }) => {
    const assignedRoles = appData.roles || [];

    // Toggle assignment for a role
    const handleToggleRole = (roleId, checked) => {
        const nextRoles = checked
            ? Array.from(new Set([...assignedRoles, roleId]))
            : assignedRoles.filter((id) => id !== roleId);
        onChange({ ...appData, roles: nextRoles });
    };

    return (
        <RetroModal title={title} open={show} onSave={onSave} onClose={onClose}>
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
                                        <div className="text-xs text-gray-500">{role.description}</div>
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
                <div className="mt-5 text-xs text-gray-600">
                    Total assigned: <b>{assignedRoles.length}</b> role
                    {assignedRoles.length !== 1 && 's'}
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
                    <span className="text-xs text-black">({p.uniqueName})</span>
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
    UserGroupsModal
};
