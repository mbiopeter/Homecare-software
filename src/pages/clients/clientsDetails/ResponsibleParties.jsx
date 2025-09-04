import React, { useState } from 'react';
import {
  Person, Badge, Group, Phone, Email, Home, AccessTime, Notes as NotesIcon,
} from '@mui/icons-material';
import ClearIcon from '@mui/icons-material/Clear';
import { RetroModal } from '../../../components/RetroModal';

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

const FieldCard = ({ label, value, isEditing, onChange }) => (
  <div className="flex items-start gap-3 p-4 rounded-lg shadow bg-white border border-gray-200">
    <div className="pt-1">
      {iconMap[label] || <Badge className="text-gray-400" />}
    </div>
    <div className="w-full">
      <div className="text-sm font-medium text-gray-600">{label}</div>
      {isEditing ? (
        <input
          className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 outline-blue-500 text-[14px]"
          value={value}
          onChange={(e) => onChange(label, e.target.value)}
        />
      ) : (
        <div className="text-base text-gray-900 text-[14px]">{value || '—'}</div>
      )}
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
  const [isEditing, setIsEditing] = useState(false);
  const [editableData, setEditableData] = useState({});

  // ✅ Data now in state to allow updates
  const [data, setData] = useState({
    family: [
      {
        'First Name': 'Jane',
        'Middle Name': 'Ann',
        'Last Name': 'Doe',
        'Relationship': 'Daughter',
        'Phone': '(555) 123-4567',
        'Email': 'jane.doe@example.com',
        'Preferred Method': 'Phone Call',
        'Best Time to Contact': 'Morning',
        'Frequency': 'Weekly',
        'Notes': 'Only weekdays',
      },
    ],
    poa: [
      {
        'Name': 'John Smith',
        'Relationship': 'Brother',
        'Phone Number': '(555) 987-6543',
        'Email': 'john.smith@example.com',
        'Document Expiry Date': '2025-12-31',
        'POA Type': 'Medical POA',
        'Preferred Method': 'Email',
        'Best Time to Contact': 'Afternoon',
        'Frequency': 'Monthly',
        'Notes': 'Email preferred',
      },
    ],
    billing: [
      {
        'Full Name': 'Alice Brown',
        'Relationship': 'Sister',
        'Email': 'alice.brown@example.com',
        'Phone Number': '(555) 654-3210',
        'Billing Address': '456 Oak St, Somewhere, USA',
        'Preferred Method': 'Phone Call',
        'Best Time to Contact': 'Evening',
        'Frequency': 'As needed',
        'Notes': 'Voicemail okay',
      },
    ],
    emergency: [
      {
        'Full Name': 'Robert Green',
        'Relationship': 'Neighbor',
        'Phone Number': '(555) 111-2222',
        'Alternate Phone': '(555) 333-4444',
        'Preferred Method': 'Text',
        'Best Time to Contact': 'Anytime',
        'Frequency': 'Urgent only',
        'Notes': 'Responds quickly',
      },
    ],
  });

  const tabs = [
    { id: 'family', label: 'Family' },
    { id: 'poa', label: 'POA' },
    { id: 'billing', label: 'Billing' },
    { id: 'emergency', label: 'Emergency' },
  ];

  const handleEditToggle = () => {
    if (!isEditing) {
      setEditableData({ ...data[activeTab][0] });
    }
    setIsEditing(!isEditing);
  };

  const handleFieldChange = (label, value) => {
    setEditableData(prev => ({ ...prev, [label]: value }));
  };

  const handleSave = () => {
    const updatedData = { ...data };
    updatedData[activeTab][0] = { ...editableData };
    setData(updatedData);
    setIsEditing(false);
    console.log('✅ Updated data:', JSON.stringify(updatedData[activeTab][0], null, 4));
  };

  const renderModal = () => {
    switch (activeTab) {
      case 'family': return <FamilyModal show={showModal} onClose={() => setShowModal(false)} />;
      case 'emergency': return <EmergencyModal show={showModal} onClose={() => setShowModal(false)} />;
      default: return null;
    }
  };

  const renderFields = () => {
    return data[activeTab].map((entry, index) => (
      <Section key={index} title={`${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Contact ${index + 1}`}>
        {Object.keys(entry).map((label) => (
          <FieldCard
            key={label}
            label={label}
            value={isEditing ? editableData[label] : entry[label]}
            isEditing={isEditing && (activeTab === 'poa' || activeTab === 'billing')}
            onChange={handleFieldChange}
          />
        ))}
      </Section>
    ));
  };

  return (
    <div className="w-full h-[70vh] overflow-auto px-10 py-6 bg-white rounded-lg">
      {/* Tabs */}
      <div className="flex flex-wrap border-b border-gray-300 mb-4 sticky top-0 left-0 z-10 bg-white">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`px-4 py-2 mr-2 text-sm font-medium rounded-t-md ${
              activeTab === tab.id
                ? 'bg-blue-100 text-blue-700 border-b-2 border-blue-500'
                : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
            }`}
            onClick={() => {
              setActiveTab(tab.id);
              setIsEditing(false);
            }}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 mb-4">
        {activeTab === 'family' || activeTab === 'emergency' ? (
          <button onClick={() => setShowModal(true)} className="bg-[#261a6e] cursor-pointer text-white px-4 py-2 text-sm font-semibold rounded-md">
            Add a Member
          </button>
        ) : (
          <>
            <button onClick={handleEditToggle} className="bg-[#261a6e] cursor-pointer text-white px-4 py-2 text-sm font-semibold rounded-md">
              {isEditing ? 'Cancel' : 'Edit Details'}
            </button>
            {isEditing && (
              <button onClick={handleSave} className="bg-green-600 text-white px-4 py-2 text-sm font-semibold rounded-md">
                Save
              </button>
            )}
          </>
        )}
      </div>

      {/* Content */}
      {renderFields()}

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
  const [errors, setErrors] = useState({});

  const requiredFields = {
    data: ['firstName', 'lastName', 'relationship'],
    communication: ['method', 'time', 'frequency'],
  };

  const handleChange = (key, value) => {
    setData(prev => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors(prev => ({ ...prev, [key]: null }));
    }
  };

  const handleCommChange = (key, value) => {
    setCommunication(prev => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors(prev => ({ ...prev, [key]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    let isValid = true;

    // Validate Family Member Info
    requiredFields.data.forEach(field => {
      if (!data[field].trim()) {
        newErrors[field] = `${field.replace(/([A-Z])/g, ' $1').trim()} is required.`;
        isValid = false;
      }
    });

    // Validate Communication Preferences
    requiredFields.communication.forEach(field => {
      if (!communication[field].trim()) {
        newErrors[field] = `${field.replace(/([A-Z])/g, ' $1').trim()} is required.`;
        isValid = false;
      }
    });

    setErrors(newErrors);
    return isValid;
  };

  const handleSave = () => {
    if (!validateForm()) {
      return;
    }
    
    console.log('Family Data:', JSON.stringify(data, null, 4), 'Communication Pref:', JSON.stringify(communication, null, 4));
    onClose();
  };

  const getLabel = (key) => {
    const capitalizedLabel = key.replace(/([A-Z])/g, ' $1').trim();
    if (requiredFields.data.includes(key) || requiredFields.communication.includes(key)) {
        return `${capitalizedLabel} *`;
    }
    return capitalizedLabel;
  }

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
                  className={`retro-input ${errors[key] && 'border-red-500'}`}/>
                {errors[key] && <span className='text-red-500 text-[12px]'>{errors[key]}</span>}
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
                  className={`retro-input ${errors[key] && 'border-red-500'}`}
                />
                {errors[key] && <span className='text-red-500 text-[12px]'>{errors[key]}</span>}
              </div>
            ))}
          </fieldset>
        </div>

    </RetroModal>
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

  const [errors, setErrors] = useState({});

  const requiredFields = {
    data: ['fullName', 'relationship', 'phone'],
    communication: ['method', 'time', 'frequency'],
  };

  const handleChange = (key, value) => {
    setData(prev => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors(prev => ({ ...prev, [key]: null }));
    }
  };

  const handleCommChange = (key, value) => {
    setCommunication(prev => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors(prev => ({ ...prev, [key]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    let isValid = true;

    // Validate Emergency Contact fields
    requiredFields.data.forEach(field => {
      if (!data[field].trim()) {
        newErrors[field] = `${field.replace(/([A-Z])/g, ' $1').trim()} is required.`;
        isValid = false;
      }
    });

    // Validate Communication Preferences fields
    requiredFields.communication.forEach(field => {
      if (!communication[field].trim()) {
        newErrors[field] = `${field.replace(/([A-Z])/g, ' $1').trim()} is required.`;
        isValid = false;
      }
    });

    setErrors(newErrors);
    return isValid;
  };

  const handleSave = () => {
    if (!validateForm()) {
      return;
    }
    
    console.log('Emergency Data:', JSON.stringify(data, null, 4), 'Communication Pref:', JSON.stringify(communication, null, 4));
    onClose();
  };

  const getLabel = (key) => {
    const capitalizedLabel = key.replace(/([A-Z])/g, ' $1').trim();
    if (requiredFields.data.includes(key) || requiredFields.communication.includes(key)) {
        return `${capitalizedLabel} *`;
    }
    return capitalizedLabel;
  }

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
                  className={`retro-input ${errors[key] && 'border-red-500' }`}
                />
                {errors[key] && <span className='text-red-500 text-[12px]'>{errors[key]}</span>}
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
                  className={`retro-input ${errors[key] && 'border-red-500' }`}/>
                {errors[key] && <span className='text-red-500 text-[12px]'>{errors[key]}</span>}
              </div>
            ))}
          </fieldset>
        </div>

    </RetroModal>
  );
};



