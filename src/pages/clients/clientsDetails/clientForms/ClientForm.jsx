import React, { useState } from 'react';
import PersonalInfo from './PersonalInfo';
import AddressInfo from './AddressInfo';
import HealthOverview from './HealthOverview';
// Import other section components as you create them

const initialFormData = {
  // Client Profile Fields
  firstName: '',
  middleName: '',
  lastName: '',
  email: '',
  userName: '',
  phone: '',
  timeZone: '',
  dateOfBirth: '',
  gender: '',
  password: '',
  chatName: '',

  // Location Fields (Simplified for this example)
  location: {
    name: '',
    description: '',
    latitude: '',
    longitude: '',
    region: '',
    city: '',
    state: '',
    countryName: '',
  },

  // Address Fields
  address: {
    street: '',
    apartment: '',
    city: '',
    state: '',
    country: '',
    postalCode: '',
    addressLine1: '',
    addressLine2: ''
  },
  
  // Client Responsible Party (Empty/Simplified for initial state)
  clientResponsibleParty: {
    clientFamilyMembers: [],
    powerOfAntony: {},
    billingDetails: {},
    communicationPrefs: [{ method: '', time: '', frequency: '', instructions: '' }],
    emergencyContacts: [],
  },

  // Health History Overview (Simplified for initial state)
  clientHealthHistory: {
    reasonForSeekingHomeCare: '',
    presentingHealthStatus: '',
    tobaccoUse: 'No',
    packsPerDay: 0,
    yearsSmoked: 0,
    alcoholIntake: 'No',
    drinksPerDay: 0,
    drugUse: 'No',
    recreationalDrugDescription: '',
    deniesAll: true,
    clientMedicalHistorys: [],
    chronicIllnesses: [],
    allergys: [],
    childhoodIllnesses: [],
    clientPreviousMedicalCondition: {},
    // ... many other nested health fields
  },
  
  // Medications, Vitals, Attachments (Simplified)
  clientMedications: [],
  clientVitals: [{}],
  clientAttachments: [],
};

const ClientForm = ({ clientData }) => {
  // Initialize state using data from prop if available, otherwise use initialFormData
  const [formData, setFormData] = useState(() => {
    // This is a simplified merge, a real app would need a deep-merge function
    const initial = { ...initialFormData };
    if (clientData?.profile) {
      initial.firstName = clientData.profile.firstName ?? '';
      initial.email = clientData.profile.email ?? '';
      // ... map all other top-level fields from clientData
    }
    // A function to accurately construct the final requestBody structure from clientData
    // would be necessary for full data pre-population.
    return initial;
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleNestedChange = (section, field, value) => {
    setFormData(prevData => ({
      ...prevData,
      [section]: {
        ...prevData[section],
        [field]: value,
      },
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitting data:', formData);
    // Here you would construct the final requestBody object
    // using formData and then send it to your API.
    alert('Form data logged to console. Check the structure.');
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-50 shadow-xl rounded-lg">
      <h1 className="text-3xl font-bold text-indigo-700 mb-8 border-b pb-2">Client Full Profile Enrollment</h1>
      <form onSubmit={handleSubmit} className="space-y-10">

        {/* Section 1: Personal Information */}
        <PersonalInfo 
          formData={formData} 
          handleChange={handleChange} 
        />
        
        {/* Section 2: Address Information */}
        <AddressInfo 
          formData={formData.address} 
          handleNestedChange={(field, value) => handleNestedChange('address', field, value)} 
        />

        {/* Section 3: Health Overview & Habits */}
        <HealthOverview
          formData={formData.clientHealthHistory}
          handleNestedChange={(field, value) => handleNestedChange('clientHealthHistory', field, value)}
        />
        
        {/*
        ... Add components for other sections:
        - Responsible Party
        - Medical History Details (Chronic Illnesses, Allergies, etc.)
        - Medications
        - Vitals
        - Attachments
        */}

        <div className="flex justify-end pt-6 border-t mt-8">
          <button 
            type="submit"
            className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition duration-150 ease-in-out"
          >
            Save Client Profile
          </button>
        </div>
      </form>
    </div>
  );
};

export default ClientForm;