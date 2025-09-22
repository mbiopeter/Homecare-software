import { useState, useEffect,useRef } from 'react';
import ClearIcon from '@mui/icons-material/Clear';
import InfoIcon from '@mui/icons-material/Info';
import Switch from '@mui/material/Switch';
import PersonIcon from '@mui/icons-material/Person';
import ShieldIcon from '@mui/icons-material/Shield';
import { ToastModal } from '../../components/ToastModal';
import { RetroModal } from '../../components/RetroModal';
import { suggestAddress, detectUserCountry } from "../../utils/mapBox";


export const permissionSchema = {
    Executives: [
        { key: 'manageUsers', label: 'Manage Users & Roles' },
        { key: 'dashboard', label: 'Access Dashboard' },
        { key: 'manageLibraries', label: 'Manage Libraries' },
        { key: 'alerts', label: 'View System Alerts' },
        { key: 'clients', label: 'View All Clients' },
        { key: 'caregivers', label: 'View All Caregivers' },
        { key: 'applications', label: 'Manage Applications' },
        { key: 'payrollBilling', label: 'Access Payroll & Billing' }
    ],
    OfficeManagers: [
        { key: 'clientsSchedule', label: 'Manage Client Schedules' },
        { key: 'clientsDocuments', label: 'Access Client Documents' },
        { key: 'clientsPOC', label: 'Access Plan of Care (POC)' },
        { key: 'clientsNotes', label: 'Manage Client Notes' },
        { key: 'responsivePatients', label: 'Manage Responsive Patients' },
        { key: 'incidents', label: 'Oversee Incident Reports' }
    ],
    SalesMarketing: [
        { key: 'marketing', label: 'Manage Marketing Activities' },
        { key: 'applicationsAccess', label: 'Access Applications' },
        { key: 'birthdaysView', label: 'View Client Birthdays' }
    ],
    Schedulers: [
        { key: 'scheduling', label: 'Manage Visit Scheduling' },
        { key: 'scheduleHours', label: 'Configure Schedule Hours' },
        { key: 'scheduleTemplates', label: 'Use Scheduling Templates' },
        { key: 'scheduleReminders', label: 'Set Visit Reminders' },
        { key: 'scheduleLocation', label: 'Assign Visit Locations' },
        { key: 'scheduleSync', label: 'Enable Calendar Sync' },
        { key: 'visitTypes', label: 'Define Visit Types' }
    ],
    Billing: [
        { key: 'clientBilling', label: 'Manage Client Billing' },
        { key: 'walletAccess', label: 'Access Client Wallet' },
        { key: 'transactionsView', label: 'View Transaction History' }
    ],
    Caregivers: [
        { key: 'caregiverCalendar', label: 'View Personal Calendar' },
        { key: 'certificationsManage', label: 'Manage Certifications' },
        { key: 'availabilitySet', label: 'Set Work Availability' },
        { key: 'payDetailsView', label: 'View Pay Details' },
        { key: 'caregiverDocuments', label: 'View Required Documents' },
        { key: 'caregiverForms', label: 'Submit Assigned Forms' },
        { key: 'caregiverReports', label: 'Access Caregiver Reports' }
    ],
    ClientsFamilies: [
        { key: 'medicationsView', label: 'View Medications' },
        { key: 'healthHistory', label: 'Access Health History' },
        { key: 'clientCalendar', label: 'View Care Calendar' },
        { key: 'carePlan', label: 'Access Care Plan' },
        { key: 'billingInfo', label: 'Review Billing Info' },
        { key: 'adls', label: 'Review ADLs' },
        { key: 'attributesFormView', label: 'View Attributes Form' },
        { key: 'customFields', label: 'View Custom Fields' },
        { key: 'noteList', label: 'Access Note List' }
    ]
};


const LOCAL_STORAGE_KEY = 'userRolesPermissions';

export const RolesModal = ({ showModal, setShowModal, users }) => {
    const [userRoles, setUserRoles] = useState([]);

    useEffect(() => {
        if (!users || users.length === 0) {
            setUserRoles([]);
            return;
        }
    
        const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
        let parsedStored = stored ? JSON.parse(stored) : [];

        const updatedUserRoles = users.map((user) => {
            const existing = parsedStored.find((u) => u.id === user.id);
            if (existing) return existing;
    
            const newUser = {
                id: user.id,
                name: `${user.firstName} ${user.lastName}`,
                role: user.role,
                permissions: Object.fromEntries(
                    (permissionSchema[user.role] || []).map((perm) => [perm.key, true])
                )
            };
            parsedStored.push(newUser);
            return newUser;
        });
        
        setUserRoles(updatedUserRoles);
        const allUsersRoles = [...parsedStored, ...userRoles]
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(allUsersRoles));
    }, [users]);

    const togglePermission = (userId, key) => {
        const updated = userRoles.map((user) =>
        user.id === userId
            ? {
                ...user,
                permissions: {
                ...user.permissions,
                [key]: !user.permissions[key]
                }
            }
            : user
        );
        setUserRoles(updated);
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    };

    return (
        <RetroModal
            open={showModal}
            onClose={() => setShowModal(false)}
            title="User Roles">
            <div className="p-4 grid gap-4">
                {userRoles.length === 0 ? (
                    <div className="flex flex-col items-center justify-center text-blackmt-10 text-center">
                        <InfoIcon fontSize="large" className="text-gray-400 mb-2" />
                        <p className="text-sm">Please Select a user to continue.</p>
                    </div>
                ) : (
                    userRoles.map((user) => (
                    <div
                        key={user.id}
                        className="border p-4  hover:shadow-md transition-shadow space-y-3 text-sm text-black">
                        <div className="flex items-center gap-2 font-semibold text-[#272727]">
                            <PersonIcon className="text-blue-600" />
                            {user.name}
                            <span className="text-xs text-blackml-2">({user.role})</span>
                        </div>

                        {Object.keys(permissionSchema).map((category) => (
                            <div key={category}>
                                <div className="mt-2 mb-2 font-semibold text-blue-700 text-xs flex items-center gap-1">
                                    <ShieldIcon fontSize="small" className="text-blue-500" />
                                    {category}
                                </div>
                                {permissionSchema[category].map((permission) => (
                                <div
                                    key={permission.key}
                                    className="flex items-center justify-between border-b border-gray-200 py-1">
                                    <span>{permission.label}</span>
                                    <Switch
                                    checked={!!user.permissions[permission.key]}
                                    onChange={() => togglePermission(user.id, permission.key)}
                                    size="small"/>
                                </div>
                                ))}
                            </div>
                        ))}
                    </div>
                    ))
                )}
            </div>
        </RetroModal>
    );
};

export const NewUserModal = ({ showModal, setShowModal }) => {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        role: "",
        department: "",
        location: "",
        status: "Active",
        accessLevel: "Clinical"
    });

    const roles = ["Nurse", "Doctor", "Admin"];
    const departments = ["Nursing", "Radiology", "Administration"];
    const locations = ["Chicago North", "Chicago South", "New York"];

    const handleChange = (key, value) => {
        setFormData((prev) => ({ ...prev, [key]: value }));
    };

    const handleCreate = () => {
        const newUser = {
            ...formData,
            id: Date.now(),
            userId: `usr${Date.now()}`,
            lastLogin: null
        };

        console.log("New User Created:", newUser);

        setFormData({
            firstName: "",
            lastName: "",
            role: "",
            department: "",
            location: "",
            status: "Active",
            accessLevel: "Clinical"
        });

        setShowModal(false);
    };

    const isFormValid = formData.firstName && formData.lastName && formData.role && formData.department && formData.location;

    return (
        <RetroModal
            open={showModal}
            onSave={handleCreate}
            onClose={() => setShowModal(false)}
            title="New User">
                <div className="p-4 grid gap-4 text-sm text-black">
                    {/* First Name */}
                    <div>
                        <label className="block mb-1 font-semibold">First Name</label>
                        <input
                            type="text"
                            value={formData.firstName}
                            onChange={(e) => handleChange("firstName", e.target.value)}
                            className="retro-input w-full"/>
                    </div>

                    {/* Last Name */}
                    <div>
                        <label className="block mb-1 font-semibold">Last Name</label>
                        <input
                            type="text"
                            value={formData.lastName}
                            onChange={(e) => handleChange("lastName", e.target.value)}
                            className="retro-input w-full"/>
                    </div>

                    {/* Role */}
                    <div>
                        <label className="block mb-1 font-semibold">Role</label>
                        <select
                            value={formData.role}
                            onChange={(e) => handleChange("role", e.target.value)}
                            className="retro-input w-full">
                            <option value="">Select Role</option>
                            {roles.map((role) => (
                                <option key={role} value={role}>
                                    {role}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Department */}
                    <div>
                        <label className="block mb-1 font-semibold">Department</label>
                        <select
                            value={formData.department}
                            onChange={(e) => handleChange("department", e.target.value)}
                            className="retro-input w-full ">
                            <option value="">Select Department</option>
                            {departments.map((dept) => (
                                <option key={dept} value={dept}>
                                    {dept}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Location */}
                    <div>
                        <label className="block mb-1 font-semibold">Location</label>
                        <select
                            value={formData.location}
                            onChange={(e) => handleChange("location", e.target.value)}
                            className="retro-input w-full ">
                            <option value="">Select Location</option>
                            {locations.map((loc) => (
                                <option key={loc} value={loc}>
                                    {loc}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
        </RetroModal>
    );
};

export const EditUserModal = ({ showModal, setShowModal, users }) => {
    const [formDataList, setFormDataList] = useState([]);

    const roles = ["Nurse", "Doctor", "Admin"];
    const departments = ["Nursing", "Radiology", "Administration"];
    const locations = ["Chicago North", "Chicago South", "New York"];

    useEffect(() => {
        if (Array.isArray(users) && users.length > 0) {
            const mapped = users.map((user) => ({
                id: user.id,
                firstName: user.firstName || "",
                lastName: user.lastName || "",
                role: user.role || "",
                department: user.department || "",
                location: user.location || "",
                status: user.status || "Active",
                accessLevel: user.accessLevel || "Clinical",
                userId: user.userId || "",
            }));
            setFormDataList(mapped);
        } else {
            setFormDataList([]);
        }
    }, [users]);

    const handleChange = (index, key, value) => {
        setFormDataList((prev) =>
            prev.map((item, i) =>
                i === index ? { ...item, [key]: value } : item
            )
        );
    };

    const handleUpdate = () => {
        console.log("Updated Users:", formDataList);
        setShowModal(false);
    };

    const allValid = formDataList.length > 0 && formDataList.every(
        (user) =>
            user.firstName && user.lastName && user.role && user.department && user.location
    );

    return (
        <RetroModal
            open={showModal}
            onSave={handleUpdate}
            onClose={() => setShowModal(false)}
            title={`Edit User ${formDataList.length > 1 ? "s" : ""}`}>
                <div className="grid gap-6 text-sm text-black">
                    {formDataList.length === 0 ? (
                        <div className="flex flex-col items-center justify-center text-blackmt-10 text-center">
                            <InfoIcon fontSize="large" className="text-black mb-2" />
                            <p className="text-sm">Please pass at least one user.</p>
                        </div>
                    ) : (
                        <>
                            {formDataList.map((formData, index) => (
                                <div key={formData.id} className="border p-2 space-y-3">
                                    <div className="text-xs font-bold text-black">
                                        User ID: {formData.userId}
                                    </div>

                                    <div>
                                        <label className="block mb-1 font-semibold">First Name</label>
                                        <input
                                            type="text"
                                            value={formData.firstName}
                                            onChange={(e) => handleChange(index, "firstName", e.target.value)}
                                            className="retro-input w-full"/>
                                    </div>

                                    <div>
                                        <label className="block mb-1 font-semibold">Last Name</label>
                                        <input
                                            type="text"
                                            value={formData.lastName}
                                            onChange={(e) => handleChange(index, "lastName", e.target.value)}
                                            className="retro-input w-full"/>
                                    </div>

                                    <div>
                                        <label className="block mb-1 font-semibold">Role</label>
                                        <select
                                            value={formData.role}
                                            onChange={(e) => handleChange(index, "role", e.target.value)}
                                            className="retro-input w-full">
                                            <option value="">Select Role</option>
                                            {roles.map((role) => (
                                                <option key={role} value={role}>
                                                    {role}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block mb-1 font-semibold">Department</label>
                                        <select
                                            value={formData.department}
                                            onChange={(e) => handleChange(index, "department", e.target.value)}
                                            className="retro-input w-full">
                                            <option value="">Select Department</option>
                                            {departments.map((dept) => (
                                                <option key={dept} value={dept}>
                                                    {dept}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block mb-1 font-semibold">Location</label>
                                        <select
                                            value={formData.location}
                                            onChange={(e) => handleChange(index, "location", e.target.value)}
                                            className="retro-input w-full">
                                            <option value="">Select Location</option>
                                            {locations.map((loc) => (
                                                <option key={loc} value={loc}>
                                                    {loc}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            ))}
                        </>
                    )}
                </div>
        </RetroModal>
    );
};

export const NewPayerModal = ({ showModal, setShowModal }) => {
    const [payers, setPayers] = useState([
        {
            name: "",
            payerId: "",
            type: "",
            contact: "",
            phone: "",
            email: "",
            status: "Active"
        }
    ]);

    const payerTypes = ["Commercial", "Medicare", "Medicaid", "Other"];
    const statuses = ["Active", "Inactive"];

    const handleChange = (index, key, value) => {
        setPayers((prev) =>
            prev.map((payer, i) => (i === index ? { ...payer, [key]: value } : payer))
        );
    };

    const addNewPayer = () => {
        setPayers((prev) => [
            ...prev,
            {
                name: "",
                payerId: "",
                type: "",
                contact: "",
                phone: "",
                email: "",
                status: "Active"
            }
        ]);
    };

    const removePayer = (index) => {
        setPayers((prev) => prev.filter((_, i) => i !== index));
    };

    const handleCreate = () => {
        const withIds = payers.map((payer) => ({
            ...payer,
            id: Date.now() + Math.floor(Math.random() * 1000)
        }));

        console.log("Created Payers:", withIds);
        setShowModal(false);
        setPayers([
            {
                name: "",
                payerId: "",
                type: "",
                contact: "",
                phone: "",
                email: "",
                status: "Active"
            }
        ]);
    };

    const allValid = payers.every(
        (p) => p.name && p.payerId && p.type && p.contact && p.phone && p.email
    );

    return (
        <RetroModal
            open={showModal}
            onSave={addNewPayer}
            onClose={() => setShowModal(false)}
            title="New Payer">
                <div className="grid gap-6 text-sm text-black">
                    {payers.map((payer, index) => (
                        <div
                            key={index}
                            className="border p-2  space-y-3 relative">
                            {payers.length > 1 && (
                                <button
                                    onClick={() => removePayer(index)}
                                    className="absolute top-2 right-2 text-xs text-red-500">
                                    Remove
                                </button>
                            )}

                            <div>
                                <label className="block mb-1 font-semibold">Payer Name</label>
                                <input
                                    type="text"
                                    value={payer.name}
                                    onChange={(e) => handleChange(index, "name", e.target.value)}
                                    className="retro-input w-full"/>
                            </div>

                            <div>
                                <label className="block mb-1 font-semibold">Payer ID</label>
                                <input
                                    type="text"
                                    value={payer.payerId}
                                    onChange={(e) => handleChange(index, "payerId", e.target.value)}
                                    className="retro-input w-full"/>
                            </div>

                            <div>
                                <label className="block mb-1 font-semibold">Type</label>
                                <select
                                    value={payer.type}
                                    onChange={(e) => handleChange(index, "type", e.target.value)}
                                    className="retro-input w-full">
                                    <option value="">Select Type</option>
                                    {payerTypes.map((type) => (
                                        <option key={type} value={type}>
                                            {type}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block mb-1 font-semibold">Contact Name</label>
                                <input
                                    type="text"
                                    value={payer.contact}
                                    onChange={(e) => handleChange(index, "contact", e.target.value)}
                                    className="retro-input w-full"
                                />
                            </div>

                            <div>
                                <label className="block mb-1 font-semibold">Phone</label>
                                <input
                                    type="tel"
                                    value={payer.phone}
                                    onChange={(e) => handleChange(index, "phone", e.target.value)}
                                    className="retro-input w-full"/>
                            </div>

                            <div>
                                <label className="block mb-1 font-semibold">Email</label>
                                <input
                                    type="email"
                                    value={payer.email}
                                    onChange={(e) => handleChange(index, "email", e.target.value)}
                                    className="retro-input w-full"/>
                            </div>

                            <div>
                                <label className="block mb-1 font-semibold">Status</label>
                                <select
                                    value={payer.status}
                                    onChange={(e) => handleChange(index, "status", e.target.value)}
                                    className="retro-input w-full">
                                    {statuses.map((status) => (
                                        <option key={status} value={status}>
                                            {status}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    ))}
                </div>
        </RetroModal>
    );
};

export const EditPayerModal = ({ showModal, setShowModal, payers }) => {
    const [editedPayers, setEditedPayers] = useState([]);

    const payerTypes = ["Commercial", "Medicare", "Medicaid", "Other"];
    const statuses = ["Active", "Inactive"];

    useEffect(() => {
        if (!Array.isArray(payers) || payers.length === 0) {
            setEditedPayers([]);
            return;
        }

        setEditedPayers(payers.map((p) => ({ ...p })));
    }, [payers]);

    const handleChange = (index, key, value) => {
        setEditedPayers((prev) =>
            prev.map((payer, i) => (i === index ? { ...payer, [key]: value } : payer))
        );
    };

    const handleSave = () => {
        console.log("Updated Payers:", editedPayers);
        setShowModal(false);
    };

    return (
        <RetroModal
            open={showModal}
            onSave={handleSave}
            onClose={() => setShowModal(false)}
            title="Edit Payer">

                <div className=" grid gap-6 text-sm text-black">
                    {editedPayers.length === 0 ? (
                        <div className="flex flex-col items-center justify-center text-blackmt-10 text-center">
                            <InfoIcon fontSize="large" className="text-gray-400 mb-2" />
                            <p className="text-sm">Please Select a payer to continue.</p>
                        </div>
                    ) : (
                        editedPayers.map((payer, index) => (
                            <div
                                key={payer.id}
                                className="border p-2  space-y-3">
                                <h3 className="text-sm font-bold text-blue-700">
                                    {payer.name}
                                </h3>

                                <div>
                                    <label className="block mb-1 font-semibold">Payer Name</label>
                                    <input
                                        type="text"
                                        value={payer.name}
                                        onChange={(e) => handleChange(index, "name", e.target.value)}
                                        className="retro-input w-full"/>
                                </div>

                                <div>
                                    <label className="block mb-1 font-semibold">Payer ID</label>
                                    <input
                                        type="text"
                                        value={payer.payerId}
                                        onChange={(e) => handleChange(index, "payerId", e.target.value)}
                                        className="retro-input w-full"/>
                                </div>

                                <div>
                                    <label className="block mb-1 font-semibold">Type</label>
                                    <select
                                        value={payer.type}
                                        onChange={(e) => handleChange(index, "type", e.target.value)}
                                        className="retro-input w-full">
                                        {payerTypes.map((type) => (
                                            <option key={type} value={type}>
                                                {type}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block mb-1 font-semibold">Contact Name</label>
                                    <input
                                        type="text"
                                        value={payer.contact}
                                        onChange={(e) => handleChange(index, "contact", e.target.value)}
                                        className="retro-input w-full"/>
                                </div>

                                <div>
                                    <label className="block mb-1 font-semibold">Phone</label>
                                    <input
                                        type="tel"
                                        value={payer.phone}
                                        onChange={(e) => handleChange(index, "phone", e.target.value)}
                                        className="retro-input w-full"/>
                                </div>

                                <div>
                                    <label className="block mb-1 font-semibold">Email</label>
                                    <input
                                        type="email"
                                        value={payer.email}
                                        onChange={(e) => handleChange(index, "email", e.target.value)}
                                        className="retro-input w-full"/>
                                </div>

                                <div>
                                    <label className="block mb-1 font-semibold">Status</label>
                                    <select
                                        value={payer.status}
                                        onChange={(e) => handleChange(index, "status", e.target.value)}
                                        className="retro-input w-full">
                                        {statuses.map((status) => (
                                            <option key={status} value={status}>
                                                {status}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        ))
                    )}
                </div>
        </RetroModal>
    );
};

export const CreateCosignerModal = ({ showModal, setShowModal }) => {
    const [formData, setFormData] = useState({
        name: "",
        employeeId: "",
        designation: "",
        department: "",
        status: "Active"
    });

    const handleChange = (key, value) => {
        setFormData((prev) => ({ ...prev, [key]: value }));
    };

    const handleCreate = () => {
        const newCosigner = {
            ...formData,
            id: Date.now()
        };

        console.log("New Cosigner Created:", newCosigner);

        setFormData({
            name: "",
            employeeId: "",
            designation: "",
            department: "",
            status: "Active"
        });

        setShowModal(false);
    };

    const isFormValid = formData.name && formData.employeeId && formData.designation && formData.department;

    return (
        <RetroModal
            open={showModal}
            onSave={handleCreate}
            onClose={() => setShowModal(false)}
            title="Create Cosigner">

                <div className="rid gap-4 text-sm text-black">
                    {["name", "employeeId", "designation", "department"].map((field) => (
                        <div key={field}>
                            <label className="block mb-1 font-semibold capitalize">{field}</label>
                            <input
                                type="text"
                                value={formData[field]}
                                onChange={(e) => handleChange(field, e.target.value)}
                                className="retro-input w-full"/>
                        </div>
                    ))}

                    {/* Status */}
                    <div>
                        <label className="block mb-1 font-semibold">Status</label>
                        <select
                            value={formData.status}
                            onChange={(e) => handleChange("status", e.target.value)}
                            className="retro-input w-full">
                            <option>Active</option>
                            <option>Inactive</option>
                        </select>
                    </div>
                </div>
        </RetroModal>
    );
};

export const EditCosignerModal = ({ showModal, setShowModal, cosigners }) => {
    const [edited, setEdited] = useState([]);

    useEffect(() => {
        if (!Array.isArray(cosigners) || cosigners.length === 0) {
            setEdited([]);
            return;
        }

        setEdited(cosigners.map((c) => ({ ...c })));
    }, [cosigners]);

    const handleChange = (index, key, value) => {
        setEdited((prev) =>
            prev.map((cosigner, i) => (i === index ? { ...cosigner, [key]: value } : cosigner))
        );
    };

    const handleSave = () => {
        console.log("Updated Cosigners:", edited);
        setShowModal(false);
    };

    return (
        <RetroModal
            open={showModal}
            onSave={handleSave}
            onClose={() => setShowModal(false)}
            title="Edit Cosigner">

                <div className=" grid gap-6 text-sm text-black">
                    {edited.length === 0 ? (
                        <div className="flex flex-col items-center justify-center text-blackmt-10 text-center">
                            <InfoIcon fontSize="large" className="text-gray-400 mb-2" />
                            <p className="text-sm">Please Select a user to continue.</p>
                        </div>
                    ) : (
                        edited.map((cosigner, index) => (
                            <div
                                key={cosigner.id}
                                className="border p-2  space-y-3">
                                <h3 className="text-sm font-bold text-blue-700">
                                    {cosigner.name}
                                </h3>

                                {["name", "employeeId", "designation", "department"].map((field) => (
                                    <div key={field}>
                                        <label className="block mb-1 font-semibold capitalize">{field}</label>
                                        <input
                                            type="text"
                                            value={cosigner[field]}
                                            onChange={(e) => handleChange(index, field, e.target.value)}
                                            className="retro-input w-full"/>
                                    </div>
                                ))}

                                {/* Status */}
                                <div>
                                    <label className="block mb-1 font-semibold">Status</label>
                                    <select
                                        value={cosigner.status}
                                        onChange={(e) => handleChange(index, "status", e.target.value)}
                                        className="retro-input w-full">
                                        <option>Active</option>
                                        <option>Inactive</option>
                                    </select>
                                </div>
                            </div>
                        ))
                    )}
                </div>
        </RetroModal>
    );
};

export const CreateCaseManagerModal = ({ showModal, setShowModal }) => {
    const [formData, setFormData] = useState({
        name: "",
        caseId: "",
        assignedFacility: "",
        email: "",
        phone: "",
        status: "Active"
    });

    const handleChange = (key, value) => {
        setFormData((prev) => ({ ...prev, [key]: value }));
    };

    const handleCreate = () => {
        const newManager = {
            ...formData,
            id: Date.now()
        };

        console.log("New Case Manager Created:", newManager);

        setFormData({
            name: "",
            caseId: "",
            assignedFacility: "",
            email: "",
            phone: "",
            status: "Active"
        });

        setShowModal(false);
    };

    const isValid =
        formData.name && formData.caseId && formData.assignedFacility && formData.email && formData.phone;

    return (
        <RetroModal
            open={showModal}
            onSave={handleCreate}
            onClose={() => setShowModal(false)}
            title="Case Manager">

                <div className="p-4 grid gap-4 text-sm text-black">
                    {["name", "caseId", "assignedFacility", "email", "phone"].map((field) => (
                        <div key={field}>
                            <label className="block mb-1 font-semibold capitalize">{field}</label>
                            <input
                                type="text"
                                value={formData[field]}
                                onChange={(e) => handleChange(field, e.target.value)}
                                className="retro-input w-full"
                            />
                        </div>
                    ))}

                    <div>
                        <label className="block mb-1 font-semibold">Status</label>
                        <select
                            value={formData.status}
                            onChange={(e) => handleChange("status", e.target.value)}
                            className="retro-input w-full">
                            <option>Active</option>
                            <option>Inactive</option>
                        </select>
                    </div>

                </div>
        </RetroModal>
    );
};

export const EditCaseManagerModal = ({ showModal, setShowModal, caseManagers }) => {
    const [edited, setEdited] = useState([]);

    useEffect(() => {
        if (!Array.isArray(caseManagers) || caseManagers.length === 0) {
            setEdited([]);
            return;
        }

        setEdited(caseManagers.map((cm) => ({ ...cm })));
    }, [caseManagers]);

    const handleChange = (index, key, value) => {
        setEdited((prev) =>
            prev.map((cm, i) => (i === index ? { ...cm, [key]: value } : cm))
        );
    };

    const handleSave = () => {
        console.log("Updated Case Managers:", edited);
        setShowModal(false);
    };

    return (
        <RetroModal
            open={showModal}
            onSave={handleSave}
            onClose={() => setShowModal(false)}
            title="Edit Case Manager">

                <div className=" grid gap-6 text-sm text-black">
                    {edited.length === 0 ? (
                        <div className="flex flex-col items-center justify-center text-blackmt-10 text-center">
                            <InfoIcon fontSize="large" className="text-gray-400 mb-2" />
                            <p className="text-sm">Please Select a user to continue.</p>
                        </div>
                    ) : (
                        edited.map((cm, index) => (
                            <div
                                key={cm.id}
                                className="border p-2  space-y-3">
                                <h3 className="text-sm font-bold text-blue-700">
                                    {cm.name}
                                </h3>

                                {["name", "caseId", "assignedFacility", "email", "phone"].map((field) => (
                                    <div key={field}>
                                        <label className="block mb-1 font-semibold capitalize">{field}</label>
                                        <input
                                            type="text"
                                            value={cm[field]}
                                            onChange={(e) => handleChange(index, field, e.target.value)}
                                            className="retro-input w-full"/>
                                    </div>
                                ))}

                                <div>
                                    <label className="block mb-1 font-semibold">Status</label>
                                    <select
                                        value={cm.status}
                                        onChange={(e) => handleChange(index, "status", e.target.value)}
                                        className="retro-input w-full">
                                        <option>Active</option>
                                        <option>Inactive</option>
                                    </select>
                                </div>
                            </div>
                        ))
                    )}
                </div>
        </RetroModal>
    );
};

export const CreatePhysicianModal = ({ showModal, setShowModal }) => {
    const [formData, setFormData] = useState({
        prescriberName: "",
        name: "",
        npi: "",
        dea: "",
        phone: "",
        address: ""
    });

    const [addressSuggestions, setAddressSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [addressSelected, setAddressSelected] = useState(false);
    const [addressError, setAddressError] = useState(false);
    const [userCountry, setUserCountry] = useState(null);

    const suggestionBoxRef = useRef(null);

    // detect user country when modal opens
    useEffect(() => {
        if (showModal) {
            detectUserCountry().then((country) => {
                setUserCountry(country || "US"); // fallback to US if detection fails
            });
        }
    }, [showModal]);

    // handle clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (suggestionBoxRef.current && !suggestionBoxRef.current.contains(e.target)) {
                setShowSuggestions(false);
                if (!addressSelected && formData.address) {
                    setAddressError(true);
                }
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [formData.address, addressSelected]);

    const handleChange = async (key, value) => {
        setFormData((prev) => ({ ...prev, [key]: value }));

        if (key === "address") {
            setAddressSelected(false);
            setAddressError(false);

            if (value.length >= 3 && userCountry) {
                const suggestions = await suggestAddress(value, userCountry);
                setAddressSuggestions(suggestions);
                setShowSuggestions(true);
            } else {
                setAddressSuggestions([]);
                setShowSuggestions(false);
            }
        }
    };

    const handleSelectAddress = (suggestion) => {
        setFormData((prev) => ({ ...prev, address: suggestion.place_name }));
        setAddressSelected(true);
        setAddressError(false);
        setShowSuggestions(false);
    };

    const handleCreate = () => {
        if (!addressSelected && formData.address) {
            setAddressError(true);
            return;
        }

        const newPhysician = {
            ...formData,
            id: Date.now()
        };

        console.log("New Prescriber Created:", newPhysician);

        setFormData({
            prescriberName: "",
            name: "",
            npi: "",
            dea: "",
            phone: "",
            address: ""
        });

        setShowModal(false);
    };

    const isValid =
        formData.prescriberName &&
        formData.name &&
        formData.npi &&
        formData.dea &&
        formData.phone &&
        formData.address &&
        addressSelected;

    return (
        <RetroModal
            open={showModal}
            onSave={handleCreate}
            onClose={() => setShowModal(false)}
            title="New Prescriber">

            <div className="p-4 grid gap-4 text-sm text-black">
                {["prescriberName", "name", "npi", "dea", "phone"].map((field) => (
                    <div key={field}>
                        <label className="block mb-1 font-semibold capitalize">{field}</label>
                        <input
                            type="text"
                            value={formData[field]}
                            onChange={(e) => handleChange(field, e.target.value)}
                            className="retro-input w-full"
                        />
                    </div>
                ))}

                {/* Address with suggestions */}
                <div ref={suggestionBoxRef} className="relative">
                    <label className="block mb-1 font-semibold">Address</label>
                    <input
                        type="text"
                        value={formData.address}
                        onChange={(e) => handleChange("address", e.target.value)}
                        className={`retro-input w-full ${addressError ? "border-red-500" : ""}`}
                    />
                    {showSuggestions && addressSuggestions.length > 0 && (
                        <ul className="absolute bg-white border rounded shadow-md mt-1 max-h-40 overflow-y-auto w-full z-50">
                            {addressSuggestions.map((sug) => (
                                <li
                                    key={sug.id}
                                    onClick={() => handleSelectAddress(sug)}
                                    className="p-2 hover:bg-gray-100 cursor-pointer"
                                >
                                    {sug.place_name}
                                </li>
                            ))}
                        </ul>
                    )}
                    {addressError && (
                        <p className="text-red-600 text-xs mt-1">Please select an address from the list.</p>
                    )}
                </div>
            </div>
        </RetroModal>
    );
};
export const EditPhysicianModal = ({ showModal, setShowModal, physicians }) => {
    const [edited, setEdited] = useState([]);

    useEffect(() => {
        if (!Array.isArray(physicians) || physicians.length === 0) {
            setEdited([]);
            return;
        }

        setEdited(physicians.map((p) => ({ ...p })));
    }, [physicians]);

    const handleChange = (index, key, value) => {
        setEdited((prev) =>
            prev.map((p, i) => (i === index ? { ...p, [key]: value } : p))
        );
    };

    const handleSave = () => {
        console.log("Updated Physicians:", edited);
        setShowModal(false);
    };

    return (
        <RetroModal
            open={showModal}
            onSave={handleSave}
            onClose={() => setShowModal(false)}
            title="Edit Physician">

                <div className=" grid gap-6 text-sm text-black">
                    {edited.length === 0 ? (
                        <div className="flex flex-col items-center justify-center text-blackmt-10 text-center">
                            <InfoIcon fontSize="large" className="text-gray-400 mb-2" />
                            <p className="text-sm">Please Select a user to continue.</p>
                        </div>
                    ) : (
                        edited.map((physician, index) => (
                            <div
                                key={physician.id}
                                className="border p-2  space-y-3">
                                <h3 className="text-sm font-bold text-blue-700">
                                    {physician.name}
                                </h3>

                                {["name", "physicianId", "specialty", "facility", "email", "phone"].map((field) => (
                                    <div key={field}>
                                        <label className="block mb-1 font-semibold capitalize">{field}</label>
                                        <input
                                            type="text"
                                            value={physician[field]}
                                            onChange={(e) => handleChange(index, field, e.target.value)}
                                            className="retro-input w-full"/>
                                    </div>
                                ))}

                                <div>
                                    <label className="block mb-1 font-semibold">Status</label>
                                    <select
                                        value={physician.status}
                                        onChange={(e) => handleChange(index, "status", e.target.value)}
                                        className="retro-input w-full">
                                        <option>Active</option>
                                        <option>Inactive</option>
                                    </select>
                                </div>
                            </div>
                        ))
                    )}
                </div>
        </RetroModal>
    );
};

export const CreatePharmacyModal = ({ showModal, setShowModal }) => {
    const [formData, setFormData] = useState({
        name: "",
        ncpdp: "",
        phone: "",
        address: ""
    });

    const [addressSuggestions, setAddressSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [addressSelected, setAddressSelected] = useState(false);
    const [addressError, setAddressError] = useState(false);
    const [userCountry, setUserCountry] = useState(null);

    const suggestionBoxRef = useRef(null);

    // detect user country when modal opens
    useEffect(() => {
        if (showModal) {
            detectUserCountry().then((country) => {
                setUserCountry(country || "US");
            });
        }
    }, [showModal]);

    // handle clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (suggestionBoxRef.current && !suggestionBoxRef.current.contains(e.target)) {
                setShowSuggestions(false);
                if (!addressSelected && formData.address) {
                    setAddressError(true);
                }
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [formData.address, addressSelected]);

    const handleChange = async (key, value) => {
        setFormData((prev) => ({ ...prev, [key]: value }));

        if (key === "address") {
            setAddressSelected(false);
            setAddressError(false);

            if (value.length >= 3 && userCountry) {
                const suggestions = await suggestAddress(value, userCountry);
                setAddressSuggestions(suggestions);
                setShowSuggestions(true);
            } else {
                setAddressSuggestions([]);
                setShowSuggestions(false);
            }
        }
    };

    const handleSelectAddress = (suggestion) => {
        setFormData((prev) => ({ ...prev, address: suggestion.place_name }));
        setAddressSelected(true);
        setAddressError(false);
        setShowSuggestions(false);
    };

    const handleCreate = () => {
        if (!addressSelected && formData.address) {
            setAddressError(true);
            return;
        }

        const newPharmacy = {
            ...formData,
            id: Date.now()
        };

        console.log("New Pharmacy Created:", newPharmacy);

        setFormData({
            name: "",
            ncpdp: "",
            phone: "",
            address: ""
        });

        setShowModal(false);
    };

    const isValid =
        formData.name &&
        formData.ncpdp &&
        formData.phone &&
        formData.address &&
        addressSelected;

    return (
        <RetroModal
            open={showModal}
            onSave={handleCreate}
            onClose={() => setShowModal(false)}
            title="New Pharmacy">

            <div className="p-4 grid gap-4 text-sm text-black">
                {["name", "ncpdp", "phone"].map((field) => (
                    <div key={field}>
                        <label className="block mb-1 font-semibold capitalize">{field}</label>
                        <input
                            type="text"
                            value={formData[field]}
                            onChange={(e) => handleChange(field, e.target.value)}
                            className="retro-input w-full"
                        />
                    </div>
                ))}

                {/* Address with suggestions */}
                <div ref={suggestionBoxRef} className="relative">
                    <label className="block mb-1 font-semibold">Address</label>
                    <input
                        type="text"
                        value={formData.address}
                        onChange={(e) => handleChange("address", e.target.value)}
                        className={`retro-input w-full ${addressError ? "border-red-500" : ""}`}
                    />
                    {showSuggestions && addressSuggestions.length > 0 && (
                        <ul className="absolute bg-white border rounded shadow-md mt-1 max-h-40 overflow-y-auto w-full z-50">
                            {addressSuggestions.map((sug) => (
                                <li
                                    key={sug.id}
                                    onClick={() => handleSelectAddress(sug)}
                                    className="p-2 hover:bg-gray-100 cursor-pointer"
                                >
                                    {sug.place_name}
                                </li>
                            ))}
                        </ul>
                    )}
                    {addressError && (
                        <p className="text-red-600 text-xs mt-1">Please select an address from the list.</p>
                    )}
                </div>
            </div>
        </RetroModal>
    );
};

export const CreateReferralSourceModal = ({ showModal, setShowModal }) => {
    const [formData, setFormData] = useState({
        name: "",
        referralId: "",
        type: "",
        organization: "",
        contact: "",
        status: "Active",
    });

    const handleChange = (key, value) => {
        setFormData((prev) => ({ ...prev, [key]: value }));
    };

    const handleCreate = () => {
        const newReferral = {
            ...formData,
            id: Date.now(),
        };
    
        console.log("New Referral Source Created:", newReferral);
    
        setFormData({
            name: "",
            referralId: "",
            type: "",
            organization: "",
            contact: "",
            status: "Active",
        });
    
        setShowModal(false);
    };

    const isValid =
        formData.name &&
        formData.referralId &&
        formData.type &&
        formData.organization &&
        formData.contact;
    
    return (
        <RetroModal
            open={showModal}
            onSave={handleCreate}
            onClose={() => setShowModal(false)}
            title="Referall Code">
    
            <div className="p-4 grid gap-4 text-sm text-black">
                {["name", "referralId", "type", "organization", "contact"].map(
                (field) => (
                    <div key={field}>
                    <label className="block mb-1 font-semibold capitalize">
                        {field}
                    </label>
                    <input
                        type="text"
                        value={formData[field]}
                        onChange={(e) => handleChange(field, e.target.value)}
                        className="retro-input w-full"
                    />
                    </div>
                )
                )}
    
                <div>
                <label className="block mb-1 font-semibold">Status</label>
                <select
                    value={formData.status}
                    onChange={(e) => handleChange("status", e.target.value)}
                    className="retro-input w-full"
                >
                    <option>Active</option>
                    <option>Inactive</option>
                </select>
                </div>
    
            </div>
        </RetroModal>
    );
};

export const EditReferralSourceModal = ({ showModal, setShowModal, referrals }) => {
    const [edited, setEdited] = useState([]);

    useEffect(() => {
        if (!Array.isArray(referrals) || referrals.length === 0) {
            setEdited([]);
            return;
        }
        setEdited(referrals.map((r) => ({ ...r })));
    }, [referrals]);

    const handleChange = (index, key, value) => {
        setEdited((prev) =>
            prev.map((r, i) => (i === index ? { ...r, [key]: value } : r))
        );
    };

    const handleSave = () => {
        console.log("Updated Referral Sources:", edited);
        setShowModal(false);
    };

    return (
        <RetroModal
            open={showModal}
            onSave={handleSave}
            onClose={() => setShowModal(false)}
            title="Edit Referall Code">
        
                <div className=" grid gap-6 text-sm text-black">
                    {edited.length === 0 ? (
                        <div className="flex flex-col items-center justify-center text-blackmt-10 text-center">
                            <InfoIcon fontSize="large" className="text-gray-400 mb-2" />
                            <p className="text-sm">Please Select a user to continue.</p>
                        </div>
                    ) : (
                    edited.map((ref, index) => (
                        <div
                        key={ref.id}
                        className="border p-2  space-y-3">
                        <h3 className="text-sm font-bold text-blue-700">
                            {ref.name}
                        </h3>
        
                        {["name", "referralId", "type", "organization", "contact"].map((field) => (
                            <div key={field}>
                            <label className="block mb-1 font-semibold capitalize">{field}</label>
                            <input
                                type="text"
                                value={ref[field]}
                                onChange={(e) => handleChange(index, field, e.target.value)}
                                className="retro-input w-full"/>
                            </div>
                        ))}
        
                        <div>
                            <label className="block mb-1 font-semibold">Status</label>
                            <select
                            value={ref.status}
                            onChange={(e) => handleChange(index, "status", e.target.value)}
                            className="retro-input w-full"
                            >
                            <option>Active</option>
                            <option>Inactive</option>
                            </select>
                        </div>
                        </div>
                    ))
                    )}
                </div>
        </RetroModal>
    );
};