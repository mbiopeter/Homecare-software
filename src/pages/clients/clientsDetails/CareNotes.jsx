import React, { useState } from 'react';

const CareNotes = () => {
  // Sample care note data - in a real app, this would come from your API/database
  const [careNotes, setCareNotes] = useState([
    {
      id: 1,
      date: "2025-03-19",
      caregiver: "Sarah Johnson",
      notes: "Mrs. Smith was in good spirits today. We went for a short walk in the garden and did some light stretching exercises.",
      vitals: {
        bloodPressure: "128/82",
        heartRate: "74",
        oxygenLevel: "97"
      },
      meals: {
        breakfast: "Oatmeal with blueberries, toast with jam",
        lunch: "Chicken soup with vegetables, whole grain bread",
        dinner: "Baked salmon, sweet potato, green beans",
        intakeQuality: "Good appetite today, finished most meals"
      },
      sleep: {
        hours: "7.5",
        quality: "Fair - Woke up once during night",
        notes: "Used extra pillow to help with comfort"
      },
      wellbeing: {
        mood: "Content",
        mobility: "Walker",
        notes: "Showed improvement in mobility today. Needed less assistance when moving from bed to chair."
      },
      medications: [
        { name: "Lisinopril", dosage: "10mg", time: "08:00", administered: true },
        { name: "Metformin", dosage: "500mg", time: "12:00", administered: true },
        { name: "Aspirin", dosage: "81mg", time: "20:00", administered: true }
      ],
      followUp: {
        needed: true,
        type: "Care plan review",
        priority: "Medium - Within 48 hours",
        details: "Schedule discussion about adjusting exercise routine to improve strength."
      }
    },
    {
      id: 2,
      date: "2025-03-18",
      caregiver: "Michael Chen",
      notes: "Mrs. Smith completed her puzzle today and enjoyed watching her favorite TV show in the afternoon.",
      vitals: {
        bloodPressure: "130/84",
        heartRate: "76",
        oxygenLevel: "96"
      },
      meals: {
        breakfast: "Scrambled eggs with toast",
        lunch: "Turkey sandwich, apple slices",
        dinner: "Beef stew with vegetables",
        intakeQuality: "Moderate appetite, ate about half of each meal"
      },
      sleep: {
        hours: "8",
        quality: "Good - Slept through the night",
        notes: "Went to bed at 9:30pm"
      },
      wellbeing: {
        mood: "Happy",
        mobility: "Walker",
        notes: "More energy than yesterday. Participated in group activities for 45 minutes."
      },
      medications: [
        { name: "Lisinopril", dosage: "10mg", time: "08:00", administered: true },
        { name: "Metformin", dosage: "500mg", time: "12:00", administered: true },
        { name: "Aspirin", dosage: "81mg", time: "20:00", administered: true }
      ],
      followUp: {
        needed: false,
        type: "",
        priority: "",
        details: ""
      }
    }
  ]);
  const [selectedNote, setSelectedNote] = useState(careNotes[0]);
  const [activeTab, setActiveTab] = useState('overview');
  const [contentHeight, setContentHeight] = useState('full'); // 'minimal', 'partial', or 'full'
  
  const formatDate = (dateString) => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };
  
  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'vitals', label: 'Vitals' },
    { id: 'meals', label: 'Meals' },
    { id: 'sleep', label: 'Sleep' },
    { id: 'medications', label: 'Medications' }
  ];
  
  const getContentHeightClass = () => {
    switch(contentHeight) {
      case 'minimal': return 'h-16 overflow-hidden';
      case 'partial': return 'h-48 overflow-y-auto';
      case 'full': return 'h-96 overflow-y-auto';
      default: return 'h-96 overflow-y-auto';
    }
  };
  
  const cycleContentHeight = () => {
    const heights = ['minimal', 'partial', 'full'];
    const currentIndex = heights.indexOf(contentHeight);
    const nextIndex = (currentIndex + 1) % heights.length;
    setContentHeight(heights[nextIndex]);
  };
  
  return (
    <div className="max-w-7xl mx-auto bg-white rounded-lg shadow-md p-4 w-full">
      {/* Date Selector */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">View Notes From:</label>
        <div className="flex flex-wrap gap-2 overflow-x-auto pb-1" style={{ maxHeight: '70px' }}>
          {careNotes.map((note) => (
            <button
              key={note.id}
              onClick={() => setSelectedNote(note)}
              className={`px-3 py-1 rounded-full text-sm flex-shrink-0 ${
                selectedNote.id === note.id
                  ? 'bg-indigo-100 text-indigo-700 border border-indigo-300'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {formatDate(note.date)}
            </button>
          ))}
        </div>
      </div>
      
      {/* Caregiver Info */}
      <div className="mb-4 bg-gray-50 rounded-lg p-3">
        <div className="flex items-center">
          <div className="h-10 w-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-semibold mr-3">
            {selectedNote.caregiver.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <h3 className="font-medium text-gray-900 text-base">Caregiver: {selectedNote.caregiver}</h3>
            <p className="text-sm text-gray-500">Visit Date: {formatDate(selectedNote.date)}</p>
          </div>
        </div>
      </div>
      
      {/* Tab Navigation */}
      <div className="flex flex-wrap border-b mb-3 overflow-x-auto" style={{ maxWidth: '100%' }}>
        <div className="flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`px-3 py-1 mr-2 mb-1 rounded-t-lg font-medium flex items-center flex-shrink-0 text-sm ${
                activeTab === tab.id
                  ? 'bg-indigo-100 text-indigo-700 border-b-2 border-indigo-500'
                  : 'text-gray-600 hover:text-indigo-600 hover:bg-indigo-50'
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      
      {/* Toggle Bar */}
      <div className="relative mb-2 bg-gray-200 h-1 rounded cursor-pointer" onClick={cycleContentHeight}>
        <div 
          className={`absolute top-0 left-0 h-1 bg-indigo-500 rounded transition-all duration-300 ${
            contentHeight === 'minimal' ? 'w-1/4' : contentHeight === 'partial' ? 'w-2/4' : 'w-full'
          }`}
        ></div>
        <div className="absolute -top-1 right-0 text-xs text-gray-500">
          {contentHeight === 'minimal' ? 'Show less' : contentHeight === 'partial' ? 'Show more' : 'Full view'}
        </div>
      </div>
      
      {/* Content Area with Fixed Height Container */}
      <div className={`${getContentHeightClass()} pr-2 transition-all duration-300`} style={{ scrollbarWidth: 'thin', fontSize: '13px' }}>
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-4">
            <div className="bg-indigo-50 border-l-4 border-indigo-500 p-3">
              <h3 className="font-medium text-gray-900 mb-1 text-base">Caregiver Observations</h3>
              <p className="text-gray-700">{selectedNote.notes}</p>
            </div>
           
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gray-50 p-3 rounded-lg">
                <h3 className="font-medium text-gray-900 text-base mb-2">Vitals</h3>
                <ul className="space-y-1">
                  <li className="flex justify-between">
                    <span className="text-gray-600">Blood Pressure:</span>
                    <span className="font-medium">{selectedNote.vitals.bloodPressure} mmHg</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-gray-600">Heart Rate:</span>
                    <span className="font-medium">{selectedNote.vitals.heartRate} BPM</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-gray-600">Oxygen Level:</span>
                    <span className="font-medium">{selectedNote.vitals.oxygenLevel}%</span>
                  </li>
                </ul>
              </div>
             
              <div className="bg-gray-50 p-3 rounded-lg">
                <h3 className="font-medium text-gray-900 text-base mb-2">Sleep</h3>
                <ul className="space-y-1">
                  <li className="flex justify-between">
                    <span className="text-gray-600">Hours Slept:</span>
                    <span className="font-medium">{selectedNote.sleep.hours} hrs</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-gray-600">Quality:</span>
                    <span className="font-medium">{selectedNote.sleep.quality}</span>
                  </li>
                </ul>
              </div>
             
              <div className="bg-gray-50 p-3 rounded-lg">
                <h3 className="font-medium text-gray-900 text-base mb-2">Well-being</h3>
                <ul className="space-y-1">
                  <li className="flex justify-between">
                    <span className="text-gray-600">Mood:</span>
                    <span className="font-medium">{selectedNote.wellbeing.mood}</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-gray-600">Mobility:</span>
                    <span className="font-medium">{selectedNote.wellbeing.mobility}</span>
                  </li>
                </ul>
              </div>
            </div>
           
            {selectedNote.followUp.needed && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <h3 className="font-medium text-gray-900 text-base mb-1">Follow-up Planned</h3>
                <p className="text-gray-700">{selectedNote.followUp.details}</p>
                <div className="mt-1 text-sm text-gray-500">Priority: {selectedNote.followUp.priority}</div>
              </div>
            )}
          </div>
        )}
        
        {/* Vitals Tab */}
        {activeTab === 'vitals' && (
          <div className="space-y-4">
            <div className="bg-white border rounded-lg p-3">
              <h3 className="font-medium text-gray-900 mb-3 text-base">Vital Signs</h3>
             
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="border rounded-lg p-3 text-center">
                  <div className="text-xs uppercase text-gray-500 mb-1">Blood Pressure</div>
                  <div className="text-xl font-bold text-indigo-600">{selectedNote.vitals.bloodPressure}</div>
                  <div className="text-xs text-gray-500 mt-1">mmHg</div>
                  <div className="mt-1">
                    {parseInt(selectedNote.vitals.bloodPressure.split('/')[0]) < 120 && parseInt(selectedNote.vitals.bloodPressure.split('/')[1]) < 80 ?
                      <span className="text-green-600">Optimal</span> :
                      parseInt(selectedNote.vitals.bloodPressure.split('/')[0]) < 130 && parseInt(selectedNote.vitals.bloodPressure.split('/')[1]) < 85 ?
                        <span className="text-blue-600">Normal</span> :
                        <span className="text-yellow-600">Elevated</span>
                    }
                  </div>
                </div>
               
                <div className="border rounded-lg p-3 text-center">
                  <div className="text-xs uppercase text-gray-500 mb-1">Heart Rate</div>
                  <div className="text-xl font-bold text-indigo-600">{selectedNote.vitals.heartRate}</div>
                  <div className="text-xs text-gray-500 mt-1">beats per minute</div>
                  <div className="mt-1">
                    {parseInt(selectedNote.vitals.heartRate) > 60 && parseInt(selectedNote.vitals.heartRate) < 100 ?
                      <span className="text-green-600">Normal range</span> :
                      <span className="text-yellow-600">Outside normal range</span>
                    }
                  </div>
                </div>
               
                <div className="border rounded-lg p-3 text-center">
                  <div className="text-xs uppercase text-gray-500 mb-1">Oxygen Level</div>
                  <div className="text-xl font-bold text-indigo-600">{selectedNote.vitals.oxygenLevel}%</div>
                  <div className="text-xs text-gray-500 mt-1">blood oxygen saturation</div>
                  <div className="mt-1">
                    {parseInt(selectedNote.vitals.oxygenLevel) >= 95 ?
                      <span className="text-green-600">Normal</span> :
                      parseInt(selectedNote.vitals.oxygenLevel) >= 90 ?
                        <span className="text-yellow-600">Slightly below normal</span> :
                        <span className="text-red-600">Below normal</span>
                    }
                  </div>
                </div>
              </div>
             
              <div className="mt-4">
                <h4 className="font-medium text-gray-700 mb-1 text-base">Vitals History</h4>
                <div className="bg-gray-50 p-3 rounded max-h-40 overflow-y-auto">
                  <div className="text-sm text-gray-500">Trending data will be displayed here in a future update.</div>
                  {Array.from({ length: 10 }).map((_, i) => (
                    <div key={i} className="py-1 border-b border-gray-100 last:border-b-0">
                      <div className="text-xs text-gray-400">{new Date(new Date(selectedNote.date).setDate(new Date(selectedNote.date).getDate() - i)).toLocaleDateString()}</div>
                      <div className="flex justify-between">
                        <span>BP: {Math.floor(120 + Math.random() * 10)}/{Math.floor(80 + Math.random() * 5)}</span>
                        <span>HR: {Math.floor(65 + Math.random() * 15)}</span>
                        <span>O₂: {Math.floor(95 + Math.random() * 4)}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
        
          
          {/* Meals Tab */}
          {activeTab === 'meals' && (
            <div className="space-y-4">
              <div className="bg-white border rounded-lg overflow-hidden">
                <div className="p-3">
                  <h3 className="font-medium text-gray-900 mb-1 text-base">Meal Intake Summary</h3>
                  <p className="text-sm text-gray-600 mb-2">{selectedNote.meals.intakeQuality}</p>
                </div>
               
                <div className="grid grid-cols-1 md:grid-cols-3 border-t">
                  <div className="p-3 border-r">
                    <h4 className="font-medium text-gray-900 text-base mb-1">Breakfast</h4>
                    <div className="text-gray-700 max-h-32 overflow-y-auto">
                      <p>{selectedNote.meals.breakfast}</p>
                    </div>
                  </div>
                 
                  <div className="p-3 md:border-r">
                    <h4 className="font-medium text-gray-900 text-base mb-1">Lunch</h4>
                    <div className="text-gray-700 max-h-32 overflow-y-auto">
                      <p>{selectedNote.meals.lunch}</p>
                    </div>
                  </div>
                 
                  <div className="p-3">
                    <h4 className="font-medium text-gray-900 text-base mb-1">Dinner</h4>
                    <div className="text-gray-700 max-h-32 overflow-y-auto">
                      <p>{selectedNote.meals.dinner}</p>
                    </div>
                  </div>
                </div>
               
                <div className="bg-blue-50 p-3 border-t">
                  <span className="text-gray-700">Remember to drink plenty of water throughout the day.</span>
                </div>
                <div className="p-3 border-t">
                  <h4 className="font-medium text-gray-700 mb-1 text-base">Nutrition Notes</h4>
                  <div className="max-h-40 overflow-y-auto bg-gray-50 p-2 rounded-lg">
                    <ul className="text-gray-700 space-y-1">
                      <li>• Protein intake has been consistent throughout the week.</li>
                      <li>• Consider increasing vegetable variety at lunch.</li>
                      <li>• Overall hydration has improved from last week.</li>
                      <li>• Small, frequent meals preferred over large portions.</li>
                      <li>• Sweet preferences satisfied with fruit instead of processed sugar.</li>
                      <li>• Morning appetite stronger than evening appetite.</li>
                      <li>• Food texture preferences continue to favor softer options.</li>
                      <li>• Warm beverages preferred over cold.</li>
                      <li>• Appetite increases after physical activity sessions.</li>
                      <li>• Consider offering nutritional supplement between lunch and dinner.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {/* Sleep Tab */}
          {activeTab === 'sleep' && (
            <div className="space-y-4">
              <div className="bg-white border rounded-lg p-3">
                <h3 className="font-medium text-gray-900 mb-3 text-base">Sleep Information</h3>
               
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1 border rounded-lg p-3">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-500">Hours Slept</span>
                      <span className="text-xl font-bold text-indigo-600">{selectedNote.sleep.hours} hrs</span>
                    </div>
                  </div>
                 
                  <div className="flex-1 border rounded-lg p-3">
                    <div className="text-sm uppercase text-gray-500 mb-1">Sleep Quality</div>
                    <div className="font-medium mb-1">{selectedNote.sleep.quality}</div>
                    <div className="text-gray-700 max-h-24 overflow-y-auto">{selectedNote.sleep.notes}</div>
                  </div>
                </div>
               
                <div className="mt-4">
                  <h4 className="font-medium text-gray-700 mb-1 text-base">Sleep History</h4>
                  <div className="max-h-40 overflow-y-auto bg-gray-50 p-2 rounded-lg">
                    <table className="min-w-full">
                      <thead className="sticky top-0 bg-gray-50 text-xs uppercase text-gray-500">
                        <tr>
                          <th className="text-left py-1">Date</th>
                          <th className="text-center py-1">Hours</th>
                          <th className="text-center py-1">Quality</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {Array.from({ length: 10 }).map((_, i) => (
                          <tr key={i}>
                            <td className="py-1">{new Date(new Date(selectedNote.date).setDate(new Date(selectedNote.date).getDate() - i)).toLocaleDateString()}</td>
                            <td className="text-center py-1">{(Math.random() * 3 + 6).toFixed(1)}</td>
                            <td className="text-center py-1">
                              {i % 3 === 0 ? "Good" : i % 3 === 1 ? "Fair" : "Poor"}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
               
                <div className="mt-4">
                  <h4 className="font-medium text-gray-700 mb-1 text-base">Sleep Tips</h4>
                  <ul className="list-disc list-inside space-y-1 text-gray-700 pl-3 max-h-32 overflow-y-auto">
                    <li>Try to maintain a consistent sleep schedule</li>
                    <li>Keep your bedroom cool, quiet, and dark</li>
                    <li>Avoid screens at least one hour before bedtime</li>
                    <li>Limit caffeine and alcohol, especially in the evening</li>
                    <li>Practice relaxation techniques before bed</li>
                    <li>Consider a warm bath or shower before sleep</li>
                    <li>Ensure mattress and pillows are comfortable</li>
                    <li>Light stretching before bed can help relax muscles</li>
                    <li>Keep a sleep journal to track patterns</li>
                    <li>Consult doctor about sleep aids if needed</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
          
          {/* Medications Tab */}
          {activeTab === 'medications' && (
            <div className="space-y-4">
              <div className="bg-white border rounded-lg overflow-hidden">
                <div className="p-3">
                  <h3 className="font-medium text-gray-900 mb-1 text-base">Medications Administered</h3>
                  <p className="text-sm text-gray-600">Your daily medication record for {formatDate(selectedNote.date)}</p>
                </div>
               
                <div className="border-t">
                  <div className="max-h-64 overflow-y-auto">
                    <table className="min-w-full">
                      <thead className="bg-gray-50 sticky top-0">
                        <tr>
                          <th className="py-2 px-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Medication</th>
                          <th className="py-2 px-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dosage</th>
                          <th className="py-2 px-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                          <th className="py-2 px-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {selectedNote.medications.map((med, index) => (
                          <tr key={index}>
                            <td className="py-2 px-3 text-gray-900">{med.name}</td>
                            <td className="py-2 px-3 text-gray-500">{med.dosage}</td>
                            <td className="py-2 px-3 text-gray-500">{med.time}</td>
                            <td className="py-2 px-3">
                              {med.administered ? (
                                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                  Administered
                                </span>
                              ) : (
                                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                  Not Administered
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                        {/* Additional sample entries to demonstrate scrolling */}
                        {Array.from({ length: 6 }).map((_, i) => (
                          <tr key={`extra-${i}`}>
                            <td className="py-2 px-3 text-gray-900">Additional Med {i+1}</td>
                            <td className="py-2 px-3 text-gray-500">{Math.floor(Math.random() * 100) + 5}mg</td>
                            <td className="py-2 px-3 text-gray-500">{`${(Math.floor(Math.random() * 12) + 1).toString().padStart(2, '0')}:00`}</td>
                            <td className="py-2 px-3">
                              {Math.random() > 0.2 ? (
                                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                  Administered
                                </span>
                              ) : (
                                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                  Not Administered
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
               
                <div className="bg-gray-50 p-3 border-t">
                  <div className="text-gray-700">
                    <span className="font-medium">Note:</span> Please consult with your doctor before making any changes to your medication schedule.
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      ){'}'}
      
      <div className="mt-4 pt-3 border-t border-gray-200 flex justify-between">
        <button className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded hover:bg-indigo-200 flex items-center">
          Contact Caregiver
        </button>
        <button className="px-3 py-1 bg-indigo-500 text-white rounded hover:bg-indigo-600 flex items-center">
          Print Care Summary
        </button>
      </div>
    </div>
  );
};

export default CareNotes;