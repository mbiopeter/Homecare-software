import React, { useState, useRef } from 'react';
import NewClientCardPop from '../NewClientCardPop';
import RefillMedicationCardPop from '../RefillMedicationCardPop';
import VitalCardPop from '../VitalCardPop';

const ClientProfile = () => {
  const [activeTab, setActiveTab] = useState('my-profile');
  const [isEditMode, setIsEditMode] = useState(false);
  const contentRef = useRef(null);
  
  // Client data that would normally come from API/database
  const clientData = {
    firstName: "Johnny",
    lastName: "Cash",
    fullName: "Johnny Cash",
    gender: "Male",
    dob: "04/15/1960",
    age: "64",
    ssn: "XXX-XX-XXXX",
    phone: "(555) 123-4567",
    email: "johnny.cash@example.com",
    address: "1659 Woodland Avenue W",
    city: "Nashville",
    state: "TN",
    zip: "37203",
    language: "English",
    emergencyContact: {
      name: "June Carter",
      relationship: "Spouse",
      phone: "(555) 987-6543"
    },
    physician: {
      name: "Dr. Robert Smith",
      phone: "(555) 456-7890"
    },
    medicalConditions: ["Hypertension", "Arthritis"],
    medications: ["Lisinopril 10mg", "Metoprolol 25mg", "Naproxen 500mg"],
    allergies: "Penicillin, Sulfa drugs",
    insurance: {
      provider: "BlueCross BlueShield",
      policyNumber: "BCB123456789"
    },
    caregiver: "Maria Johnson"
  };

  // Sample data for EMR features
  const [medications, setMedications] = useState([
    { id: 1, name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily', purpose: 'Blood pressure', instructions: 'Take in the morning with food' },
    { id: 2, name: 'Metoprolol', dosage: '25mg', frequency: 'Twice daily', purpose: 'Heart rate', instructions: 'Take with breakfast and dinner' },
    { id: 3, name: 'Naproxen', dosage: '500mg', frequency: 'As needed', purpose: 'Arthritis', instructions: 'Take with food for pain' }
  ]);
  
  const treatmentHistory = [
    { id: 1, date: '2025-03-07', treatment: 'Physical therapy', caregiver: 'Maria Johnson', notes: 'Completed 20 min of assisted exercises for arthritis management.' },
    { id: 2, date: '2025-03-05', treatment: 'Blood pressure check', caregiver: 'Maria Johnson', notes: 'Blood pressure stable at 130/82.' },
    { id: 3, date: '2025-03-03', treatment: 'Fall risk assessment', caregiver: 'James Wilson', notes: 'Low risk, no interventions needed at this time.' }
  ];
  
  const [vitalHistory, setVitalHistory] = useState([
    { id: 1, date: '2025-03-07', time: '09:15', bp: '130/82', pulse: 72, temp: '98.6°F', weightLbs: 178 },
    { id: 2, date: '2025-03-05', time: '10:30', bp: '132/84', pulse: 74, temp: '98.4°F', weightLbs: 179 },
    { id: 3, date: '2025-03-03', time: '09:00', bp: '134/86', pulse: 76, temp: '98.5°F', weightLbs: 180 }
  ]);
  
  const documents = [
    { id: 1, title: 'Care Plan Summary', date: '2025-02-15', type: 'PDF' },
    { id: 2, title: 'Medication List', date: '2025-03-01', type: 'PDF' },
    { id: 3, title: 'Physical Therapy Instructions', date: '2025-03-05', type: 'PDF' },
    { id: 4, title: 'Dietary Guidelines', date: '2025-02-20', type: 'PDF' }
  ];

  const toggleEditMode = () => {
    setIsEditMode(!isEditMode);
  };

  const handleInputChange = (e, field) => {
    const value = e.target.value;
    const updateNestedField = (obj, path, val) => {
      const keys = path.split('.');
      let current = obj;
      for (let i = 0; i < keys.length - 1; i++) {
        current = current[keys[i]];
      }
      current[keys[keys.length - 1]] = val;
      return { ...obj };
    };

    setClientData(prevData => updateNestedField(prevData, field, value));
  };

  const renderProfile = () => (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start gap-6 relative">
        <div className="bg-gray-100 h-32 w-32 rounded-full flex items-center justify-center">
          <img 
            src="https://images.pexels.com/photos/2790438/pexels-photo-2790438.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
            alt="Client Photo" 
            className="w-full h-full object-cover rounded-full"
          />
        </div>
        <div className="flex-1">
          <div className="flex items-center">
            <h2 className="text-xl font-semibold">
              {isEditMode ? (
                <div className="flex space-x-2">
                  <input 
                    type="text" 
                    value={clientData.firstName} 
                    onChange={(e) => handleInputChange(e, 'firstName')}
                    className="border rounded px-2 py-1 w-1/2"
                  />
                  <input 
                    type="text" 
                    value={clientData.lastName} 
                    onChange={(e) => handleInputChange(e, 'lastName')}
                    className="border rounded px-2 py-1 w-1/2"
                  />
                </div>
              ) : (
                `${clientData.firstName} ${clientData.lastName}`
              )}
            </h2>
            <button 
              onClick={toggleEditMode} 
              className="ml-4 text-gray-500 hover:text-gray-700">
              {isEditMode ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.379-8.379-2.828-2.828z" />
                </svg>
              )}
            </button>
          </div>
          {!isEditMode && (
            <>
              <p className="text-gray-600 text-sm">Age: {clientData.age} • DOB: {clientData.dob}</p>
              <p className="text-gray-600 text-sm mt-2">Primary Caregiver: {clientData.caregiver}</p>
              <p className="text-gray-600 text-sm">Primary Physician: {clientData.physician.name}</p>
            </>
          )}
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="font-medium text-blue-800 mb-2 text-sm">Contact Information</h3>
          {isEditMode ? (
            <div className="space-y-2">
              <input 
                type="text" 
                value={clientData.address} 
                onChange={(e) => handleInputChange(e, 'address')}
                className="border rounded px-2 py-1 w-full text-xs mb-1"
                placeholder="Address"
              />
              <div className="flex space-x-2">
                <input 
                  type="text" 
                  value={clientData.city} 
                  onChange={(e) => handleInputChange(e, 'city')}
                  className="border rounded px-2 py-1 w-1/2 text-xs"
                  placeholder="City"
                />
                <input 
                  type="text" 
                  value={clientData.state} 
                  onChange={(e) => handleInputChange(e, 'state')}
                  className="border rounded px-2 py-1 w-1/4 text-xs"
                  placeholder="State"
                />
                <input 
                  type="text" 
                  value={clientData.zip} 
                  onChange={(e) => handleInputChange(e, 'zip')}
                  className="border rounded px-2 py-1 w-1/4 text-xs"
                  placeholder="Zip"
                />
              </div>
              <input 
                type="text" 
                value={clientData.phone} 
                onChange={(e) => handleInputChange(e, 'phone')}
                className="border rounded px-2 py-1 w-full text-xs"
                placeholder="Phone"
              />
            </div>
          ) : (
            <>
              <p className="mb-1 text-xs"><span className="font-medium">Address:</span> {clientData.address}, {clientData.city}, {clientData.state} {clientData.zip}</p>
              <p className="mb-1 text-xs"><span className="font-medium">Phone:</span> {clientData.phone}</p>
            </>
          )}
          {!isEditMode && (
            <p className="text-xs"><span className="font-medium">Emergency Contact:</span> {clientData.emergencyContact.name} ({clientData.emergencyContact.relationship}) - {clientData.emergencyContact.phone}</p>
          )}
        </div>
        
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="font-medium text-blue-800 mb-2 text-sm">Insurance Information</h3>
          {isEditMode ? (
            <div className="space-y-2">
              <input 
                type="text" 
                value={clientData.insurance.provider} 
                onChange={(e) => handleInputChange(e, 'insurance.provider')}
                className="border rounded px-2 py-1 w-full text-xs mb-1"
                placeholder="Insurance Provider"
              />
              <input 
                type="text" 
                value={clientData.insurance.policyNumber} 
                onChange={(e) => handleInputChange(e, 'insurance.policyNumber')}
                className="border rounded px-2 py-1 w-full text-xs"
                placeholder="Policy Number"
              />
            </div>
          ) : (
            <>
              <p className="mb-1 text-xs"><span className="font-medium">Primary Insurance:</span> {clientData.insurance.provider}</p>
              <p className="text-xs"><span className="font-medium">Policy Number:</span> {clientData.insurance.policyNumber}</p>
            </>
          )}
        </div>
      </div>
      
      <div>
        <h3 className="font-medium text-blue-800 mb-2 text-sm">Preferences & Notes</h3>
        <div className="border rounded-lg p-4">
          {isEditMode ? (
            <div className="space-y-2">
              <input 
                type="text" 
                value={clientData.language} 
                onChange={(e) => handleInputChange(e, 'language')}
                className="border rounded px-2 py-1 w-full text-xs mb-1"
                placeholder="Language Preference"
              />
              <input 
                type="text" 
                value={clientData.allergies} 
                onChange={(e) => handleInputChange(e, 'allergies')}
                className="border rounded px-2 py-1 w-full text-xs"
                placeholder="Allergies"
              />
            </div>
          ) : (
            <>
              <p className="mb-2 text-xs">• Prefers morning appointments when possible</p>
              <p className="mb-2 text-xs">• Language preference: {clientData.language}</p>
              <p className="text-xs">• Allergies: {clientData.allergies}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );


  
  // Scroll to top of content area when changing tabs
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (contentRef.current) {
      contentRef.current.scrollTop = 0;
    }
  };

  // Function to scroll the content area
  const scrollContent = (direction) => {
    if (contentRef.current) {
      const scrollAmount = direction === 'up' ? -100 : 100;
      contentRef.current.scrollTop += scrollAmount;
    }
  };

  const [isRefillCardOpen, setIsRefillCardOpen] = useState(false);

  const handleOpenRefillCard = () => {
      setIsRefillCardOpen(true);
  };

  const handleCloseRefillCard = () => {
      setIsRefillCardOpen(false);
  };

  const handleSaveRefill = (refillData) => {
      // Add new client to the list
      const refill = {
          ...refillData,
          action: true
      };
      setMedications([...medications, refill]);
      setIsRefillCardOpen(false);
  };


  const [isVitalCardOpen, setIsVitalCardOpen] = useState(false);

  const handleOpenVitalCard = () => {
      setIsVitalCardOpen(true);
  };

  const handleCloseVitalCard = () => {
      setIsVitalCardOpen(false);
  };

  const handleSaveVital = (VitalData) => {
      // Add new client to the list
      const Vital = {
          ...VitalData,
          action: true
      };
      setVitalHistory([...vitalHistory, Vital]);
      setIsVitalCardOpen(false);
  };

  const renderMedications = () => (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold">Previous Medications</h2>
      
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border rounded-lg overflow-hidden">
          <thead className="bg-blue-50">
            <tr>
              <th className="py-3 px-4 text-left text-blue-800 text-sm">Medication</th>
              <th className="py-3 px-4 text-left text-blue-800 text-sm">Dosage</th>
              <th className="py-3 px-4 text-left text-blue-800 text-sm">Schedule</th>
              <th className="py-3 px-4 text-left text-blue-800 text-sm">Purpose</th>
              <th className="py-3 px-4 text-left text-blue-800 text-sm">Instructions</th>
            </tr>
          </thead>
          <tbody>
            {medications.map((med, index) => (
              <tr key={med.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="py-3 px-4 font-medium text-xs">{med.name}</td>
                <td className="py-3 px-4 text-xs">{med.dosage}</td>
                <td className="py-3 px-4 text-xs">{med.frequency}</td>
                <td className="py-3 px-4 text-xs">{med.purpose}</td>
                <td className="py-3 px-4 text-xs">{med.instructions}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>


      <h2 className="text-lg font-semibold">Current Medications</h2>
      
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border rounded-lg overflow-hidden">
          <thead className="bg-blue-50">
            <tr>
              <th className="py-3 px-4 text-left text-blue-800 text-sm">Medication</th>
              <th className="py-3 px-4 text-left text-blue-800 text-sm">Dosage</th>
              <th className="py-3 px-4 text-left text-blue-800 text-sm">Schedule</th>
              <th className="py-3 px-4 text-left text-blue-800 text-sm">Purpose</th>
              <th className="py-3 px-4 text-left text-blue-800 text-sm">Instructions</th>
            </tr>
          </thead>
          <tbody>
            {medications.map((med, index) => (
              <tr key={med.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="py-3 px-4 font-medium text-xs">{med.name}</td>
                <td className="py-3 px-4 text-xs">{med.dosage}</td>
                <td className="py-3 px-4 text-xs">{med.frequency}</td>
                <td className="py-3 px-4 text-xs">{med.purpose}</td>
                <td className="py-3 px-4 text-xs">{med.instructions}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <h3 className="font-medium text-yellow-800 mb-2 text-sm">Important Reminders</h3>
        <ul className="list-disc pl-5 space-y-1 text-yellow-800 text-xs">
          <li>Take all medications as prescribed</li>
          <li>Report any side effects to your caregiver</li>
          <li>Do not stop taking any medication without consulting your doctor</li>
          <li>Keep all medications out of reach of children</li>
        </ul>
      </div>
      
      <div className="flex justify-end">
        <button className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-md text-xs" onClick={handleOpenRefillCard}>
          Request Refill
        </button>
      </div>

      {isRefillCardOpen && (
          <div className="fixed inset-0 flex items-center justify-center z-[9999]">
              {/* Changed to a transparent background with blur and brightness for dimming */}
              <div className="fixed inset-0 bg-transparent backdrop-blur-xsm backdrop-brightness-30" onClick={handleCloseRefillCard}></div>
              <div className="relative bg-white rounded-lg shadow-lg w-[500px] max-h-[90vh] overflow-y-auto z-[10000]">
                  <RefillMedicationCardPop 
                      onClose={handleCloseRefillCard} 
                      onSave={handleSaveRefill} 
                  />
              </div>
          </div>
      )}
    </div>

  );
  
  const renderTreatments = () => (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold">Treatment History</h2>
      
      <div className="space-y-4">
        {treatmentHistory.map(treatment => (
          <div key={treatment.id} className="border rounded-lg p-4 hover:shadow-md transition duration-200">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-medium text-sm">{treatment.treatment}</h3>
                <p className="text-gray-600 text-xs">Provided by: {treatment.caregiver}</p>
              </div>
              <div className="text-right">
                <span className="bg-blue-100 text-blue-800 py-1 px-2 rounded text-xs">{treatment.date}</span>
              </div>
            </div>
            <div className="mt-3">
              <p className="text-gray-700 text-xs">{treatment.notes}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <h3 className="font-medium text-green-800 mb-2 text-sm">Your Progress</h3>
        <p className="text-green-800 text-xs">Your condition has shown steady improvement over the past two weeks. Continue to follow the treatment plan and complete prescribed exercises.</p>
      </div>
    </div>
  );

  
  
  const renderVitals = () => (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold">Vital Signs</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border rounded-lg p-4 text-center">
          <h3 className="text-gray-500 text-xs uppercase">Blood Pressure</h3>
          <p className="text-2xl font-bold text-blue-600 my-2">130/82</p>
          <p className="text-xs text-gray-500">Last recorded: Today</p>
        </div>
        
        <div className="bg-white border rounded-lg p-4 text-center">
          <h3 className="text-gray-500 text-xs uppercase">Heart Rate</h3>
          <p className="text-2xl font-bold text-blue-600 my-2">72 bpm</p>
          <p className="text-xs text-gray-500">Last recorded: Today</p>
        </div>
        
        <div className="bg-white border rounded-lg p-4 text-center">
          <h3 className="text-gray-500 text-xs uppercase">Temperature</h3>
          <p className="text-2xl font-bold text-blue-600 my-2">98.6°F</p>
          <p className="text-xs text-gray-500">Last recorded: Today</p>
        </div>
        
        <div className="bg-white border rounded-lg p-4 text-center">
          <h3 className="text-gray-500 text-xs uppercase">Weight</h3>
          <p className="text-2xl font-bold text-blue-600 my-2">178 lbs</p>
          <p className="text-xs text-gray-500">Last recorded: Today</p>
        </div>
      </div>
      
      <h3 className="text-base font-medium mt-6">Vital Signs History</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border rounded-lg overflow-hidden">
          <thead className="bg-gray-50">
            <tr>
              <th className="py-2 px-4 text-left text-xs">Date</th>
              <th className="py-2 px-4 text-left text-xs">Time</th>
              <th className="py-2 px-4 text-left text-xs">Blood Pressure</th>
              <th className="py-2 px-4 text-left text-xs">Pulse</th>
              <th className="py-2 px-4 text-left text-xs">Temperature</th>
              <th className="py-2 px-4 text-left text-xs">Weight</th>
            </tr>
          </thead>
          <tbody>
            {vitalHistory.map((vital, index) => (
              <tr key={vital.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="py-3 px-4 text-xs">{vital.date}</td>
                <td className="py-3 px-4 text-xs">{vital.time}</td>
                <td className="py-3 px-4 text-xs">{vital.bp}</td>
                <td className="py-3 px-4 text-xs">{vital.pulse}</td>
                <td className="py-3 px-4 text-xs">{vital.temp}</td>
                <td className="py-3 px-4 text-xs">{vital.weightLbs} lbs</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>


      <h3 className="text-base font-medium mt-6">Current Vital Signs</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border rounded-lg overflow-hidden">
          <thead className="bg-gray-50">
            <tr>
              <th className="py-2 px-4 text-left text-xs">Date</th>
              <th className="py-2 px-4 text-left text-xs">Time</th>
              <th className="py-2 px-4 text-left text-xs">Blood Pressure</th>
              <th className="py-2 px-4 text-left text-xs">Pulse</th>
              <th className="py-2 px-4 text-left text-xs">Temperature</th>
              <th className="py-2 px-4 text-left text-xs">Weight</th>
            </tr>
          </thead>
          <tbody>
            {vitalHistory.map((vital, index) => (
              <tr key={vital.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="py-3 px-4 text-xs">{vital.date}</td>
                <td className="py-3 px-4 text-xs">{vital.time}</td>
                <td className="py-3 px-4 text-xs">{vital.bp}</td>
                <td className="py-3 px-4 text-xs">{vital.pulse}</td>
                <td className="py-3 px-4 text-xs">{vital.temp}</td>
                <td className="py-3 px-4 text-xs">{vital.weightLbs} lbs</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="flex justify-end">
        <button className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-md text-xs" onClick={handleOpenVitalCard}>
          Track New Reading
        </button>
      </div>
      {isVitalCardOpen && (
          <div className="fixed inset-0 flex items-center justify-center z-[9999]">
              {/* Changed to a transparent background with blur and brightness for dimming */}
              <div className="fixed inset-0 bg-transparent backdrop-blur-xsm backdrop-brightness-30" onClick={handleCloseVitalCard}></div>
              <div className="relative bg-white rounded-lg shadow-lg w-[500px] max-h-[90vh] overflow-y-auto z-[10000]">
                  <VitalCardPop 
                      onClose={handleCloseVitalCard} 
                      onSave={handleSaveVital} 
                  />
              </div>
          </div>
      )}
    </div>
  );
  
  const renderDocuments = () => (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold">Documents</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {documents.map(doc => (
          <div key={doc.id} className="border rounded-lg p-4 hover:shadow-md transition duration-200">
            <div className="flex items-start">
              <div className="bg-blue-100 p-2 rounded">
                <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="font-medium text-sm">{doc.title}</h3>
                <p className="text-xs text-gray-500">{doc.date} • {doc.type}</p>
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <button className="text-blue-600 hover:text-blue-800 text-xs mr-3">
                View
              </button>
              <button className="text-gray-600 hover:text-gray-800 text-xs">
                Download
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 border-t pt-6">
        <h3 className="text-base font-medium mb-4">Upload Document</h3>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          <svg className="w-12 h-12 text-gray-400 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
          </svg>
          <p className="mt-2 text-gray-600 text-xs">Drag and drop files here, or click to select files</p>
          <button className="mt-4 bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded text-xs">
            Select Files
          </button>
        </div>
      </div>
    </div>
  );
  
  // Render appropriate content based on active tab
  const renderTabContent = () => {
    switch(activeTab) {
      case 'my-profile':
        return renderProfile();
      case 'medications':
        return renderMedications();
      case 'treatments':
        return renderTreatments();
      case 'vitals':
        return renderVitals();
      case 'documents':
        return renderDocuments();
      default:
        return renderProfile();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      
      {/* EMR Navigation Tabs - Also fixed */}
      <div className="flex overflow-x-auto bg-gray-50 border-b border-gray-300 shadow-sm">
        <button 
          className={`px-4 py-2 font-medium border-b-2 whitespace-nowrap text-sm ${activeTab === 'my-profile' ? 'border-blue-500 text-blue-600' : 'border-transparent hover:border-gray-300'}`}
          onClick={() => handleTabChange('my-profile')}
        >
          My Profile
        </button>
        <button 
          className={`px-4 py-2 font-medium border-b-2 whitespace-nowrap text-sm ${activeTab === 'medications' ? 'border-blue-500 text-blue-600' : 'border-transparent hover:border-gray-300'}`}
          onClick={() => handleTabChange('medications')}
        >
          Medications
        </button>
        <button 
          className={`px-4 py-2 font-medium border-b-2 whitespace-nowrap text-sm ${activeTab === 'treatments' ? 'border-blue-500 text-blue-600' : 'border-transparent hover:border-gray-300'}`}
          onClick={() => handleTabChange('treatments')}
        >
          Treatments History
        </button>
        <button 
          className={`px-4 py-2 font-medium border-b-2 whitespace-nowrap text-sm ${activeTab === 'vitals' ? 'border-blue-500 text-blue-600' : 'border-transparent hover:border-gray-300'}`}
          onClick={() => handleTabChange('vitals')}
        >
          Vital Signs
        </button>
        <button 
          className={`px-4 py-2 font-medium border-b-2 whitespace-nowrap text-sm ${activeTab === 'documents' ? 'border-blue-500 text-blue-600' : 'border-transparent hover:border-gray-300'}`}
          onClick={() => handleTabChange('documents')}
        >
          Documents
        </button>
      </div>
      
      {/* Main Content Area with Internal Scroll */}
      <div className="relative flex-1 flex flex-col overflow-hidden">
        {/* Internal toggle bar */}
        <div className="absolute right-4 top-2 z-10 bg-white rounded-full shadow-md flex flex-col border border-gray-200">
          <button 
            className="p-2 hover:bg-gray-100 rounded-t-full border-b border-gray-200"
            onClick={() => scrollContent('up')}
            aria-label="Scroll up"
          >
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7"></path>
            </svg>
          </button>
          <button 
            className="p-2 hover:bg-gray-100 rounded-b-full"
            onClick={() => scrollContent('down')}
            aria-label="Scroll down"
          >
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </button>
        </div>
        
        {/* Scrollable content area */}
        <div 
          ref={contentRef}
          className="flex-1 p-4 overflow-y-auto"
          style={{ maxHeight: 'calc(100vh - 150px)' }} // Adjust based on header and tabs height
        >
          <div className="bg-white p-6 rounded-lg shadow-md">
            {renderTabContent()}
          </div>
        </div>
      </div>
      
      {/* Footer - Fixed at bottom */}
      <footer className="bg-gray-200 p-1 text-center text-xs text-gray-600 border-t border-gray-300">
        <div>AxisCare • Copyright © 2025</div>
      </footer>
    </div>
  );
};

export default ClientProfile;

