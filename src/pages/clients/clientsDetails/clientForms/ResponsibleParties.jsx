import React, { useState, useEffect } from 'react';

export let responsiblePartiesData = {};

const TextInput = ({ label, name, value, onChange, type = 'text' }) => (
    <div className="flex flex-col space-y-1">
        <label className="text-sm font-semibold">{label}</label>
        <input
            type={type}
            name={name}
            value={value}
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
            value={value}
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

const ResponsibleParties = () => {
    const familyRelationships = ['Daughter', 'Son', 'Spouse', 'Parent', 'Sibling', 'Friend'];
    const poaTypes = ['Medical POA', 'Financial POA', 'General POA', 'Limited POA'];
    const contactMethods = ['Phone Call', 'Text Message', 'Email', 'Client Portal'];
    const bestTimes = ['Morning', 'Afternoon', 'Evening', 'Anytime'];
    const frequencies = ['Daily', 'Weekly', 'Monthly', 'As Needed'];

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

    useEffect(() => {
        responsiblePartiesData = {
            familyMembers,
            poaDetails,
            billingDetails,
            communicationPrefs,
            emergencyContacts,
        };
    }, [familyMembers, poaDetails, billingDetails, communicationPrefs, emergencyContacts]);

    // Generic handlers
    const handleChange = (setter) => (e) => {
        const { name, value } = e.target;
        setter((prev) => ({ ...prev, [name]: value }));
    };

    const handleEmergencyChange = (index, field, value) => {
        setEmergencyContacts((prev) =>
            prev.map((c, i) => (i === index ? { ...c, [field]: value } : c))
        );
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

    const handleRemoveEmergencyContact = (index) => {
        setEmergencyContacts((prev) => prev.filter((_, i) => i !== index));
    };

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
                        onChange={handleChange(setNewFamilyMember)}
                    />
                    <TextInput
                        label="Last Name"
                        name="lastName"
                        value={newFamilyMember.lastName}
                        onChange={handleChange(setNewFamilyMember)}
                    />
                    <SelectInput
                        label="Relationship"
                        name="relationship"
                        value={newFamilyMember.relationship}
                        onChange={handleChange(setNewFamilyMember)}
                        options={familyRelationships}
                    />
                    <TextInput
                        label="Phone"
                        name="phone"
                        type="tel"
                        value={newFamilyMember.phone}
                        onChange={handleChange(setNewFamilyMember)}
                    />
                    <TextInput
                        label="Email"
                        name="email"
                        type="email"
                        value={newFamilyMember.email}
                        onChange={handleChange(setNewFamilyMember)}
                    />
                </div>
                <button
                    onClick={handleAddFamilyMember}
                    className="bg-black text-white px-3 py-1 text-sm"
                >
                    + Add Family Member
                </button>

                {familyMembers.map((member, i) => (
                    <div
                        key={i}
                        className="flex justify-between items-center border border-gray-500 p-2 bg-gray-50"
                    >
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
                        onChange={handleChange(setPoaDetails)}
                    />
                    <TextInput
                        label="Relationship"
                        name="relationship"
                        value={poaDetails.relationship}
                        onChange={handleChange(setPoaDetails)}
                    />
                    <TextInput
                        label="Phone"
                        name="phone"
                        type="tel"
                        value={poaDetails.phone}
                        onChange={handleChange(setPoaDetails)}
                    />
                    <TextInput
                        label="Email"
                        name="email"
                        type="email"
                        value={poaDetails.email}
                        onChange={handleChange(setPoaDetails)}
                    />
                    <TextInput
                        label="Expiry Date"
                        name="expiry"
                        type="date"
                        value={poaDetails.expiry}
                        onChange={handleChange(setPoaDetails)}
                    />
                    <SelectInput
                        label="POA Type"
                        name="type"
                        value={poaDetails.type}
                        onChange={handleChange(setPoaDetails)}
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
                        onChange={handleChange(setBillingDetails)}
                    />
                    <TextInput
                        label="Relationship"
                        name="relationship"
                        value={billingDetails.relationship}
                        onChange={handleChange(setBillingDetails)}
                    />
                    <TextInput
                        label="Email"
                        name="email"
                        type="email"
                        value={billingDetails.email}
                        onChange={handleChange(setBillingDetails)}
                    />
                    <TextInput
                        label="Phone"
                        name="phone"
                        type="tel"
                        value={billingDetails.phone}
                        onChange={handleChange(setBillingDetails)}
                    />
                    <div className="col-span-2">
                        <label className="text-sm font-semibold">Billing Address</label>
                        <textarea
                            name="address"
                            value={billingDetails.address}
                            onChange={handleChange(setBillingDetails)}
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
                            onChange={handleChange(setCommunicationPrefs)}
                            options={contactMethods}
                        />
                        <SelectInput
                            label="Best Time to Contact"
                            name="time"
                            value={communicationPrefs.time}
                            onChange={handleChange(setCommunicationPrefs)}
                            options={bestTimes}
                        />
                        <SelectInput
                            label="Communication Frequency"
                            name="frequency"
                            value={communicationPrefs.frequency}
                            onChange={handleChange(setCommunicationPrefs)}
                            options={frequencies}
                        />
                        <div>
                            <label className="text-sm font-semibold">Special Instructions</label>
                            <textarea
                                name="instructions"
                                value={communicationPrefs.instructions}
                                onChange={handleChange(setCommunicationPrefs)}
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
