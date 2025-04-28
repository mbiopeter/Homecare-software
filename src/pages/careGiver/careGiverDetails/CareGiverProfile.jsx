import React, { useState, useRef } from 'react';

const CareGiverProfile = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditMode, setIsEditMode] = useState(false);
  const profileRef = useRef(null);

  // Function to handle printing
  const handlePrint = () => {
    const printContent = document.getElementById('printableArea');
    const originalContents = document.body.innerHTML;
    
    document.body.innerHTML = printContent.innerHTML;
    window.print();
    document.body.innerHTML = originalContents;
    
    // Reattach event handlers after printing
    window.location.reload();
  };

  // Sample caregiver data that would normally come from props or API
  const caregiverData = {
    id: 'CG-1023',
    firstName: 'Sarah',
    lastName: 'Williams',
    status: 'Active',
    role: 'RN',
    gender: 'Female',
    phone: '(555) 123-4567',
    email: 'sarah.williams@example.com',
    administrator: 'Joel Martin',
    address: {
      street: '1823 Parkview Drive',
      city: 'Westfield',
      state: 'TX',
      zip: '78254'
    },
    availability: {
      days: ['M', 'T', 'W', 'T', 'F'],
      startTime: '8:00 AM',
      endTime: '5:00 PM'
    },
    certifications: [
      { name: 'RN License', org: 'Texas Board', issueDate: '01/15/2022', expiryDate: '01/15/2026', status: 'Valid' },
      { name: 'CPR Cert', org: 'AHA', issueDate: '08/10/2023', expiryDate: '08/10/2025', status: 'Valid' },
      { name: 'ACLS', org: 'AHA', issueDate: '03/22/2023', expiryDate: '03/22/2025', status: 'Valid' }
    ],
    specialties: {
      primary: 'Geriatric Care',
      yearsOfExperience: 8,
      skills: ['Wound Care', 'Med Mgmt', 'IV Therapy', 'Diabetes', 'Respiratory'],
      languages: ['English (Fluent)', 'Spanish (Conv.)']
    },
    patients: [
      { id: 'PT-10045', name: 'Cash, Johnny', startDate: '01/15/2023', careType: 'Home Health', schedule: 'M,W,F (10-12)' },
      { id: 'PT-10089', name: 'Smith, Eleanor', startDate: '03/22/2023', careType: 'Post-Surgery', schedule: 'T,Th (2-4)' },
      { id: 'PT-10102', name: 'Jones, Robert', startDate: '05/10/2023', careType: 'Chronic Care', schedule: 'M,W,F (2:30-3:30)' }
    ]
  };

  const toggleEditMode = () => {
    setIsEditMode(!isEditMode);
  };

  // Display field with label
  const DisplayField = ({ label, value }) => {
    return (
      <div className="mb-1">
        <label className="block text-xs text-gray-600 font-medium">{label}</label>
        {isEditMode ? (
          <input type="text" defaultValue={value} className="w-full border rounded p-1 text-xs" />
        ) : (
          <p className="text-xs">{value}</p>
        )}
      </div>
    );
  };

  // Select field with label
  const SelectField = ({ label, value, options }) => {
    return (
      <div className="mb-1">
        <label className="block text-xs text-gray-600 font-medium">{label}</label>
        {isEditMode ? (
          <select className="w-full border rounded p-1 text-xs" defaultValue={value}>
            {options.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        ) : (
          <p className="text-xs">{value}</p>
        )}
      </div>
    );
  };

  // Radio field with label
  const RadioField = ({ label, value, options }) => {
    return (
      <div className="mb-1">
        <label className="block text-xs text-gray-600 font-medium">{label}</label>
        {isEditMode ? (
          <div className="flex space-x-2">
            {options.map((option) => (
              <label key={option} className="inline-flex items-center">
                <input 
                  type="radio" 
                  className="form-radio" 
                  name={label.toLowerCase()} 
                  defaultChecked={option === value}
                />
                <span className="ml-1 text-xs">{option}</span>
              </label>
            ))}
          </div>
        ) : (
          <p className="text-xs">{value}</p>
        )}
      </div>
    );
  };

  // Checkbox group with label
  const CheckboxGroup = ({ label, selectedValues, options }) => {
    return (
      <div className="mb-1">
        <label className="block text-xs text-gray-600 font-medium">{label}</label>
        {isEditMode ? (
          <div className="grid grid-cols-7 gap-1 mt-1">
            {options.map((option) => (
              <label key={option} className="inline-flex items-center">
                <input 
                  type="checkbox" 
                  className="form-checkbox h-3 w-3" 
                  defaultChecked={selectedValues.includes(option)}
                />
                <span className="ml-1 text-xs">{option}</span>
              </label>
            ))}
          </div>
        ) : (
          <p className="text-xs">{selectedValues.join(', ')}</p>
        )}
      </div>
    );
  };

  return (
    <div className="flex flex-col min-h-[75vh]  bg-gray-100" ref={profileRef}>
      <div id="printableArea">
        {/* Caregiver Header */}
        <div className="bg-white p-3 border-b border-gray-300 shadow-sm">
          <div className="flex items-center">
            <div className="w-16 h-16 mr-4">
              <img 
                src="https://images.pexels.com/photos/6098047/pexels-photo-6098047.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="Caregiver Photo" 
                className="border w-full h-full object-cover rounded shadow" 
              />
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-bold text-gray-800">{caregiverData.lastName}, {caregiverData.firstName}</h2>
              <div className="grid grid-cols-4 gap-3 mt-1">
                <div>
                  <span className="text-gray-600 text-xs font-medium">Status:</span> 
                  <span className="text-xs ml-1 bg-green-100 text-green-800 px-2 py-0.5 rounded-full">{caregiverData.status}</span>
                </div>
                <div>
                  <span className="text-gray-600 text-xs font-medium">Role:</span> 
                  <span className="text-xs ml-1">{caregiverData.role}</span>
                </div>
                <div>
                  <span className="text-gray-600 text-xs font-medium">ID:</span> 
                  <span className="text-xs ml-1">{caregiverData.id}</span>
                </div>
                <div>
                  <span className="text-gray-600 text-xs font-medium">Phone:</span> 
                  <span className="text-xs ml-1">{caregiverData.phone}</span>
                </div>
              </div>
            </div>
            <div className="print:hidden">
              <div className="flex space-x-2">
                <button className="bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded text-xs">Schedule</button>
                <button 
                  className={`${isEditMode ? 'bg-blue-500 text-white' : 'bg-gray-200'} hover:${isEditMode ? 'bg-blue-600' : 'bg-gray-300'} px-3 py-1 rounded text-xs`}
                  onClick={toggleEditMode}
                >
                  {isEditMode ? 'Save' : 'Edit'}
                </button>
                <button 
                  className="bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded text-xs"
                  onClick={handlePrint}
                >
                  Print
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Tab Navigation */}
        <div className="bg-gray-200 p-2 border-b border-gray-300 print:hidden">
          <div className="flex space-x-2">
            <button 
              className={`px-4 py-1 text-xs rounded-t ${activeTab === 'profile' ? 'bg-white font-semibold shadow' : 'bg-gray-300 hover:bg-gray-400'}`}
              onClick={() => setActiveTab('profile')}
            >
              Basic Info
            </button>
            <button 
              className={`px-4 py-1 text-xs rounded-t ${activeTab === 'qualifications' ? 'bg-white font-semibold shadow' : 'bg-gray-300 hover:bg-gray-400'}`}
              onClick={() => setActiveTab('qualifications')}
            >
              Qualifications
            </button>
            <button 
              className={`px-4 py-1 text-xs rounded-t ${activeTab === 'patients' ? 'bg-white font-semibold shadow' : 'bg-gray-300 hover:bg-gray-400'}`}
              onClick={() => setActiveTab('patients')}
            >
              Assigned Patients
            </button>
          </div>
        </div>
        
        {/* Main Content Area */}
        <div className="flex-1 p-4 bg-gray-100 print:bg-white">
          {/* Basic Information Section - Show all sections when printing */}
          {(activeTab === 'profile' || window.matchMedia('print').matches) && (
            <div className="bg-white p-4 rounded shadow mb-4">
              <h2 className="text-base font-semibold mb-3 text-gray-800 border-b pb-2">Basic Information</h2>
              <div className="grid grid-cols-3 gap-4">
                <DisplayField label="First Name" value={caregiverData.firstName} />
                <DisplayField label="Last Name" value={caregiverData.lastName} />
                <DisplayField label="ID" value={caregiverData.id} />
                
                <SelectField label="Role/Position" value={caregiverData.role} options={['RN', 'CNA', 'HHA', 'LPN']} />
                <SelectField label="Status" value={caregiverData.status} options={['Active', 'Inactive', 'On Leave']} />
                <RadioField label="Gender" value={caregiverData.gender} options={['Female', 'Male', 'Other']} />
                
                <DisplayField label="Phone" value={caregiverData.phone} />
                <DisplayField label="Email" value={caregiverData.email} />
                <SelectField label="Administrator" value={caregiverData.administrator} options={['Joel Martin', 'Lisa Chen']} />
              </div>
              
              <div className="mt-3">
                <h3 className="text-sm font-semibold mb-2 text-gray-800 border-b pb-1">Address</h3>
                <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                  <div className="col-span-6">
                    <DisplayField label="Street Address" value={caregiverData.address.street} />
                  </div>
                  
                  <div className="col-span-3">
                    <DisplayField label="City" value={caregiverData.address.city} />
                  </div>
                  
                  <div className="col-span-1">
                    <SelectField label="State" value={caregiverData.address.state} options={['TX', 'CA', 'NY', 'FL']} />
                  </div>
                  
                  <div className="col-span-2">
                    <DisplayField label="Zip" value={caregiverData.address.zip} />
                  </div>
                </div>
              </div>
              
              <div className="mt-3">
                <h3 className="text-sm font-semibold mb-2 text-gray-800 border-b pb-1">Availability</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <CheckboxGroup label="Days Available" selectedValues={caregiverData.availability.days} options={['M', 'T', 'W', 'T', 'F', 'S', 'S']} />
                  </div>
                  
                  <div className="mb-1">
                    <label className="block text-xs text-gray-600 font-medium">Hours Available</label>
                    {isEditMode ? (
                      <div className="flex items-center mt-1">
                        <select className="border rounded p-1 text-xs mr-1" defaultValue={caregiverData.availability.startTime}>
                          <option>8:00 AM</option>
                          <option>9:00 AM</option>
                        </select>
                        <span className="text-xs mx-2">to</span>
                        <select className="border rounded p-1 text-xs" defaultValue={caregiverData.availability.endTime}>
                          <option>5:00 PM</option>
                          <option>6:00 PM</option>
                        </select>
                      </div>
                    ) : (
                      <p className="text-xs">{caregiverData.availability.startTime} to {caregiverData.availability.endTime}</p>
                    )}
                  </div>
                </div>
              </div>
              
              {isEditMode && (
                <div className="mt-4 flex justify-end border-t pt-3 print:hidden">
                  <button className="bg-gray-200 hover:bg-gray-300 px-4 py-1 rounded text-xs mr-3">
                    Cancel
                  </button>
                  <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded text-xs">
                    Save Changes
                  </button>
                </div>
              )}
            </div>
          )}
          
          {/* Qualifications Section - Show when in qualifications tab or printing */}
          {(activeTab === 'qualifications' || window.matchMedia('print').matches) && (
            <div className="bg-white p-4 rounded shadow mb-4">
              <h2 className="text-base font-semibold mb-3 text-gray-800 border-b pb-2">Qualifications & Certifications</h2>
              <div className="grid grid-cols-1 gap-3">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border p-2 text-left text-xs font-medium">Certification</th>
                        <th className="border p-2 text-left text-xs font-medium">Issuing Org</th>
                        <th className="border p-2 text-left text-xs font-medium">Issue Date</th>
                        <th className="border p-2 text-left text-xs font-medium">Expiry Date</th>
                        <th className="border p-2 text-left text-xs font-medium">Status</th>
                        <th className="border p-2 text-left text-xs font-medium print:hidden">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {caregiverData.certifications.map((cert, index) => (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="border p-2 text-xs">{cert.name}</td>
                          <td className="border p-2 text-xs">{cert.org}</td>
                          <td className="border p-2 text-xs">{cert.issueDate}</td>
                          <td className="border p-2 text-xs">{cert.expiryDate}</td>
                          <td className="border p-2">
                            <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded-full text-xs">{cert.status}</span>
                          </td>
                          <td className="border p-2 print:hidden">
                            <button className="text-blue-500 mr-2 text-xs hover:underline">View</button>
                            {isEditMode && <button className="text-red-500 text-xs hover:underline">Edit</button>}
                          </td>
                        </tr>
                      ))}
                      {isEditMode && (
                        <tr className="print:hidden">
                          <td colSpan="6" className="border p-2">
                            <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs">
                              Add New Certification
                            </button>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
                
                <div className="mt-3">
                  <h3 className="text-sm font-semibold mb-2 text-gray-800 border-b pb-1">Skills & Specialties</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="mb-1">
                      <label className="block text-xs text-gray-600 font-medium">Primary Specialty</label>
                      {isEditMode ? (
                        <select className="w-full border rounded p-1 text-xs mt-1" defaultValue={caregiverData.specialties.primary}>
                          <option>Geriatric Care</option>
                          <option>Pediatric Care</option>
                          <option>Post-Surgery Care</option>
                          <option>Chronic Disease Management</option>
                        </select>
                      ) : (
                        <p className="text-xs">{caregiverData.specialties.primary}</p>
                      )}
                    </div>
                    
                    <div className="mb-1">
                      <label className="block text-xs text-gray-600 font-medium">Years of Experience</label>
                      {isEditMode ? (
                        <input type="number" defaultValue={caregiverData.specialties.yearsOfExperience} className="w-full border rounded p-1 text-xs mt-1" />
                      ) : (
                        <p className="text-xs">{caregiverData.specialties.yearsOfExperience}</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="mt-2">
                    <label className="block text-xs text-gray-600 font-medium">Additional Skills</label>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {caregiverData.specialties.skills.map((skill, index) => (
                        <span key={index} className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full text-xs">{skill}</span>
                      ))}
                      {isEditMode && (
                        <button className="bg-gray-200 hover:bg-gray-300 px-2 py-0.5 rounded-full text-xs print:hidden">+ Add</button>
                      )}
                    </div>
                  </div>
                  
                  <div className="mt-2">
                    <label className="block text-xs text-gray-600 font-medium">Languages</label>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {caregiverData.specialties.languages.map((language, index) => (
                        <span key={index} className="bg-green-100 text-green-800 px-2 py-0.5 rounded-full text-xs">{language}</span>
                      ))}
                      {isEditMode && (
                        <button className="bg-gray-200 hover:bg-gray-300 px-2 py-0.5 rounded-full text-xs print:hidden">+ Add</button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              
              {isEditMode && (
                <div className="mt-4 flex justify-end border-t pt-3 print:hidden">
                  <button className="bg-gray-200 hover:bg-gray-300 px-4 py-1 rounded text-xs mr-3">
                    Cancel
                  </button>
                  <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded text-xs">
                    Save Changes
                  </button>
                </div>
              )}
            </div>
          )}
          
          {/* Assigned Patients Section - Show when in patients tab or printing */}
          {(activeTab === 'patients' || window.matchMedia('print').matches) && (
            <div className="bg-white p-4 rounded shadow">
              <div className="flex justify-between items-center mb-3 border-b pb-2">
                <h2 className="text-base font-semibold text-gray-800">Assigned Patients</h2>
                <div className="flex items-center print:hidden">
                  <input 
                    type="text" 
                    placeholder="Search patients..." 
                    className="border rounded p-1 text-xs mr-2 w-40" 
                  />
                  {isEditMode && (
                    <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs">
                      Assign New
                    </button>
                  )}
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border p-2 text-left text-xs font-medium">ID</th>
                      <th className="border p-2 text-left text-xs font-medium">Patient</th>
                      <th className="border p-2 text-left text-xs font-medium">Start Date</th>
                      <th className="border p-2 text-left text-xs font-medium">Care Type</th>
                      <th className="border p-2 text-left text-xs font-medium">Schedule</th>
                      <th className="border p-2 text-left text-xs font-medium print:hidden">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {caregiverData.patients.map((patient, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="border p-2 text-xs">{patient.id}</td>
                        <td className="border p-2">
                          <div className="flex items-center">
                            <div className="w-6 h-6 mr-2">
                              <img src="/api/placeholder/24/24" alt="Profile" className="rounded" />
                            </div>
                            <div className="text-xs font-medium">{patient.name}</div>
                          </div>
                        </td>
                        <td className="border p-2 text-xs">{patient.startDate}</td>
                        <td className="border p-2 text-xs">{patient.careType}</td>
                        <td className="border p-2 text-xs">{patient.schedule}</td>
                        <td className="border p-2 print:hidden">
                          <button className="text-blue-500 mr-2 text-xs hover:underline">View</button>
                          {isEditMode && <button className="text-red-500 text-xs hover:underline">Remove</button>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="mt-3">
                <h3 className="text-sm font-semibold mb-2 text-gray-800 border-b pb-1">Assignment History</h3>
                <div className="bg-gray-50 p-3 rounded border">
                  <div className="flex items-center text-xs">
                    <div className="w-5 h-5 flex items-center justify-center bg-blue-500 text-white rounded-full mr-2 text-xs">H</div>
                    <div>Total patients ever assigned: <strong>12</strong></div>
                  </div>
                  <div className="mt-1 text-xs text-gray-600">
                    Average assignment duration: <strong>4.2 months</strong>
                  </div>
                  <div className="mt-1 print:hidden">
                    <button className="text-blue-500 text-xs hover:underline">View Complete History</button>
                  </div>
                </div>
              </div>
              
              {isEditMode && (
                <div className="mt-4 flex justify-end border-t pt-3 print:hidden">
                  <button className="bg-gray-200 hover:bg-gray-300 px-4 py-1 rounded text-xs mr-3">
                    Cancel
                  </button>
                  <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded text-xs">
                    Save Changes
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      
      {/* Footer */}
      <footer className="bg-gray-200 p-2 text-center text-xs text-gray-600 border-t border-gray-300 print:fixed print:bottom-0 print:w-full">
        <div>AxisCare • Copyright © 2025</div>
      </footer>

      {/* Print-specific styles */}
      <style jsx global>{`
        @media print {
          body * {
            visibility: visible;
          }
          .print\\:hidden {
            display: none !important;
          }
          .print\\:bg-white {
            background-color: white !important;
          }
          .print\\:fixed {
            position: fixed;
          }
          .print\\:bottom-0 {
            bottom: 0;
          }
          .print\\:w-full {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default CareGiverProfile;