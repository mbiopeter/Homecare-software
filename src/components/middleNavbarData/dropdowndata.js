// dropdownData.js - Dropdown data for filters

const dropdownData = {
    visitDate: [
      { id: 'current', label: 'Feb 8 - Feb 14' },
      { id: 'lastWeek', label: 'Last Week' },
      { id: 'nextWeek', label: 'Next Week' }
    ],
    caregiver: [
      { id: 'all', label: 'All' },
      { id: 'unassigned', label: 'Unassigned' },
      { id: 'assigned', label: 'Assigned' }
    ],
    caregiverClasses: [
      { id: 'all', label: 'All' },
      { id: 'class1', label: 'Class 1' },
      { id: 'class2', label: 'Class 2' }
    ],
    caregiverRegions: [
      { id: 'all', label: 'All' },
      { id: 'north', label: 'North' },
      { id: 'south', label: 'South' },
      { id: 'east', label: 'East' },
      { id: 'west', label: 'West' }
    ],
    clientClasses: [
      { id: 'all', label: 'All' },
      { id: 'senior', label: 'Senior' },
      { id: 'pediatric', label: 'Pediatric' }
    ],
    clientRegions: [
      { id: 'all', label: 'All' },
      { id: 'urban', label: 'Urban' },
      { id: 'suburban', label: 'Suburban' },
      { id: 'rural', label: 'Rural' }
    ],
    client: [
      { id: 'all', label: 'All' },
      { id: 'Daniel Craig', label: 'Daniel Craig' },
      { id: 'Jason Statham', label: 'Jason Statham' },
      { id: 'Joey Tribbiani', label: 'Joey Tribbiani' },
      { id: 'Richard Gere', label: 'Richard Gere' },
      { id: 'John Wayne', label: 'John Wayne' },
      { id: 'Bruce Willis', label: 'Bruce Willis' }
    ],
    status: [
      { id: 'all', label: 'All' },
      { id: 'UNASSIGNED', label: 'Unassigned' },
      { id: 'SCHEDULED', label: 'Scheduled' },
      { id: 'VERIFIED', label: 'Verified' },
      { id: 'COMPLETED', label: 'Completed' },
      { id: 'IN_PROGRESS', label: 'In Progress' },
      { id: 'MISSED', label: 'Missed' }
    ],
    caregiverAddress: [
      { id: 'all', label: 'All' },
      { id: 'address1', label: '123 Main St' },
      { id: 'address2', label: '456 Oak Ave' },
      { id: 'address3', label: '789 Pine Blvd' }
    ],
    clientAddress: [
      { id: 'all', label: 'All' },
      { id: 'address1', label: '321 Elm St' },
      { id: 'address2', label: '654 Maple Dr' },
      { id: 'address3', label: '987 Cedar Ln' }
    ]
  };
  
  export default dropdownData;