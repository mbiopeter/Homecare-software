import React, { useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';
import { DateFilter } from './Profile/subPages/subPagesComponents/DateFilter';

const ClientNoteLogs = () => {
  const mockNotes = [
    {
      time: '9/9/2025, 10:02:00 PM',
      updated: '9/9/2025, 10:02:00 PM',
      author: 'RN Drew',
      patient: 'John Smith',
      tag: 'ADLs',
      status: 'Draft',
      title: 'Insulin admin',
      summary: 'Insulin lispro 6u prior to meal. BG 146 mg/dL.',
      addenda: [],
    },
    {
      time: '9/9/2025, 7:20:00 PM',
      updated: '9/10/2025, 08:30:00 AM',
      author: 'CNA Kyle',
      patient: 'Maria Lopez',
      tag: 'MORNING',
      status: 'Signed',
      title: 'Grooming assistance',
      summary: 'Assisted with bathing and hair care. Skin intact. Lotion applied to elbows.',
      addenda: [
        {
          timestamp: '9/9/2025, 8:05:00 PM',
          author: 'CNA Kyle',
          text: 'Prefers unscented soap.',
        },
      ],
    },
    {
      time: '9/9/2025, 6:05:00 PM',
      updated: '9/9/2025, 6:05:00 PM',
      author: 'Nurse Joy',
      patient: 'David Rodriguez',
      tag: 'MEDS',
      status: 'Draft',
      title: 'Morning meds',
      summary: 'Administered Metformin 500mg with water. Patient tolerated well.',
      addenda: [],
    },
    {
      time: '9/9/2025, 12:10:00 AM',
      updated: '9/11/2025, 02:00:00 PM',
      author: 'PT Alex',
      patient: 'Sarah Chen',
      tag: 'ADLs',
      status: 'Signed',
      title: 'PT session',
      summary: 'Gait training with cane for 15 minutes. No dizziness reported.',
      addenda: [
        {
          timestamp: '9/11/2025, 02:05:00 PM',
          author: 'PT Alex',
          text: 'Patient expressed confidence in using the cane on uneven surfaces.',
        },
      ],
    },
  ];

  const uniqueTags = [...new Set(mockNotes.map(note => note.tag))];
  const [activeTag, setActiveTag] = useState(uniqueTags[0] || null);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const filteredNotes = mockNotes.filter(note => note.tag === activeTag);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="p-2">
      {/* Date Filter */}
      <div className="flex flex-row justify-end p-3 overflow-auto h-auto w-full gap-2 items-center">
        <DateFilter selectedDate={selectedDate} setSelectedDate={setSelectedDate} />
      </div>

      {/* Tab Navigation */}
      <div className="mb-4">
        <nav className="w-full sticky top-0 z-3 flex overflow-x-auto whitespace-nowrap retro-tab-container flex-row bg-white">
          {uniqueTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`px-3 py-2 font-medium dark-blue-text whitespace-nowrap text-sm ${
                activeTag === tag ? 'retro-tab-active' : 'retro-tab-inactive'
              }`}>
              <span>{tag}</span>
              <span className="ml-2 bg-gray-200 text-gray-600 text-xs py-1 px-2 rounded-full">
                {mockNotes.filter(n => n.tag === tag).length}
              </span>
            </button>
          ))}
        </nav>
      </div>

      {/* Notes Display Section */}
      <div className="border">
        <div className="background-color p-3 flex items-center border-b">
          <h3 className="text-[16px] font-semibold text-gray-700">
            {activeTag} Notes
          </h3>
          <span className="ml-auto bg-gray-200 text-gray-600 text-sm py-1 px-2 rounded-full">
            {filteredNotes.length}
          </span>
        </div>

        <div className="p-3">
          {filteredNotes.length === 0 ? (
            <p className="text-gray-500 italic text-center py-4 text-sm">No notes available</p>
          ) : (
            <ul className="space-y-3">
              {filteredNotes.map((note, idx) => (
                <li key={idx} className="background-color p-3 border">
                  <p className="text-gray-800 font-medium mb-1 text-sm">{note.title}</p>
                  <p className="text-gray-700 mb-2 text-sm">{note.summary}</p>
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="h-4 w-4 mr-1 text-gray-500" />
                    <span className="mr-3 text-sm">{formatDate(note.time)}</span>
                    <span className="font-medium text-sm">{note.author}</span>
                  </div>
                  {note.addenda.length > 0 && (
                    <div className="mt-2 pl-3 border-l text-sm text-gray-600">
                      {note.addenda.map((add, i) => (
                        <p key={i} className="mb-1">
                          <span className="font-medium">{add.author}</span> ({formatDate(add.timestamp)}): {add.text}
                        </p>
                      ))}
                    </div>
                  )}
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
