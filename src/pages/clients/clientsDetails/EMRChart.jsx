import React, { useState } from 'react';

const EMRChart = () => {
  const [activeTab, setActiveTab] = useState('my-profile');
  
  // Sample client data - in a real application, this would come from an API
  const clientInfo = {
    id: 1,
    name: 'John Doe',
    age: 72,
    dob: '1953-05-15',
    address: '123 Main Street, Anytown, USA',
    phone: '(555) 123-4567',
    emergency: 'Mary Doe (Wife) - (555) 987-6543',
    primaryCaregiver: 'Sarah Williams',
    primaryDoctor: 'Dr. Robert Chen',
    insurance: 'Medicare + Supplemental'
  };
  
  const medications = [
    { id: 1, name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily', purpose: 'Blood pressure', instructions: 'Take in the morning with food' },
    { id: 2, name: 'Metformin', dosage: '500mg', frequency: 'Twice daily', purpose: 'Diabetes', instructions: 'Take with breakfast and dinner' },
    { id: 3, name: 'Simvastatin', dosage: '20mg', frequency: 'Once daily', purpose: 'Cholesterol', instructions: 'Take in the evening' },
    { id: 4, name: 'Aspirin', dosage: '81mg', frequency: 'Once daily', purpose: 'Heart health', instructions: 'Take with food' }
  ];
  
  const treatmentHistory = [
    { id: 1, date: '2025-03-07', treatment: 'Wound dressing', caregiver: 'Sarah Williams', notes: 'Changed dressing on left leg. Healing well.' },
    { id: 2, date: '2025-03-05', treatment: 'Physical therapy', caregiver: 'James Wilson', notes: 'Completed 15 min of assisted walking. Improving gait stability.' },
    { id: 3, date: '2025-03-03', treatment: 'Wound dressing', caregiver: 'Sarah Williams', notes: 'Changed dressing on left leg. Some improvement noted.' }
  ];
  
  const vitalHistory = [
    { id: 1, date: '2025-03-07', time: '09:15', bp: '130/85', pulse: 72, temp: '98.6°F', weightLbs: 165 },
    { id: 2, date: '2025-03-05', time: '10:30', bp: '135/82', pulse: 75, temp: '98.4°F', weightLbs: 166 },
    { id: 3, date: '2025-03-03', time: '09:00', bp: '140/88', pulse: 78, temp: '98.7°F', weightLbs: 167 }
  ];
  
  const documents = [
    { id: 1, title: 'Care Plan Summary', date: '2025-02-15', type: 'PDF' },
    { id: 2, title: 'Medication List', date: '2025-03-01', type: 'PDF' },
    { id: 3, title: 'Exercise Instructions', date: '2025-03-05', type: 'PDF' },
    { id: 4, title: 'Dietary Guidelines', date: '2025-02-20', type: 'PDF' }
  ];
  
  // Render functions for each tab
  const renderProfile = () => (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start gap-6">
        <div className="bg-gray-100 h-32 w-32 rounded-full flex items-center justify-center">
          <span className="text-4xl text-gray-400">JD</span>
        </div>
        <div>
          <h2 className="text-xl font-semibold">
            {clientInfo.name}
          </h2>
          <p className="text-gray-600 text-sm">Age: {clientInfo.age} • DOB: {clientInfo.dob}</p>
          <p className="text-gray-600 text-sm mt-2">Primary Caregiver: {clientInfo.primaryCaregiver}</p>
          <p className="text-gray-600 text-sm">Primary Physician: {clientInfo.primaryDoctor}</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="font-medium text-blue-800 mb-2 text-sm">Contact Information</h3>
          <p className="mb-1 text-xs"><span className="font-medium">Address:</span> {clientInfo.address}</p>
          <p className="mb-1 text-xs"><span className="font-medium">Phone:</span> {clientInfo.phone}</p>
          <p className="text-xs"><span className="font-medium">Emergency Contact:</span> {clientInfo.emergency}</p>
        </div>
        
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="font-medium text-blue-800 mb-2 text-sm">Insurance Information</h3>
          <p className="mb-1 text-xs"><span className="font-medium">Primary Insurance:</span> {clientInfo.insurance}</p>
          <p className="text-xs"><span className="font-medium">Member ID:</span> ********4567</p>
        </div>
      </div>
      
      <div>
        <h3 className="font-medium text-blue-800 mb-2 text-sm">Preferences & Notes</h3>
        <div className="border rounded-lg p-4">
          <p className="mb-2 text-xs">• Prefers morning appointments when possible</p>
          <p className="mb-2 text-xs">• Has a cat in the home</p>
          <p className="text-xs">• Prefers to be addressed as "Mr. Doe"</p>
        </div>
      </div>
    </div>
  );
  
  const renderMedications = () => (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold">My Medications</h2>
      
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
        <button className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-md text-xs">
          Request Refill
        </button>
      </div>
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
        <p className="text-green-800 text-xs">Your wound healing has shown steady improvement over the past two weeks. Continue to follow the wound care instructions and keep the area clean and dry.</p>
      </div>
    </div>
  );
  
  const renderVitals = () => (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold">My Health Metrics</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border rounded-lg p-4 text-center">
          <h3 className="text-gray-500 text-xs uppercase">Blood Pressure</h3>
          <p className="text-2xl font-bold text-blue-600 my-2">130/85</p>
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
          <p className="text-2xl font-bold text-blue-600 my-2">165 lbs</p>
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
      
      <div className="flex justify-end">
        <button className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-md text-xs">
          Track New Reading
        </button>
      </div>
    </div>
  );
  
  const renderDocuments = () => (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold">My Documents</h2>
      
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
    <div className="max-full px-10 overflow-auto h-[70vh]  mx-auto p-4 bg-gray-50 ">
      {/* Navigation Tabs */}
      <div className="flex overflow-x-auto mb-6">
        <button 
          className={`px-4 py-2 font-medium border-b-2 whitespace-nowrap text-sm ${activeTab === 'my-profile' ? 'border-blue-500 text-blue-600' : 'border-transparent hover:border-gray-300'}`}
          onClick={() => setActiveTab('my-profile')}
        >
          My Profile
        </button>
        <button 
          className={`px-4 py-2 font-medium border-b-2 whitespace-nowrap text-sm ${activeTab === 'medications' ? 'border-blue-500 text-blue-600' : 'border-transparent hover:border-gray-300'}`}
          onClick={() => setActiveTab('medications')}
        >
          Medications
        </button>
        <button 
          className={`px-4 py-2 font-medium border-b-2 whitespace-nowrap text-sm ${activeTab === 'treatments' ? 'border-blue-500 text-blue-600' : 'border-transparent hover:border-gray-300'}`}
          onClick={() => setActiveTab('treatments')}
        >
          Treatments
        </button>
        <button 
          className={`px-4 py-2 font-medium border-b-2 whitespace-nowrap text-sm ${activeTab === 'vitals' ? 'border-blue-500 text-blue-600' : 'border-transparent hover:border-gray-300'}`}
          onClick={() => setActiveTab('vitals')}
        >
          Vital Signs
        </button>
        <button 
          className={`px-4 py-2 font-medium border-b-2 whitespace-nowrap text-sm ${activeTab === 'documents' ? 'border-blue-500 text-blue-600' : 'border-transparent hover:border-gray-300'}`}
          onClick={() => setActiveTab('documents')}
        >
          Documents
        </button>
      </div>
      
      {/* Content */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        {renderTabContent()}
      </div>
    </div>
  );
};

export default EMRChart;

