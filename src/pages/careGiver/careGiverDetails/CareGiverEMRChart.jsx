import React, { useState } from 'react';

const CareGiverEMRChart = () => {
  const [activeTab, setActiveTab] = useState('assigned-clients');
  
  // Sample data - in a real application, this would come from an API or database
  const clients = [
    { id: 1, name: 'John Doe', age: 72, room: '101', priority: 'High' },
    { id: 2, name: 'Jane Smith', age: 65, room: '102', priority: 'Medium' },
    { id: 3, name: 'Robert Johnson', age: 80, room: '103', priority: 'High' },
    { id: 4, name: 'Maria Garcia', age: 68, room: '104', priority: 'Low' }
  ];
  
  const careHistory = [
    { id: 1, clientName: 'John Doe', date: '2025-03-07', duration: '2 hours', caregiver: 'Sarah Williams' },
    { id: 2, clientName: 'Jane Smith', date: '2025-03-07', duration: '1 hour', caregiver: 'Sarah Williams' },
    { id: 3, clientName: 'John Doe', date: '2025-03-06', duration: '1.5 hours', caregiver: 'Michael Brown' }
  ];
  
  const treatments = [
    { id: 1, clientName: 'John Doe', treatment: 'Wound dressing', date: '2025-03-07', notes: 'Changed dressing on left leg' },
    { id: 2, clientName: 'Jane Smith', treatment: 'Physical therapy', date: '2025-03-07', notes: 'Completed 15 min of assisted walking' },
    { id: 3, clientName: 'Robert Johnson', treatment: 'IV medication', date: '2025-03-07', notes: 'Administered as prescribed' }
  ];
  
  const vitalSigns = [
    { id: 1, clientName: 'John Doe', date: '2025-03-07', time: '09:15', bp: '130/85', pulse: 72, temp: '98.6°F', respRate: 16, oxygenSat: '96%' },
    { id: 2, clientName: 'Jane Smith', date: '2025-03-07', time: '10:30', bp: '125/75', pulse: 68, temp: '98.2°F', respRate: 14, oxygenSat: '98%' }
  ];
  
  const medications = [
    { id: 1, clientName: 'John Doe', medication: 'Lisinopril', dosage: '10mg', time: '08:00', date: '2025-03-07', administered: true },
    { id: 2, clientName: 'John Doe', medication: 'Metformin', dosage: '500mg', time: '08:00', date: '2025-03-07', administered: true },
    { id: 3, clientName: 'Jane Smith', medication: 'Simvastatin', dosage: '20mg', time: '20:00', date: '2025-03-06', administered: true }
  ];
  
  const incidents = [
    { id: 1, clientName: 'Robert Johnson', date: '2025-03-05', time: '15:45', type: 'Fall', description: 'Client fell while attempting to get out of bed unassisted', action: 'Assessed for injuries, none found. Reminded client to use call button' },
    { id: 2, clientName: 'Jane Smith', date: '2025-03-04', time: '13:20', type: 'Medication Refusal', description: 'Client refused to take afternoon medications', action: 'Explained importance of medication. Will attempt again in 1 hour.' }
  ];
  
  const notes = [
    { id: 1, clientName: 'John Doe', date: '2025-03-07', note: 'Client showing improvement in mobility. Appetite has increased since yesterday.' },
    { id: 2, clientName: 'Jane Smith', date: '2025-03-07', note: 'Client complained of mild headache. Administered Tylenol as per PRN orders.' },
    { id: 3, clientName: 'Robert Johnson', date: '2025-03-07', note: 'No changes in condition. Continues to require assistance with all ADLs.' }
  ];
  
  // Tab content rendering functions
  const renderAssignedClients = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white">
        <thead>
          <tr className="bg-blue-100">
            <th className="py-2 px-4 border-b text-left">Name</th>
            <th className="py-2 px-4 border-b text-left">Age</th>
            <th className="py-2 px-4 border-b text-left">Room</th>
            <th className="py-2 px-4 border-b text-left">Priority</th>
            <th className="py-2 px-4 border-b text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {clients.map(client => (
            <tr key={client.id} className="hover:bg-gray-50">
              <td className="py-2 px-4 border-b">{client.name}</td>
              <td className="py-2 px-4 border-b">{client.age}</td>
              <td className="py-2 px-4 border-b">{client.room}</td>
              <td className="py-2 px-4 border-b">
                <span className={`px-2 py-1 rounded-full text-xs ${
                  client.priority === 'High' ? 'bg-red-100 text-red-800' : 
                  client.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' : 
                  'bg-green-100 text-green-800'
                }`}>
                  {client.priority}
                </span>
              </td>
              <td className="py-2 px-4 border-b">
                <button className="bg-blue-500 hover:bg-blue-600 text-white py-1 px-3 rounded-md text-sm">
                  View Details
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
  
  const renderCareHistory = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white">
        <thead>
          <tr className="bg-blue-100">
            <th className="py-2 px-4 border-b text-left">Client</th>
            <th className="py-2 px-4 border-b text-left">Date</th>
            <th className="py-2 px-4 border-b text-left">Duration</th>
            <th className="py-2 px-4 border-b text-left">Caregiver</th>
            <th className="py-2 px-4 border-b text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {careHistory.map(session => (
            <tr key={session.id} className="hover:bg-gray-50">
              <td className="py-2 px-4 border-b">{session.clientName}</td>
              <td className="py-2 px-4 border-b">{session.date}</td>
              <td className="py-2 px-4 border-b">{session.duration}</td>
              <td className="py-2 px-4 border-b">{session.caregiver}</td>
              <td className="py-2 px-4 border-b">
                <button className="bg-blue-500 hover:bg-blue-600 text-white py-1 px-3 rounded-md text-sm">
                  View Details
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
  
  const renderTreatments = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white">
        <thead>
          <tr className="bg-blue-100">
            <th className="py-2 px-4 border-b text-left">Client</th>
            <th className="py-2 px-4 border-b text-left">Treatment</th>
            <th className="py-2 px-4 border-b text-left">Date</th>
            <th className="py-2 px-4 border-b text-left">Notes</th>
          </tr>
        </thead>
        <tbody>
          {treatments.map(treatment => (
            <tr key={treatment.id} className="hover:bg-gray-50">
              <td className="py-2 px-4 border-b">{treatment.clientName}</td>
              <td className="py-2 px-4 border-b">{treatment.treatment}</td>
              <td className="py-2 px-4 border-b">{treatment.date}</td>
              <td className="py-2 px-4 border-b">{treatment.notes}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
  
  const renderVitalSigns = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white">
        <thead>
          <tr className="bg-blue-100">
            <th className="py-2 px-4 border-b text-left">Client</th>
            <th className="py-2 px-4 border-b text-left">Date</th>
            <th className="py-2 px-4 border-b text-left">Time</th>
            <th className="py-2 px-4 border-b text-left">BP</th>
            <th className="py-2 px-4 border-b text-left">Pulse</th>
            <th className="py-2 px-4 border-b text-left">Temp</th>
            <th className="py-2 px-4 border-b text-left">Resp Rate</th>
            <th className="py-2 px-4 border-b text-left">O₂ Sat</th>
          </tr>
        </thead>
        <tbody>
          {vitalSigns.map(vital => (
            <tr key={vital.id} className="hover:bg-gray-50">
              <td className="py-2 px-4 border-b">{vital.clientName}</td>
              <td className="py-2 px-4 border-b">{vital.date}</td>
              <td className="py-2 px-4 border-b">{vital.time}</td>
              <td className="py-2 px-4 border-b">{vital.bp}</td>
              <td className="py-2 px-4 border-b">{vital.pulse}</td>
              <td className="py-2 px-4 border-b">{vital.temp}</td>
              <td className="py-2 px-4 border-b">{vital.respRate}</td>
              <td className="py-2 px-4 border-b">{vital.oxygenSat}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-4 flex justify-end">
        <button className="bg-green-500 hover:bg-green-600 text-white py-1 px-3 rounded-md text-sm">
          + Add New Reading
        </button>
      </div>
    </div>
  );
  
  const renderMedications = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white">
        <thead>
          <tr className="bg-blue-100">
            <th className="py-2 px-4 border-b text-left">Client</th>
            <th className="py-2 px-4 border-b text-left">Medication</th>
            <th className="py-2 px-4 border-b text-left">Dosage</th>
            <th className="py-2 px-4 border-b text-left">Time</th>
            <th className="py-2 px-4 border-b text-left">Date</th>
            <th className="py-2 px-4 border-b text-left">Status</th>
          </tr>
        </thead>
        <tbody>
          {medications.map(med => (
            <tr key={med.id} className="hover:bg-gray-50">
              <td className="py-2 px-4 border-b">{med.clientName}</td>
              <td className="py-2 px-4 border-b">{med.medication}</td>
              <td className="py-2 px-4 border-b">{med.dosage}</td>
              <td className="py-2 px-4 border-b">{med.time}</td>
              <td className="py-2 px-4 border-b">{med.date}</td>
              <td className="py-2 px-4 border-b">
                <span className={`px-2 py-1 rounded-full text-xs ${
                  med.administered ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {med.administered ? 'Administered' : 'Pending'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-4 flex justify-end">
        <button className="bg-green-500 hover:bg-green-600 text-white py-1 px-3 rounded-md text-sm">
          + Record Administration
        </button>
      </div>
    </div>
  );
  
  const renderIncidents = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white">
        <thead>
          <tr className="bg-blue-100">
            <th className="py-2 px-4 border-b text-left">Client</th>
            <th className="py-2 px-4 border-b text-left">Date</th>
            <th className="py-2 px-4 border-b text-left">Time</th>
            <th className="py-2 px-4 border-b text-left">Type</th>
            <th className="py-2 px-4 border-b text-left">Description</th>
            <th className="py-2 px-4 border-b text-left">Action Taken</th>
          </tr>
        </thead>
        <tbody>
          {incidents.map(incident => (
            <tr key={incident.id} className="hover:bg-gray-50">
              <td className="py-2 px-4 border-b">{incident.clientName}</td>
              <td className="py-2 px-4 border-b">{incident.date}</td>
              <td className="py-2 px-4 border-b">{incident.time}</td>
              <td className="py-2 px-4 border-b">
                <span className={`px-2 py-1 rounded-full text-xs ${
                  incident.type === 'Fall' ? 'bg-red-100 text-red-800' : 
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {incident.type}
                </span>
              </td>
              <td className="py-2 px-4 border-b">{incident.description}</td>
              <td className="py-2 px-4 border-b">{incident.action}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-4 flex justify-end">
        <button className="bg-red-500 hover:bg-red-600 text-white py-1 px-3 rounded-md text-sm">
          + Report New Incident
        </button>
      </div>
    </div>
  );
  
  const renderNotes = () => (
    <div>
      {notes.map(note => (
        <div key={note.id} className="mb-4 p-4 border rounded-lg bg-white">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-medium">{note.clientName}</h3>
            <span className="text-sm text-gray-500">{note.date}</span>
          </div>
          <p className="text-gray-700">{note.note}</p>
        </div>
      ))}
      <div className="mt-4">
        <textarea 
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
          rows="4" 
          placeholder="Add a new clinical note..."
        ></textarea>
        <div className="mt-2 flex justify-end">
          <button className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-md">
            Save Note
          </button>
        </div>
      </div>
    </div>
  );
  
  // Render appropriate content based on active tab
  const renderTabContent = () => {
    switch(activeTab) {
      case 'assigned-clients':
        return renderAssignedClients();
      case 'care-history':
        return renderCareHistory();
      case 'treatments':
        return renderTreatments();
      case 'vital-signs':
        return renderVitalSigns();
      case 'medications':
        return renderMedications();
      case 'incidents':
        return renderIncidents();
      case 'notes':
        return renderNotes();
      default:
        return renderAssignedClients();
    }
  };
  
  return (
    <div className="max-w-6xl mx-auto p-4 bg-gray-50 min-h-screen">
      <header className="bg-white p-4 rounded-lg shadow-md mb-6">
        <h1 className="text-2xl font-bold text-blue-800">EMR/CHART</h1>
        <p className="text-gray-600">Electronic Medical Record / Caregiver's Logs</p>
      </header>
      
      {/* Navigation Tabs */}
      <div className="flex overflow-x-auto mb-6">
        <button 
          className={`px-4 py-2 font-medium border-b-2 whitespace-nowrap ${activeTab === 'assigned-clients' ? 'border-blue-500 text-blue-600' : 'border-transparent hover:border-gray-300'}`}
          onClick={() => setActiveTab('assigned-clients')}
        >
          Assigned Clients
        </button>
        <button 
          className={`px-4 py-2 font-medium border-b-2 whitespace-nowrap ${activeTab === 'care-history' ? 'border-blue-500 text-blue-600' : 'border-transparent hover:border-gray-300'}`}
          onClick={() => setActiveTab('care-history')}
        >
          Care History
        </button>
        <button 
          className={`px-4 py-2 font-medium border-b-2 whitespace-nowrap ${activeTab === 'treatments' ? 'border-blue-500 text-blue-600' : 'border-transparent hover:border-gray-300'}`}
          onClick={() => setActiveTab('treatments')}
        >
          Provided Treatments
        </button>
        <button 
          className={`px-4 py-2 font-medium border-b-2 whitespace-nowrap ${activeTab === 'vital-signs' ? 'border-blue-500 text-blue-600' : 'border-transparent hover:border-gray-300'}`}
          onClick={() => setActiveTab('vital-signs')}
        >
          Vital Signs
        </button>
        <button 
          className={`px-4 py-2 font-medium border-b-2 whitespace-nowrap ${activeTab === 'medications' ? 'border-blue-500 text-blue-600' : 'border-transparent hover:border-gray-300'}`}
          onClick={() => setActiveTab('medications')}
        >
          Medication Log
        </button>
        <button 
          className={`px-4 py-2 font-medium border-b-2 whitespace-nowrap ${activeTab === 'incidents' ? 'border-blue-500 text-blue-600' : 'border-transparent hover:border-gray-300'}`}
          onClick={() => setActiveTab('incidents')}
        >
          Incident Reports
        </button>
        <button 
          className={`px-4 py-2 font-medium border-b-2 whitespace-nowrap ${activeTab === 'notes' ? 'border-blue-500 text-blue-600' : 'border-transparent hover:border-gray-300'}`}
          onClick={() => setActiveTab('notes')}
        >
          Clinical Notes
        </button>
      </div>
      
      {/* Content */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        {renderTabContent()}
      </div>
    </div>
  );
};

export default CareGiverEMRChart;