import { useState, useEffect,useRef } from 'react';
import ClearIcon from '@mui/icons-material/Clear';
import InfoIcon from '@mui/icons-material/Info';
import Switch from '@mui/material/Switch';
import PersonIcon from '@mui/icons-material/Person';
import ShieldIcon from '@mui/icons-material/Shield';
import { ToastModal } from '../../components/ToastModal';
import { RetroModal } from '../../components/RetroModal';
import { suggestAddress, detectUserCountry } from "../../utils/mapBox";

import { useUserRoles } from '../../api/FetchContextApi'; 


export const roles = [
    "Nurse",
    "Therapist",
    "Physician",
    "Admin",
    "Case Manager",
    "IT Support",
    "Billing Specialist",
];

const LOCAL_STORAGE_KEY = 'userRolesPermissions';

// For this example, I'll add currentUserId to the props.
export const RolesModal = ({ showModal, setShowModal, users, currentUserId }) => {
    const [userRoles, setUserRoles] = useState([]);

    const { updateRoles } = useUserRoles();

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
                roles: [] 
            };
            parsedStored.push(newUser);
            return newUser;
        });

        setUserRoles(updatedUserRoles);
        // Save initial structure to localStorage
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedUserRoles));
    }, [users]);

    const toggleRole = (userId, role) => {
        let newUserRoles;

        // 1. Update the local state of ALL users' roles
        const updated = userRoles.map((user) => {
            if (user.id !== userId) return user;
            
            const isAssigned = user.roles.includes(role);
            newUserRoles = isAssigned 
                ? user.roles.filter((r) => r !== role) // revoke
                : [...user.roles, role]; // assign
                
            return { ...user, roles: newUserRoles };
        });

        // 2. Persist all users' roles to local storage
        setUserRoles(updated);
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));

        // 3. Conditional: If the edited user is the current logged-in user, 
        //    update the global reactive context to refresh the UI immediately.
        if (userId === currentUserId) {
            updateRoles(newUserRoles);
        }
    };

    return (
        <RetroModal
            open={showModal}
            onClose={() => setShowModal(false)}
            title="User Roles"
        >
            <div className="p-4 grid gap-4">
                {userRoles.length === 0 ? (
                    <div className="flex flex-col items-center justify-center text-black mt-10 text-center">
                        <InfoIcon fontSize="large" className="text-gray-400 mb-2" />
                        <p className="text-sm">Please select a user to continue.</p>
                    </div>
                ) : (
                    userRoles.map((user) => (
                        <div
                            key={user.id}
                            className="border p-4 hover:shadow-md transition-shadow space-y-3 text-sm text-black"
                        >
                            <div className="flex items-center gap-2 font-semibold text-[#272727]">
                                <PersonIcon className="text-blue-600" />
                                {user.name}
                            </div>

                            <div className="mt-3 space-y-2">
                                {roles.map((role) => (
                                    <div
                                        key={role}
                                        className="flex items-center justify-between border-b border-gray-200 py-1"
                                    >
                                        <span>{role}</span>
                                        <Switch
                                            checked={user?.roles?.includes(role)}
                                            onChange={() => toggleRole(user.id, role)}
                                            size="small"
                                        />
                                    </div>
                                ))}
                            </div>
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

export const EditPharmacyModal = ({ showModal, setShowModal, pharmacies }) => {
    const [formDataList, setFormDataList] = useState([]);
    const [userCountry, setUserCountry] = useState(null);

    // address state arrays to track per pharmacy
    const [addressSuggestions, setAddressSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState([]);
    const [addressSelected, setAddressSelected] = useState([]);
    const [addressError, setAddressError] = useState([]);

    const suggestionBoxRefs = useRef([]);

    // Detect user country once when modal opens
    useEffect(() => {
        if (showModal) {
            detectUserCountry().then((country) => {
                setUserCountry(country || "US");
            });
        }
    }, [showModal]);

    // Initialize form data when pharmacies prop changes
    useEffect(() => {
        if (Array.isArray(pharmacies) && pharmacies.length > 0) {
            const mapped = pharmacies.map((p) => ({
                id: p.id,
                name: p.name || "",
                ncpdp: p.ncpdp || "",
                phone: p.phone || "",
                address: p.address || "",
            }));
            setFormDataList(mapped);

            // initialize per-item address tracking arrays
            setAddressSuggestions(pharmacies.map(() => []));
            setShowSuggestions(pharmacies.map(() => false));
            setAddressSelected(pharmacies.map(() => true)); // assume valid if editing
            setAddressError(pharmacies.map(() => false));
        } else {
            setFormDataList([]);
        }
    }, [pharmacies]);

    // Handle clicking outside suggestion box
    useEffect(() => {
        const handleClickOutside = (e) => {
            suggestionBoxRefs.current.forEach((ref, i) => {
                if (ref && !ref.contains(e.target)) {
                    setShowSuggestions((prev) => {
                        const updated = [...prev];
                        updated[i] = false;
                        return updated;
                    });
                    if (!addressSelected[i] && formDataList[i]?.address) {
                        setAddressError((prev) => {
                            const updated = [...prev];
                            updated[i] = true;
                            return updated;
                        });
                    }
                }
            });
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [formDataList, addressSelected]);

    // Handle field change
    const handleChange = async (index, key, value) => {
        setFormDataList((prev) =>
            prev.map((item, i) => (i === index ? { ...item, [key]: value } : item))
        );

        if (key === "address") {
            setAddressSelected((prev) => {
                const updated = [...prev];
                updated[index] = false;
                return updated;
            });
            setAddressError((prev) => {
                const updated = [...prev];
                updated[index] = false;
                return updated;
            });

            if (value.length >= 3 && userCountry) {
                const suggestions = await suggestAddress(value, userCountry);
                setAddressSuggestions((prev) => {
                    const updated = [...prev];
                    updated[index] = suggestions;
                    return updated;
                });
                setShowSuggestions((prev) => {
                    const updated = [...prev];
                    updated[index] = true;
                    return updated;
                });
            } else {
                setAddressSuggestions((prev) => {
                    const updated = [...prev];
                    updated[index] = [];
                    return updated;
                });
                setShowSuggestions((prev) => {
                    const updated = [...prev];
                    updated[index] = false;
                    return updated;
                });
            }
        }
    };

    // Select address suggestion
    const handleSelectAddress = (index, suggestion) => {
        setFormDataList((prev) =>
            prev.map((item, i) =>
                i === index ? { ...item, address: suggestion.place_name } : item
            )
        );
        setAddressSelected((prev) => {
            const updated = [...prev];
            updated[index] = true;
            return updated;
        });
        setAddressError((prev) => {
            const updated = [...prev];
            updated[index] = false;
            return updated;
        });
        setShowSuggestions((prev) => {
            const updated = [...prev];
            updated[index] = false;
            return updated;
        });
    };

    // Save all changes
    const handleUpdate = () => {
        const invalid = formDataList.some(
            (f, i) => !f.name || !f.ncpdp || !f.phone || !f.address || !addressSelected[i]
        );
        if (invalid) {
            setAddressError((prev) =>
                prev.map((err, i) =>
                    !addressSelected[i] && formDataList[i].address ? true : err
                )
            );
            return;
        }

        console.log("Updated Pharmacies:", formDataList);
        setShowModal(false);
    };

    const allValid =
        formDataList.length > 0 &&
        formDataList.every(
            (f, i) =>
                f.name && f.ncpdp && f.phone && f.address && addressSelected[i]
        );

    return (
        <RetroModal
            open={showModal}
            onSave={handleUpdate}
            onClose={() => setShowModal(false)}
            title={`Edit Pharmacy${formDataList.length > 1 ? "ies" : ""}`}>
            <div className="grid gap-6 text-sm text-black">
                {formDataList.length === 0 ? (
                    <div className="flex flex-col items-center justify-center text-black mt-10 text-center">
                        <InfoIcon fontSize="large" className="text-black mb-2" />
                        <p className="text-sm">Please pass at least one pharmacy.</p>
                    </div>
                ) : (
                    <>
                        {formDataList.map((formData, index) => (
                            <div key={formData.id} className=" p-2 space-y-3 rounded-lg">
                                <div className="text-xs font-bold text-black">
                                    Pharmacy ID: {formData.id}
                                </div>

                                {["name", "ncpdp", "phone"].map((field) => (
                                    <div key={field}>
                                        <label className="block mb-1 font-semibold capitalize">{field}</label>
                                        <input
                                            type="text"
                                            value={formData[field]}
                                            onChange={(e) =>
                                                handleChange(index, field, e.target.value)
                                            }
                                            className="retro-input w-full"
                                        />
                                    </div>
                                ))}

                                {/* Address with suggestions */}
                                <div
                                    ref={(el) => (suggestionBoxRefs.current[index] = el)}
                                    className="relative"
                                >
                                    <label className="block mb-1 font-semibold">Address</label>
                                    <input
                                        type="text"
                                        value={formData.address}
                                        onChange={(e) =>
                                            handleChange(index, "address", e.target.value)
                                        }
                                        className={`retro-input w-full ${
                                            addressError[index] ? "border-red-500" : ""
                                        }`}
                                    />
                                    {showSuggestions[index] &&
                                        addressSuggestions[index]?.length > 0 && (
                                            <ul className="absolute bg-white border rounded shadow-md mt-1 max-h-40 overflow-y-auto w-full z-50">
                                                {addressSuggestions[index].map((sug) => (
                                                    <li
                                                        key={sug.id}
                                                        onClick={() =>
                                                            handleSelectAddress(index, sug)
                                                        }
                                                        className="p-2 hover:bg-gray-100 cursor-pointer"
                                                    >
                                                        {sug.place_name}
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    {addressError[index] && (
                                        <p className="text-red-600 text-xs mt-1">
                                            Please select an address from the list.
                                        </p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </>
                )}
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

export const CreateBillingModal = ({ showModal, setShowModal }) => {
    const [formData, setFormData] = useState({
        code: "",
        description: "",
        category: "",
        rate: "",
        status: "Active"
    });

    const categories = ["Consultation", "Medication", "Procedure", "Lab Test"];
    const statuses = ["Active", "Inactive"];

    const handleChange = (key, value) => {
        setFormData((prev) => ({ ...prev, [key]: value }));
    };

    const handleCreate = () => {
        const isValid =
            formData.code &&
            formData.description &&
            formData.category &&
            formData.rate &&
            !isNaN(formData.rate);

        if (!isValid) return;

        const newBilling = {
            ...formData,
            id: Date.now()
        };

        console.log("New Billing Created:", newBilling);

        // Reset form
        setFormData({
            code: "",
            description: "",
            category: "",
            rate: "",
            status: "Active"
        });

        setShowModal(false);
    };

    const isValid =
        formData.code &&
        formData.description &&
        formData.category &&
        formData.rate &&
        !isNaN(formData.rate);

    return (
        <RetroModal
            open={showModal}
            onSave={handleCreate}
            onClose={() => setShowModal(false)}
            title="New Billing Item"
        >
            <div className="p-4 grid gap-4 text-sm text-black">
                {/* Code */}
                <div>
                    <label className="block mb-1 font-semibold">Code</label>
                    <input
                        type="text"
                        value={formData.code}
                        onChange={(e) => handleChange("code", e.target.value)}
                        className="retro-input w-full"
                    />
                </div>

                {/* Description */}
                <div>
                    <label className="block mb-1 font-semibold">Description</label>
                    <input
                        type="text"
                        value={formData.description}
                        onChange={(e) => handleChange("description", e.target.value)}
                        className="retro-input w-full"
                    />
                </div>

                {/* Category */}
                <div>
                    <label className="block mb-1 font-semibold">Category</label>
                    <select
                        value={formData.category}
                        onChange={(e) => handleChange("category", e.target.value)}
                        className="retro-input w-full"
                    >
                        <option value="">Select Category</option>
                        {categories.map((cat) => (
                            <option key={cat} value={cat}>
                                {cat}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Rate */}
                <div>
                    <label className="block mb-1 font-semibold">Rate ($)</label>
                    <input
                        type="number"
                        step="0.01"
                        value={formData.rate}
                        onChange={(e) => handleChange("rate", e.target.value)}
                        className="retro-input w-full"
                    />
                </div>

                {/* Status */}
                <div>
                    <label className="block mb-1 font-semibold">Status</label>
                    <select
                        value={formData.status}
                        onChange={(e) => handleChange("status", e.target.value)}
                        className="retro-input w-full"
                    >
                        {statuses.map((s) => (
                            <option key={s} value={s}>
                                {s}
                            </option>
                        ))}
                    </select>
                </div>
            </div>
        </RetroModal>
    );
};

export const EditBillingModal = ({ showModal, setShowModal, billingItems }) => {
    const [formDataList, setFormDataList] = useState([]);

    const categories = ["General", "Consultation", "Procedure", "Medication", "Lab Test"];
    const statuses = ["Active", "Inactive"];
    console.log('Selected Billing Item', JSON.stringify(billingItems, null, 4))
    // Initialize when billingItems change
    useEffect(() => {
        if (Array.isArray(billingItems) && billingItems.length > 0) {
            const mapped = billingItems.map((item) => ({
                id: item.id,
                code: item.code || "",
                description: item.description || "",
                category: item.category || "",
                rate: item.rate || "",
                status: item.status || "Active",
            }));
            setFormDataList(mapped);
        } else {
            setFormDataList([]);
        }
    }, [billingItems]);

    // Handle field change
    const handleChange = (index, key, value) => {
        setFormDataList((prev) =>
            prev.map((item, i) =>
                i === index
                    ? { ...item, [key]: key === "rate" ? Number(value) : value }
                    : item
            )
        );
    };

    // Save all updates
    const handleUpdate = () => {
        const invalid = formDataList.some(
            (f) =>
                !f.code ||
                !f.description ||
                !f.category ||
                f.rate === "" ||
                isNaN(f.rate) ||
                !f.status
        );

        if (invalid) {
            alert("Please fill all fields correctly before saving.");
            return;
        }

        console.log("Updated Billing Items:", formDataList);
        setShowModal(false);
    };

    const allValid =
        formDataList.length > 0 &&
        formDataList.every(
            (f) =>
                f.code &&
                f.description &&
                f.category &&
                f.rate !== "" &&
                !isNaN(f.rate) &&
                f.status
        );

    return (
        <RetroModal
            open={showModal}
            onSave={handleUpdate}
            onClose={() => setShowModal(false)}
            title={`Edit Billing Item${formDataList.length > 1 ? "s" : ""}`}>
            <div className="grid gap-6 text-sm text-black">
                {formDataList.length === 0 ? (
                    <div className="flex flex-col items-center justify-center text-black mt-10 text-center">
                        <InfoIcon fontSize="large" className="text-black mb-2" />
                        <p className="text-sm">Please pass at least one billing item.</p>
                    </div>
                ) : (
                    <>
                        {formDataList.map((formData, index) => (
                            <div
                                key={formData.id}
                                className="p-2 space-y-3 rounded-lg border-gray-200">
                                <div className="text-xs font-bold text-black">
                                    Billing ID: {formData.id}
                                </div>

                                {/* Code */}
                                <div>
                                    <label className="block mb-1 font-semibold">Code</label>
                                    <input
                                        type="text"
                                        value={formData.code}
                                        onChange={(e) =>
                                            handleChange(index, "code", e.target.value)
                                        }
                                        className="retro-input w-full"
                                    />
                                </div>

                                {/* Description */}
                                <div>
                                    <label className="block mb-1 font-semibold">Description</label>
                                    <input
                                        type="text"
                                        value={formData.description}
                                        onChange={(e) =>
                                            handleChange(index, "description", e.target.value)
                                        }
                                        className="retro-input w-full"
                                    />
                                </div>

                                {/* Category */}
                                <div>
                                    <label className="block mb-1 font-semibold">Category</label>
                                    <select
                                        value={formData.category}
                                        onChange={(e) =>
                                            handleChange(index, "category", e.target.value)
                                        }
                                        className="retro-input w-full">
                                        <option value="">Select Category</option>
                                        {categories.map((cat) => (
                                            <option key={cat} value={cat}>
                                                {cat}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Rate */}
                                <div>
                                    <label className="block mb-1 font-semibold">Rate ($)</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        value={formData.rate}
                                        onChange={(e) =>
                                            handleChange(index, "rate", e.target.value)
                                        }
                                        className="retro-input w-full"
                                    />
                                </div>

                                {/* Status */}
                                <div>
                                    <label className="block mb-1 font-semibold">Status</label>
                                    <select
                                        value={formData.status}
                                        onChange={(e) =>
                                            handleChange(index, "status", e.target.value)
                                        }
                                        className="retro-input w-full">
                                        {statuses.map((s) => (
                                            <option key={s} value={s}>
                                                {s}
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