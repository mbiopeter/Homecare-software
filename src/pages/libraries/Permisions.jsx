import React, { useState, useCallback, useMemo } from 'react';
import { IoAdd, IoPencil, IoTrash, IoCaretDown, IoCaretUp } from 'react-icons/io5';
import { RetroModal } from '../../components/RetroModal';
import { 
    Dashboard, People, Healing, CalendarMonth, LocalHospital, 
    MonetizationOn, Mail, BarChart, Help, Note, Gavel, Assignment, 
    Settings, Notifications, Phone, Payments, EditNote, FileCopy, 
    MedicalServices, Warning, AccessTime, Accessibility, LibraryBooks, 
    PeopleOutline, AddCard, AttachMoney, Description, FactCheck, HelpOutline,
    MonitorHeart, ViewTimeline, Timer, CheckCircle, FamilyRestroom, 
    AccountBalanceWallet, ContactMail, RequestQuote, Notes, PinDrop,
    GroupAdd, AccountBalance, AssignmentInd, CallMade, Code, Store, 
    ReceiptLong, VpnKey, Group, Storefront, TimerOff, EventNote,
    Person, Receipt, Paid, Check
} from '@mui/icons-material';

const AllAppPermissions = [
    {
        resource: 'Dashboard',
        permissions: [
            { name: 'View Dashboard Home', icon: Dashboard },
            { name: 'View Financial Dashboard (Gross Revenue/Profit)', icon: BarChart }, 
        ]
    },
    {
        resource: 'Clients',
        permissions: [
            { name: 'View All Clients List', icon: People }, 
            { name: 'Create Clients', icon: People, action: 'create' },
            { name: 'Edit Clients', icon: People, action: 'edit' },
            { name: 'Delete Clients', icon: People, action: 'delete' },
            { name: 'View Referrals', icon: GroupAdd }, 
            { name: 'View Client Vitals', icon: MonitorHeart },
            { name: 'View Client Calendar', icon: CalendarMonth },
            { name: 'View Client Alerts', icon: Notifications },
            { name: 'View Client Healthcare', icon: LocalHospital },
            { name: 'View Client Documents', icon: FileCopy },
            { name: 'View Client Services', icon: MedicalServices },
        ]
    },
    {
        resource: 'Client Profile',
        permissions: [
            { name: 'View Profile Dashboard', icon: Dashboard },
            { name: 'View Profile ', icon: Person },
            { name: 'View Orders', icon: Assignment },
            { name: 'View Health History', icon: LocalHospital },
            { name: 'View Med Diagnosis ', icon: MedicalServices },
            { name: 'View Allergy Information', icon: Warning },
            { name: 'View Immune Status', icon: CheckCircle },
            { name: 'View MDS (Minimum Data Set)', icon: Description },
            { name: 'View Assessments', icon: FactCheck },
            { name: 'View Progress Notes', icon: Notes },
            { name: 'View Care Plan', icon: AssignmentInd },
            { name: 'View Insights', icon: BarChart },
        ]
    },
    {
        resource: 'Client POC (Plan of Care) & Administration',
        permissions: [
            { name: 'View POC Vitals', icon: MonitorHeart },
            { name: 'View POC ADLs', icon: Accessibility },
            { name: 'View POC EMAR', icon: MedicalServices },
            { name: 'View POC Progress Notes', icon: Notes },
            { name: 'View POC General Notes', icon: EditNote },
            { name: 'View POC Incidents', icon: Warning },
            { name: 'View Medication Administration (Due/Overdue/PRN)', icon: Timer },
            { name: 'Perform Medication Administration (Give/Snooze/Verify)', icon: CheckCircle, action: 'create' },
            { name: 'Create New Incident', icon: Warning, action: 'create' },
            { name: 'Edit Incident', icon: Warning, action: 'edit' },
            { name: 'Delete Incident', icon: Warning, action: 'delete' },
            { name: 'Review/Resolve Incident', icon: Check, action: 'edit' },
        ]
    },
    {
        resource: 'Client Responsive Parties & Financial',
        permissions: [
            { name: 'View Family Contacts', icon: FamilyRestroom },
            { name: 'View POA (Power of Attorney)', icon: Gavel },
            { name: 'View Billing Contacts', icon: ContactMail },
            { name: 'Edit Responsive Parties (Add/Edit)', icon: FamilyRestroom, action: 'edit' },
            { name: 'View Client Billing', icon: Payments },
            { name: 'View Client Wallet/Insurance', icon: AccountBalanceWallet },
            { name: 'View Client Transactions', icon: AddCard },
            { name: 'View Total Billed/Paid to Date/Outstanding Balance', icon: RequestQuote }, 
        ]
    },
    {
        resource: 'Caregivers',
        permissions: [
            { name: 'View All Caregivers List', icon: Healing },
            { name: 'Create Caregivers', icon: Healing, action: 'create' },
            { name: 'Edit Caregivers', icon: Healing, action: 'edit' },
            { name: 'Delete Caregivers', icon: Healing, action: 'delete' },
            { name: 'View Caregiver Profile (Personal Information)', icon: PeopleOutline },
            { name: 'View Caregiver ClockIn/Care Information', icon: Timer },
            { name: 'View Caregiver Certifications & Evaluations', icon: FactCheck },
            { name: 'View Caregiver Availability Blocks', icon: AccessTime },
            { name: 'View Caregiver Pay Details', icon: AttachMoney },
            { name: 'View Caregiver Documents', icon: Description },
            { name: 'View Caregiver Forms', icon: FileCopy },
            { name: 'View Caregiver Reports', icon: BarChart },
        ]
    },
    {
        resource: 'Scheduling & Visits',
        permissions: [
            { name: 'View Client Schedule', icon: CalendarMonth },
            { name: 'View Real Time Visit View', icon: ViewTimeline },
            { name: 'View Scheduled Visits', icon: Note },
            { name: 'Create Schedule/Visit', icon: CalendarMonth, action: 'create' },
            { name: 'Edit Schedule/Visit', icon: CalendarMonth, action: 'edit' },
            { name: 'Export/Print Visits', icon: Description }, 
        ]
    },
    {
        resource: 'Payroll & Billing Administration',
        permissions: [
            { name: 'View Payroll/Billing Menu', icon: Payments },
            { name: 'View Billing Dashboard (Overview)', icon: MonetizationOn },
            { name: 'View Invoices', icon: Description },
            { name: 'View Service Logs', icon: ReceiptLong },
            { name: 'View Payers', icon: AccountBalance },
            { name: 'View Billing Reports', icon: BarChart },
            { name: 'View Payroll Dashboard', icon: PeopleOutline },
        ]
    },
    {
        resource: 'System Management & Settings',
        permissions: [
            { name: 'View Help', icon: Help },
            { name: 'Manage System Settings', icon: Settings }, 
            { name: 'Manage System Permissions', icon: VpnKey },
            { name: 'Manage Users', icon: Group },
            { name: 'Manage Payer/Insurance', icon: AccountBalance },
            { name: 'Manage Cosigners', icon: AssignmentInd },
            { name: 'Manage Case Managers Info', icon: ContactMail },
            { name: 'Manage Physicians', icon: LocalHospital },
            { name: 'Manage Pharmacy', icon: Store },
            { name: 'Manage Referral Source', icon: CallMade },
            { name: 'Manage Billing Code', icon: Code },
            { name: 'Manage Services', icon: MedicalServices },
        ]
    },
];

const getFlatPermissionsData = () => {
    const flatPermissions = [];
    const iconMap = {};

    AllAppPermissions.forEach(group => {
        group.permissions.forEach(p => {
            const uniqueName = `${group.resource}: ${p.name}`;
            flatPermissions.push({ ...p, uniqueName });
            iconMap[uniqueName] = p.icon;
        });
    });

    return { flatPermissions, iconMap };
};


const InputText = ({ value, onChange, placeholder, className = '' }) => (
    <input 
        type="text" 
        value={value} 
        onChange={onChange} 
        placeholder={placeholder} 
        className={`w-full p-1 bg-white retro-input font-mono text-sm focus:outline-none ${className}`}/>
);
const Button = ({ onClick, children, className = '', type = 'button' }) => (
    <button 
        type={type}
        onClick={onClick} 
        className={`min-w-24 px-4 py-1 retro-btn bg-[#d4d0c8] text-black text-sm font-sans active:translate-y-px active:shadow-none ${className}`}>
        {children}
    </button>
);



const initialPermissionGroups = [
    { id: 1, name: 'Super Administrator', permissions: ['Dashboard: View Dashboard Home', 'Clients: Create Clients', 'Clients: Edit Clients', 'Clients: Delete Clients', 'System & Reports: Manage System Settings'] },
    { id: 2, name: 'Care Manager', permissions: ['Clients: View All Clients', 'Clients: View Client Profile', 'Scheduling & Calendar: View Schedule Calendar', 'Notes & Documents: View Client Care Notes'] },
];


const PermissionsManager = () => {
    const { flatPermissions, iconMap } = useMemo(getFlatPermissionsData, []);
    const [groups, setGroups] = useState(initialPermissionGroups);
    const [showModal, setShowModal] = useState(false);
    const [modalData, setModalData] = useState({ id: null, name: '', permissions: [] });
    const [expandedGroups, setExpandedGroups] = useState({}); 

    const toggleGroupExpansion = useCallback((groupId) => {
        setExpandedGroups(prev => ({
            ...prev,
            [groupId]: !prev[groupId]
        }));
    }, []);

    const handlePermissionToggle = useCallback((permissionUniqueName) => {
        setModalData(prev => ({
            ...prev,
            permissions: prev.permissions.includes(permissionUniqueName)
                ? prev.permissions.filter(p => p !== permissionUniqueName)
                : [...prev.permissions, permissionUniqueName]
        }));
    }, []);

    const openCreateModal = () => {
        setModalData({ id: null, name: '', permissions: [] });
        setShowModal(true);
    };

    const openEditModal = useCallback((group) => {
        setModalData({ id: group.id, name: group.name, permissions: [...group.permissions] });
        setShowModal(true);
    }, []);

    const handleCloseModal = () => {
        setShowModal(false);
        setModalData({ id: null, name: '', permissions: [] });
    };

    const handleSave = () => {
        if (!modalData.name.trim()) {
            alert("Group Name cannot be empty!");
            return;
        }

        const newGroupData = { name: modalData.name.trim(), permissions: modalData.permissions };

        if (modalData.id) {
            setGroups(prev => prev.map(group => 
                group.id === modalData.id ? { ...group, ...newGroupData } : group
            ));
        } else {
            const maxId = groups.reduce((max, g) => (g.id > max ? g.id : max), 0);
            const newId = maxId + 1;
            setGroups(prev => [...prev, { id: newId, ...newGroupData }]);
        }

        handleCloseModal();
    };

    const handleDelete = useCallback((groupId) => {
        if (window.confirm("! WARNING: Are you sure you want to delete this permission group? (Y/N)")) {
            setGroups(prev => prev.filter(group => group.id !== groupId));
            setExpandedGroups(prev => {
                const { [groupId]: _, ...rest } = prev;
                return rest;
            });
        }
    }, []);

    const renderPermissionsList = (permissions) => {
        return (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {permissions.sort().map(uniqueName => {
                    const IconComponent = iconMap[uniqueName] || HelpOutline;
                    const cleanName = uniqueName.split(': ')[1] || uniqueName;

                    return (
                        <span 
                            key={uniqueName}
                            title={uniqueName}
                            className="text-xs  text-black px-2 py-1 flex items-center space-x-1 font-mono truncate">
                            <IconComponent className="w-4 h-4 text-black" />
                            <span className="truncate">{cleanName}</span>
                        </span>
                    );
                })}
                {permissions.length === 0 && <p className="text-gray-600 italic col-span-full p-2 text-sm">-- No permissions assigned --</p>}
            </div>
        );
    };

    const renderModalContent = () => (
        <div className="space-y-4 font-sans">
            <div className=" p-2"
                style={{border: '1px dashed #000080', padding: '10px'}}>
                <label className="block text-sm font-bold text-gray-800 mb-2">Group Name:</label>
                <InputText
                    value={modalData.name}
                    onChange={(e) => setModalData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g., Clinical Staff"/>
            </div>
            
            <div className="p-2"
                style={{border: '1px dashed #000080', padding: '10px'}}> 
                <label className="block text-sm font-bold text-gray-800 mb-2">Select Permissions (By Resource):</label>
                
                <div className="space-y-3">
                    {AllAppPermissions.map(resourceGroup => (
                        <div key={resourceGroup.resource} className="p-2 border border-gray-500 bg-[#e0e0e0] shadow-[1px_1px_0_#808080]">
                            <h4 className="font-bold text-sm text-black mb-2 border-b border-dashed border-black pb-1 flex justify-between items-center">
                                {resourceGroup.resource}
                                <button
                                    type="button"
                                    onClick={() => {
                                        const uniqueNames = resourceGroup.permissions.map(p => `${resourceGroup.resource}: ${p.name}`);
                                        const allSelected = uniqueNames.every(p => modalData.permissions.includes(p));
                                        
                                        setModalData(prev => ({
                                            ...prev,
                                            permissions: allSelected 
                                                ? prev.permissions.filter(p => !uniqueNames.includes(p)) 
                                                : [...new Set([...prev.permissions, ...uniqueNames])]
                                        }));
                                    }}
                                    className="text-xs text-black underline retro-btn px-2 py-0">
                                    {resourceGroup.permissions.every(p => modalData.permissions.includes(`${resourceGroup.resource}: ${p.name}`)) ? '<< Deselect All' : '>> Select All'}
                                </button>
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-3 gap-y-1">
                                {resourceGroup.permissions.map(permission => {
                                    const uniqueName = `${resourceGroup.resource}: ${permission.name}`;
                                    const isSelected = modalData.permissions.includes(uniqueName);
                                    const IconComponent = permission.icon;
                                    
                                    return (
                                        <label 
                                            key={uniqueName} 
                                            className={`flex items-center space-x-2 p-1 text-sm cursor-pointer border border-transparent transition duration-50 ${isSelected ? 'bg-[#b0b0b0] font-medium' : 'hover:bg-[#d4d0c8]'}`}>
                                            <input 
                                                type="checkbox" 
                                                checked={isSelected} 
                                                onChange={() => handlePermissionToggle(uniqueName)}
                                                className="w-4 h-4 text-black border-2 border-black bg-white"/>
                                            <IconComponent className="w-3 h-3 text-black" />
                                            <span>{permission.name}</span>
                                        </label>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );


    return (
        // Main retro container
        <div className="font-sans text-sm">
            
            <div className="background-color p-3 mb-4 border">
                <h1 className="text-[16px] font-bold text-black">System Permissions Manager</h1>
                <p className="text-black text-[12px]">Manage user access groups and assigned permissions.</p> 
            </div>

            {/* Toolbar/Action Bar */}
            <div className="flex justify-between items-center background-color p-2 mb-4 border">
                <span className="text-black text-xs font-mono">Status: {groups.length} Groups Active ({flatPermissions.length} total permissions)</span>
                <Button onClick={openCreateModal} className="flex items-center space-x-1 h-8 px-2 py-0">
                    <IoAdd className="w-4 h-4" />
                    <span className="text-xs">New Group</span>
                </Button>
            </div>
            

            <div className="space-y-3 background-color p-2 border">
                {groups.map(group => (
                    <div key={group.id} className="bg-[#f0f0f0] border">
                        <div 
                            className="flex justify-between items-center p-3 cursor-pointer bg-[#e0e0e0] hover:bg-[#d4d0c8]"
                            onClick={() => toggleGroupExpansion(group.id)}>
                            <div className="flex items-center justify-center space-x-3">
                                <span className="text-black text-[16px]">
                                    {group.name}
                                </span>
                            </div>
                            
                            {/* Action Buttons & Caret */}
                            <div className="flex items-center space-x-2">
                                <Button 
                                    onClick={(e) => { e.stopPropagation(); openEditModal(group); }}
                                    title="Edit Group"
                                    className="py-[6px] grid place-items-center text-xs">
                                    <IoPencil className="w-4 h-4" />
                                </Button>
                                <Button 
                                    onClick={(e) => { e.stopPropagation(); handleDelete(group.id); }}
                                    title="Delete Group"
                                    className="py-[6px]  grid place-items-center text-xs text-red-700">
                                    <IoTrash className="w-4 h-4" />
                                </Button>
                                {expandedGroups[group.id] ? <IoCaretUp className="text-black" /> : <IoCaretDown className="text-black" />}
                            </div>
                        </div>

                        {/* Group Details (Collapsible) */}
                        {expandedGroups[group.id] && (
                            <div className="p-3 border-t border-dashed border-black bg-white">
                                <h3 className="text-sm font-bold text-gray-800 mb-2 border-b border-gray-300 pb-1">Assigned Permissions:</h3>
                                {renderPermissionsList(group.permissions)}
                            </div>
                        )}
                    </div>
                ))}
            </div>
            
            {/* RetroModal for Creating/Editing Group - Uses the modified component */}
            <RetroModal
                title={modalData.id ? `Editing Group: ${modalData.name}` : "Create New Permission Group"}
                open={showModal}
                onSave={handleSave}
                onClose={() => setShowModal(false)}
            >
                {renderModalContent()}
            </RetroModal>

        </div>
    );
};

export default PermissionsManager;