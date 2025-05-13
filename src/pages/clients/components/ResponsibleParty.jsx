import React, { useState, useEffect } from 'react';
import { FormInput, MuiSelectInput } from './InputFields';
import { Delete } from '@mui/icons-material';

const familyRelationships = ['Daughter', 'Son', 'Spouse', 'Parent'];
const poaTypes = ['Medical POA', 'Financial POA', 'General POA', 'Limited POA'];
const contactMethods = ['Phone Call', 'Text Message', 'Email', 'Client Portal'];
const bestTimes = ['Morning (8am - 12pm)', 'Afternoon (12pm - 5pm)', 'Evening (5pm - 8pm)', 'Anytime'];
const frequencies = ['Daily', 'Weekly', 'Bi-weekly', 'Monthly', 'As needed'];

const ResponsiblePartyPop = () => {
    const [clientData, setClientData] = useState({ respParty: [] });
    const [familyMembers, setFamilyMembers] = useState([]);
    const [newFamilyMember, setNewFamilyMember] = useState({
        firstName: '', middleName: '', lastName: '', phone: '', email: '', relationship: ''
    });
    const [poaDetails, setPoaDetails] = useState({
        name: '', relationship: '', phone: '', email:'', expiry: '', type: ''
    });
    const [billingDetails, setBillingDetails] = useState({
        fullName: '', relationship: '', email: '', phone: '', address: ''
    });
    const [communicationPrefs, setCommunicationPrefs] = useState({
        method: '', time: '', frequency: '', instructions: ''
    });
    const [emergencyContacts, setEmergencyContacts] = useState([
        { fullName: '', relationship: '', phone: '', alternatePhone: '',street:'',city:'',state:'',zip:'' }
    ]);

    const handleAddRespParty = () => {
        setClientData(prev => ({
            ...prev,
            respParty: [
                ...prev.respParty,
                { firstName: '', middleName: '', lastName: '', nickName: '', phone: '', communicationPreference: '' }
            ]
        }));
    };

    const handleRemoveRespParty = (i) => {
        if (i > 0) {
            setClientData(prev => ({
                ...prev,
                respParty: prev.respParty.filter((_, index) => index !== i)
            }));
        }
    };

    const handleRespPartyChange = (i, key, val) => {
        setClientData(prev => {
            const updatedRespParty = [...prev.respParty];
            updatedRespParty[i][key] = val;
            return { ...prev, respParty: updatedRespParty };
        });
    };

    const handleFamilyMemberChange = (key, val) => {
        setNewFamilyMember(prev => ({ ...prev, [key]: val }));
    };

    const handleAddFamilyMember = () => {
        const { firstName, lastName, relationship } = newFamilyMember;
        if (firstName && lastName && relationship) {
            setFamilyMembers([...familyMembers, newFamilyMember]);
            setNewFamilyMember({
                firstName: '', middleName: '', lastName: '', phone: '', email: '', relationship: ''
            });
        }
    };

    const handleRemoveFamilyMember = (index) => {
        setFamilyMembers(familyMembers.filter((_, i) => i !== index));
    };

    const handleChange = (setter) => (key, val) => {
        setter(prev => ({ ...prev, [key]: val }));
    };

    const handleAddEmergencyContact = () => {
        setEmergencyContacts(prev => [
            ...prev,
            { fullName: '', relationship: '', phone: '', alternatePhone: '' }
        ]);
    };

    const handleRemoveEmergencyContact = (index) => {
        setEmergencyContacts(prev => prev.filter((_, i) => i !== index));
    };

    const handleEmergencyContactChange = (index, key, value) => {
        const updated = [...emergencyContacts];
        updated[index][key] = value;
        setEmergencyContacts(updated);
    };

    const poaFields = [
        { name: 'name', label: 'POA Name', type: 'text', required: true },
        { name: 'relationship', label: 'Relationship', type: 'text' },
        { name: 'phone', label: 'Phone Number', type: 'tel' },
        { name: 'email', label: 'Email', type: 'email' },
        { name: 'expiry', label: 'Document Expiry Date', type: 'date' },
        { name: 'type', label: 'POA Type', type: 'select', options: poaTypes }
    ];

    const billingFields = [
        { name: 'fullName', label: 'Full Name', type: 'text', required: true },
        { name: 'relationship', label: 'Relationship', type: 'text' },
        { name: 'email', label: 'Email', type: 'email' },
        { name: 'phone', label: 'Phone Number', type: 'tel' },
        { name: 'address', label: 'Billing Address', type: 'textarea' }
    ];

    const commPrefFields = [
        { name: 'method', label: 'Preferred Contact Method', type: 'select', options: contactMethods },
        { name: 'time', label: 'Best Time to Contact', type: 'select', options: bestTimes },
        { name: 'frequency', label: 'Communication Frequency', type: 'select', options: frequencies },
        { name: 'instructions', label: 'Special Instructions', type: 'textarea' }
    ];

    const renderFields = (fields, state, setter) =>
        fields.map(field =>
            field.type === 'select' ? (
                <MuiSelectInput
                    key={field.name}
                    label={field.label}
                    name={field.name}
                    value={state[field.name]}
                    options={field.options}
                    onChange={(name, value) => handleChange(setter)(name, value)}
                    required={field.required}
                />
            ) : (
                <FormInput
                    key={field.name}
                    label={field.label}
                    name={field.name}
                    value={state[field.name]}
                    onChange={e => handleChange(setter)(field.name, e.target.value)}
                    type={field.type}
                    required={field.required}
                />
            )
        );

    useEffect(() => {
        if (clientData.respParty.length === 0) {
            setClientData(prev => ({
                ...prev,
                respParty: [
                    { firstName: '', middleName: '', lastName: '', nickName: '', phone: '', communicationPreference: '' }
                ]
            }));
        }
    }, [clientData.respParty]);

    return (
        <div className="space-y-8 p-4">

            {/* Family Members */}
            <fieldset className='border border-gray-300 p-3 rounded'>
                <legend className="text-sm font-semibold text-gray-700 px-1">Family Members & Guardians</legend>
                <div className="grid grid-cols-1 rounded  md:grid-cols-3 gap-4 mb-3">
                    <FormInput
                        label="First Name"
                        value={newFamilyMember.firstName}
                        onChange={(e) => handleFamilyMemberChange('firstName', e.target.value)}/>
                    <FormInput
                        label="Middle Name"
                        value={newFamilyMember.middleName}
                        onChange={(e) => handleFamilyMemberChange('middleName', e.target.value)}/>
                    <FormInput
                        label="Last Name"
                        value={newFamilyMember.lastName}
                        onChange={(e) => handleFamilyMemberChange('lastName', e.target.value)}/>
                    <MuiSelectInput
                        label="Relationship"
                        value={newFamilyMember.relationship}
                        options={familyRelationships}
                        onChange={(name, value) => handleFamilyMemberChange('relationship', value)}/>
                    <FormInput
                        label="Phone"
                        type="tel"
                        value={newFamilyMember.phone}
                        onChange={(e) => handleFamilyMemberChange('phone', e.target.value)}/>
                    <FormInput
                        label="Email"
                        type="email"
                        value={newFamilyMember.email}
                        onChange={(e) => handleFamilyMemberChange('email', e.target.value)}/>
                </div>
                <button
                    type="button"
                    className="p-3 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
                    onClick={handleAddFamilyMember}>
                    + Add
                </button>
                <div className="space-y-3 mt-4">
                    {familyMembers.map((member, idx) => (
                        <div key={idx} className="flex justify-between items-start p-2 border border-gray-400 rounded">
                            <div className="text-sm space-y-1">
                                <div className="font-semibold">{member.firstName} {member.middleName} {member.lastName}</div>
                                <div className="text-gray-500">{member.relationship}</div>
                                {member.phone && <div>📞 {member.phone}</div>}
                                {member.email && <div>✉️ {member.email}</div>}
                            </div>
                            <button onClick={() => handleRemoveFamilyMember(idx)} className="text-red-500">
                                <Delete fontSize="small" />
                            </button>
                        </div>
                    ))}
                </div>
            </fieldset>

            {/* Power of Attorney Details */}
            <fieldset className='border border-gray-300 p-3 rounded'>
                <legend className="text-sm font-semibold text-gray-700 px-1">Power of Attorney Details</legend>
                <div className='flex flex-row gap-4 py-4'>
                    <input type="checkbox" />
                    <span className='text-[14px] text-gray-700 font-bold'>Same as client</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {renderFields(poaFields, poaDetails, setPoaDetails)}
                    
                </div>
            </fieldset>

            {/* Billing Contact */}
            <fieldset className='border border-gray-300 p-3 rounded'>
                <legend className="text-sm font-semibold text-gray-700 px-1">Billing Contact</legend>
                <div className='flex flex-row gap-4 py-4'>
                    <input type="checkbox" />
                    <span className='text-[14px] text-gray-700 font-bold'>Same as client</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {renderFields(billingFields, billingDetails, setBillingDetails)}
                </div>
                {/* Communication Preferences */}
                <fieldset className="grid grid-cols-2 gap-4 p-4 border rounded border-gray-300 mt-3">
                    <legend className="text-[14px] font-semibold text-gray-700">Preferred Communication Mode</legend>
                        {renderFields(commPrefFields, communicationPrefs, setCommunicationPrefs)}
                </fieldset>
            </fieldset>

            {/* Emergency Contact */}
            <fieldset>
                <legend className="text-sm font-semibold text-gray-700 px-1">Emergency Contact Information</legend>
                <div className="bg-red-50 border-l-4 border-red-500 p-3 mb-3 text-xs text-red-700">
                    Please provide at least one emergency contact. This information is crucial for emergency situations.
                </div>
                {emergencyContacts.map((contact, index) => (
                    <fieldset key={index} className="border border-gray-300 rounded-lg p-3 mb-4 bg-gray-50 relative">
                        <legend className="text-sm font-semibold text-gray-700 px-1">
                            {index === 0 ? 'Primary Emergency Contact' : `Secondary Emergency Contact ${index}`}
                        </legend>
                        <div className="flex justify-end items-center mb-2">
                            {index > 0 && (
                                <button
                                    type="button"
                                    className="text-red-500 hover:text-red-700 text-xs"
                                    onClick={() => handleRemoveEmergencyContact(index)}>
                                    <Delete fontSize="small" />
                                </button>
                            )}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <FormInput
                                label="Full Name"
                                value={contact.fullName}
                                onChange={(e) => handleEmergencyContactChange(index, 'fullName', e.target.value)}
                                required/>
                            <FormInput
                                label="Relationship"
                                value={contact.relationship}
                                onChange={(e) => handleEmergencyContactChange(index, 'relationship', e.target.value)}
                                required/>
                            <FormInput
                                label="Phone Number"
                                type="tel"
                                value={contact.phone}
                                onChange={(e) => handleEmergencyContactChange(index, 'phone', e.target.value)}
                                required/>
                            <FormInput
                                label="Alternate Phone"
                                type="tel"
                                value={contact.alternatePhone}
                                onChange={(e) => handleEmergencyContactChange(index, 'alternatePhone', e.target.value)}/>
                        </div>
                        {/* Communication Preferences */}
                        <fieldset className="grid grid-cols-2 gap-4 p-4 border rounded border-gray-300 mt-3">
                            <legend className="text-[14px] font-semibold text-gray-700">Preferred Communication Mode</legend>
                                {renderFields(commPrefFields, communicationPrefs, setCommunicationPrefs)}
                        </fieldset>

                    </fieldset>
                ))}
                <button
                    type="button"
                    className="text-blue-600 hover:text-blue-800 text-xs mt-2"
                    onClick={handleAddEmergencyContact}>
                    + Add Secondary Contact
                </button>
            </fieldset>


        </div>
    );
};

export default ResponsiblePartyPop;
