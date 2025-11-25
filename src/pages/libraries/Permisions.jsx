// PermissionsManager.jsx
import React, { useEffect, useMemo, useState, useCallback } from 'react';
import Components, { AppRolesModal, GroupAppsModal, handleFetchApps, handleFetchAudits, handleFetchGroups, handleFetchPermissions, handleFetchRoles, handleFetchUsers, LoginSimulator, UserAppsModal, UserRolesModal } from './PermissionsManagerComponents';
import { Search } from 'lucide-react';
import { handleFetchUser } from '../../components/charts/ChartComponents';
import {ToastModal} from '../../components/ToastModal';
import axios from 'axios';
import { ConfirmationModal, DeleteConfirmationModal } from '../../components/ConfirmationModal';
import { fetchAdminDetails } from '../../api/admin';
import {
    UserPlus,
    PackagePlus,
    ShieldPlus,
    AppWindow,
} from 'lucide-react';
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
    UserGroupsModal,
    UserSecurityModal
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
    groups[1].members.push(demoUsers[0].id); 
    groups[2].members.push(demoUsers[1].id);
    demoUsers[0].groups.push(groups[1].id);
    demoUsers[1].groups.push(groups[2].id);

    // app access
    demoUsers[0].appAccess.push({ appId: apps[0].id, roles: [], status: 'Active' });
    demoUsers[1].appAccess.push({ appId: apps[1].id, roles: [], status: 'Active' });

    // seed auth object
    demoUsers.forEach(u => {
        u.auth = {
            username: u.username,
            passwordHash: 'seeded',
            mustChangePassword: false,
            mfa: { enabled: false, enrolled: false },
            failed: 0,
            lockedUntil: 0,
            lastLogin: 0,
        };
    });

    return { users: demoUsers, groups, roles, permissions, apps, policies };
};


const PermissionsManager = ({setActivePage, setActiveEmployee, user}) => {
    const [modalLoading, setModalLoading] = useState(false);
    const [AllAppPermissions, setAllPermisions] = useState([]);
    // store + audit + sessions
    const [store, setStore] = useState({users: [], groups: [], roles: [], permissions: [], apps: [], policies: {} });
    const [audit, setAudit] = useState([]);
    const [sessions, setSessions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [password, setPassword] = useState()

    const [deletionItem, setDeletionItem] = useState(null);

    const[showPopUp, setShowPopUp] = useState(false);
    const[popUpTitle, setPopUpTitle] = useState('');
    const[popUpMessage, setPopUpMessage] = useState('');

    const[showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
    const[deleteConfirmationTitle, setDeleteConfirmationTitle] = useState('');
    const[deleteConfirmationMessage, setDeleteConfirmationMessage] = useState('');
    const[deleteWarns,setDeleteWarns] = useState(['This action can noot be undone']);
    const[deleteKeyword, setDeleteKeyWord] = useState();

    //user group/ role /Apps
    const [userGroupsModalOpen, setUserGroupsModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [userRolesModalOpen, setUserRolesModalOpen] = useState(false);
    const [userAppsModalOpen, setUserAppsModalOpen] = useState(false);

    const [groupAppsModalOpen, setGroupAppsModalOpen] = useState(false);
    const [selectedGroup, setSelectedGroup] = useState(null);

    const [appRolesModalOpen, setAppRolesModalOpen] = useState(false);
    const [selectedApp, setSelectedApp] = useState({});
    const [auditSearch, setAuditSearch] = useState('');
    const [auditDate, setAuditDate] = useState('');

    const [userSecurityModalOpen, setUserSecurityModalOpen] = useState(false);


    // UI
    const [activeTab, setActiveTab] = useState('users');
    const [roleQuery, setRoleQuery] = useState('');
    const [toastMsg, setToastMsg] = useState('');

    // modal control states
    const [roleModalOpen, setRoleModalOpen] = useState(false);
    const [roleModalData, setRoleModalData] = useState({ id: null, name: '', permissions: [] });

    const [userModalOpen, setUserModalOpen] = useState(false);
    const [userModalData, setUserModalData] = useState({
        id: null,
        firstName: '',
        middleName: '',
        lastName: '',
        username: '',
        email: '',
        phone: '',
        title: '',
        employmentType: 'Full-time',
        start: '',
        status: 'ACTIVE'
    });

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const users = await handleFetchUsers();

            const formattedUsers = users.map(user => {
                // Map roles to { id, name }
                const roles = (user.roles || []).map(r => ({
                    id: r.role?.roleId || null,
                    name: r.role?.name || ''
                }));

                // Map apps to { id, name }
                const appAccess = (user.apps || []).map(app => ({
                    id: app.app?.appId || null,
                    name: app.app?.name || ''
                }));

                // Map groups to { id, name }
                const groups = (user.groups || []).map(g => ({
                    id: g.group?.groupId || null,
                    name: g.group?.name || ''
                }));

                return {
                    id: user.userId || null,
                    name: `${user.firstName || ''} ${user.lastName || ''}`.trim(),
                    username: user.userName || '',
                    email: user.email || '',
                    status: user.employeeStatus || 'Active',

                    // required structure
                    groups,
                    roles,
                    appAccess,

                    // optional data
                    auth: {
                        mfaEnabled: user.mfaEnabled,
                        mfaEnrolled: user.mfaEnrolled,
                        mustChangePassword: user.mustChangePassword
                    }
                };
            });

            setStore(prev => ({ ...prev, users: formattedUsers }));

        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };


    const fetchGroups = async () => {
        setLoading(true);
        try {
            const response = await handleFetchGroups();

            console.log('response:',response)
            // Format groups into required structure
            const formattedGroups = response?.map(g => ({
                id: g.accessGroupId,
                name: g.name,
                description: g?.description || 'N/A',
                members: g.users.map(u => ({
                    id:u.user.userId,
                    name:u.user.userName,
                }))
            }));

            setStore(prev => ({
                ...prev,
                groups: formattedGroups
            }));
        } catch (error) {
            console.log('error fetching groups:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchApps = async () => {
        setLoading(true);
        try {
            const response = await handleFetchApps();

            const formattedApps = response.map(app => ({
                id: app.appId,
                name: app.name,
                type: app.type,
                description: app.description,
                status: app.status,
                seatsLimit: app.seatsLimit,
                ssoEnabled: app.ssoEnabled,
                ssoProtocol: app.ssoProtocol,
                roles: Array.isArray(app.roles)
                    ? app.roles
                        .filter(r => r?.role?.roleId)
                        .map(r => r.role.roleId)
                    : [],
                users: Array.isArray(app.users)
                    ? app.users
                        .filter(r => r?.user?.userId)
                        .map(r => r.user.userId)
                    : []
            }));
            console.log('formattedApps',JSON.stringify(formattedApps, null, 4));
            setStore(prev => ({
                ...prev,
                apps: formattedApps
            }));

        } catch (error) {
            console.log('error fetching apps:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchAudit = async (date) => {
        setLoading(true);
        try {
            const response = await handleFetchAudits(date);
            
            const formattedAudit = response?.map(item => ({
                ts: item.ts,
                actor: item.actor,
                action: item.action,
                entityName: item.entityName,
                reason:item.reason
            }));
            console.log('formattedAudit',formattedAudit)
            setAudit(formattedAudit);
        } catch (error) {
            console.error('Error fetching audit:', error);
            setAudit([]);
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        let isMounted = true;

        const fetchRoles = async () => {
            const roles = await handleFetchRoles(setLoading);

            if (isMounted && roles) {
                setStore(prev => ({
                    ...prev,
                    roles: roles
                }));
            }
        };

        fetchRoles();

        return () => {
            isMounted = false;
        };
    }, [activeTab]);

    useEffect(() => {
        fetchUsers();
        fetchGroups();
        const fetchPermissions = async () => {
            const permissions = await handleFetchPermissions(setModalLoading);
            setAllPermisions(permissions || []); 
        };

        fetchPermissions();
        fetchApps();
    },[activeTab])

    const [groupModalOpen, setGroupModalOpen] = useState(false);
    const [groupModalData, setGroupModalData] = useState({ id: null, name: '', description: '', members: [], appAccess: [] });

    const [appModalOpen, setAppModalOpen] = useState(false);
    const [appModalData, setAppModalData] = useState({ id: null, name: '', type:'', description: '', status: null, seats: { limit: 0 }, sso: { enabled: false, protocol: 'Password' } });

    // derived flatPermissions for permission catalog
    const flatPermissions = useMemo(() => {
        if (!AllAppPermissions || !Array.isArray(AllAppPermissions)) return [];

        const flat = [];
        AllAppPermissions.forEach(group => {
            (group.permissions || []).forEach(p => {
                const uniqueName = `${group.resource}: ${p.name}`;
                flat.push({ uniqueName, resource: group.resource, label: p.name });
            });
        });
        return flat;
    }, [AllAppPermissions]);

    const pushAudit = async(evt) => {
        try{
            const auditEvent = {
                ts: Date.now(),
                actor: user?.fullName,
                ...evt
            };
            const response = await axios.post(
                `https://api.clockincare.com/AuditLog`,auditEvent,

                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );
            if(response){
                console.log('CREATE AUDIT REQUEST',JSON.stringify(auditEvent, null, 4));
                
                const next = [auditEvent, ...audit];
                setAudit(next);    
                console.log(JSON.stringify(next, null, 4));
            }        
        }catch(error){
            console.log(error);
        }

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


    const saveRole = async () => {
        const name = (roleModalData.name || '').trim();
        if (!name) return;

        console.log('roleModalData', JSON.stringify(roleModalData, null, 4));

        const headers = {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json"
        };

        setLoading(true);

        try {
            let roleId = roleModalData.id;

            if (roleId) {
                // ================================
                // FAST UPDATE ROLE NAME → PATCH /Role/:id
                // ================================
                const roleRequestBody = { name };

                console.log("UPDATE ROLE REQUEST:", JSON.stringify(roleRequestBody, null, 4));

                await axios.patch(
                    `https://api.clockincare.com/Role/${roleId}`,
                    roleRequestBody,
                    { headers }
                );

                // ================================
                // PERMISSIONS DELTA
                // ================================
                const currentRole = store.roles.find(r => r.id === roleId);
                const existingPermissions = currentRole?.permissions || [];
                const modalPermissions = roleModalData.permissions || [];

                // Permissions to remove (in store but not in modal)
                const permissionsToRemove = existingPermissions.filter(ep =>
                    !modalPermissions.some(mp => mp.permissionId === ep.permissionId)
                );

                for (const perm of permissionsToRemove) {
                    if (perm.permissionRoleId) {
                        await axios.delete(
                            `https://api.clockincare.com/PermissionRole/${perm.permissionRoleId}`,
                            { headers }
                        );
                    }
                }

                // Permissions to add (in modal but not in store)
                const permissionsToAdd = modalPermissions.filter(mp =>
                    !existingPermissions.some(ep => ep.permissionId === mp.permissionId)
                );

                if (permissionsToAdd.length > 0) {
                    const permissionAssignments = permissionsToAdd.map(p => ({
                        role: { roleId },
                        permission: { permissionId: p.permissionId }
                    }));

                    await axios.post(
                        "https://api.clockincare.com/PermissionRole/addAll",
                        permissionAssignments,
                        { headers }
                    );
                }

                setShowPopUp(true);
                setPopUpTitle('Roles');
                setPopUpMessage('Role updated successfully!');

                pushAudit({
                    action: 'role.update',
                    entityName: roleId,
                    reason: name
                });

                // Update store
                setStore(prev => {
                    const roleIndex = prev.roles.findIndex(r => r.id === roleId);
                    const newRole = {
                        id: roleId,
                        name,
                        permissions: modalPermissions
                    };

                    if (roleIndex >= 0) {
                        const updatedRoles = [...prev.roles];
                        updatedRoles[roleIndex] = newRole;
                        return { ...prev, roles: updatedRoles };
                    } else {
                        return { ...prev, roles: [...prev.roles, newRole] };
                    }
                });

            } else {
                // ================================
                // CREATE ROLE → POST /Role
                // ================================
                const createResponse = await axios.post(
                    "https://api.clockincare.com/Role",
                    { name },
                    { headers }
                );

                if (createResponse?.data?.roleId) {
                    roleId = createResponse.data.roleId;

                    // Assign permissions
                    if ((roleModalData.permissions || []).length > 0) {
                        const permissionAssignments = roleModalData.permissions.map(p => ({
                            role: { roleId },
                            permission: { permissionId: p.permissionId }
                        }));

                        await axios.post(
                            "https://api.clockincare.com/PermissionRole/addAll",
                            permissionAssignments,
                            { headers }
                        );
                    }

                    setStore(prev => ({
                        ...prev,
                        roles: [
                            ...prev.roles,
                            {
                                id: roleId,
                                name,
                                permissions: roleModalData.permissions
                            }
                        ]
                    }));

                    pushAudit({
                        action: 'role.create',
                        entityName: roleId,
                        reason: name
                    });

                    setShowPopUp(true);
                    setPopUpTitle('Roles');
                    setPopUpMessage('Role added successfully!');
                }
            }

            setRoleModalOpen(false);

        } catch (err) {
            console.error(err);
            setShowPopUp(true);
            setPopUpTitle('Roles');
            setPopUpMessage('Role creation/editing failed!');
        } finally {
            setLoading(false);
        }
    };


    const[selectedRoleId, setSelectedRoleId] = useState()
    const deleteRole = (roleId,roleName, userCount) => {
        console.log('RoleId:',roleId)
        
        setDeleteConfirmationTitle('Delete Role');
        setDeleteConfirmationMessage('Confirm you want to delete the Role');
        setDeleteKeyWord(roleName ? roleName.toUpperCase() : 'DELETE');
        setDeleteWarns([
            `${userCount} users ${userCount > 1 ? 'are':'is'} currently assigned to this role.`,
            "Permissions mapped only to this role will no longer be applied.",
            "This operation will be logged.",
            "This action cannot be undone."
        ]);
        setSelectedRoleId(roleId);
        setDeletionItem(() => () => handleDeleteRole());
        setShowDeleteConfirmation(true);
    };

    const handleDeleteRole = async () => {
        setShowDeleteConfirmation(false);
        try{
            const response = await axios.delete(
                `https://api.clockincare.com/Role/${selectedRoleId}`,

                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );
            console.log('deelete role endpoint:',`https://api.clockincare.com/Role/${selectedRoleId}`)

            if(response){
                setStore(prev => {
                    const users = prev.users.map(u => ({ ...u, roles: (u.roles || []).filter(r => r !== selectedRoleId) }));

                    return { ...prev, roles: prev.roles.filter(r => r.id !== selectedRoleId), users };

                });
                pushAudit({ action: 'role.delete', entityName: selectedRoleId });
                setShowPopUp(true); 
                setPopUpTitle('Delete!');
                setPopUpMessage('Role deleted successfully!');   
            }
        }catch(error){
            console.log(error);
            setShowPopUp(true); 
            setPopUpTitle('Delete!');
            setPopUpMessage('unable to delete role at the moment!');            
        }
    }
    const onChangeRoleModal = (nextData) => { setRoleModalData(nextData); };


    const openUserForm = (user) => {
        if (user) {
            setUserModalData({ ...user });
        } else {
            setUserModalData({ id: null, name: '', username: '', email: '', status: 'Active', auth: {} });
        }
        setUserModalOpen(true);
    };

    const saveUser = async() => {
        const firstName = (userModalData.firstName || '').trim();
        const lastName = (userModalData.lastName || '').trim();
        const username = (userModalData.username || '').trim();
        const email = (userModalData.email || '').trim();

        if (!firstName ) { 
            setShowPopUp(true);
            setPopUpTitle('User!');
            setPopUpMessage('FirstName is required!');
            return; 
        }
        if (!lastName) { 
            setShowPopUp(true);
            setPopUpTitle('User!');
            setPopUpMessage('LastName is required!');
            return; 
        }
        if (!username ) { 
            setShowPopUp(true);
            setPopUpTitle('User!');
            setPopUpMessage('UserName is required!');
            return; 
        }
        if (!email) { 
            setShowPopUp(true);
            setPopUpTitle('User!');
            setPopUpMessage('Email is required!');
            return; 
        }

        if (userModalData.id) {
            try{
                setModalLoading(true);
                const requestBody ={
                    firstName:firstName,
                    middleName:userModalData.middleName,
                    lastName:lastName,
                    email:email,
                    userName:username,
                    phone:userModalData.phone,
                    password:email,
                    isEmployee:true,
                    title:userModalData.title,
                    employmentType: userModalData.employmentType,
                    startDate:userModalData.start,
                    employeeStatus:userModalData.status.toUpperCase() || 'ACTIVE',
                }
                console.log("UPDATE USER REQUEST:", requestBody);
                const response = await axios.patch(`https://api.clockincare.com/User/${userModalData.id}`, {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    }
                });
                if(response){
                    setStore(prev => ({
                        ...prev,
                        users: prev.users.map(u =>
                            u.id === userModalData.id
                                ? { ...u, ...userModalData }
                                : u
                        )
                    }));

                    pushAudit({
                        action: 'user.update',
                        entityName: userModalData.id,
                        reason: username
                    });  
                    setShowPopUp(true);
                    setPopUpTitle('User!');
                    setPopUpMessage(`User Updated successfully!`);
                }
            }catch(error){
                console.log(error);
            }finally{
                setModalLoading(false);
            }
        } else {
            try{
                setModalLoading(true);
                const requestBody ={
                    firstName:firstName,
                    middleName:userModalData.middleName,
                    lastName:lastName,
                    email:email,
                    userName:username,
                    phone:userModalData.phone,
                    password:email,
                    isEmployee:true,
                    title:userModalData.title,
                    employmentType: userModalData.employmentType,
                    startDate:userModalData.start,
                    employeeStatus:userModalData.status.toUpperCase() || 'ACTIVE',
                }
                console.log("CREATE USER REQUEST:", JSON.stringify(requestBody, null, 4));
                const createResponse = await axios.post(`https://api.clockincare.com/User`,requestBody,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    }
                });
                if(createResponse){

                    console.log('createResponse:',createResponse);
                    const id = createResponse.data.userId;

                    const nu = {
                        id,
                        firstName,
                        middleName: userModalData.middleName || '',
                        lastName,
                        username,
                        email,
                        phone: userModalData.phone || '',
                        dept: userModalData.dept || '',
                        title: userModalData.title || '',
                        employmentType: userModalData.employmentType || 'Full-time',
                        start: userModalData.start || '',
                        status: userModalData.status || 'ACTIVE',
                        groups: userModalData.groups || [],
                        roles: userModalData.roles || [],
                        appAccess: userModalData.appAccess || [],
                        auth: {
                            username,
                            passwordHash: 'seeded',
                            mustChangePassword: true,
                            mfa: { enabled: false, enrolled: false },
                            failed: 0,
                            lockedUntil: 0,
                            lastLogin: 0
                        }
                    };
                    console.log('Nu',JSON.stringify(nu, null, 4))
                    setStore(prev => ({
                        ...prev,
                        users: [...prev.users, nu]
                    }));

                    pushAudit({
                        action: 'user.create',
                        entityName: id,
                        reason: username
                    });
                    setShowPopUp(true);
                    setPopUpTitle('User!');
                    setPopUpMessage(`User created sucessfully!`);
                }
            }catch(error){
                console.log(error);
                setShowPopUp(true);
                setPopUpTitle('User!');
                setPopUpMessage(`Unable to create user at the moment`);
            }finally{
                setModalLoading(false);
            }

        }

        setUserModalOpen(false);
    };

    
    const deleteUser = (user) => {
        console.log('user:',user)
        const deleteWarns = [
            user.roles?.length ? `${user.roles.length} role${user.roles.length > 1 ? 's' : ''} assigned to this user.` : null,
            user.appAccess?.length ? `${user.appAccess.length} app${user.appAccess.length > 1 ? 's' : ''} accessible by this user.` : null,
            user.groups?.length ? `${user.groups.length} group${user.groups.length > 1 ? 's' : ''} accessible by this user.` : null,
            "This operation will be logged.",
            "This action cannot be undone."
        ].filter(Boolean);

        setDeleteWarns(deleteWarns);
        setDeleteKeyWord(user.username ? user.username.toUpperCase() : 'DELETE');
        setDeleteConfirmationTitle('delete');
        setDeleteConfirmationMessage('Confirm you want to delete the Profile')
        setSelectedUser(user);
        setDeletionItem(() => () => handleActualDeleteUser());
        setShowDeleteConfirmation(true);
    };

    const handleActualDeleteUser = async() => {
        setShowDeleteConfirmation(false);
        try{
            const response = await axios.delete(
                `https://api.clockincare.com/User/${selectedUser?.id}`,

                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );

            if(response){
                setStore(prev => ({ ...prev, users: prev.users.filter(u => u.id !== selectedUser.id), groups: prev.groups.map(g => ({ ...g, members: (g.members || []).filter(m => m !== selectedUser.id) })) }));
                pushAudit({ action: 'user.delete', entityName: selectedUser.id });

                setShowPopUp(true); 
                setPopUpTitle('Delete!');
                setPopUpMessage('Profile deleted successfully!');   
            }
        }catch(error){
            console.log(error);
            setShowPopUp(true); 
            setPopUpTitle('Delete!');
            setPopUpMessage('unable to delete profile at the moment!');            
        }
    }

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

    const handleOpenUserSecurity = (user) => {
        setSelectedUser(user); 
        setUserSecurityModalOpen(true);
    };

    const handleViewUser = (user) => {
        setActivePage('Employee Details');
        setActiveEmployee(user);
    }

    // ---------------------
    // Group CRUD (with app access propagation option)
    // ---------------------
    const openGroupForm = (group) => {
        if (group) setGroupModalData({ ...group });
        else setGroupModalData({ id: uid('grp'), name: '', description: '', members: [], appAccess: [] });
        setGroupModalOpen(true);
    };

    const saveGroup = async() => {
        const name = (groupModalData.name || '').trim();
        if (!name) {
            setShowPopUp(true); 
            setPopUpTitle('Validation!');
            setPopUpMessage('Name is required!');
            return;
        }

        const isUpdate = store.groups.some(g => g.id === groupModalData.id);

        // CREATE requestBody for logging
        const requestBody = {
            name,
            description: groupModalData.description || "",
        };

        // Log depending on action type
        if (isUpdate) {
            try{
                setModalLoading(true);
                console.log("UPDATE GROUP REQUEST:", JSON.stringify(requestBody, null, 4));
                const response = await axios.patch(
                    `https://api.clockincare.com/AccessGroup/${groupModalData.id}`,requestBody,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`,
                        },
                    }
                );
                if(response){
                    setShowPopUp(true); 
                    setPopUpTitle('Group!');
                    setPopUpMessage('Group successfully edited!');
                    setStore(prev => ({
                        ...prev,
                        groups: prev.groups.map(g =>
                            g.id === groupModalData.id
                                ? { ...g, ...groupModalData }
                                : g
                        )
                    }));
                    pushAudit({
                        action: 'group.update',
                        entityName: groupModalData.id,
                        reason: name
                    });
                }
            }catch(error){
                console.log('Error updating group',error);
                setShowPopUp(true); 
                setPopUpTitle('Group!');
                setPopUpMessage('Unable to edit Group information!');
            }finally{
                setModalLoading(false);
            }
        } else {
            try{
                setModalLoading(true);
                console.log("CREATE GROUP REQUEST:", JSON.stringify(requestBody, null, 4));
                const response = await axios.post(
                    "https://api.clockincare.com/AccessGroup ",requestBody,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`,
                        },
                    }
                );
                if(response){
                    const responsedata = response.data;
                    setShowPopUp(true); 
                    setPopUpTitle('Group!');
                    setPopUpMessage('Group successfully created!');
                    setStore(prev => ({
                        ...prev,
                        groups: [
                            ...prev.groups,
                            {
                                ...groupModalData,
                                id: responsedata.accessGroupId 
                            }
                        ]
                    }));
                    pushAudit({
                        action: 'group.create',
                        entityName: responsedata.accessGroupId,
                        reason: name
                    });
                }
            }catch(error){
                console.log('Error creating group', error);
                setShowPopUp(true); 
                setPopUpTitle('Group!');
                setPopUpMessage('Unable to create Group!');
            }finally{
                setModalLoading(false);
            }
        }

        // -----------------------------
        // Propagate group → users
        // -----------------------------
        const propagate = (() => {
            try {
                return document.getElementById('grp_propagate')?.checked;
            } catch {
                return false;
            }
        })();

        if (propagate && groupModalData.members && groupModalData.appAccess && groupModalData.appAccess.length) {
            setStore(prev => {
                const users = prev.users.map(u => {
                    if (groupModalData.members.includes(u.id)) {
                        const uAppAccess = u.appAccess || [];
                        groupModalData.appAccess.forEach(a => {
                            const existing = uAppAccess.find(x => x.appId === a.appId);

                            if (existing) {
                                existing.roles = Array.from(
                                    new Set([...(existing.roles || []), ...(a.roles || [])])
                                );
                                if (a.status === 'Active') existing.status = 'Active';
                            } else {
                                uAppAccess.push({
                                    appId: a.appId,
                                    roles: a.roles || [],
                                    status: a.status || 'Disabled'
                                });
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
        setDeletionItem(() => () => actualGroupDeletion());
        setShowDeleteConfirmation(true);
        setDeleteConfirmationTitle('Delete Group!');
        setDeleteConfirmationMessage('Are you sure you want to delete this group?');
        setSelectedGroup(group);
    };

    const actualGroupDeletion = async () => {
        
        try{
            const response = await axios.delete(
                `https://api.clockincare.com/AccessGroup/${selectedGroup?.id}`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );
            if(response){
                console.log('response', JSON.stringify(response.data, null, 4));
                setShowDeleteConfirmation(false);
                setShowPopUp(true); 
                setPopUpTitle('Group!');
                setPopUpMessage('Group successfully deleted!');
                setStore(prev => ({ ...prev, groups: prev.groups.filter(g => g.id !== selectedGroup?.id), users: prev.users.map(u => ({ ...u, groups: (u.groups || []).filter(gid => gid !== selectedGroup?.id) })) }));
                pushAudit({ action: 'group.delete', entityName: selectedGroup?.id });                
            }
        }catch(error){
            console.log(error);
            setShowDeleteConfirmation(false);
            setShowPopUp(true); 
            setPopUpTitle('Group!');
            setPopUpMessage('unable to delete the Group at the moment!');
        }
    }

    // ---------------------
    // App CRUD
    // ---------------------
    const openAppForm = (app) => {
        if (app) {
            setAppModalData({ ...app });
        } else {
            setAppModalData({ id: null, name: '', description: '', status: null, seats: { limit: 0 }, sso: { enabled: false, protocol: 'Password' } });
        }
        setAppModalOpen(true);
    };

    const saveApp = async () => {
        const name = (appModalData.name || '').trim();
        const type = (appModalData.type || '').trim();
        const status = (appModalData.status || '').trim();
        if (!name) {
            setShowPopUp(true);
            setPopUpTitle('Validation!');
            setPopUpMessage('App Name is required!');
            return;
        }
        if (!type) {
            setShowPopUp(true);
            setPopUpTitle('Validation!');
            setPopUpMessage('App Type is required!');
            return;
        }
        if (!status) {
            setShowPopUp(true);
            setPopUpTitle('Validation!');
            setPopUpMessage('App Status is required!');
            return;
        }

        const headers = {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json"
        };

        try {
            setModalLoading(true);
            let appId = appModalData.id;
            const requestBody = {
                name: appModalData?.name,
                type: appModalData?.type,
                description: appModalData?.description,
                status: appModalData?.status,
                seatsLimit: appModalData?.seats?.limit,
                ssoEnabled: appModalData?.sso?.enabled,
                ssoProtocol: appModalData?.sso?.protocol
            };

            if (appId) {

                // ================================
                // UPDATE APP → PATCH /App/:id
                // ================================
                console.log("UPDATE APP REQUEST:", JSON.stringify(requestBody, null, 4));

                await axios.patch(
                    `https://api.clockincare.com/App/${appId}`,
                    requestBody,
                    { headers }
                );

                setStore(prev => ({
                    ...prev,
                    apps: prev.apps.map(a =>
                        a.id === appId ? { ...a, ...requestBody } : a
                    )
                }));

                pushAudit({
                    action: 'app.update',
                    entityName: appId,
                    reason: name
                });

                setShowPopUp(true);
                setPopUpTitle('Apps');
                setPopUpMessage('App updated successfully!');

            } else {
                // ================================
                // CREATE APP → POST /App
                // ================================
                console.log("CREATE APP REQUEST:", JSON.stringify(requestBody, null, 4));

                const createResponse = await axios.post(
                    "https://api.clockincare.com/App",
                    requestBody,
                    { headers }
                );

                if (createResponse?.data?.appId) {
                    appId = createResponse.data.appId;

                    setStore(prev => ({
                        ...prev,
                        apps: [...prev.apps, { id: appId, ...requestBody }]
                    }));

                    pushAudit({
                        action: 'app.create',
                        entityName: appId,
                        reason: name
                    });

                    setShowPopUp(true);
                    setPopUpTitle('Apps');
                    setPopUpMessage('App created successfully!');
                }
            }

        } catch (err) {
            console.error(err);
            setShowPopUp(true);
            setPopUpTitle('Apps');
            setPopUpMessage('App creation/editing failed!');
        } finally {
            setModalLoading(false);
        }
    };

    const deleteApp = (app) => {
        setDeletionItem(() => () => actualAppDeletion());
        setShowDeleteConfirmation(true);
        setDeleteConfirmationTitle('Delete App!');
        setDeleteConfirmationMessage('Are you sure you want to delete this app?');
        setSelectedApp(app);
        setDeleteKeyWord(app.name ? app.name.toUpperCase() : 'DELETE');
        const appWarnings = [
            app.users?.length ? `${app.users.length} user${app.users.length > 1 ? 's' : ''} assigned to this app.` : null,
            app.roles?.length ? `${app.roles.length} role${app.roles.length > 1 ? 's' : ''} mapped to this app.` : null,
            app.seatsLimit ? `Seat limit: ${app.seatsLimit}` : null,
            app.ssoEnabled ? `SSO Enabled (${app.ssoProtocol})` : null,
            "This operation will be logged.",
            "This action cannot be undone."
        ].filter(Boolean);
        setDeleteWarns(appWarnings);
    };


    const actualAppDeletion = async() => {
        try{
            console.log('selectedApp',JSON.stringify(selectedApp, null, 4));
            const response = await axios.delete(
                `https://api.clockincare.com/App/${selectedApp?.id}`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );
            if(response){
                console.log('response', JSON.stringify(response.data, null, 4));
                setShowDeleteConfirmation(false);
                setShowPopUp(true); 
                setPopUpTitle('App!');
                setPopUpMessage('App successfully deleted!');

                setStore(prev => {
                    const users = prev.users.map(u => ({ ...u, appAccess: (u.appAccess || []).filter(a => a.appId !== selectedApp.id) }));
                    return { ...prev, apps: prev.apps.filter(a => a.id !== selectedApp.id), users };
                });
                setSessions(prev => prev.filter(s => s.appId !== selectedApp.id));
                pushAudit({ action: 'app.delete', entityName: selectedApp.id });           
            }
        }catch(error){
            console.log(error);
            setShowDeleteConfirmation(false);
            setShowPopUp(true); 
            setPopUpTitle('App!');
            setPopUpMessage('unable to delete the App at the moment!');
        }
    }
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
                pushAudit({ action: 'import', reason: 'Imported JSON' });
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
        const roleUserCountMap = {};

        store.users.forEach(user => {
            (user.roles || []).forEach(role => {
                roleUserCountMap[role.id] = (roleUserCountMap[role.id] || 0) + 1;
            });
        });

        return filteredRoles.map(r => (
            <React.Fragment key={r.id}>
                <tr className="border-b last:border-0">
                    <td className="p-2 font-medium">{r.name}</td>
                    <td className="p-2">{(r.permissions || []).length}</td>
                    <td className="p-2 text-right">
                        <div className="inline-flex gap-1">
                            <button className="retro-btn text-white" onClick={() => openEditRole(r.id)}>Edit</button>
                            <button
                                className="retro-btn text-white"
                                onClick={() => deleteRole(
                                    r.id, 
                                    r.name, 
                                    roleUserCountMap[r.id] || 0
                                )}>
                                Delete
                    </button>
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
        <>
            {showPopUp && <ToastModal
                title={popUpTitle}
                message={popUpMessage}
                onClose={() => setShowPopUp(false)}
            />}
            {showDeleteConfirmation && (
                <DeleteConfirmationModal
                    title={deleteConfirmationTitle}
                    description={deleteConfirmationMessage}
                    warnings={deleteWarns}
                    confirmWord={deleteKeyword}
                    onClose={() => setShowDeleteConfirmation(false)}
                    onConfirm={() => deletionItem()}
                />
            )}
            <div className="bg-slate-50 p-2 text-slate-800 ">

                <main className="flex flex-col md:flex-row w-full pt-2 gap-1">
                    {/* Sidebar */}
                    <div className='w-full md:w-[15%]'>
                        <Sidebar
                            activeTab={activeTab}
                            setTab={setActiveTab}
                        />
                    </div>  
                    {/* Content */}
                    <section className="w-full md:w-[85%] md:max-h-[85vh] min-h-[85vh] overflow-y-auto">
                        {/* USERS TAB */}
                        <div id="tab-users" className={`card p-2 ${activeTab !== 'users' ? 'hidden' : ''} md:max-h-[85vh] min-h-[85vh] overflow-auto border`}>
                            <div className="flex flex-col md:flex-row md:items-center  background-color p-2 border md:justify-between gap-3 flex-wrap">
                                <div>
                                    <h2 className="text-base font-semibold">Employees/Users</h2>
                                    <p className="text-xs text-slate-500">Manage lifecycle, credentials, memberships, and app access.</p>
                                </div>
                                <div className="flex items-center gap-2 flex-wrap">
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
                                    <div className="flex items-center gap-2">
                                        <button id="btnExportJSON" onClick={exportJSON} className="retro-btn text-sm">Export JSON</button>
                                        <label className="retro-btn text-sm">
                                            Import JSON
                                            <input type="file" accept="application/json" style={{ display: 'none' }} onChange={(e) => {
                                                if (e.target.files && e.target.files[0]) importJSON(e.target.files[0]); 
                                            }} />
                                        </label>
                                    </div>
                                    <button id="btnNewUser" onClick={() => openUserForm(null)} className="retro-btn text-sm py-1 bg-indigo-600 text-white flex items-center justify-center gap-1">
                                        <UserPlus className="w-4 h-4" /> New User
                                    </button>
                                </div>
                            </div>
                            <UsersTable users={store.users} onEdit={(u) => openUserForm(u)} onDelete={(u) => deleteUser(u)} openUserGroupsModal={openUserGroupsModal} openUserRolesModal={openUserRolesModal} openUserAppsModal={openUserAppsModal} handleOpenUserSecurity={handleOpenUserSecurity} handleViewUser={handleViewUser} loading={loading}/>
                        </div>

                        {/* GROUPS TAB */}
                        <div id="tab-groups" className={`card p-2 ${activeTab !== 'groups' ? 'hidden' : ''} md:max-h-[85vh] min-h-[85vh] border overflow-auto`}>
                            <div className="flex flex-col md:flex-row md:items-center background-color p-2 border md:justify-between gap-3 flex-wrap">
                                <div>
                                    <h2 className="text-base font-semibold">Groups</h2>
                                    <p className="text-xs text-black">Organize users for collective permissioning and app assignment.</p>
                                </div>
                                <div className='flex flex-row gap-2 flex-wrap items-center'>
                                    <div className="relative">
                                        <input type="text" placeholder="Search groups…" className="pl-9 retro-input flex flex-row items-center rounded-full w-64"/>
                                        <Search className="absolute left-2 top-1.5 text-black" />
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <button id="btnExportJSON" onClick={exportJSON} className="retro-btn text-sm">Export JSON</button>
                                        <label className="retro-btn text-sm">
                                            Import JSON
                                            <input type="file" accept="application/json" style={{ display: 'none' }} onChange={(e) => {
                                                if (e.target.files && e.target.files[0]) importJSON(e.target.files[0]); 
                                            }} />
                                        </label>
                                    </div>
                                    <button id="btnNewGroup" onClick={() => openGroupForm(null)} className="retro-btn text-sm py-1 bg-teal-600 text-white flex items-center justify-center gap-1">
                                        <PackagePlus className="w-4 h-4" /> New Group
                                    </button>
                                </div>
                            </div>
                            <GroupsTable groups={store.groups} onEdit={(g) => openGroupForm(g)} onDelete={(g) => deleteGroup(g)} openGroupAppsModal={openGroupAppsModal} loading={loading}/>
                        </div>

                        {/* APPS TAB */}
                        <div id="tab-apps" className={`card p-2 ${activeTab !== 'apps' ? 'hidden' : ''} md:max-h-[85vh] min-h-[85vh] border overflow-auto`}>
                            <div className="flex flex-col md:flex-row  md:items-center background-color p-2 border md:justify-between gap-3 flex-wrap">
                                <div>
                                    <h2 className="text-base font-semibold">Apps & Access</h2>
                                    <p className="text-xs text-slate-500">Register software, define app roles, and assign access to users/groups.</p>
                                </div>
                                <div className='flex flex-row gap-2 flex-wrap items-center'>
                                    <div className="relative">
                                        <input id="appSearch" type="text" placeholder="Search apps…" className="pl-9 retro-input flex flex-row items-center rounded-full w-64"/>
                                        <Search className="absolute left-2 top-1.5 text-black" />
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <button id="btnExportJSON" onClick={exportJSON} className="retro-btn text-sm">Export JSON</button>
                                        <label className="retro-btn text-sm">
                                            Import JSON
                                            <input type="file" accept="application/json" style={{ display: 'none' }} onChange={(e) => {
                                                if (e.target.files && e.target.files[0]) importJSON(e.target.files[0]); 
                                            }} />
                                        </label>
                                    </div>
                                    <button id="btnNewRole" onClick={() => openAppForm(null)} className="retro-btn text-sm py-1 bg-amber-600 text-white flex items-center justify-center gap-1">
                                        <AppWindow className="w-4 h-4" /> New App
                                    </button>
                                </div>
                            </div>
                            <AppsTable apps={store.apps} onEdit={(a) => openAppForm(a)} onDelete={(a) => deleteApp(a)} openAppRolesModal={openAppRolesModal} loading={loading}/>
                        </div>

                        {/* ROLES TAB */}
                        <div id="tab-roles" className={`card p-2 ${activeTab !== 'roles' ? 'hidden' : ''} md:max-h-[85vh] min-h-[85vh] border overflow-auto`}>
                            <div className="flex flex-col md:flex-row items-center background-color h-full p-2 border md:justify-between ">
                                <div>
                                    <h2 className="text-base font-semibold">Directory Roles & Permissions</h2>
                                    <p className="text-xs text-slate-500">Define roles as collections of permissions and assign to users/groups.</p>
                                </div>
                                <div className='flex flex-row gap-2 items-center'>
                                    <div className="relative">
                                        <input id="appSearch" type="text" placeholder="Search apps…" className="pl-9 retro-input flex flex-row items-center rounded-full w-64"/>
                                        <Search className="absolute left-2 top-1.5 text-black" />
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <button id="btnExportJSON" onClick={exportJSON} className="retro-btn text-sm">Export JSON</button>
                                        <label className="retro-btn text-sm">
                                            Import JSON
                                            <input type="file" accept="application/json" style={{ display: 'none' }} onChange={(e) => {
                                                if (e.target.files && e.target.files[0]) importJSON(e.target.files[0]); 
                                            }} />
                                        </label>
                                    </div>
                                    <button id="btnNewRole" onClick={() => openCreateRole()} className="retro-btn text-sm py-1 bg-amber-600 text-white flex items-center justify-center gap-1">
                                        <ShieldPlus className="w-4 h-4" /> New Role
                                    </button>
                                </div>
                            </div>

                            <div className="mt-4 grid h-full md:grid-cols-2 gap-4">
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
                        <div id="tab-policies" className={`card p-2 ${activeTab !== 'policies' ? 'hidden' : ''} md:max-h-[85vh] min-h-[85vh] border overflow-auto`}>
                            <div className='flex flex-col md:flex-row md:justify-between background-color p-2 border'>
                                <div>
                                    <h2 className="text-base font-semibold">Auth & Password Policies</h2>
                                    <p className="text-xs text-slate-500">Configure password strength, lockouts, and session behavior.</p>
                                </div>
                                <div className="flex items-center gap-2">
                                <button className="retro-btn text-sm text-white" onClick={() => {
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
                                    <button id="btnExportJSON" onClick={exportJSON} className="retro-btn text-sm">Export JSON</button>
                                    <label className="retro-btn text-sm">
                                        Import JSON
                                        <input type="file" accept="application/json" style={{ display: 'none' }} onChange={(e) => {
                                            if (e.target.files && e.target.files[0]) importJSON(e.target.files[0]); 
                                        }} />
                                    </label>
                                </div>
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
                        {activeTab === 'login' && <LoginSimulator apps={store.apps} users={store.users} />}

                        {/* AUDIT TAB */}
                        <div
                            id="tab-audit"
                            className={`card p-2 ${activeTab !== 'audit' ? 'hidden' : ''} md:max-h-[85vh] overflow-auto min-h-[85vh] border`}>
                            <div className="flex flex-col md:flex-row md:items-center background-color border p-2 md:justify-between gap-3 flex-wrap">
                                <div>
                                    <h2 className="text-base font-semibold">Audit Log</h2>
                                    <p className="text-xs text-slate-500">
                                        Immutable-style log of administrative & login actions.
                                    </p>
                                </div>

                                <div className='flex flex-row items-center gap-2'>
                                    <div className="relative">
                                        <input
                                            id="auditSearch"
                                            type="text"
                                            placeholder="Search audit log…"
                                            value={auditSearch}
                                            onChange={(e) => setAuditSearch(e.target.value)}
                                            className="pl-9 retro-input flex flex-row items-center rounded-full w-64"/>
                                        <Search className="absolute left-2 top-1.5 text-black" />
                                    </div>
                                    <input
                                        id="auditDate"
                                        type="Date"
                                        value={auditDate}
                                        onChange={(e) => setAuditDate(e.target.value)}
                                        className="retro-input w-64"/>
                                    {/* Action Buttons */}
                                    <div className="flex items-center gap-2 text-sm">
                                        <button
                                            onClick={() => {
                                                const data = JSON.stringify(audit, null, 2);
                                                const blob = new Blob([data], { type: 'application/json' });
                                                const url = URL.createObjectURL(blob);
                                                const a = document.createElement('a');
                                                a.href = url;
                                                a.download = 'directory-access-audit.json';
                                                a.click();
                                                URL.revokeObjectURL(url);
                                            }}
                                            className="retro-btn">
                                            Download
                                        </button>
                                        <button
                                            onClick={() => {
                                                if (!window.confirm('Clear audit log?')) return;
                                                setAudit([]);
                                            }}
                                            className="bg-rose-700 retro-btn">
                                            Clear
                                        </button>
                                        <button id="btnExportJSON" onClick={exportJSON} className="retro-btn text-sm">Export JSON</button>
                                        <label className="retro-btn text-sm">
                                            Import JSON
                                            <input type="file" accept="application/json" style={{ display: 'none' }} onChange={(e) => {
                                                if (e.target.files && e.target.files[0]) importJSON(e.target.files[0]); 
                                            }} />
                                        </label>
                                    </div>
                                </div>
                            </div>

                            {/* Filtered Audit Table */}
                            <AuditTable
                                audit={(audit || []).filter((entry) => {
                                    const matchesSearch = Object.values(entry || {})
                                    .join(' ')
                                    .toLowerCase()
                                    .includes((auditSearch || '').toLowerCase());

                                    let matchesDate = true;

                                    if (auditDate) {
                                    const rawDate = entry.ts; 
                                    if (rawDate) {
                                        const parsed = new Date(rawDate);
                                        if (!isNaN(parsed)) {
                                        matchesDate = parsed.toISOString().slice(0, 10) === auditDate;
                                        } else {
                                        matchesDate = false;
                                        }
                                    } else {
                                        matchesDate = false;
                                    }
                                    }

                                    return matchesSearch && matchesDate;
                                })}
                                loading={loading}
                                fetchAudit={fetchAudit}
                                setAudit={setAudit}
                            />

                        </div>


                    </section>
                </main>

                <RoleModal
                    loading={loading}
                    setLoading={setLoading}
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
                    modalLoading={modalLoading}
                />


                <GroupModal
                    show={groupModalOpen}
                    title={groupModalData?.id ? `Edit Group — ${groupModalData.name}` : 'New Group'}
                    groupData={groupModalData}
                    onChange={(next) => setGroupModalData(next)}
                    onSave={saveGroup}
                    onClose={() => setGroupModalOpen(false)}
                    loading={modalLoading}
                    allApps={store.apps}
                />


                <AppModal
                    show={appModalOpen}
                    title={appModalData?.id ? `Edit App — ${appModalData.name}` : 'New App'}
                    appData={appModalData}
                    onChange={(next) => setAppModalData(next)}
                    onSave={saveApp}
                    onClose={() => setAppModalOpen(false)}
                    modalLoading={modalLoading}
                />

                <UserGroupsModal
                    show={userGroupsModalOpen}
                    title="Assign Groups"
                    userData={selectedUser || {}}
                    allGroups={store.groups} 
                    onChange={(next) => setSelectedUser(next)}
                    onSave={async () => {
                        setModalLoading(true);
                        try{
                            const requestBody = selectedUser.groups.map(groupId => ({
                                accessGroup: {accessGroupId: groupId},
                                user: {userId: selectedUser.id}
                            })); 
                            console.log('ASSIGN USER GROUP REQUEST:',JSON.stringify(requestBody, null, 4))
                            const response = await axios.post(
                                "https://api.clockincare.com/AccessGroupUser/addAll",requestBody,
                                {
                                    headers: {
                                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                                    },
                                }
                            );
                            if(response){
                                pushAudit({
                                    action: 'user.asign',
                                    entityName: selectedUser.id,
                                    reason: 'asign groups'
                                }); 
                                setShowPopUp(true); 
                                setPopUpTitle('Group!');
                                setPopUpMessage('user assigned groups successfully!');
                            }
                        }catch(error){
                            console.log('error assigning groups to user:',error);
                            setShowPopUp(true); 
                            setPopUpTitle('Group!');
                            setPopUpMessage('Unable to assign user groups!');
                        }finally{
                            setModalLoading(false);
                        }

                        setStore((prev) => ({ 
                            ...prev, 
                            users: prev.users.map((u) => u.id === selectedUser.id ? { ...u, groups: selectedUser.groups } : u ), }));

                        setUserGroupsModalOpen(false);
                    }}
                    onClose={() => setUserGroupsModalOpen(false)}
                    loading={modalLoading}
                />

                <UserRolesModal
                    show={userRolesModalOpen}
                    title={`Manage Roles — ${selectedUser?.name || ''}`}
                    userData={selectedUser || {}}
                    allRoles={store.roles}
                    onChange={(nextUser) => setSelectedUser(nextUser)}
                    onSave={async () => {
                        setModalLoading(true);

                        try {
                            const requestBody = selectedUser.roles.map(roleId => ({
                                user: { userId: selectedUser.id },
                                role: { roleId }
                            }));
                            console.log('requestBody',JSON.stringify(requestBody, null, 4));
                            const response = await axios.post(
                                "https://api.clockincare.com/RoleUser/addAll",
                                requestBody,
                                {
                                    headers: {
                                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                                    },
                                }
                            );

                            if (response) {
                                pushAudit({
                                    action: 'user.asign',
                                    entityName: selectedUser.id,
                                    reason: `asign roles`
                                }); 
                                setShowPopUp(true);
                                setPopUpTitle("Roles");
                                setPopUpMessage("User roles updated successfully!");
                            }
                        } catch (error) {
                            console.log("Error assigning roles to user:", error);
                            setShowPopUp(true);
                            setPopUpTitle("Roles");
                            setPopUpMessage("Unable to assign user roles!");
                        } finally {
                            setModalLoading(false);
                        }

                        setStore((prev) => ({
                            ...prev,
                            users: prev.users.map((u) =>
                                u.id === selectedUser.id
                                    ? { ...u, roles: selectedUser.roles }
                                    : u
                            ),
                        }));

                        setUserRolesModalOpen(false);
                    }}
                    onClose={() => setUserRolesModalOpen(false)}
                    loading={modalLoading}
                />

                <UserAppsModal
                    show={userAppsModalOpen}
                    title={`Manage Apps — ${selectedUser?.name || ''}`}
                    userData={selectedUser || {}}
                    allApps={store.apps}
                    onChange={(nextUser) => setSelectedUser(nextUser)}
                    onSave={async () => {
                        setModalLoading(true);

                        try {
                            const requestBody = selectedUser.apps.map(appId => ({
                                app: { appId },
                                user: { userId: selectedUser.id }
                            }));
                            console.log('requestBody',JSON.stringify(requestBody, null, 4));
                            const response = await axios.post(
                                "https://api.clockincare.com/AppUser/addAll",
                                requestBody,
                                {
                                    headers: {
                                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                                    },
                                }
                            );

                            if (response) {
                                pushAudit({
                                    action: 'user.asign',
                                    entityName: selectedUser.id,
                                    reason: `asign apps`
                                }); 
                                setShowPopUp(true);
                                setPopUpTitle("Apps");
                                setPopUpMessage("User apps updated successfully!");
                            }
                        } catch (error) {
                            console.log("Error assigning apps to user:", error);

                            setShowPopUp(true);
                            setPopUpTitle("Apps");
                            setPopUpMessage("Unable to assign user apps!");
                        } finally {
                            setModalLoading(false);
                        }

                        setStore((prev) => ({
                            ...prev,
                            users: prev.users.map((u) =>
                                u.id === selectedUser.id
                                    ? { ...u, apps: selectedUser.apps }
                                    : u
                            ),
                        }));

                        setUserAppsModalOpen(false);
                    }}
                    onClose={() => setUserAppsModalOpen(false)}
                    loading={modalLoading}
                />


                <GroupAppsModal
                    show={groupAppsModalOpen}
                    title={`Manage Apps — ${selectedGroup?.name || ''}`}
                    groupData={selectedGroup || {}}
                    allApps={store.apps}
                    onChange={(nextGroup) => setSelectedGroup(nextGroup)}
                    onSave={async () => {
                        setModalLoading(true);

                        try {
                            const requestBody = selectedGroup.apps.map(appId => ({
                                group: { groupId: selectedGroup.id },
                                app: { appId }
                            }));
                            console.log('requestBody',JSON.stringify(requestBody, null, 4));
                            const response = await axios.post(
                                "https://api.clockincare.com/AccessGroupApp/addAll",
                                requestBody,
                                {
                                    headers: {
                                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                                    }
                                }
                            );

                            if (response) {
                                pushAudit({
                                    action: 'user.asign',
                                    entityName: selectedGroup.id,
                                    reason: `asign group apps`
                                }); 
                                setShowPopUp(true);
                                setPopUpTitle("Apps");
                                setPopUpMessage("Group apps updated successfully!");
                            }
                        } catch (error) {
                            console.log("Error assigning apps to group:", error);

                            setShowPopUp(true);
                            setPopUpTitle("Apps");
                            setPopUpMessage("Unable to assign group apps!");
                        } finally {
                            setModalLoading(false);
                        }

                        setStore((prev) => ({
                            ...prev,
                            groups: prev.groups.map((g) =>
                                g.id === selectedGroup.id
                                    ? { ...g, apps: selectedGroup.apps }
                                    : g
                            ),
                        }));

                        setGroupAppsModalOpen(false);
                    }}
                    onClose={() => setGroupAppsModalOpen(false)}
                    loading={modalLoading}
                />


                <AppRolesModal
                    show={appRolesModalOpen}
                    title={`Manage Roles — ${selectedApp?.name || ''}`}
                    appData={selectedApp || {}}
                    allRoles={store.roles}
                    onChange={(nextApp) => setSelectedApp(nextApp)}
                    onSave={async () => {
                        setModalLoading(true);

                        try {
                            const requestBody = selectedApp.roles.map(roleId => ({
                                app: { appId: selectedApp.id },
                                role: { roleId }
                            }));
                            console.log('requestBody',JSON.stringify(requestBody, null, 4));
                            const response = await axios.post(
                                "https://api.clockincare.com/AppRole/addAll",
                                requestBody,
                                {
                                    headers: {
                                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                                    },
                                }
                            );

                            if (response) {
                                pushAudit({
                                    action: 'user.asign',
                                    entityName: selectedApp.id,
                                    reason: `asign app roles`
                                }); 
                                setShowPopUp(true);
                                setPopUpTitle("Roles");
                                setPopUpMessage("App roles updated successfully!");
                            }
                        } catch (error) {
                            console.log("Error assigning roles to app:", error);

                            setShowPopUp(true);
                            setPopUpTitle("Roles");
                            setPopUpMessage("Unable to assign app roles!");
                        } finally {
                            setModalLoading(false);
                        }

                        setStore((prev) => ({
                            ...prev,
                            apps: prev.apps.map((a) =>
                                a.id === selectedApp.id
                                    ? { ...a, roles: selectedApp.roles }
                                    : a
                            ),
                        }));

                        setAppRolesModalOpen(false);
                    }}
                    onClose={() => setAppRolesModalOpen(false)}
                    loading={modalLoading}
                />


                <UserSecurityModal
                    show={userSecurityModalOpen}
                    title={`User Security — ${selectedUser?.name || ''}`}
                    userData={selectedUser || {}}
                    onChange={(next) => setSelectedUser(next)}
                    onSave={async() => {
                            try{
                                setModalLoading(true);
                                const requestBody = {
                                    mustChangePassword:selectedUser.mustChangePassword || null,
                                    password:selectedUser.password || null,
                                    mfaEnabled:selectedUser.mfaEnabled || null,
                                    mfaEnrolled:selectedUser.mfaEnrolled || null,
                                }
                                const response = await axios.patch(`https://api.clockincare.com/User/${selectedUser.id}`,requestBody,{
                                    headers: {
                                        Authorization: `Bearer ${localStorage.getItem('token')}`
                                    }
                                });
                                if(response){
                                    setStore(
                                        
                                        (prev) => ({
                                        ...prev,
                                        users: prev.users.map((u) =>
                                            u.id === selectedUser.id ? { ...u, ...selectedUser } : u
                                        ),
                                    }));
                                    pushAudit({
                                        action: 'user.auth',
                                        entityName: selectedUser.id,
                                        reason: `security`
                                    }); 
                                    setUserSecurityModalOpen(false);
                                    setShowPopUp(true);
                                    setPopUpTitle("Security options");
                                    setPopUpMessage("Security options updated succesfully!");
                                }
                            }catch(error){
                                setShowPopUp(true);
                                setPopUpTitle("Security options");
                                setPopUpMessage("unable to update security options at the moment!");
                            }finally{
                                setModalLoading(false);
                            }
                        }}
                        onClose={() => setUserSecurityModalOpen(false)}
                        modalLoading={modalLoading}
                />

                {/* Simple Toast */}
                <div id="toast" className={`fixed bottom-4 left-1/2 -translate-x-1/2 ${toastMsg ? '' : 'hidden'}`}>
                    <div className="px-4 py-2 rounded-full bg-slate-900 text-white text-sm shadow-lg">{toastMsg}</div>
                </div>
            </div>
        </>
    );
};

export default PermissionsManager;
