// PermissionsManager.jsx
import React, { useEffect, useMemo, useState, useCallback } from 'react';
import Components, { AllAppPermissions, AppRolesModal, GroupAppsModal, UserAppsModal, UserRolesModal } from './PermissionsManagerComponents';
import { Search } from 'lucide-react';
const {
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
} = Components;


const uid = (prefix = 'id') => prefix + '_' + Math.random().toString(36).slice(2, 9);

const seedDemo = async () => {
    const seededPass = 'Passw0rd!';
    const demoUsers = [
        { id: uid('usr'), name: 'Alice Johnson', username: 'alice', email: 'alice@example.com', status: 'Active', groups: [], roles: ['role_admin'], appAccess: [], auth: {} },
        { id: uid('usr'), name: 'Bob Smith',   username: 'bob',   email: 'bob@example.com',   status: 'Active', groups: [], roles: ['role_helpdesk'], appAccess: [], auth: {} },
        { id: uid('usr'), name: 'Carol Diaz',  username: 'carol', email: 'carol@example.com', status: 'Disabled', groups: [], roles: [], appAccess: [], auth: {} },
    ];

    const groups = [
        { id: uid('grp'), name: 'HR',          description: 'Human Resources team', members: [] },
        { id: uid('grp'), name: 'Engineering', description: 'Engineers and DevOps', members: [] },
        { id: uid('grp'), name: 'Support',     description: 'Helpdesk & Support',   members: [] },
    ];

    const roles = [
        { id: 'role_admin',    name: 'Administrator', permissions: ['System Management & Settings: Manage System Settings'] },
        { id: 'role_helpdesk', name: 'Helpdesk',      permissions: ['Clients: View All Clients List'] },
        { id: 'role_hr',       name: 'HR Manager',    permissions: ['Clients: View All Clients List'] },
    ];

    const permissions = AllAppPermissions.flatMap(g => g.permissions.map(p => ({ id: `${g.resource}: ${p.name}`, label: p.name })));

    const apps = [
        { id: uid('app'), name: 'Taskazon', description: 'Freelance marketplace backoffice', status:'Active', seats:{limit:50}, roles:[ /* simplified */ ] },
        { id: uid('app'), name: 'ClockInCare', description: 'Care management portal', status:'Active', seats:{limit:25}, roles:[ /* simplified */ ] },
    ];

    const policies = { minLen: 8, reqUpper: true, reqNumber: true, reqSpecial: true, maxFails: 5, lockMinutes: 15, sessTimeout: 60 };

    // basic memberships
    groups[1].members.push(demoUsers[0].id); // Alice -> Engineering
    groups[2].members.push(demoUsers[1].id); // Bob -> Support
    demoUsers[0].groups.push(groups[1].id);
    demoUsers[1].groups.push(groups[2].id);

    // app access
    demoUsers[0].appAccess.push({ appId: apps[0].id, roles: [], status: 'Active' });
    demoUsers[1].appAccess.push({ appId: apps[1].id, roles: [], status: 'Active' });

    // seed auth object
    demoUsers.forEach(u => {
        u.auth = {
            username: u.username,
            passwordHash: 'seeded', // simplified; in HTML they hashed
            mustChangePassword: false,
            mfa: { enabled: false, enrolled: false },
            failed: 0,
            lockedUntil: 0,
            lastLogin: 0,
        };
    });

    return { users: demoUsers, groups, roles, permissions, apps, policies };
};


const PermissionsManager = () => {
    // store + audit + sessions
    const [store, setStore] = useState({ users: [], groups: [], roles: [], permissions: [], apps: [], policies: {} });
    const [audit, setAudit] = useState([]);
    const [sessions, setSessions] = useState([]);

    //user group/role/Apps
    const [userGroupsModalOpen, setUserGroupsModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [userRolesModalOpen, setUserRolesModalOpen] = useState(false);
    const [userAppsModalOpen, setUserAppsModalOpen] = useState(false);

    const [groupAppsModalOpen, setGroupAppsModalOpen] = useState(false);
    const [selectedGroup, setSelectedGroup] = useState(null);

    const [appRolesModalOpen, setAppRolesModalOpen] = useState(false);
    const [selectedApp, setSelectedApp] = useState(null);


    // UI
    const [activeTab, setActiveTab] = useState('roles');
    const [roleQuery, setRoleQuery] = useState('');
    const [toastMsg, setToastMsg] = useState('');

    // modal control states
    const [roleModalOpen, setRoleModalOpen] = useState(false);
    const [roleModalData, setRoleModalData] = useState({ id: null, name: '', permissions: [] });

    const [userModalOpen, setUserModalOpen] = useState(false);
    const [userModalData, setUserModalData] = useState({ id: null, name: '', username: '', email: '', status: 'Active'});

    const [groupModalOpen, setGroupModalOpen] = useState(false);
    const [groupModalData, setGroupModalData] = useState({ id: null, name: '', description: '', members: [], appAccess: [] });

    const [appModalOpen, setAppModalOpen] = useState(false);
    const [appModalData, setAppModalData] = useState({ id: null, name: '', description: '', status: 'Active', seats: { limit: 0 }, sso: { enabled: false, protocol: 'Password' } });

    // derived flatPermissions for permission catalog
    const { flatPermissions } = useMemo(() => {
        const flat = [];
        AllAppPermissions.forEach(group => {
            group.permissions.forEach(p => {
                const uniqueName = `${group.resource}: ${p.name}`;
                flat.push({ uniqueName, resource: group.resource, label: p.name });
            });
        });
        return { flatPermissions: flat };
    }, []);



    // toast helper
    const toast = (msg) => {
        setToastMsg(msg);
        setTimeout(() => setToastMsg(''), 1800);
    };

    // audit helper
    const pushAudit = (evt) => {
        const next = [{ ts: Date.now(), actor: 'admin', ...evt }, ...audit];
        setAudit(next);
    };

    const openCreateRole = () => {
        setRoleModalData({ id: null, name: '', permissions: [] });
        setRoleModalOpen(true);
    };

    const openEditRole = (roleId) => {
        const r = store.roles.find(x => x.id === roleId);
        if (!r) return;
        setRoleModalData({ id: r.id, name: r.name, permissions: [...(r.permissions || [])] });
        setRoleModalOpen(true);
    };

    const saveRole = () => {
        const name = (roleModalData.name || '').trim();
        if (!name) { 
            //toast('Role name required'); return; 
        }
        if (roleModalData.id) {
            // update
            setStore(prev => ({ ...prev, roles: prev.roles.map(r => r.id === roleModalData.id ? { ...r, name, permissions: roleModalData.permissions } : r) }));
            pushAudit({ action: 'role.update', entity: roleModalData.id, details: name });
        } else {
            // create
            const newRole = { id: uid('role'), name, permissions: roleModalData.permissions };
            setStore(prev => ({ ...prev, roles: [...prev.roles, newRole] }));
            pushAudit({ action: 'role.create', entity: newRole.id, details: name });
        }
        setRoleModalOpen(false);
        //toast('Saved');
    };

    const deleteRole = (roleId) => {
        if (!window.confirm('Delete this role?')) return;
        setStore(prev => {
            const users = prev.users.map(u => ({ ...u, roles: (u.roles || []).filter(r => r !== roleId) }));
            return { ...prev, roles: prev.roles.filter(r => r.id !== roleId), users };
        });
        pushAudit({ action: 'role.delete', entity: roleId });
        //toast('Deleted');
    };

    const onChangeRoleModal = (nextData) => { setRoleModalData(nextData); };


    const openUserForm = (user) => {
        if (user) {
            setUserModalData({ ...user });
        } else {
            setUserModalData({ id: null, name: '', username: '', email: '', status: 'Active', auth: {} });
        }
        setUserModalOpen(true);
    };

    const saveUser = () => {
        const name = (userModalData.name || '').trim();
        const username = (userModalData.username || '').trim();
        const email = (userModalData.email || '').trim();
        if (!name || !username || !email) { 
            //toast('Please fill required fields'); return; 
        }
        if (userModalData.id) {
            setStore(prev => ({ ...prev, users: prev.users.map(u => u.id === userModalData.id ? { ...u, ...userModalData } : u) }));
            pushAudit({ action: 'user.update', entity: userModalData.id, details: username });
        } else {
            const password = 'Passw0rd!';
            const nu = {
                id: uid('usr'),
                name,
                username,
                email,
                status: userModalData.status || 'Active',
                groups: userModalData.groups || [],
                roles: userModalData.roles || [],
                appAccess: userModalData.appAccess || [],
                auth: { username, passwordHash: 'seeded', mustChangePassword: true, mfa: { enabled: false, enrolled: false }, failed: 0, lockedUntil: 0, lastLogin: 0 }
            };
            setStore(prev => ({ ...prev, users: [...prev.users, nu] }));
            pushAudit({ action: 'user.create', entity: nu.id, details: username });
            //alert(`Temp password for ${nu.username}:\n\n${password}\n\nAsk the user to change on first login.`);
        }
        setUserModalOpen(false);
        //toast('Saved');
    };

    const deleteUser = (user) => {
        if (!window.confirm('Delete this user?')) return;
        setStore(prev => ({ ...prev, users: prev.users.filter(u => u.id !== user.id), groups: prev.groups.map(g => ({ ...g, members: (g.members || []).filter(m => m !== user.id) })) }));
        pushAudit({ action: 'user.delete', entity: user.id });
        //toast('Deleted');
    };

    const openUserGroupsModal = (user) => {
        setSelectedUser({ ...user });
        setUserGroupsModalOpen(true);
    };

    const openUserRolesModal = (user) => {
        setSelectedUser({ ...user });
        setUserRolesModalOpen(true);
    };

    const openUserAppsModal = (user) => {
        setSelectedUser({ ...user });
        setUserAppsModalOpen(true);
    };

    const openGroupAppsModal = (group) => {
        setSelectedGroup({ ...group });
        setGroupAppsModalOpen(true);
    };

    const openAppRolesModal = (app) => {
        setSelectedApp({ ...app }); 
        setAppRolesModalOpen(true);
    };

    // ---------------------
    // Group CRUD (with app access propagation option)
    // ---------------------
    const openGroupForm = (group) => {
        if (group) setGroupModalData({ ...group });
        else setGroupModalData({ id: uid('grp'), name: '', description: '', members: [], appAccess: [] });
        setGroupModalOpen(true);
    };
    const saveGroup = () => {
        const name = (groupModalData.name || '').trim();
        if (!name) { 
            //toast('Group name required'); return; 
        }
        if (store.groups.some(g => g.id === groupModalData.id)) {
            setStore(prev => ({ ...prev, groups: prev.groups.map(g => g.id === groupModalData.id ? { ...g, ...groupModalData } : g) }));
            pushAudit({ action: 'group.update', entity: groupModalData.id, details: name });
        } else {
            setStore(prev => ({ ...prev, groups: [...prev.groups, groupModalData] }));
            pushAudit({ action: 'group.create', entity: groupModalData.id, details: name });
        }

        const propagate = (() => {
            try { return document.getElementById('grp_propagate')?.checked; } catch { return false; }
        })();
        if (propagate && groupModalData.members && groupModalData.appAccess && groupModalData.appAccess.length) {
            setStore(prev => {
                const users = prev.users.map(u => {
                    if (groupModalData.members.includes(u.id)) {
                        const uAppAccess = u.appAccess || [];
                        groupModalData.appAccess.forEach(a => {
                            const existing = uAppAccess.find(x => x.appId === a.appId);
                            if (existing) {
                                existing.roles = Array.from(new Set([...(existing.roles || []), ...(a.roles || [])]));
                                if (a.status === 'Active') existing.status = 'Active';
                            } else {
                                uAppAccess.push({ appId: a.appId, roles: a.roles || [], status: a.status || 'Disabled' });
                            }
                        });
                        return { ...u, appAccess: uAppAccess };
                    }
                    return u;
                });
                return { ...prev, users };
            });
        }
        setGroupModalOpen(false);
        //toast('Saved');
    };
    const deleteGroup = (group) => {
        if (!window.confirm('Delete this group?')) return;
        setStore(prev => ({ ...prev, groups: prev.groups.filter(g => g.id !== group.id), users: prev.users.map(u => ({ ...u, groups: (u.groups || []).filter(gid => gid !== group.id) })) }));
        pushAudit({ action: 'group.delete', entity: group.id });
        //toast('Deleted');
    };

    // ---------------------
    // App CRUD
    // ---------------------
    const openAppForm = (app) => {
        if (app) {
            setAppModalData({ ...app });
        } else {
            setAppModalData({ id: uid('app'), name: '', description: '', status: 'Active', seats: { limit: 0 }, sso: { enabled: false, protocol: 'Password' } });
        }
        setAppModalOpen(true);
    };
    const saveApp = () => {
        const name = (appModalData.name || '').trim();
        if (!name) { 
            //toast('App name required'); return; 
        }
        if (store.apps.some(a => a.id === appModalData.id)) {
            setStore(prev => ({ ...prev, apps: prev.apps.map(a => a.id === appModalData.id ? { ...a, ...appModalData } : a) }));
            pushAudit({ action: 'app.update', entity: appModalData.id, details: name });
        } else {
            setStore(prev => ({ ...prev, apps: [...prev.apps, appModalData] }));
            pushAudit({ action: 'app.create', entity: appModalData.id, details: name });
        }
        setAppModalOpen(false);
        //toast('Saved');
    };
    const deleteApp = (app) => {
        if (!window.confirm('Delete this app?')) return;
        setStore(prev => {
            const users = prev.users.map(u => ({ ...u, appAccess: (u.appAccess || []).filter(a => a.appId !== app.id) }));
            return { ...prev, apps: prev.apps.filter(a => a.id !== app.id), users };
        });
        setSessions(prev => prev.filter(s => s.appId !== app.id));
        pushAudit({ action: 'app.delete', entity: app.id });
        //toast('Deleted');
    };

    // ---------------------
    // Login simulator & sessions
    // ---------------------
    const doLogin = async ({ userId, appId, password }) => {
        const user = store.users.find(u => u.id === userId);
        if (!user) { pushAudit({ action: 'login.fail', entity: userId }); return { ok: false, msg: 'User not found' }; }
        if (user.status !== 'Active') { pushAudit({ action: 'login.block', entity: userId, details: user.status }); return { ok: false, msg: 'Account not active' }; }
        // naive password check: 'Passw0rd!' or seeded hash 'seeded'
        const good = user.auth?.passwordHash === 'seeded' || password === 'Passw0rd!';
        if (!good) {
            user.auth.failed = (user.auth.failed || 0) + 1;
            setStore(prev => ({ ...prev, users: prev.users.map(u => u.id === user.id ? user : u) }));
            pushAudit({ action: 'login.fail', entity: user.id });
            return { ok: false, msg: 'Invalid credentials' };
        }
        user.auth.failed = 0;
        user.auth.lastLogin = Date.now();
        setStore(prev => ({ ...prev, users: prev.users.map(u => u.id === user.id ? user : u) }));
        // check app access
        const access = (user.appAccess || []).find(a => a.appId === appId && a.status === 'Active');
        if (!access) {
            pushAudit({ action: 'login.no_access', entity: user.id, details: appId });
            return { ok: false, msg: 'No access to selected app.' };
        }
        const s = { id: uid('sess'), userId: user.id, appId, createdAt: Date.now(), lastActive: Date.now() };
        setSessions(prev => [...prev, s]);
        pushAudit({ action: 'login.success', entity: user.id, details: `app=${appId}` });
        //toast('Login successful');
        return { ok: true, s };
    };
    const revokeSession = (sid) => {
        setSessions(prev => prev.filter(s => s.id !== sid));
        pushAudit({ action: 'session.revoke', entity: sid });
        //toast('Session revoked');
    };
    const clearExpiredSessions = () => {
        const timeoutMin = store.policies?.sessTimeout || 60;
        const now = Date.now();
        const rest = sessions.filter(s => (now - s.lastActive) <= timeoutMin * 60 * 1000);
        const removed = sessions.length - rest.length;
        setSessions(rest);
        if (removed) pushAudit({ action: 'session.cleanup', details: `removed=${removed}` });
        //toast(removed ? `Removed ${removed} expired` : 'No expired sessions');
    };

    // ---------------------
    // Export / Import / Reset
    // ---------------------
    const exportJSON = () => {
        const data = JSON.stringify(store, null, 2);
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = 'directory-access-store.json'; a.click();
        URL.revokeObjectURL(url);
    };
    const importJSON = (file) => {
        const reader = new FileReader();
        reader.onload = e => {
            try {
                const data = JSON.parse(e.target.result);
                if (!data.users || !data.groups || !data.roles || !data.permissions || !data.apps) throw new Error('Invalid schema');
                setStore(data);
                pushAudit({ action: 'import', details: 'Imported JSON' });
                //toast('Imported');
            } catch (err) {
                alert('Import failed: ' + err.message);
            }
        };
        reader.readAsText(file);
    };

    const filteredRoles = (roleQuery || '').trim() ? store.roles.filter(r => r.name.toLowerCase().includes(roleQuery.toLowerCase())) : store.roles;
    const renderRolesRows = () => {
        if (!filteredRoles || filteredRoles.length === 0) {
            return <tr><td colSpan={3} className="py-6 text-center text-slate-500">No roles found.</td></tr>;
        }
        return filteredRoles.map(r => (
            <React.Fragment key={r.id}>
                <tr className="border-b last:border-0">
                    <td className="p-2 font-medium">{r.name}</td>
                    <td className="p-2">{(r.permissions || []).length}</td>
                    <td className="p-2 text-right">
                        <div className="inline-flex gap-1">
                            <button className="retro-btn text-white" onClick={() => openEditRole(r.id)}>Edit</button>
                            <button className="retro-btn text-white bg-rose-700" onClick={() => deleteRole(r.id)}>Delete</button>
                        </div>
                    </td>
                </tr>
            </React.Fragment>
        ));
    };

    // ---------------------
    // Main render
    // ---------------------
    return (
        <div className="bg-slate-50 text-slate-800 ">
            {/* Top Nav */}
            <TopNav
                onExport={exportJSON}
                onImportClick={(e) => { if (e.target.files && e.target.files[0]) importJSON(e.target.files[0]); }}/>

            <main className="flex flex-col md:flex-row w-full pt-2 gap-6">
                {/* Sidebar */}
                <div className='w-full md:w-[20%]'>
                    <Sidebar
                        activeTab={activeTab}
                        setTab={setActiveTab}
                        onNewUser={() => openUserForm(null)}
                        onNewGroup={() => openGroupForm(null)}
                        onNewRole={() => openCreateRole()}
                        onNewApp={() => openAppForm(null)}
                    />
                </div>  
                {/* Content */}
                <section className="w-full md:w-[80%] md:max-h-[70vh] min-h-[70vh] overflow-y-auto">
                    {/* USERS TAB */}
                    <div id="tab-users" className={`card p-2 ${activeTab !== 'users' ? 'hidden' : ''}  border`}>
                        <div className="flex flex-col md:flex-row md:items-center background-color p-2 border md:justify-between gap-3 flex-wrap">
                            <div>
                                <h2 className="text-base font-semibold">Users</h2>
                                <p className="text-xs text-slate-500">Manage lifecycle, credentials, memberships, and app access.</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="relative">
                                    <input  type="text" placeholder="Search users…" className="pl-9 retro-input flex flex-row items-center rounded-full w-64"/>
                                    <Search className="absolute left-2 top-1.5 text-black" />
                                </div>
                                <select id="userStatusFilter" className="px-2 retro-input">
                                    <option value="">All statuses</option>
                                    <option>Active</option>
                                    <option>Disabled</option>
                                    <option>Locked</option>
                                </select>
                            </div>
                        </div>
                        <UsersTable users={store.users} onEdit={(u) => openUserForm(u)} onDelete={(u) => deleteUser(u)} openUserGroupsModal={openUserGroupsModal} openUserRolesModal={openUserRolesModal} openUserAppsModal={openUserAppsModal}/>
                    </div>

                    {/* GROUPS TAB */}
                    <div id="tab-groups" className={`card p-2 ${activeTab !== 'groups' ? 'hidden' : ''} border`}>
                        <div className="flex flex-col md:flex-row md:items-center background-color p-2 border md:justify-between gap-3 flex-wrap">
                            <div>
                                <h2 className="text-base font-semibold">Groups</h2>
                                <p className="text-xs text-black">Organize users for collective permissioning and app assignment.</p>
                            </div>
                            <div className="relative">
                                <input type="text" placeholder="Search groups…" className="pl-9 retro-input flex flex-row items-center rounded-full w-64"/>
                                <Search className="absolute left-2 top-1.5 text-black" />
                            </div>
                        </div>
                        <GroupsTable groups={store.groups} onEdit={(g) => openGroupForm(g)} onDelete={(g) => deleteGroup(g)} openGroupAppsModal={openGroupAppsModal} />
                    </div>

                    {/* APPS TAB */}
                    <div id="tab-apps" className={`card p-2 ${activeTab !== 'apps' ? 'hidden' : ''} border`}>
                        <div className="flex flex-col md:flex-row  md:items-center background-color p-2 border md:justify-between gap-3 flex-wrap">
                            <div>
                                <h2 className="text-base font-semibold">Apps & Access</h2>
                                <p className="text-xs text-slate-500">Register software, define app roles, and assign access to users/groups.</p>
                            </div>
                            <div className="relative">
                                <input id="appSearch" type="text" placeholder="Search apps…" className="pl-9 retro-input flex flex-row items-center rounded-full w-64"/>
                                <Search className="absolute left-2 top-1.5 text-black" />
                            </div>
                        </div>
                        <AppsTable apps={store.apps} onEdit={(a) => openAppForm(a)} onDelete={(a) => deleteApp(a)} openAppRolesModal={openAppRolesModal}/>
                    </div>

                    {/* ROLES TAB */}
                    <div id="tab-roles" className={`card p-2 ${activeTab !== 'roles' ? 'hidden' : ''} border`}>
                        <div className="flex flex-col md:flex-row items-center background-color p-2 border md:justify-between ">
                            <div>
                                <h2 className="text-base font-semibold">Directory Roles & Permissions</h2>
                                <p className="text-xs text-slate-500">Define roles as collections of permissions and assign to users/groups.</p>
                            </div>
                            <div className="relative">
                                <input id="roleSearch" type="text" value={roleQuery} onChange={(e) => setRoleQuery(e.target.value)} placeholder="Search roles…" className="pl-9 retro-input flex flex-row items-center rounded-full w-64"/>
                                <Search className="absolute left-2 top-1.5 text-black" />
                            </div>
                        </div>

                        <div className="mt-4 grid md:grid-cols-2 gap-4">
                            <div className="card  border ">
                                <div className="flex p-2 items-center background-color border-b justify-between gap-3 flex-wrap">
                                    <h3 className="font-semibold">Directory Roles</h3>
                                </div>
                                <div className="mt-3 overflow-auto max-h-[22rem] scroll-slim">
                                    <table className="w-full text-sm">
                                        <thead className='table-backround-color'>
                                            <tr className="text-left text-black border-b">
                                                <th className="p-2">Role</th>
                                                <th className="p-2"># Perms</th>
                                                <th className="p-2 text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className='background-color'>
                                            {renderRolesRows()}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <div className="card border ">
                                <div className="flex p-2 items-center background-color border-b justify-between gap-3 flex-wrap">
                                    <h3 className="font-semibold">Permissions Catalog</h3>
                                </div>

                                <PermissionCatalog flatPermissions={flatPermissions} />
                            </div>
                        </div>
                    </div>

                    {/* POLICIES TAB */}
                    <div id="tab-policies" className={`card p-2 ${activeTab !== 'policies' ? 'hidden' : ''} border`}>
                        <div className='flex flex-col md:flex-row md:justify-between background-color p-2 border'>
                            <div>
                                <h2 className="text-base font-semibold">Auth & Password Policies</h2>
                                <p className="text-xs text-slate-500">Configure password strength, lockouts, and session behavior.</p>
                            </div>
                            <button className="retro-btn text-white" onClick={() => {
                                const next = {
                                    minLen: parseInt(document.getElementById('pol_minLen').value || '8', 10),
                                    reqUpper: document.getElementById('pol_reqUpper').checked,
                                    reqNumber: document.getElementById('pol_reqNumber').checked,
                                    reqSpecial: document.getElementById('pol_reqSpecial').checked,
                                    maxFails: parseInt(document.getElementById('pol_maxFails').value || '5', 10),
                                    lockMinutes: parseInt(document.getElementById('pol_lockMinutes').value || '15', 10),
                                    sessTimeout: parseInt(document.getElementById('pol_sessTimeout').value || '60', 10),
                                };
                                setStore(prev => ({ ...prev, policies: next }));
                                pushAudit({ action: 'policy.update' });
                                //toast('Policies saved');
                            }}>Save Policies</button>
                        </div>
                        <div className="mt-4 grid md:grid-cols-2 gap-4">
                            <div className="card   border ">
                                <h3 className="font-semibold mb-2 border-b background-color p-2">Password Policy</h3>
                                <div className="grid p-2 gap-3 text-sm">
                                    <label>Min Length
                                        <input id="pol_minLen" defaultValue={store.policies?.minLen || 8} className="mt-1 w-full retro-input"/>
                                    </label>
                                    <label>Require Uppercase <input id="pol_reqUpper" defaultChecked={!!store.policies?.reqUpper} type="checkbox" className="ml-2 align-middle"/></label>
                                    <label>Require Number <input id="pol_reqNumber" defaultChecked={!!store.policies?.reqNumber} type="checkbox" className="ml-2 align-middle"/></label>
                                    <label>Require Special <input id="pol_reqSpecial" defaultChecked={!!store.policies?.reqSpecial} type="checkbox" className="ml-2 align-middle"/></label>
                                </div>
                            </div>
                            <div className="card  border">
                                <h3 className="font-semibold mb-2 p-2 background-color border-b">Lockout & Sessions</h3>
                                <div className="grid p-2 gap-3 text-sm">
                                    <label>Max Failed Attempts
                                        <input id="pol_maxFails" type="number" defaultValue={store.policies?.maxFails || 5} className="mt-1 w-full retro-input"/>
                                    </label>
                                    <label>Lockout Minutes
                                        <input id="pol_lockMinutes" type="number" defaultValue={store.policies?.lockMinutes || 15} className="mt-1 w-full retro-input"/>
                                    </label>
                                    <label>Session Timeout Minutes
                                        <input id="pol_sessTimeout" type="number" defaultValue={store.policies?.sessTimeout || 60} className="mt-1 w-full retro-input"/>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* LOGIN TAB */}
                    <div id="tab-login" className={`card p-2 ${activeTab !== 'login' ? 'hidden' : ''} border`}>
                        <div className="flex flex-col md:flex-row md:items-center justify-between border p-2 md:background-color">
                            <div>
                                <h2 className="text-base font-semibold">Login Simulator (Demo)</h2>
                                <p className="text-xs text-slate-500">Test sign-in flows, lockouts, MFA flags, and session creation.</p>
                            </div>
                            <div className="text-xs text-slate-500">Tip: <span className="kbd">Passw0rd!</span> is the seeded password.</div>
                        </div>

                        <div className="mt-4 grid md:grid-cols-2 gap-4">
                            <div className="card border">
                                <h3 className="font-semibold mb-2 p-2 background-color border-b">Sign In</h3>
                                <div className="grid gap-3 text-sm p-2">
                                    <label>User
                                        <select id="login_user" className="mt-1 w-full retro-input">
                                            {store.users.map(u => <option key={u.id} value={u.id}>{u.name} ({u.username})</option>)}
                                        </select>
                                    </label>
                                    <label>App
                                        <select id="login_app" className="mt-1 w-full retro-input">
                                            {store.apps.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                                        </select>
                                    </label>
                                    <label>Password
                                        <input id="login_pass" type="password" className="mt-1 w-full retro-input"/>
                                    </label>
                                    <button className="mt-1 retro-btn bg-indigo-600 text-white" onClick={async () => {
                                        const uid = document.getElementById('login_user').value;
                                        const aid = document.getElementById('login_app').value;
                                        const pw = document.getElementById('login_pass').value;
                                        const res = await doLogin({ userId: uid, appId: aid, password: pw });
                                        if (!res.ok) alert('Login failed: ' + res.msg);
                                    }}>Sign In</button>
                                    <div id="login_result" className="text-sm"></div>
                                </div>
                            </div>

                            <div className="card border">
                                <div className="flex items-center p-2 border-b background-color justify-between">
                                    <h3 className="font-semibold">Active Sessions</h3>
                                    <button onClick={() => clearExpiredSessions()} className="retro-input">Clear expired</button>
                                </div>
                                <div className="mt-3 overflow-auto max-h-[18rem] scroll-slim">
                                    <table className="w-full text-sm">
                                        <thead className='table-backround-color '>
                                            <tr className="text-left text-slate-500 border-b">
                                                <th className="p-2">User</th>
                                                <th className="p-2">App</th>
                                                <th className="p-2">Last Active</th>
                                                <th className="p-2 text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className='background-color'>
                                            {sessions.length === 0 && <tr><td colSpan={4} className="py-6 text-center text-slate-500">No active sessions.</td></tr>}
                                            {sessions.map(s => {
                                                const u = store.users.find(x => x.id === s.userId);
                                                const a = store.apps.find(x => x.id === s.appId);
                                                return (
                                                    <tr key={s.id} className="border-b last:border-0">
                                                        <td className="py-2 pr-2">{u ? u.username : '?'}</td>
                                                        <td className="py-2 pr-2">{a ? a.name : '?'}</td>
                                                        <td className="py-2 pr-2">{s.lastActive ? new Date(s.lastActive).toLocaleString() : '—'}</td>
                                                        <td className="py-2 pr-2 text-right"><button className="px-2 py-1 rounded border border-slate-300" onClick={() => revokeSession(s.id)}>Revoke</button></td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* AUDIT TAB */}
                    <div id="tab-audit" className={`card p-2 ${activeTab !== 'audit' ? 'hidden' : ''} border`}>
                        <div className="flex flex-col md:flex-row md:items-center background-color border p-2 md:justify-between">
                            <div>
                                <h2 className="text-base font-semibold">Audit Log</h2>
                                <p className="text-xs text-slate-500">Immutable-style log of administrative & login actions.</p>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                                <button onClick={() => {
                                    const data = JSON.stringify(audit, null, 2);
                                    const blob = new Blob([data], { type: 'application/json' });
                                    const url = URL.createObjectURL(blob);
                                    const a = document.createElement('a'); a.href = url; a.download = 'directory-access-audit.json'; a.click();
                                    URL.revokeObjectURL(url);
                                }} className="retro-btn">Download</button>
                                <button onClick={() => { if (!window.confirm('Clear audit log?')) return; setAudit([]); }} className="bg-rose-700 retro-btn">Clear</button>
                            </div>
                        </div>
                        <AuditTable audit={audit} />
                    </div>
                </section>
            </main>


            <RoleModal
                show={roleModalOpen}
                title={roleModalData?.id ? `Edit Role — ${roleModalData.name}` : 'New Role'}
                roleData={roleModalData}
                onChange={onChangeRoleModal}
                onSave={saveRole}
                onClose={() => setRoleModalOpen(false)}
            />


            <UserModal
                show={userModalOpen}
                title={userModalData?.id ? `Edit User — ${userModalData.name}` : 'New User'}
                userData={userModalData}
                onChange={(next) => setUserModalData(next)}  
                onSave={saveUser}
                onClose={() => setUserModalOpen(false)}
            />


            <GroupModal
                show={groupModalOpen}
                title={groupModalData?.id ? `Edit Group — ${groupModalData.name}` : 'New Group'}
                groupData={groupModalData}
                onChange={(next) => setGroupModalData(next)}
                onSave={saveGroup}
                onClose={() => setGroupModalOpen(false)}
                allApps={store.apps}
            />


            <AppModal
                show={appModalOpen}
                title={appModalData?.id ? `Edit App — ${appModalData.name}` : 'New App'}
                appData={appModalData}
                onChange={(next) => setAppModalData(next)}
                onSave={saveApp}
                onClose={() => setAppModalOpen(false)}
            />

            <UserGroupsModal
                show={userGroupsModalOpen}
                title="Assign Groups"
                userData={selectedUser || {}}
                allGroups={store.groups} 
                onChange={(next) => setSelectedUser(next)}
                onSave={() => {
                    setStore((prev) => ({
                        ...prev,
                        users: prev.users.map((u) =>
                            u.id === selectedUser.id ? { ...u, groups: selectedUser.groups } : u
                        ),
                    }));
                    setUserGroupsModalOpen(false);
                }}
                onClose={() => setUserGroupsModalOpen(false)}
            />

            <UserRolesModal
                show={userRolesModalOpen}
                title={`Manage Roles — ${selectedUser?.name || ''}`}
                userData={selectedUser || {}}
                allRoles={store.roles}
                onChange={(nextUser) => setSelectedUser(nextUser)}
                onSave={() => {
                    setStore((prev) => ({
                        ...prev,
                        users: prev.users.map((u) =>
                            u.id === selectedUser.id ? { ...u, roles: selectedUser.roles } : u
                        ),
                    }));
                    setUserRolesModalOpen(false);
                }}
                onClose={() => setUserRolesModalOpen(false)}
            />

            <UserAppsModal
                show={userAppsModalOpen}
                title={`Manage Apps — ${selectedUser?.name || ''}`}
                userData={selectedUser || {}}
                allApps={store.apps}
                onChange={(nextUser) => setSelectedUser(nextUser)}
                onSave={() => {
                    setStore((prev) => ({
                        ...prev,
                        users: prev.users.map((u) =>
                            u.id === selectedUser.id ? { ...u, apps: selectedUser.apps } : u
                        ),
                    }));
                    setUserAppsModalOpen(false);
                }}
                onClose={() => setUserAppsModalOpen(false)}
            />

            <GroupAppsModal
                show={groupAppsModalOpen}
                title={`Manage Apps — ${selectedGroup?.name || ''}`}
                groupData={selectedGroup || {}}
                allApps={store.apps}
                onChange={(nextGroup) => setSelectedGroup(nextGroup)}
                onSave={() => {
                    setStore((prev) => ({
                        ...prev,
                        groups: prev.groups.map((g) =>
                            g.id === selectedGroup.id ? { ...g, apps: selectedGroup.apps } : g
                        ),
                    }));
                    setGroupAppsModalOpen(false);
                }}
                onClose={() => setGroupAppsModalOpen(false)}
            />

            <AppRolesModal
                show={appRolesModalOpen}
                title={`Manage Roles — ${selectedApp?.name || ''}`}
                appData={selectedApp || {}}
                allRoles={store.roles}
                onChange={(nextApp) => setSelectedApp(nextApp)}
                onSave={() => {
                    setStore((prev) => ({
                        ...prev,
                        apps: prev.apps.map((a) =>
                            a.id === selectedApp.id ? { ...a, roles: selectedApp.roles } : a
                        ),
                    }));
                    setAppRolesModalOpen(false);
                }}
                onClose={() => setAppRolesModalOpen(false)}
            />

            {/* Simple Toast */}
            <div id="toast" className={`fixed bottom-4 left-1/2 -translate-x-1/2 ${toastMsg ? '' : 'hidden'}`}>
                <div className="px-4 py-2 rounded-full bg-slate-900 text-white text-sm shadow-lg">{toastMsg}</div>
            </div>
        </div>
    );
};

export default PermissionsManager;
