import React, { useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const CustomInput = React.forwardRef(({ value, onClick, onChange, placeholder }, ref) => (
  <input
    ref={ref}
    value={value}
    onClick={onClick}
    onChange={onChange}
    placeholder={placeholder}
    className="outline-none cursor-pointer"
  />
));

const ClientNoteLogs = ({ clientId }) => {
  const dummyNotesByDate = [
    {
      date: '2025-05-31',
      notes: {
        generalNotes: [
          { id: 4, content: 'Patient reported mild headache', timestamp: new Date('2025-05-31T09:00:00'), author: 'Nurse Anna' },
        ],
        patientRequests: [],
        familyInputs: [
          { id: 5, content: 'Family requested update on medication side effects', timestamp: new Date('2025-05-31T15:45:00'), author: 'Family Member' },
        ],
        callLogs: [
          { id: 6, content: 'Called to confirm next appointment', timestamp: new Date('2025-05-31T16:30:00'), author: 'Reception' },
        ],
        healthConcerns: [
          { id: 7, content: 'Concerns about blood pressure levels', timestamp: new Date('2025-05-31T17:00:00'), author: 'Dr. Smith' },
        ],
      }
    },
    {
      date: '2025-05-30',
      notes: {
        generalNotes: [
          { id: 1, content: 'Client was in good spirits today', timestamp: new Date('2025-05-30T10:00:00'), author: 'Jane Doe' },
          { id: 2, content: 'Follow-up scheduled for next week', timestamp: new Date('2025-05-30T14:30:00'), author: 'Mark Spencer' },
        ],
        patientRequests: [
          { id: 3, content: 'Requested assistance with medication schedule', timestamp: new Date('2025-05-30T12:00:00'), author: 'John Smith' },
        ],
        familyInputs: [],
        callLogs: [],
        healthConcerns: [],
      }
    },
    {
      date: '2025-05-29',
      notes: {
        generalNotes: [
          { id: 8, content: 'Patient feeling more energetic', timestamp: new Date('2025-05-29T11:15:00'), author: 'Jane Doe' },
        ],
        patientRequests: [],
        familyInputs: [],
        callLogs: [],
        healthConcerns: [],
      }
    },
    {
      date: '2025-05-28',
      notes: {
        generalNotes: [
          { id: 9, content: 'Routine checkup completed', timestamp: new Date('2025-05-28T10:30:00'), author: 'Nurse Kelly' },
        ],
        patientRequests: [],
        familyInputs: [],
        callLogs: [],
        healthConcerns: [],
      }
    },
    {
      date: '2025-05-27',
      notes: {
        generalNotes: [],
        patientRequests: [],
        familyInputs: [],
        callLogs: [],
        healthConcerns: [],
      }
    },
    {
      date: '2025-05-26',
      notes: {
        generalNotes: [
          { id: 10, content: 'Initial consultation notes', timestamp: new Date('2025-05-26T09:00:00'), author: 'Dr. Smith' },
        ],
        patientRequests: [],
        familyInputs: [],
        callLogs: [],
        healthConcerns: [],
      }
    }
  ];

  // Helper: Get last 5 dates entries from the dummyNotesByDate, sorted ascending by date
  const filterLast5Days = (data) => {
    const sorted = [...data].sort((a, b) => new Date(a.date) - new Date(b.date));
    return sorted.slice(-5); // last 5 entries by date ascending
  };

  const [allNotesByDate, setAllNotesByDate] = useState(() => filterLast5Days(dummyNotesByDate)); // for date list
  const allDatesForPicker = dummyNotesByDate.map(entry => new Date(entry.date)); // all dates for datepicker input

  const [selectedDate, setSelectedDate] = useState(null);
  const [filteredNotes, setFilteredNotes] = useState({
    generalNotes: [],
    patientRequests: [],
    familyInputs: [],
    callLogs: [],
    healthConcerns: []
  });

  const [activeTab, setActiveTab] = useState('generalNotes');
  const [activePocData, setActivePocData] = useState(null);

  // On mount, default select latest date from last 5 dates list
  useEffect(() => {
    if (allNotesByDate.length > 0) {
      const latestEntry = allNotesByDate[allNotesByDate.length - 1];
      setSelectedDate(new Date(latestEntry.date));
      setActivePocData(latestEntry);
      setFilteredNotes(latestEntry.notes);
    }
  }, [allNotesByDate]);

  // Filter notes by selected date searching entire dummyNotesByDate (not just last 5)
  const filterByDate = (date) => {
    if (!date) {
      setFilteredNotes({
        generalNotes: [],
        patientRequests: [],
        familyInputs: [],
        callLogs: [],
        healthConcerns: []
      });
      setActivePocData(null);
      return;
    }

    const formattedDate = date.toISOString().split('T')[0];

    const found = dummyNotesByDate.find(entry => entry.date === formattedDate);
    if (found) {
      setFilteredNotes(found.notes);
      setActivePocData(found);
    } else {
      setFilteredNotes({
        generalNotes: [],
        patientRequests: [],
        familyInputs: [],
        callLogs: [],
        healthConcerns: []
      });
      setActivePocData({ date: formattedDate, notes: {} });
    }
  };

  // When user clicks a date from the date list (last 5 dates)
  const handleDateClick = (entry) => {
    setSelectedDate(new Date(entry.date));
    setActivePocData(entry);
    setFilteredNotes(entry.notes);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString();
  };

  const noteTypeNames = {
    generalNotes: "General Notes from Staff",
    patientRequests: "Patient Requests",
    familyInputs: "Family Member Inputs",
    callLogs: "Call Log Documentation",
    healthConcerns: "Health Concerns Raised"
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      {/* Date View - shows last 5 dates */}
      <div className="flex flex-row p-3 overflow-auto h-auto w-full gap-2 items-center">
        <div className="flex gap-2 overflow-x-auto flex-1">
          {allNotesByDate
            .sort((a, b) => new Date(a.date) - new Date(b.date))
            .map((entry, index) => {
              const dateObj = new Date(entry.date);
              const isActive = activePocData && activePocData.date === entry.date;

              const today = new Date();
              const isToday = dateObj.toDateString() === today.toDateString();
              const bgColor = isToday ? 'bg-yellow-300' : 'bg-green-300';

              const borderColor = isActive ? 'border-blue-500' : 'border-gray-300';

              return (
                <div
                  key={index}
                  onClick={() => handleDateClick(entry)}
                  className={`py-1 px-3 rounded-full border ${borderColor} cursor-pointer shadow-md ${bgColor}`}>
                  <span className="text-[14px] whitespace-nowrap text-gray-700 font-normal">
                    {dateObj.toLocaleDateString('en-US', {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              );
            })}
        </div>

        {/* Datepicker - allows any date in the whole dataset */}
        <div className="ml-4 shadow px-4 py-2 rounded-full border border-gray-200 cursor-pointer">
          <DatePicker
            selected={selectedDate}
            onChange={(date) => {
              setSelectedDate(date);
              filterByDate(date);
            }}
            placeholderText="Filter by date"
            dateFormat="MMMM d, yyyy"
            isClearable
            customInput={<CustomInput />}
            includeDates={allDatesForPicker}/>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="mb-4 border-b border-gray-200">
        <nav className="flex flex-wrap space-x-1">
          {Object.keys(filteredNotes).map((noteType) => (
            <button
              key={noteType}
              onClick={() => setActiveTab(noteType)}
              className={`py-2 px-3 font-medium text-sm rounded-t-md ${
                activeTab === noteType
                  ? 'bg-white border-l border-r border-t border-gray-200 text-blue-600'
                  : 'bg-gray-100 text-gray-600 hover:text-gray-800 hover:bg-gray-200'
              }`}>
              <span>{noteTypeNames[noteType]}</span>
              <span className="ml-2 bg-gray-200 text-gray-600 text-xs py-1 px-2 rounded-full">
                {filteredNotes[noteType]?.length || 0}
              </span>
            </button>
          ))}
        </nav>
      </div>

      {/* Notes Display Section */}
      <div className="border border-gray-200 rounded-md">
        <div className="bg-gray-100 p-3 flex items-center border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-700">
            {noteTypeNames[activeTab]}
          </h3>
          <span className="ml-auto bg-gray-200 text-gray-600 text-sm py-1 px-2 rounded-full">
            {filteredNotes[activeTab]?.length || 0}
          </span>
        </div>

        <div className="p-3">
          {!filteredNotes[activeTab] || filteredNotes[activeTab].length === 0 ? (
            <p className="text-gray-500 italic text-center py-4 text-sm">No notes available</p>
          ) : (
            <ul className="space-y-3">
              {filteredNotes[activeTab].map((note) => (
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
