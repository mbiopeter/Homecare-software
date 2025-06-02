import React, { useState } from 'react';
import ClearIcon from '@mui/icons-material/Clear';


const ResParty = ({ showResParty, setShowResParty }) => {
  const [formData, setFormData] = useState({
    family: {
      firstName: '',
      middleName: '',
      lastName: '',
      relationship: '',
      phone: '',
      email: '',
    },
    poa: {
      name: '',
      relationship: '',
      phone: '',
      email: '',
      expiryDate: '',
      type: '',
    },
    billing: {
      fullName: '',
      relationship: '',
      email: '',
      phone: '',
      address: '',
    },
    emergency: {
      fullName: '',
      relationship: '',
      phone: '',
      alternatePhone: '',
    },
    communication: {
      method: '',
      bestTime: '',
      frequency: '',
      instructions: '',
    }
  });

  const handleChange = (section, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const handleSave = () => {
    console.log('Saved Data:', formData);
  };

  return (
    <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showResParty ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all duration-300 ${showResParty ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'}`}>
        <div className='sticky top-0 right-0 flex items-center justify-between p-2 bg-gray-700'>
          <ClearIcon className='text-white cursor-pointer' onClick={() => setShowResParty(false)} />
          <h2 className='text-white text-[16px] font-semibold'>Add Responsible Party</h2>
        </div>

        <div className='p-4 space-y-6'>
          <fieldset className='space-y-2 border border-gray-300 p-4 rounded-md'>
            <legend className='font-semibold px-2 text-[14px] text-gray-700'>Family Members & Guardians</legend>
            {Object.entries(formData.family).map(([key, value]) => (
              <div className='flex flex-col gap-1'>
                <label className='text-[14px] text-gray-700 capitalize'>{key}</label>
                <input key={key} type='text' placeholder={key} value={value} onChange={(e) => handleChange('family', key, e.target.value)} className='w-full border px-3 py-2 rounded text-sm text-gray-700 border-gray-400 outline-blue-700' />
              </div>
            ))}
          </fieldset>

          <fieldset className='space-y-2 border border-gray-300 p-4 rounded-md'>
            <legend className='font-semibold text-gray-700 px-2 text-[14px] '>Power of Attorney</legend>
            {Object.entries(formData.poa).map(([key, value]) => (
              <div className='flex flex-col gap-1'>
                <label className='text-[14px] text-gray-700 capitalize'>{key}</label>
                <input key={key} type='text' placeholder={key} value={value} onChange={(e) => handleChange('poa', key, e.target.value)} className='w-full border px-3 py-2 rounded text-sm text-gray-700 border-gray-400 outline-blue-700' />
              </div>
            ))}
          </fieldset>

          <fieldset className='space-y-2 border border-gray-300 p-4 rounded-md'>
            <legend className='font-semibold text-gray-700 px-2 text-[14px]'>Billing Contact</legend>
            {Object.entries(formData.billing).map(([key, value]) => (
              <div className='flex flex-col gap-1'>
                <label className='text-[14px] text-gray-700 capitalize'>{key}</label>
                <input key={key} type='text' placeholder={key} value={value} onChange={(e) => handleChange('billing', key, e.target.value)} className='w-full border px-3 py-2 rounded text-sm text-gray-700 border-gray-400 outline-blue-700' />
              </div>
            ))}
          </fieldset>

          <fieldset className='space-y-2 border border-gray-300 p-4 rounded-md'>
            <legend className='font-semibold text-gray-700 px-2 text-[14px]'>Emergency Contact</legend>
            {Object.entries(formData.emergency).map(([key, value]) => (
              <div className='flex flex-col gap-1'>
                <label className='text-[14px] text-gray-700 capitalize'>{key}</label>
                <input key={key} type='text' placeholder={key} value={value} onChange={(e) => handleChange('emergency', key, e.target.value)} className='w-full border px-3 py-2 rounded text-sm text-gray-700 border-gray-400 outline-blue-700' />
              </div>
            ))}
          </fieldset>

          <fieldset className='space-y-2 border border-gray-300 p-4 rounded-md'>
            <legend className='font-semibold  text-gray-700 px-2 text-[14px]'>Communication Preferences</legend>
            {Object.entries(formData.communication).map(([key, value]) => (
              <div className='flex flex-col gap-1'>
                <label className='text-[14px] text-gray-700 capitalize'>{key}</label>
                <input key={key} type='text' placeholder={key} value={value} onChange={(e) => handleChange('communication', key, e.target.value)} className='w-full border px-3 py-2 rounded text-sm text-gray-700 border-gray-400 outline-blue-700' />
              </div>
            ))}
          </fieldset>
        </div>

        <div className='w-full p-4 flex items-center justify-end '>
          <button onClick={() => setShowResParty(false)} className='mr-2 px-4 py-2 text-sm text-gray-700 bg-gray-200 rounded hover:bg-gray-300'>Cancel</button>
          <button onClick={handleSave} className='px-4 py-2 text-sm text-white bg-blue-600 rounded hover:bg-blue-700'>Save</button>
        </div>
      </div>
    </div>
  );
};
const ResponsibleParties = () => {
  const [activeTab, setActiveTab] = useState('family');
  const [showResParty,setShowResParty] = useState(false);

  const tabs = [
    { id: 'family', label: 'Family Members' },
    { id: 'poa', label: 'Power of Attorney' },
    { id: 'billing', label: 'Billing Contact' },
    { id: 'emergency', label: 'Emergency Contact' },
    { id: 'communication', label: 'Communication' },
  ];

  const Field = ({ label, value }) => (
    <div className="text-gray-700 text-[14px]">
      <p className="font-medium text-[14px] text-gray-700">{label}</p>
      <p className="text-gray-700 text-[14px]">{value}</p>
    </div>
  );

  const Section = ({ title, children }) => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {children}
      </div>
    </div>
  );

  return (
    <div className="w-full px-10 mx-auto bg-white rounded-lg flex flex-col gap-0 ">

      <div className="flex flex-wrap border-b border-b-gray-300 shadow-md pt-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`px-4 py-1 mr-2 mb-1 rounded-t-lg font-medium flex items-center text-sm ${
              activeTab === tab.id
                ? 'bg-blue-100 text-blue-700 border-b-2 border-blue-500'
                : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
            }`}
            onClick={() => setActiveTab(tab.id)}>
            {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-md flex flex-row w-full p-4 gap-2 justify-end">
        <button onClick={() => setShowResParty(true)} className='p-2 text-[14px] cursor-pointer bg-[#39218f] rounded-md text-white font-semibold'>Add a Member</button>
      </div>

      <div className='px-10 rouded-md py-4 shadow-md border border-gray-200'>
        {activeTab === 'family' && (
          <Section title="Family Members & Guardians">
            <Field label="First Name" value="Jane" />
            <Field label="Middle Name" value="Ann" />
            <Field label="Last Name" value="Doe" />
            <Field label="Relationship" value="Daughter" />
            <Field label="Phone" value="(555) 123-4567" />
            <Field label="Email" value="jane.doe@example.com" />
          </Section>
        )}

        {activeTab === 'poa' && (
          <Section title="Power of Attorney Details">
            <Field label="POA Name" value="John Smith" />
            <Field label="Relationship" value="Brother" />
            <Field label="Phone Number" value="(555) 987-6543" />
            <Field label="Email" value="john.smith@example.com" />
            <Field label="Document Expiry Date" value="2025-12-31" />
            <Field label="POA Type" value="Medical POA" />
          </Section>
        )}

        {activeTab === 'billing' && (
          <Section title="Billing Contact">
            <Field label="Full Name" value="Alice Brown" />
            <Field label="Relationship" value="Sister" />
            <Field label="Email" value="alice.brown@example.com" />
            <Field label="Phone Number" value="(555) 654-3210" />
            <Field label="Billing Address" value="456 Oak St, Somewhere, USA" />
          </Section>
        )}

        {activeTab === 'emergency' && (
          <Section title="Emergency Contact Information">
            <Field label="Full Name" value="Robert Green" />
            <Field label="Relationship" value="Neighbor" />
            <Field label="Phone Number" value="(555) 111-2222" />
            <Field label="Alternate Phone" value="(555) 333-4444" />
          </Section>
        )}

        {activeTab === 'communication' && (
          <Section title="Preferred Communication Mode">
            <Field label="Preferred Contact Method" value="Phone Call" />
            <Field label="Best Time to Contact" value="Morning (8am - 12pm)" />
            <Field label="Communication Frequency" value="Weekly" />
            <Field label="Special Instructions" value="Contact during weekdays only" />
          </Section>
        )}
      </div>

      <ResParty showResParty={showResParty} setShowResParty={setShowResParty} />
    </div>
  );
};

export default ResponsibleParties;
