import React, { useState } from 'react';

const ResponsibleParties = ({setCollectedFormData}) => {
    const TextInput = ({ label, name, value, onChange, type = 'text' }) => (
        <div className="flex flex-col space-y-1">
            <label className="text-sm font-semibold">{label}</label>
            <input
                type={type}
                name={name}
                value={value || ''}
                onChange={onChange}
                className="w-full border border-gray-400 px-2 py-1 text-sm focus:outline-none focus:border-black"
            />
        </div>
    );

    const SelectInput = ({ label, name, value, onChange, options }) => (
        <div className="flex flex-col space-y-1">
            <label className="text-sm font-semibold">{label}</label>
            <select
                name={name}
                value={value || ''}
                onChange={onChange}
                className="w-full border border-gray-400 px-2 py-[7px] text-sm focus:outline-none focus:border-black"
            >
                <option value="">Select...</option>
                {options.map((opt) => (
                    <option key={opt} value={opt}>
                        {opt}
                    </option>
                ))}
            </select>
        </div>
    );

    // 🔹 Select Options
    const familyRelationships = ['Daughter', 'Son', 'Spouse', 'Parent', 'Sibling', 'Friend'];
    const poaTypes = ['Medical POA', 'Financial POA', 'General POA', 'Limited POA'];
    const contactMethods = ['Phone Call', 'Text Message', 'Email', 'Client Portal'];
    const bestTimes = ['Morning', 'Afternoon', 'Evening', 'Anytime'];
    const frequencies = ['Daily', 'Weekly', 'Monthly', 'As Needed'];

    // 🔹 State Variables
    const [familyMembers, setFamilyMembers] = useState([]);
    const [newFamilyMember, setNewFamilyMember] = useState({
        firstName: '',
        lastName: '',
        relationship: '',
        phone: '',
        email: '',
    });



    const [poaDetails, setPoaDetails] = useState({
        name: '',
        relationship: '',
        phone: '',
        email: '',
        expiry: '',
        type: '',
    });

    const [billingDetails, setBillingDetails] = useState({
        fullName: '',
        relationship: '',
        email: '',
        phone: '',
        address: '',
    });

    const [communicationPrefs, setCommunicationPrefs] = useState({
        method: '',
        time: '',
        frequency: '',
        instructions: '',
    });

    const [emergencyContacts, setEmergencyContacts] = useState([
        { fullName: '', relationship: '', phone: '', alternatePhone: '' },
    ]);

/*     const respoParties= {
        familyMembers,poaDetails,billingDetails,communicationPrefs,emergencyContacts
    } */

/*     setCollectedFormData(prev => ({
        ...prev,
        responsibeleParties: respoParties
    })); */


    // 🔹 Handlers
    const handleFamilyChange = (e) => {
        const { name, value } = e.target;
        setNewFamilyMember((prev) => ({ ...prev, [name]: value }));
    };

    const handleAddFamilyMember = () => {
        if (newFamilyMember.firstName && newFamilyMember.relationship) {
            setFamilyMembers((prev) => [...prev, { ...newFamilyMember }]);
            setNewFamilyMember({
                firstName: '',
                lastName: '',
                relationship: '',
                phone: '',
                email: '',
            });
        }
    };

    const handleRemoveFamilyMember = (index) => {
        setFamilyMembers((prev) => prev.filter((_, i) => i !== index));
    };

    const handleAddEmergencyContact = () => {
        setEmergencyContacts((prev) => [
            ...prev,
            { fullName: '', relationship: '', phone: '', alternatePhone: '' },
        ]);
    };

    const handleEmergencyChange = (index, field, value) => {
        setEmergencyContacts((prev) =>
            prev.map((c, i) => (i === index ? { ...c, [field]: value } : c))
        );
    };

    const handleRemoveEmergencyContact = (index) => {
        setEmergencyContacts((prev) => prev.filter((_, i) => i !== index));
    };

    // 🔹 UI Render
    return (
        <div className="space-y-10 text-gray-800 font-serif">
            {/* FAMILY MEMBERS */}
            <section className="space-y-4">
                <h2 className="text-xl font-semibold border-b border-gray-400 pb-1">
                    Family Members & Guardians
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <TextInput
                        label="First Name"
                        name="firstName"
                        value={newFamilyMember.firstName}
                        onChange={handleFamilyChange}
                    />
                    <TextInput
                        label="Last Name"
                        name="lastName"
                        value={newFamilyMember.lastName}
                        onChange={handleFamilyChange}
                    />
                    <SelectInput
                        label="Relationship"
                        name="relationship"
                        value={newFamilyMember.relationship}
                        onChange={handleFamilyChange}
                        options={familyRelationships}
                    />
                    <TextInput
                        label="Phone"
                        name="phone"
                        type="tel"
                        value={newFamilyMember.phone}
                        onChange={handleFamilyChange}
                    />
                    <TextInput
                        label="Email"
                        name="email"
                        type="email"
                        value={newFamilyMember.email}
                        onChange={handleFamilyChange}
                    />
                </div>

                <button
                    onClick={handleAddFamilyMember}
                    className="bg-black text-white px-3 py-1 text-sm">
                    + Add Family Member
                </button>

                {familyMembers.map((member, i) => (
                    <div
                        key={i}
                        className="flex justify-between items-center border border-gray-500 p-2 bg-gray-50">
                        <div>
                            <p className="font-semibold">
                                {member.firstName} {member.lastName} — {member.relationship}
                            </p>
                            <p className="text-sm text-gray-600">
                                {member.phone && <>📞 {member.phone} </>}
                                {member.email && <>✉️ {member.email}</>}
                            </p>
                        </div>
                        <button
                            onClick={() => handleRemoveFamilyMember(i)}
                            className="text-red-600 hover:underline text-sm"
                        >
                            Remove
                        </button>
                    </div>
                ))}
            </section>

            {/* POWER OF ATTORNEY */}
            <section className="space-y-4">
                <h2 className="text-xl font-semibold border-b border-gray-400 pb-1">
                    Power of Attorney (POA)
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <TextInput
                        label="POA Name"
                        name="name"
                        value={poaDetails.name}
                        onChange={(e) =>
                            setPoaDetails((p) => ({ ...p, name: e.target.value }))
                        }
                    />
                    <TextInput
                        label="Relationship"
                        name="relationship"
                        value={poaDetails.relationship}
                        onChange={(e) =>
                            setPoaDetails((p) => ({ ...p, relationship: e.target.value }))
                        }
                    />
                    <TextInput
                        label="Phone"
                        name="phone"
                        type="tel"
                        value={poaDetails.phone}
                        onChange={(e) =>
                            setPoaDetails((p) => ({ ...p, phone: e.target.value }))
                        }
                    />
                    <TextInput
                        label="Email"
                        name="email"
                        type="email"
                        value={poaDetails.email}
                        onChange={(e) =>
                            setPoaDetails((p) => ({ ...p, email: e.target.value }))
                        }
                    />
                    <TextInput
                        label="Expiry Date"
                        name="expiry"
                        type="date"
                        value={poaDetails.expiry}
                        onChange={(e) =>
                            setPoaDetails((p) => ({ ...p, expiry: e.target.value }))
                        }
                    />
                    <SelectInput
                        label="POA Type"
                        name="type"
                        value={poaDetails.type}
                        onChange={(e) =>
                            setPoaDetails((p) => ({ ...p, type: e.target.value }))
                        }
                        options={poaTypes}
                    />
                </div>
            </section>

            {/* BILLING + COMMUNICATION */}
            <section className="space-y-4">
                <h2 className="text-xl font-semibold border-b border-gray-400 pb-1">
                    Billing & Communication
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <TextInput
                        label="Full Name"
                        name="fullName"
                        value={billingDetails.fullName}
                        onChange={(e) =>
                            setBillingDetails((p) => ({ ...p, fullName: e.target.value }))
                        }
                    />
                    <TextInput
                        label="Relationship"
                        name="relationship"
                        value={billingDetails.relationship}
                        onChange={(e) =>
                            setBillingDetails((p) => ({ ...p, relationship: e.target.value }))
                        }
                    />
                    <TextInput
                        label="Email"
                        name="email"
                        type="email"
                        value={billingDetails.email}
                        onChange={(e) =>
                            setBillingDetails((p) => ({ ...p, email: e.target.value }))
                        }
                    />
                    <TextInput
                        label="Phone"
                        name="phone"
                        type="tel"
                        value={billingDetails.phone}
                        onChange={(e) =>
                            setBillingDetails((p) => ({ ...p, phone: e.target.value }))
                        }
                    />
                    <div className="col-span-2">
                        <label className="text-sm font-semibold">Billing Address</label>
                        <textarea
                            value={billingDetails.address}
                            onChange={(e) =>
                                setBillingDetails((p) => ({ ...p, address: e.target.value }))
                            }
                            className="w-full border border-gray-400 px-2 py-1 text-sm focus:outline-none focus:border-black"
                        />
                    </div>
                </div>

                <div className="border-t border-gray-400 pt-4 mt-6">
                    <h3 className="text-lg font-semibold mb-2">Communication Preferences</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <SelectInput
                            label="Preferred Contact Method"
                            name="method"
                            value={communicationPrefs.method}
                            onChange={(e) =>
                                setCommunicationPrefs((p) => ({
                                    ...p,
                                    method: e.target.value,
                                }))
                            }
                            options={contactMethods}
                        />
                        <SelectInput
                            label="Best Time to Contact"
                            name="time"
                            value={communicationPrefs.time}
                            onChange={(e) =>
                                setCommunicationPrefs((p) => ({
                                    ...p,
                                    time: e.target.value,
                                }))
                            }
                            options={bestTimes}
                        />
                        <SelectInput
                            label="Communication Frequency"
                            name="frequency"
                            value={communicationPrefs.frequency}
                            onChange={(e) =>
                                setCommunicationPrefs((p) => ({
                                    ...p,
                                    frequency: e.target.value,
                                }))
                            }
                            options={frequencies}
                        />
                        <div>
                            <label className="text-sm font-semibold">Special Instructions</label>
                            <textarea
                                value={communicationPrefs.instructions}
                                onChange={(e) =>
                                    setCommunicationPrefs((p) => ({
                                        ...p,
                                        instructions: e.target.value,
                                    }))
                                }
                                className="w-full border border-gray-400 px-2 py-1 text-sm focus:outline-none focus:border-black"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* EMERGENCY CONTACTS */}
            <section className="space-y-4">
                <h2 className="text-xl font-semibold border-b border-gray-400 pb-1">
                    Emergency Contacts
                </h2>

                {emergencyContacts.map((contact, index) => (
                    <div key={index} className="p-3 border border-gray-500">
                        <div className="flex justify-between items-center mb-2">
                            <h3 className="font-semibold">
                                {index === 0
                                    ? 'Primary Contact'
                                    : `Secondary Contact ${index}`}
                            </h3>
                            {index > 0 && (
                                <button
                                    onClick={() => handleRemoveEmergencyContact(index)}
                                    className="text-red-600 hover:underline text-sm"
                                >
                                    Remove
                                </button>
                            )}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <TextInput
                                label="Full Name"
                                value={contact.fullName}
                                onChange={(e) =>
                                    handleEmergencyChange(index, 'fullName', e.target.value)
                                }
                            />
                            <TextInput
                                label="Relationship"
                                value={contact.relationship}
                                onChange={(e) =>
                                    handleEmergencyChange(index, 'relationship', e.target.value)
                                }
                            />
                            <TextInput
                                label="Phone"
                                type="tel"
                                value={contact.phone}
                                onChange={(e) =>
                                    handleEmergencyChange(index, 'phone', e.target.value)
                                }
                            />
                            <TextInput
                                label="Alternate Phone"
                                type="tel"
                                value={contact.alternatePhone}
                                onChange={(e) =>
                                    handleEmergencyChange(
                                        index,
                                        'alternatePhone',
                                        e.target.value
                                    )
                                }
                            />
                        </div>
                    </div>
                ))}

                <button
                    onClick={handleAddEmergencyContact}
                    className="bg-black text-white px-3 py-1 text-sm"
                >
                    + Add Emergency Contact
                </button>
            </section>
        </div>
    );
};

export default ResponsibleParties;
