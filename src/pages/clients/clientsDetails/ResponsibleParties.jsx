// ResponsiblePartiesWithModals.jsx
import React, { useEffect, useState } from "react";
import { RetroModal } from "../../../components/RetroModal";
import maleAvatar from "../../../assets/male.jpg";
import { useParams } from "react-router-dom";
import { getGlobalClientDetails } from "../../../api/FetchContextApi";


const ProfileHeader = ({ title = "Profile", subtitle = "User details" }) => (
    <div className="flex items-center gap-4 mb-4 border overflow-hidden w-full">
        <div className="p-3 bg-white border-r">
            <img
                src={maleAvatar}
                alt="Profile"
                className="w-24 h-24 object-cover rounded-sm"
            />
        </div>
        <div className="flex-1 p-3">
            <div className="text-lg font-semibold text-gray-800">Kevin Chester</div>
            <div className="text-sm text-gray-600">Marketing Assistant</div>
            <div className="mt-2 text-sm text-blue-600">test@novell.com</div>
        </div>
    </div>
);

const InfoRow = ({ label, value, count }) => {
    return (
        <div className={`flex items-center justify-between px-4 py-3  w-full ${count %2 === 0 ? 'table-background-color':'bg-white'}`}>
            <div className="text-sm font-semibold text-gray-800 w-1/3">{label}:</div>
            <div className="text-sm text-gray-900 w-2/3 text-right break-words">{value || "—"}</div>
        </div>
    );
};

const SectionBlock = ({ title, children, actions }) => (
  <div className="border shadow mb-6 overflow-hidden w-full">
    <div className="px-4 py-2 background-color border-b text-sm font-semibold text-gray-700 flex justify-between items-center">
      <div>{title}</div>
      {actions && <div className="flex gap-2">{actions}</div>}
    </div>
    <div>{children}</div>
  </div>
);


/* -----------------------
  Main component
   ----------------------- */

const ResponsiblePartiesWithModals = () => {
    const [activeTab, setActiveTab] = useState("family");

    const {clientId } = useParams();

    const allClientDetails = getGlobalClientDetails();
    const [selectedClient, setSelectedClient] = useState({});

    useEffect(() => {
        const client = allClientDetails?.find(
            (c) => String(c.clientId) === String(clientId)
        );
        setSelectedClient(client || {});
    }, [clientId, allClientDetails]);


    // modals control
    const [familyModalOpen, setFamilyModalOpen] = useState(false);
    const [emergencyModalOpen, setEmergencyModalOpen] = useState(false);
    const [poaEditOpen, setPoaEditOpen] = useState(false);
    const [billingEditOpen, setBillingEditOpen] = useState(false);

    // currently editing entry for modals
    const [currentPoaIndex, setCurrentPoaIndex] = useState(0);
    const [currentBillingIndex, setCurrentBillingIndex] = useState(0);

    // Data state
    const [data, setData] = useState({
        family: [
            {
                "First Name": selectedClient.firstName || "-",
                "Middle Name": "Ann",
                "Last Name": "Doe",
                "Relationship": "Daughter",
                "Phone": "(555) 123-4567",
                "Email": "jane.doe@example.com",
                "Preferred Method": "Phone Call",
                "Best Time to Contact": "Morning",
                "Frequency": "Weekly",
                "Notes": "Only weekdays",
            },
        ],
        poa: [
            {
                "Name": "John Smith",
                "Relationship": "Brother",
                "Phone Number": "(555) 987-6543",
                "Email": "john.smith@example.com",
                "Document Expiry Date": "2025-12-31",
                "POA Type": "Medical POA",
                "Preferred Method": "Email",
                "Best Time to Contact": "Afternoon",
                "Frequency": "Monthly",
                "Notes": "Email preferred",
            },
        ],
        billing: [
            {
                "Full Name": "Alice Brown",
                "Relationship": "Sister",
                "Email": "alice.brown@example.com",
                "Phone Number": "(555) 654-3210",
                "Billing Address": "456 Oak St, Somewhere, USA",
                "Preferred Method": "Phone Call",
                "Best Time to Contact": "Evening",
                "Frequency": "As needed",
                "Notes": "Voicemail okay",
            },
        ],
        emergency: [
            {
                "Full Name": "Robert Green",
                "Relationship": "Neighbor",
                "Phone Number": "(555) 111-2222",
                "Alternate Phone": "(555) 333-4444",
                "Preferred Method": "Text",
                "Best Time to Contact": "Anytime",
                "Frequency": "Urgent only",
                "Notes": "Responds quickly",
            },
        ],
    });

    const tabs = [
        { id: "family", label: "Family" },
        { id: "poa", label: "POA" },
        { id: "billing", label: "Billing" },
        { id: "emergency", label: "Emergency" },
    ];

    /* ---------- MODAL SAVE HANDLERS ---------- */

    // Family modal: adds new family contact (keeps previous behavior)
    const handleFamilyAdd = (newEntry) => {
        setData((prev) => ({ ...prev, family: [...prev.family, newEntry] }));
        setFamilyModalOpen(false);
    };

    // Emergency modal: adds new emergency contact
    const handleEmergencyAdd = (newEntry) => {
        setData((prev) => ({ ...prev, emergency: [...prev.emergency, newEntry] }));
        setEmergencyModalOpen(false);
    };

    // POA edit: replace entry at currentPoaIndex
    const handlePoaSave = (updatedEntry) => {
        setData((prev) => {
            const copy = { ...prev };
            if (!copy.poa) copy.poa = [];
            copy.poa = copy.poa.map((it, idx) => (idx === currentPoaIndex ? updatedEntry : it));
            return copy;
        });
        setPoaEditOpen(false);
    };

    // Billing edit: replace entry at currentBillingIndex
    const handleBillingSave = (updatedEntry) => {
        setData((prev) => {
            const copy = { ...prev };
            if (!copy.billing) copy.billing = [];
            copy.billing = copy.billing.map((it, idx) => (idx === currentBillingIndex ? updatedEntry : it));
            return copy;
        });
        setBillingEditOpen(false);
    };

    /* ---------- RENDER HELPERS ---------- */

    const renderFieldsForEntry = (entry, idx, tab) => {
      const labels = Object.keys(entry);

      const actionButtons = (
        <>
          {tab === "family" && (
            <button
              onClick={() => setFamilyModalOpen(true)}
              className="retro-btn px-3 py-1 text-sm"
            >
              Add Member
            </button>
          )}
          {tab === "poa" && (
            <button
              onClick={() => {
                setCurrentPoaIndex(idx);
                setPoaEditOpen(true);
              }}
              className="retro-btn px-3 py-1 text-sm"
            >
              Edit
            </button>
          )}
          {tab === "billing" && (
            <button
              onClick={() => {
                setCurrentBillingIndex(idx);
                setBillingEditOpen(true);
              }}
              className="retro-btn px-3 py-1 text-sm"
            >
              Edit
            </button>
          )}
        </>
      );

      return (
        <SectionBlock
          key={idx}
          title={`${tab.charAt(0).toUpperCase() + tab.slice(1)} Contact ${idx + 1}`}
          actions={actionButtons} // ✅ here we pass the buttons
        >
          {labels.map((label, index) => (
            <InfoRow key={index} label={label} value={entry[label]} count={index} />
          ))}
        </SectionBlock>
      );
    };



    const renderFields = () => {
        const list = data[activeTab] || [];
        if (list.length === 0) {
            return <div className="p-4 text-sm text-gray-600">No contacts added yet.</div>;
        }
        return list.map((entry, idx) => renderFieldsForEntry(entry, idx, activeTab));
    };

    return (
        <div className="w-full min-h-screen bg-transparent">
            {/* Tabs + Actions */}
            <div className="flex items-center justify-between mb-3 w-full">
                <div className="flex overflow-x-auto w-full retro-tab-container">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            className={`px-4 py-2 text-sm font-medium ${
                                activeTab === tab.id ? "retro-tab-active" : "retro-tab-inactive"
                            }`}
                            onClick={() => setActiveTab(tab.id)}>
                            {tab.label}
                        </button>
                    ))}
                </div>

            </div>
            <div className="max-w-full p-2">
                <ProfileHeader />

                <div className="w-full">{renderFields()}</div>
            </div>

            {/* ---------- MODALS ---------- */}

            {/* Family Add Modal */}
            <FamilyModalAdd
                show={familyModalOpen}
                onClose={() => setFamilyModalOpen(false)}
                onSave={handleFamilyAdd}
            />

            {/* Emergency Add Modal */}
            <EmergencyModalAdd
                show={emergencyModalOpen}
                onClose={() => setEmergencyModalOpen(false)}
                onSave={handleEmergencyAdd}
            />

            {/* POA Edit Modal */}
            {poaEditOpen && (
                <PoaEditModal
                    show={poaEditOpen}
                    onClose={() => setPoaEditOpen(false)}
                    initialData={data.poa && data.poa[currentPoaIndex] ? data.poa[currentPoaIndex] : {}}
                    onSave={handlePoaSave}
                />
            )}

            {/* Billing Edit Modal */}
            {billingEditOpen && (
                <BillingEditModal
                    show={billingEditOpen}
                    onClose={() => setBillingEditOpen(false)}
                    initialData={data.billing && data.billing[currentBillingIndex] ? data.billing[currentBillingIndex] : {}}
                    onSave={handleBillingSave}
                />
            )}
        </div>
    );
};

export default ResponsiblePartiesWithModals;

/* -----------------------
   Family Add Modal (keeps original validation & fields) - modified to return full entry object on save
   ----------------------- */

const FamilyModalAdd = ({ show, onClose, onSave }) => {
    const [data, setData] = useState({
        firstName: "", middleName: "", lastName: "", relationship: "", phone: "", email: "",
    });
    const [communication, setCommunication] = useState({
        method: "", time: "", frequency: "", notes: "",
    });
    const [errors, setErrors] = useState({});

    const requiredFields = {
        data: ["firstName", "lastName", "relationship"],
        communication: ["method", "time", "frequency"],
    };

    const handleChange = (key, value) => {
        setData((prev) => ({ ...prev, [key]: value }));
        if (errors[key]) setErrors((prev) => ({ ...prev, [key]: null }));
    };

    const handleCommChange = (key, value) => {
        setCommunication((prev) => ({ ...prev, [key]: value }));
        if (errors[key]) setErrors((prev) => ({ ...prev, [key]: null }));
    };

    const validateForm = () => {
        const newErrors = {};
        let isValid = true;

        requiredFields.data.forEach((field) => {
            if (!data[field].trim()) {
                newErrors[field] = `${field.replace(/([A-Z])/g, " $1").trim()} is required.`;
                isValid = false;
            }
        });

        requiredFields.communication.forEach((field) => {
            if (!communication[field].trim()) {
                newErrors[field] = `${field.replace(/([A-Z])/g, " $1").trim()} is required.`;
                isValid = false;
            }
        });

        setErrors(newErrors);
        return isValid;
    };

    const handleSave = () => {
        if (!validateForm()) return;

        // Build entry in the same shape as main data
        const entry = {
            "First Name": data.firstName,
            "Middle Name": data.middleName,
            "Last Name": data.lastName,
            "Relationship": data.relationship,
            "Phone": data.phone,
            "Email": data.email,
            "Preferred Method": communication.method,
            "Best Time to Contact": communication.time,
            "Frequency": communication.frequency,
            "Notes": communication.notes,
        };

        onSave(entry);
    };

    const getLabel = (key) => {
        const capitalizedLabel = key.replace(/([A-Z])/g, " $1").trim();
        if (requiredFields.data.includes(key) || requiredFields.communication.includes(key)) {
            return `${capitalizedLabel} *`;
        }
        return capitalizedLabel;
    };

    return (
        <RetroModal open={show} onClose={onClose} title="Family member" onSave={handleSave}>
            <div className="p-4 space-y-6">
                <fieldset className="space-y-3 border p-3 rounded border-gray-300">
                    <legend className="text-sm font-semibold text-gray-600">Family Member Info</legend>
                    {Object.entries(data).map(([key, value]) => (
                        <div key={key} className="flex flex-col gap-1">
                            <label className="text-[14px] text-gray-700 capitalize">{getLabel(key)}</label>
                            <input
                                type="text"
                                placeholder={key}
                                value={value}
                                onChange={(e) => handleChange(key, e.target.value)}
                                className={`retro-input ${errors[key] ? "border-red-500" : ""}`}
                            />
                            {errors[key] && <span className="text-red-500 text-[12px]">{errors[key]}</span>}
                        </div>
                    ))}
                </fieldset>

                <fieldset className="space-y-3 border p-3 rounded border-gray-300">
                    <legend className="text-sm font-semibold text-gray-600">Communication Preferences</legend>
                    {Object.entries(communication).map(([key, value]) => (
                        <div key={key} className="flex flex-col gap-1">
                            <label className="text-[14px] text-gray-700 capitalize">{getLabel(key)}</label>
                            <input
                                type="text"
                                placeholder={key}
                                value={value}
                                onChange={(e) => handleCommChange(key, e.target.value)}
                                className={`retro-input ${errors[key] ? "border-red-500" : ""}`}
                            />
                            {errors[key] && <span className="text-red-500 text-[12px]">{errors[key]}</span>}
                        </div>
                    ))}
                </fieldset>
            </div>
        </RetroModal>
    );
};

/* -----------------------
   Emergency Add Modal (keeps original validation & fields) - returns full entry object on save
   ----------------------- */

const EmergencyModalAdd = ({ show, onClose, onSave }) => {
    const [data, setData] = useState({
        fullName: "", relationship: "", phone: "", alternatePhone: "",
    });

    const [communication, setCommunication] = useState({
        method: "", time: "", frequency: "", notes: "",
    });

    const [errors, setErrors] = useState({});

    const requiredFields = {
        data: ["fullName", "relationship", "phone"],
        communication: ["method", "time", "frequency"],
    };

    const handleChange = (key, value) => {
        setData((prev) => ({ ...prev, [key]: value }));
        if (errors[key]) setErrors((prev) => ({ ...prev, [key]: null }));
    };

    const handleCommChange = (key, value) => {
        setCommunication((prev) => ({ ...prev, [key]: value }));
        if (errors[key]) setErrors((prev) => ({ ...prev, [key]: null }));
    };

    const validateForm = () => {
        const newErrors = {};
        let isValid = true;

        requiredFields.data.forEach((field) => {
            if (!data[field].trim()) {
                newErrors[field] = `${field.replace(/([A-Z])/g, " $1").trim()} is required.`;
                isValid = false;
            }
        });

        requiredFields.communication.forEach((field) => {
            if (!communication[field].trim()) {
                newErrors[field] = `${field.replace(/([A-Z])/g, " $1").trim()} is required.`;
                isValid = false;
            }
        });

        setErrors(newErrors);
        return isValid;
    };

    const handleSave = () => {
        if (!validateForm()) return;

        const entry = {
            "Full Name": data.fullName,
            "Relationship": data.relationship,
            "Phone Number": data.phone,
            "Alternate Phone": data.alternatePhone,
            "Preferred Method": communication.method,
            "Best Time to Contact": communication.time,
            "Frequency": communication.frequency,
            "Notes": communication.notes,
        };

        onSave(entry);
    };

    const getLabel = (key) => {
        const capitalizedLabel = key.replace(/([A-Z])/g, " $1").trim();
        if (requiredFields.data.includes(key) || requiredFields.communication.includes(key)) {
            return `${capitalizedLabel} *`;
        }
        return capitalizedLabel;
    };

    return (
        <RetroModal open={show} onClose={onClose} title="Emergency contact" onSave={handleSave}>
            <div className="p-4 space-y-6">
                <fieldset className="space-y-3 border p-3 shadow border-gray-300">
                    <legend className="text-sm font-semibold text-gray-600">Emergency Contact</legend>
                    {Object.entries(data).map(([key, value]) => (
                        <div key={key} className="flex flex-col gap-1">
                            <label className="text-[14px] text-gray-700 capitalize">{getLabel(key)}</label>
                            <input
                                type="text"
                                placeholder={key}
                                value={value}
                                onChange={(e) => handleChange(key, e.target.value)}
                                className={`retro-input ${errors[key] ? "border-red-500" : ""}`}
                            />
                            {errors[key] && <span className="text-red-500 text-[12px]">{errors[key]}</span>}
                        </div>
                    ))}
                </fieldset>

                <fieldset className="space-y-3 border p-3 shadow border-gray-300">
                    <legend className="text-sm font-semibold text-gray-600">Communication Preferences</legend>
                    {Object.entries(communication).map(([key, value]) => (
                        <div key={key} className="flex flex-col gap-1">
                            <label className="text-[14px] text-gray-700 capitalize">{getLabel(key)}</label>
                            <input
                                type="text"
                                placeholder={key}
                                value={value}
                                onChange={(e) => handleCommChange(key, e.target.value)}
                                className={`retro-input ${errors[key] ? "border-red-500" : ""}`}
                            />
                            {errors[key] && <span className="text-red-500 text-[12px]">{errors[key]}</span>}
                        </div>
                    ))}
                </fieldset>
            </div>
        </RetroModal>
    );
};

/* -----------------------
   POA Edit Modal (single modal for editing an existing POA contact)
   - initialData passed in, onSave(updatedEntry) expected
   ----------------------- */

const PoaEditModal = ({ show, onClose, initialData = {}, onSave }) => {
    const [form, setForm] = useState({ ...initialData });
    const [errors, setErrors] = useState({});

    // keep form in sync if initialData changes
    React.useEffect(() => {
        setForm({ ...initialData });
        setErrors({});
    }, [initialData]);

    const required = ["Name", "Relationship", "Phone Number"];

    const handleChange = (key, value) => {
        setForm((prev) => ({ ...prev, [key]: value }));
        if (errors[key]) setErrors((prev) => ({ ...prev, [key]: null }));
    };

    const validate = () => {
        const newErrors = {};
        let ok = true;
        required.forEach((k) => {
            if (!form[k] || !String(form[k]).trim()) {
                newErrors[k] = `${k} is required.`;
                ok = false;
            }
        });
        setErrors(newErrors);
        return ok;
    };

    const handleSave = () => {
        if (!validate()) return;
        onSave(form);
    };

    return (
        <RetroModal open={show} onClose={onClose} title="Edit POA" onSave={handleSave}>
            <div className="p-4 space-y-4">
                {Object.keys(form).map((key) => (
                    <div key={key} className="flex flex-col gap-1">
                        <label className="text-sm text-gray-700">{key}{required.includes(key) ? " *" : ""}</label>
                        <input
                            type="text"
                            value={form[key] || ""}
                            onChange={(e) => handleChange(key, e.target.value)}
                            className={`retro-input ${errors[key] ? "border-red-500" : ""}`}
                        />
                        {errors[key] && <span className="text-red-500 text-xs">{errors[key]}</span>}
                    </div>
                ))}

                {/* if some common fields are missing in initialData, allow adding them */}
                {Object.keys(form).length === 0 && (
                    <div className="text-sm text-gray-600">No fields available to edit.</div>
                )}
            </div>
        </RetroModal>
    );
};

/* -----------------------
   Billing Edit Modal (single modal for editing an existing Billing contact)
   - initialData passed in, onSave(updatedEntry) expected
   ----------------------- */

const BillingEditModal = ({ show, onClose, initialData = {}, onSave }) => {
    const [form, setForm] = useState({ ...initialData });
    const [errors, setErrors] = useState({});

    React.useEffect(() => {
        setForm({ ...initialData });
        setErrors({});
    }, [initialData]);

    const required = ["Full Name", "Email"];

    const handleChange = (key, value) => {
        setForm((prev) => ({ ...prev, [key]: value }));
        if (errors[key]) setErrors((prev) => ({ ...prev, [key]: null }));
    };

    const validate = () => {
        const newErrors = {};
        let ok = true;
        required.forEach((k) => {
            if (!form[k] || !String(form[k]).trim()) {
                newErrors[k] = `${k} is required.`;
                ok = false;
            }
        });
        setErrors(newErrors);
        return ok;
    };

    const handleSave = () => {
        if (!validate()) return;
        onSave(form);
    };

    return (
        <RetroModal open={show} onClose={onClose} title="Edit Billing" onSave={handleSave}>
            <div className="p-4 space-y-4">
                {Object.keys(form).map((key) => (
                    <div key={key} className="flex flex-col gap-1">
                        <label className="text-sm text-gray-700">{key}{required.includes(key) ? " *" : ""}</label>
                        <input
                            type="text"
                            value={form[key] || ""}
                            onChange={(e) => handleChange(key, e.target.value)}
                            className={`retro-input ${errors[key] ? "border-red-500" : ""}`}
                        />
                        {errors[key] && <span className="text-red-500 text-xs">{errors[key]}</span>}
                    </div>
                ))}

                {Object.keys(form).length === 0 && (
                    <div className="text-sm text-gray-600">No fields available to edit.</div>
                )}
            </div>
        </RetroModal>
    );
};
