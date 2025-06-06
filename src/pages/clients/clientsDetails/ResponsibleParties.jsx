import React, { useState } from 'react';
import ClearIcon from '@mui/icons-material/Clear';

import {
  Person,
  Badge,
  Group,
  Phone,
  Email,
  Home,
  AccessTime,
  Notes as NotesIcon,
} from '@mui/icons-material';

const iconMap = {
  'First Name': <Person className="text-blue-500" />,
  'Middle Name': <Badge className="text-purple-500" />,
  'Last Name': <Person className="text-green-500" />,
  'Name': <Person className="text-blue-400" />,
  'Full Name': <Person className="text-blue-400" />,
  'Relationship': <Group className="text-yellow-500" />,
  'Phone': <Phone className="text-red-500" />,
  'Phone Number': <Phone className="text-red-500" />,
  'Alternate Phone': <Phone className="text-indigo-500" />,
  'Email': <Email className="text-pink-500" />,
  'Address': <Home className="text-teal-500" />,
  'Billing Address': <Home className="text-cyan-500" />,
  'Document Expiry Date': <AccessTime className="text-orange-500" />,
  'POA Type': <Badge className="text-green-600" />,
  'Preferred Method': <Phone className="text-indigo-400" />,
  'Best Time to Contact': <AccessTime className="text-blue-600" />,
  'Frequency': <AccessTime className="text-violet-500" />,
  'Notes': <NotesIcon className="text-amber-500" />,
};

const FieldCard = ({ label, value }) => (
  <div className="flex items-start gap-3 p-4 rounded-lg shadow bg-white border border-gray-200">
    <div className="pt-1">
      {iconMap[label] || <Badge className="text-gray-400" />}
    </div>
    <div>
      <div className="text-sm font-medium text-gray-600">{label}</div>
      <div className="text-base text-gray-900">{value || '—'}</div>
    </div>
  </div>
);

const Section = ({ title, children }) => (
  <div className="space-y-4 mb-6 shadow-lg p-4 border rounded-md border-gray-200 bg-white">
    <h3 className="text-[16px] font-semibold text-gray-700">{title}</h3>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {children}
    </div>
  </div>
);

const ResponsibleParties = () => {
  const [activeTab, setActiveTab] = useState('family');
  const [showModal, setShowModal] = useState(false);

  const data = {
    family: [
      {
        firstName: 'Jane',
        middleName: 'Ann',
        lastName: 'Doe',
        relationship: 'Daughter',
        phone: '(555) 123-4567',
        email: 'jane.doe@example.com',
      },
    ],
    poa: [
      {
        name: 'John Smith',
        relationship: 'Brother',
        phone: '(555) 987-6543',
        email: 'john.smith@example.com',
        expiry: '2025-12-31',
        type: 'Medical POA',
      },
    ],
    billing: [
      {
        name: 'Alice Brown',
        relationship: 'Sister',
        email: 'alice.brown@example.com',
        phone: '(555) 654-3210',
        address: '456 Oak St, Somewhere, USA',
      },
    ],
    emergency: [
      {
        name: 'Robert Green',
        relationship: 'Neighbor',
        phone: '(555) 111-2222',
        alternatePhone: '(555) 333-4444',
      },
      {
        name: 'Robert Green',
        relationship: 'Neighbor',
        phone: '(555) 111-2222',
        alternatePhone: '(555) 333-4444',
      },
    ],
    communication: [
      {
        method: 'Phone Call',
        time: 'Morning (8am - 12pm)',
        frequency: 'Weekly',
        notes: 'Contact during weekdays only',
      },
    ],
  };

  const tabs = [
    { id: 'family', label: 'Family' },
    { id: 'poa', label: 'POA' },
    { id: 'billing', label: 'Billing' },
    { id: 'emergency', label: 'Emergency' },
  ];

  const renderModal = () => {
    switch (activeTab) {
      case 'family': return <FamilyModal show={showModal} onClose={() => setShowModal(false)} />;
      case 'poa': return <PoaModal show={showModal} onClose={() => setShowModal(false)} />;
      case 'billing': return <BillingModal show={showModal} onClose={() => setShowModal(false)} />;
      case 'emergency': return <EmergencyModal show={showModal} onClose={() => setShowModal(false)} />;
      default: return null;
    }
  };

  const renderFields = () => {
    switch (activeTab) {
      case 'family':
        return data.family.map((member, idx) => (
          <Section key={idx} title={`Family Member ${idx + 1}`}>
            <FieldCard label="First Name" value={member.firstName} />
            <FieldCard label="Middle Name" value={member.middleName} />
            <FieldCard label="Last Name" value={member.lastName} />
            <FieldCard label="Relationship" value={member.relationship} />
            <FieldCard label="Phone" value={member.phone} />
            <FieldCard label="Email" value={member.email} />
          </Section>
        ));
      case 'poa':
        return data.poa.map((poa, idx) => (
          <Section key={idx} title={`POA Contact ${idx + 1}`}>
            <FieldCard label="Name" value={poa.name} />
            <FieldCard label="Relationship" value={poa.relationship} />
            <FieldCard label="Phone Number" value={poa.phone} />
            <FieldCard label="Email" value={poa.email} />
            <FieldCard label="Document Expiry Date" value={poa.expiry} />
            <FieldCard label="POA Type" value={poa.type} />
          </Section>
        ));
      case 'billing':
        return data.billing.map((billing, idx) => (
          <Section key={idx} title={`Billing Contact ${idx + 1}`}>
            <FieldCard label="Full Name" value={billing.name} />
            <FieldCard label="Relationship" value={billing.relationship} />
            <FieldCard label="Email" value={billing.email} />
            <FieldCard label="Phone Number" value={billing.phone} />
            <FieldCard label="Billing Address" value={billing.address} />
          </Section>
        ));
      case 'emergency':
        return data.emergency.map((contact, idx) => (
          <Section key={idx} title={`Emergency Contact ${idx + 1}`}>
            <FieldCard label="Full Name" value={contact.name} />
            <FieldCard label="Relationship" value={contact.relationship} />
            <FieldCard label="Phone Number" value={contact.phone} />
            <FieldCard label="Alternate Phone" value={contact.alternatePhone} />
          </Section>
        ));
      case 'communication':
        return data.communication.map((comm, idx) => (
          <Section key={idx} title={`Communication Preference ${idx + 1}`}>
            <FieldCard label="Preferred Method" value={comm.method} />
            <FieldCard label="Best Time to Contact" value={comm.time} />
            <FieldCard label="Frequency" value={comm.frequency} />
            <FieldCard label="Notes" value={comm.notes} />
          </Section>
        ));
      default:
        return null;
    }
  };

  return (
    <div className="w-full h-[70vh] overflow-auto px-10 py-6 bg-white rounded-lg">
      {/* Tabs */}
      <div className="flex flex-wrap border-b border-gray-300 mb-4">
        {tabs.map(tab => (
          <button key={tab.id} className={`px-4 py-2 mr-2 text-sm font-medium rounded-t-md ${activeTab === tab.id ? 'bg-blue-100 text-blue-700 border-b-2 border-blue-500': 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'}`}
            onClick={() => setActiveTab(tab.id)}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Add Button */}
      <div className="flex justify-end mb-4">
        <button onClick={() => setShowModal(true)} className="bg-[#261a6e] cursor-pointer text-white px-4 py-2 text-sm font-semibold rounded-md">
          Add a Member
        </button>
      </div>

      {/* Content */}
      <div>
        {renderFields()}
      </div>

      {/* Modal */}
      {renderModal()}
    </div>
  );
};

export default ResponsibleParties;


// 1. FamilyModal
const FamilyModal = ({ show, onClose }) => {
  const [data, setData] = useState({
    firstName: '', middleName: '', lastName: '', relationship: '', phone: '', email: '',
  });
  const [communication, setCommunication] = useState({
    method: '', time: '', frequency: '', notes: '',
  });

  const handleChange = (key, value) => setData(prev => ({ ...prev, [key]: value }));
  const handleCommChange = (key, value) => setCommunication(prev => ({ ...prev, [key]: value }));

  const handleSave = () => {
    console.log('Family Data:', data, 'Communication Pref:', communication);
    onClose();
  };

  return (
    <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${show ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all duration-300 ${show ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'}`}>
        <div className="sticky top-0 flex justify-between items-center p-2 bg-gray-700">
          <ClearIcon className="text-white cursor-pointer" onClick={onClose} />
          <h2 className="text-white text-[16px] font-semibold">Add Family Member or Guardian</h2>
        </div>
        <div className="p-4 space-y-6">
          <fieldset className="space-y-3 border p-3 rounded border-gray-300">
            <legend className="text-sm font-semibold text-gray-600">Family Member Info</legend>
            {Object.entries(data).map(([key, value]) => (
              <div key={key} className="flex flex-col gap-1">
                <label className="text-[14px] text-gray-700 capitalize">{key}</label>
                <input type="text" placeholder={key} value={value} onChange={(e) => handleChange(key, e.target.value)} className="w-full border px-3 py-2 rounded text-sm text-gray-700 border-gray-300 outline-blue-700" />
              </div>
            ))}
          </fieldset>

          <fieldset className="space-y-3 border p-3 rounded border-gray-300">
            <legend className="text-sm font-semibold text-gray-600">Communication Preferences</legend>
            {Object.entries(communication).map(([key, value]) => (
              <div key={key} className="flex flex-col gap-1">
                <label className="text-[14px] text-gray-700 capitalize">{key}</label>
                <input type="text" placeholder={key} value={value} onChange={(e) => handleCommChange(key, e.target.value)} className="w-full border px-3 py-2 rounded text-sm text-gray-700 border-gray-300 outline-blue-700" />
              </div>
            ))}
          </fieldset>
        </div>
        <div className="p-4 flex justify-end">
          <button onClick={onClose} className="mr-2 px-4 py-2 text-sm bg-gray-200 rounded hover:bg-gray-300">Cancel</button>
          <button onClick={handleSave} className="px-4 py-2 text-sm text-white bg-blue-600 rounded hover:bg-blue-700">Save</button>
        </div>
      </div>
    </div>
  );
};

// 2. PoaModal
export const PoaModal = ({ show, onClose }) => {
  const [data, setData] = useState({ name: '', relationship: '', phone: '', email: '', expiryDate: '', type: '' });
  const [communication, setCommunication] = useState({ method: '', time: '', frequency: '', notes: '' });

  const handleChange = (key, value) => setData(prev => ({ ...prev, [key]: value }));
  const handleCommChange = (key, value) => setCommunication(prev => ({ ...prev, [key]: value }));

  const handleSave = () => {
    console.log('POA Data:', data, 'Communication Pref:', communication);
    onClose();
  };

  return (
    <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${show ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all duration-300 ${show ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'}`}>
        <div className="sticky top-0 flex justify-between items-center p-2 bg-gray-700">
          <ClearIcon className="text-white cursor-pointer" onClick={onClose} />
          <h2 className="text-white text-[16px] font-semibold">Add Power of Attorney</h2>
        </div>
        <div className="p-4 space-y-6">
          <fieldset className="space-y-3 border p-3 rounded border-gray-300">
            <legend className="text-sm font-semibold text-gray-600">POA Information</legend>
            {Object.entries(data).map(([key, value]) => (
              <div key={key} className="flex flex-col gap-1">
                <label className="text-[14px] text-gray-700 capitalize">{key}</label>
                <input type="text" placeholder={key} value={value} onChange={(e) => handleChange(key, e.target.value)} className="w-full border px-3 py-2 rounded text-sm text-gray-700 border-gray-300 outline-blue-700" />
              </div>
            ))}
          </fieldset>

          <fieldset className="space-y-3 border p-3 rounded border-gray-300">
            <legend className="text-sm font-semibold text-gray-600">Communication Preferences</legend>
            {Object.entries(communication).map(([key, value]) => (
              <div key={key} className="flex flex-col gap-1">
                <label className="text-[14px] text-gray-700 capitalize">{key}</label>
                <input type="text" placeholder={key} value={value} onChange={(e) => handleCommChange(key, e.target.value)} className="w-full border px-3 py-2 rounded text-sm text-gray-700 border-gray-300 outline-blue-700" />
              </div>
            ))}
          </fieldset>
        </div>
        <div className="p-4 flex justify-end">
          <button onClick={onClose} className="mr-2 px-4 py-2 text-sm bg-gray-200 rounded hover:bg-gray-300">Cancel</button>
          <button onClick={handleSave} className="px-4 py-2 text-sm text-white bg-blue-600 rounded hover:bg-blue-700">Save</button>
        </div>
      </div>
    </div>
  );
};

// 3. BillingModal
const BillingModal = ({ show, onClose }) => {
  const [data, setData] = useState({
    fullName: '',
    relationship: '',
    email: '',
    phone: '',
    address: '',
  });

  const [communication, setCommunication] = useState({
    method: '',
    time: '',
    frequency: '',
    notes: '',
  });

  const handleChange = (key, value) =>
    setData(prev => ({ ...prev, [key]: value }));

  const handleCommChange = (key, value) =>
    setCommunication(prev => ({ ...prev, [key]: value }));

  const handleSave = () => {
    console.log('Billing Data:', data, 'Communication Pref:', communication);
    onClose();
  };

  return (
    <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${show ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all duration-300 ${show ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'}`}>
        <div className="sticky top-0 flex justify-between items-center p-2 bg-gray-700">
          <ClearIcon className="text-white cursor-pointer" onClick={onClose} />
          <h2 className="text-white text-[16px] font-semibold">Add Billing Contact</h2>
        </div>
        <div className="p-4 space-y-6">
          <fieldset className="space-y-3 border p-3 rounded border-gray-300">
            <legend className="text-sm font-semibold text-gray-600">Billing Contact</legend>
            {Object.entries(data).map(([key, value]) => (
              <div key={key} className="flex flex-col gap-1">
                <label className="text-[14px] text-gray-700 capitalize">{key}</label>
                <input
                  type="text"
                  placeholder={key}
                  value={value}
                  onChange={(e) => handleChange(key, e.target.value)}
                  className="w-full border px-3 py-2 rounded text-sm text-gray-700 border-gray-300 outline-blue-700"
                />
              </div>
            ))}
          </fieldset>

          <fieldset className="space-y-3 border p-3 rounded border-gray-300">
            <legend className="text-sm font-semibold text-gray-600">Communication Preferences</legend>
            {Object.entries(communication).map(([key, value]) => (
              <div key={key} className="flex flex-col gap-1">
                <label className="text-[14px] text-gray-700 capitalize">{key}</label>
                <input
                  type="text"
                  placeholder={key}
                  value={value}
                  onChange={(e) => handleCommChange(key, e.target.value)}
                  className="w-full border px-3 py-2 rounded text-sm text-gray-700 border-gray-300 outline-blue-700"
                />
              </div>
            ))}
          </fieldset>
        </div>
        <div className="p-4 flex justify-end">
          <button onClick={onClose} className="mr-2 px-4 py-2 text-sm bg-gray-200 rounded hover:bg-gray-300">Cancel</button>
          <button onClick={handleSave} className="px-4 py-2 text-sm text-white bg-blue-600 rounded hover:bg-blue-700">Save</button>
        </div>
      </div>
    </div>
  );
};
// 4. EmergencyModal
const EmergencyModal = ({ show, onClose }) => {
  const [data, setData] = useState({
    fullName: '',
    relationship: '',
    phone: '',
    alternatePhone: '',
  });

  const [communication, setCommunication] = useState({
    method: '',
    time: '',
    frequency: '',
    notes: '',
  });

  const handleChange = (key, value) =>
    setData(prev => ({ ...prev, [key]: value }));

  const handleCommChange = (key, value) =>
    setCommunication(prev => ({ ...prev, [key]: value }));

  const handleSave = () => {
    console.log('Emergency Data:', data, 'Communication Pref:', communication);
    onClose();
  };

  return (
    <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${show ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all duration-300 ${show ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'}`}>
        <div className="sticky top-0 flex justify-between items-center p-2 bg-gray-700">
          <ClearIcon className="text-white cursor-pointer" onClick={onClose} />
          <h2 className="text-white text-[16px] font-semibold">Add Emergency Contact</h2>
        </div>
        <div className="p-4 space-y-6">
          <fieldset className="space-y-3 border p-3 rounded border-gray-300">
            <legend className="text-sm font-semibold text-gray-600">Emergency Contact</legend>
            {Object.entries(data).map(([key, value]) => (
              <div key={key} className="flex flex-col gap-1">
                <label className="text-[14px] text-gray-700 capitalize">{key}</label>
                <input
                  type="text"
                  placeholder={key}
                  value={value}
                  onChange={(e) => handleChange(key, e.target.value)}
                  className="w-full border px-3 py-2 rounded text-sm text-gray-700 border-gray-300 outline-blue-700"
                />
              </div>
            ))}
          </fieldset>

          <fieldset className="space-y-3 border p-3 rounded border-gray-300">
            <legend className="text-sm font-semibold text-gray-600">Communication Preferences</legend>
            {Object.entries(communication).map(([key, value]) => (
              <div key={key} className="flex flex-col gap-1">
                <label className="text-[14px] text-gray-700 capitalize">{key}</label>
                <input
                  type="text"
                  placeholder={key}
                  value={value}
                  onChange={(e) => handleCommChange(key, e.target.value)}
                  className="w-full border px-3 py-2 rounded text-sm text-gray-700 border-gray-300 outline-blue-700"
                />
              </div>
            ))}
          </fieldset>
        </div>
        <div className="p-4 flex justify-end">
          <button onClick={onClose} className="mr-2 px-4 py-2 text-sm bg-gray-200 rounded hover:bg-gray-300">Cancel</button>
          <button onClick={handleSave} className="px-4 py-2 text-sm text-white bg-blue-600 rounded hover:bg-blue-700">Save</button>
        </div>
      </div>
    </div>
  );
};



