import React, { useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';

const ClientNoteLogs = ({ clientId }) => {
  // State for the notes
  const [notes, setNotes] = useState({
    generalNotes: [],
    patientRequests: [],
    familyInputs: [],
    callLogs: [],
    healthConcerns: []
  });

  // State for active tab
  const [activeTab, setActiveTab] = useState('generalNotes');
  
  // Fetch notes for this client (mock implementation)
  useEffect(() => {
    // In a real app, you would fetch from your API
    const fetchNotes = async () => {
      try {
        // Mock API call
        // const response = await fetch(`/api/clients/${clientId}/notes`);
        // const data = await response.json();
        // setNotes(data);
        
        // For demo purposes, using mock data
        setNotes({
          generalNotes: [
            { id: 1, content: 'Client was in good spirits today', timestamp: new Date(), author: 'Jane Doe' }
          ],
          patientRequests: [
            { id: 1, content: 'Requested assistance with medication schedule', timestamp: new Date(), author: 'John Smith' }
          ],
          familyInputs: [],
          callLogs: [],
          healthConcerns: []
        });
      } catch (error) {
        console.error('Error fetching notes:', error);
      }
    };
    
    fetchNotes();
  }, [clientId]);
  
  // Format date for display
  const formatDate = (date) => {
    return new Date(date).toLocaleString();
  };
  
  // Human readable names for note types
  const noteTypeNames = {
    generalNotes: "General Notes from Staff",
    patientRequests: "Patient Requests",
    familyInputs: "Family Member Inputs",
    callLogs: "Call Log Documentation",
    healthConcerns: "Health Concerns Raised"
  };
  
  // Function to handle tab click
  const handleTabClick = (tabName) => {
    setActiveTab(tabName);
  };
  
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-6 text-gray-800">
        Notes
      </h2>
      
      {/* Tab Navigation */}
      <div className="mb-4 border-b border-gray-200">
        <nav className="flex flex-wrap space-x-1">
          {Object.keys(notes).map((noteType) => (
            <button
              key={noteType}
              onClick={() => handleTabClick(noteType)}
              className={`py-2 px-3 font-medium text-sm rounded-t-md ${
                activeTab === noteType
                  ? 'bg-white border-l border-r border-t border-gray-200 text-blue-600'
                  : 'bg-gray-100 text-gray-600 hover:text-gray-800 hover:bg-gray-200'
              }`}
            >
              <span>{noteTypeNames[noteType]}</span>
              <span className="ml-2 bg-gray-200 text-gray-600 text-xs py-1 px-2 rounded-full">
                {notes[noteType].length}
              </span>
            </button>
          ))}
        </nav>
      </div>
      
      {/* Notes Display Section - Only show active tab */}
      <div className="border border-gray-200 rounded-md">
        <div className="bg-gray-100 p-3 flex items-center border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-700">
            {noteTypeNames[activeTab]}
          </h3>
          <span className="ml-auto bg-gray-200 text-gray-600 text-sm py-1 px-2 rounded-full">
            {notes[activeTab].length}
          </span>
        </div>
        
        <div className="p-3">
          {notes[activeTab].length === 0 ? (
            <p className="text-gray-500 italic text-center py-4 text-sm">No notes available</p>
          ) : (
            <ul className="space-y-3">
              {notes[activeTab].map((note) => (
                <li key={note.id} className="bg-gray-100 p-3 rounded-md border border-gray-200 shadow-sm">
                  <p className="text-gray-700 mb-2 text-sm">{note.content}</p>
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="h-4 w-4 mr-1 text-gray-500" />
                    <span className="mr-3 text-sm">{formatDate(note.timestamp)}</span>
                    <span className="font-medium text-sm">{note.author}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default ClientNoteLogs;

