import React, { useState } from 'react';

const ResponsibleParties = () => {
  const [activeTab, setActiveTab] = useState('family');
  
  const tabs = [
    { id: 'family', label: 'Family Members' },
    { id: 'poa', label: 'Power of Attorney' },
    { id: 'billing', label: 'Billing Contact' },
    { id: 'emergency', label: 'Emergency Contact' },
    { id: 'communication', label: 'Communication' },
  ];

  return (
    <div className="w-full mx-auto bg-white rounded-lg shadow-md p-4">
      {/* Tab Navigation */}
      <div className="flex flex-wrap border-b mb-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`px-4 py-1 mr-2 mb-1 rounded-t-lg font-medium flex items-center text-sm ${
              activeTab === tab.id
                ? 'bg-blue-100 text-blue-700 border-b-2 border-blue-500'
                : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
            }`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Family Members & Guardians Tab Content */}
      {activeTab === 'family' && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-700">Family Members & Guardians</h3>
          
          {/* Add button */}
          <div className="flex justify-end">
            <button className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 flex items-center text-sm">
              <span className="mr-1">+</span> Add Family Member
            </button>
          </div>

          {/* Family member card */}
          <div className="border rounded-lg p-3 bg-gray-50">
            <div className="flex items-start justify-between">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-lg mr-3">
                  JD
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 text-sm">Jane Doe</h4>
                  <p className="text-xs text-gray-600">Daughter</p>
                </div>
              </div>
              <div className="flex space-x-1">
                <button className="p-1 text-gray-500 hover:bg-gray-50 rounded">
                  <span className="text-xs">✏️</span>
                </button>
                <button className="p-1 text-red-600 hover:bg-red-50 rounded">
                  <span className="text-xs">🗑️</span>
                </button>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <p className="text-xs text-gray-500">Phone</p>
                <p className="text-xs">(555) 123-4567</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="text-xs">jane.doe@example.com</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Address</p>
                <p className="text-xs">123 Main St, Anytown, USA</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Relationship</p>
                <p className="text-xs">Daughter</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Power of Attorney Tab Content */}
      {activeTab === 'poa' && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-700">Power of Attorney Details</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">POA Name</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                  placeholder="Full Name" 
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Relationship</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                  placeholder="Relationship to client" 
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Phone Number</label>
                <input 
                  type="tel" 
                  className="w-full px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                  placeholder="(555) 123-4567" 
                />
              </div>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">POA Document</label>
                <div className="flex items-center">
                  <button className="px-3 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 flex items-center text-xs">
                    Upload Document
                  </button>
                  <span className="ml-2 text-xs text-gray-500">No file chosen</span>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Document Expiry Date</label>
                <input 
                  type="date" 
                  className="w-full px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">POA Type</label>
                <select className="w-full px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs">
                  <option>Medical POA</option>
                  <option>Financial POA</option>
                  <option>General POA</option>
                  <option>Limited POA</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Billing Contact Tab Content */}
      {activeTab === 'billing' && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-700">Billing Contact</h3>
          
          <div className="rounded-lg border border-gray-200 p-3">
            <div className="flex items-center mb-3">
              <input 
                type="checkbox" 
                id="same-as-client" 
                className="w-3 h-3 text-blue-600 border-gray-300 rounded focus:ring-blue-500" 
              />
              <label htmlFor="same-as-client" className="ml-2 text-xs font-medium text-gray-700">
                Same as Client
              </label>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Full Name</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                  placeholder="Full Name" 
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Relationship</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                  placeholder="Relationship to client" 
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Email</label>
                <input 
                  type="email" 
                  className="w-full px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                  placeholder="email@example.com" 
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Phone Number</label>
                <input 
                  type="tel" 
                  className="w-full px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                  placeholder="(555) 123-4567" 
                />
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-medium text-gray-700 mb-1">Billing Address</label>
                <textarea 
                  className="w-full px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                  rows="2"
                  placeholder="Street Address, City, State, ZIP" 
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Emergency Contact Tab Content */}
      {activeTab === 'emergency' && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-700">Emergency Contact Information</h3>
          
          <div className="bg-red-50 border-l-4 border-red-500 p-3 mb-3">
            <div className="flex">
              <div className="ml-2">
                <p className="text-xs text-red-700">
                  Please provide at least one emergency contact. This information is crucial for emergency situations.
                </p>
              </div>
            </div>
          </div>
          
          <div className="space-y-3">
            {/* Primary Emergency Contact */}
            <div className="border rounded-lg p-3">
              <h4 className="font-medium text-gray-800 mb-2 text-sm">Primary Emergency Contact</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Full Name</label>
                  <input 
                    type="text" 
                    className="w-full px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                    placeholder="Full Name" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Relationship</label>
                  <input 
                    type="text" 
                    className="w-full px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                    placeholder="Relationship to client" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Phone Number</label>
                  <input 
                    type="tel" 
                    className="w-full px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                    placeholder="(555) 123-4567" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Alternate Phone</label>
                  <input 
                    type="tel" 
                    className="w-full px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                    placeholder="(555) 987-6543" 
                  />
                </div>
              </div>
            </div>
            
            {/* Secondary Emergency Contact */}
            <div className="border rounded-lg p-3 bg-gray-50">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-medium text-gray-800 text-sm">Secondary Emergency Contact</h4>
                <button className="text-blue-600 hover:text-blue-800 text-xs">
                  + Add Secondary Contact
                </button>
              </div>
              <p className="text-xs text-gray-500 italic">No secondary contact added yet.</p>
            </div>
          </div>
        </div>
      )}

      {/* Communication Preferences Tab Content */}
      {activeTab === 'communication' && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-700">Preferred Communication Mode</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Preferred Contact Method</label>
                <div className="space-y-1">
                  <div className="flex items-center">
                    <input 
                      type="radio" 
                      id="comm-phone" 
                      name="communication" 
                      className="w-3 h-3 text-blue-600 border-gray-300 focus:ring-blue-500"
                      defaultChecked
                    />
                    <label htmlFor="comm-phone" className="ml-2 text-xs text-gray-700">Phone Call</label>
                  </div>
                  <div className="flex items-center">
                    <input 
                      type="radio" 
                      id="comm-text" 
                      name="communication" 
                      className="w-3 h-3 text-blue-600 border-gray-300 focus:ring-blue-500"
                    />
                    <label htmlFor="comm-text" className="ml-2 text-xs text-gray-700">Text Message</label>
                  </div>
                  <div className="flex items-center">
                    <input 
                      type="radio" 
                      id="comm-email" 
                      name="communication" 
                      className="w-3 h-3 text-blue-600 border-gray-300 focus:ring-blue-500"
                    />
                    <label htmlFor="comm-email" className="ml-2 text-xs text-gray-700">Email</label>
                  </div>
                  <div className="flex items-center">
                    <input 
                      type="radio" 
                      id="comm-portal" 
                      name="communication" 
                      className="w-3 h-3 text-blue-600 border-gray-300 focus:ring-blue-500"
                    />
                    <label htmlFor="comm-portal" className="ml-2 text-xs text-gray-700">Client Portal</label>
                  </div>
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Best Time to Contact</label>
                <select className="w-full px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs">
                  <option>Morning (8am - 12pm)</option>
                  <option>Afternoon (12pm - 5pm)</option>
                  <option>Evening (5pm - 8pm)</option>
                  <option>Anytime</option>
                </select>
              </div>
            </div>
            
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Communication Frequency</label>
                <select className="w-full px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs">
                  <option>Daily</option>
                  <option>Weekly</option>
                  <option>Bi-weekly</option>
                  <option>Monthly</option>
                  <option>As needed</option>
                </select>
              </div>
              
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Special Instructions</label>
                <textarea 
                  className="w-full px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                  rows="3"
                  placeholder="Any special instructions for communication..." 
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="mt-4 pt-3 border-t border-gray-200 flex justify-end space-x-2">
        <button className="px-3 py-1 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 text-xs">
          Cancel
        </button>
        <button className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-xs">
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default ResponsibleParties;
