import React, { useState, useEffect } from 'react';
import { Search, PlusCircle, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import DataTable from '../../components/Table';

const IconsLayout = () => {
  return (
    <div className="flex justify-center flex-row gap-[10px] py-2">
      {/* Icons can be added here if needed */}
    </div>
  );
};

const ActionLayout = () => {
  return (
    <div className="flex justify-center flex-row py-2">
      {/* Action icons can be added here if needed */}
    </div>
  );
};

const Claims = () => {
  // Table data from original code
  const claimsTrackingData = [
    { id: 'HC-2024-001', patientName: 'John Smith', dateOfService: '2024-03-05', procedureCode: 'T1019', units: 3, totalCharge: '$225.00', insuranceStatus: 'Approved', claimStatus: 'Processed' },
    { id: 'HC-2024-002', patientName: 'Mary Johnson', dateOfService: '2024-03-06', procedureCode: 'S5125', units: 2, totalCharge: '$150.00', insuranceStatus: 'Pending', claimStatus: 'Submitted' },
    { id: 'HC-2024-003', patientName: 'Robert Lee', dateOfService: '2024-03-07', procedureCode: 'T1030', units: 1, totalCharge: '$75.00', insuranceStatus: 'Denied', claimStatus: 'Review' },
    { id: 'HC-2024-004', patientName: 'Emma Davis', dateOfService: '2024-03-08', procedureCode: 'T1019', units: 4, totalCharge: '$300.00', insuranceStatus: 'Approved', claimStatus: 'Processed' },
    { id: 'HC-2024-005', patientName: 'James Wilson', dateOfService: '2024-03-09', procedureCode: 'S5125', units: 2, totalCharge: '$150.00', insuranceStatus: 'Pending', claimStatus: 'Submitted' },
    { id: 'HC-2024-006', patientName: 'Sarah Brown', dateOfService: '2024-03-10', procedureCode: 'T1030', units: 3, totalCharge: '$225.00', insuranceStatus: 'Approved', claimStatus: 'Processed' },
    { id: 'HC-2024-007', patientName: 'Michael Taylor', dateOfService: '2024-03-11', procedureCode: 'T1019', units: 2, totalCharge: '$150.00', insuranceStatus: 'Denied', claimStatus: 'Review' },
    { id: 'HC-2024-008', patientName: 'Elizabeth Thomas', dateOfService: '2024-03-12', procedureCode: 'S5125', units: 1, totalCharge: '$75.00', insuranceStatus: 'Pending', claimStatus: 'Submitted' },
    { id: 'HC-2024-009', patientName: 'William Martinez', dateOfService: '2024-03-13', procedureCode: 'T1030', units: 2, totalCharge: '$150.00', insuranceStatus: 'Approved', claimStatus: 'Processed' },
    { id: 'HC-2024-010', patientName: 'Jennifer Garcia', dateOfService: '2024-03-14', procedureCode: 'T1019', units: 3, totalCharge: '$225.00', insuranceStatus: 'Pending', claimStatus: 'Submitted' },
    { id: 'HC-2024-011', patientName: 'David Anderson', dateOfService: '2024-03-15', procedureCode: 'S5125', units: 4, totalCharge: '$300.00', insuranceStatus: 'Denied', claimStatus: 'Review' },
    { id: 'HC-2024-012', patientName: 'Patricia Robinson', dateOfService: '2024-03-16', procedureCode: 'T1030', units: 2, totalCharge: '$150.00', insuranceStatus: 'Approved', claimStatus: 'Processed' }
  ];

  const procedureCodeData = [
    { procedureCode: 'T1019', description: 'Personal Care Services', unitRate: '$75.00', serviceType: 'Home Health Aide' },
    { procedureCode: 'S5125', description: 'Home Meal Delivery', unitRate: '$75.00', serviceType: 'Nutritional Support' },
    { procedureCode: 'T1030', description: 'RN Services', unitRate: '$125.00', serviceType: 'Skilled Nursing' },
    { procedureCode: 'T1028', description: 'Assessment', unitRate: '$100.00', serviceType: 'Evaluation' },
    { procedureCode: 'S9123', description: 'Nursing Care', unitRate: '$120.00', serviceType: 'Home Health' },
    { procedureCode: 'S9124', description: 'Physical Therapy', unitRate: '$110.00', serviceType: 'Rehabilitation' },
    { procedureCode: 'T1021', description: 'Home Health Aide Visit', unitRate: '$70.00', serviceType: 'Home Health Aide' },
    { procedureCode: 'T1031', description: 'LPN Services', unitRate: '$95.00', serviceType: 'Skilled Nursing' },
    { procedureCode: 'S5130', description: 'Homemaker Service', unitRate: '$65.00', serviceType: 'Home Support' },
    { procedureCode: 'S5135', description: 'Companion Care', unitRate: '$60.00', serviceType: 'Home Support' },
    { procedureCode: 'S5170', description: 'Home Delivered Meals', unitRate: '$25.00', serviceType: 'Nutritional Support' },
    { procedureCode: 'T2022', description: 'Case Management', unitRate: '$85.00', serviceType: 'Coordination' }
  ];

  const patientServiceData = [
    { patientName: 'John Smith', serviceProvider: 'Jane Doe, RN', serviceDate: '2024-03-05', hoursProvided: 3, careType: 'Personal Care', notes: 'Medication management' },
    { patientName: 'Mary Johnson', serviceProvider: 'Mike Brown, CNA', serviceDate: '2024-03-06', hoursProvided: 2, careType: 'Meal Delivery', notes: 'Nutritional assessment' },
    { patientName: 'Robert Lee', serviceProvider: 'Sarah White, RN', serviceDate: '2024-03-07', hoursProvided: 1, careType: 'Skilled Nursing', notes: 'Wound care' },
    { patientName: 'Emma Davis', serviceProvider: 'Tom Wilson, PT', serviceDate: '2024-03-08', hoursProvided: 2, careType: 'Physical Therapy', notes: 'Gait training' },
    { patientName: 'James Wilson', serviceProvider: 'Laura Miller, RN', serviceDate: '2024-03-09', hoursProvided: 3, careType: 'Skilled Nursing', notes: 'Vital signs monitoring' },
    { patientName: 'Sarah Brown', serviceProvider: 'David Jones, CNA', serviceDate: '2024-03-10', hoursProvided: 4, careType: 'Personal Care', notes: 'Bathing assistance' },
    { patientName: 'Michael Taylor', serviceProvider: 'Amy Garcia, RN', serviceDate: '2024-03-11', hoursProvided: 2, careType: 'Skilled Nursing', notes: 'IV administration' },
    { patientName: 'Elizabeth Thomas', serviceProvider: 'Robert Nelson, CNA', serviceDate: '2024-03-12', hoursProvided: 3, careType: 'Meal Delivery', notes: 'Special diet preparation' },
    { patientName: 'William Martinez', serviceProvider: 'Susan Lewis, RN', serviceDate: '2024-03-13', hoursProvided: 1, careType: 'Skilled Nursing', notes: 'Catheter care' },
    { patientName: 'Jennifer Garcia', serviceProvider: 'John King, PT', serviceDate: '2024-03-14', hoursProvided: 2, careType: 'Physical Therapy', notes: 'Strength exercises' },
    { patientName: 'David Anderson', serviceProvider: 'Maria Lopez, RN', serviceDate: '2024-03-15', hoursProvided: 3, careType: 'Skilled Nursing', notes: 'Blood glucose monitoring' },
    { patientName: 'Patricia Robinson', serviceProvider: 'Kevin Hall, CNA', serviceDate: '2024-03-16', hoursProvided: 2, careType: 'Personal Care', notes: 'Grooming assistance' }
  ];

  // State management
  const [searchTerm, setSearchTerm] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedTable, setSelectedTable] = useState('Claims Tracking');
  const [filteredTableOptions, setFilteredTableOptions] = useState([
    'Claims Tracking',
    'Procedure Code',
    'Patient Service'
  ]);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  // Available table options
  const tableOptions = [
    'Claims Tracking',
    'Procedure Code',
    'Patient Service'
  ];

  // Filter table options
  const filterTableOptions = (input) => {
    return tableOptions.filter(option => 
      option.toLowerCase().includes(input.toLowerCase())
    );
  };

  // Handle dropdown filter input
  const handleDropdownFilter = (e) => {
    const input = e.target.value;
    setSearchTerm(input);
    setFilteredTableOptions(filterTableOptions(input));
  };

  // Filtering function for table data
  const filterData = (data) => {
    return data.filter(item => 
      Object.values(item).some(val => 
        val.toString().toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  };

  // Reset pagination when table or search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedTable, searchTerm]);

  // Format data for the DataTable component
  const formatDataForTable = (data) => {
    return filterData(data).map(item => {
      // Add status formatting for claims tracking table
      if (selectedTable === 'Claims Tracking') {
        return {
          ...item,
          insuranceStatus: formatStatusCell(item.insuranceStatus),
          claimStatus: formatStatusCell(item.claimStatus)
        };
      }
      return item;
    });
  };

  // Format status cells with appropriate styling
  const formatStatusCell = (status) => {
    const getStatusClass = (status) => {
      switch(status.toLowerCase()) {
        case 'approved': return 'bg-green-100 text-green-800';
        case 'denied': return 'bg-red-100 text-red-800';
        case 'pending': return 'bg-yellow-100 text-yellow-800';
        case 'processed': return 'bg-blue-100 text-blue-800';
        case 'submitted': return 'bg-indigo-100 text-indigo-800';
        case 'review': return 'bg-orange-100 text-orange-800';
        default: return '';
      }
    };
    
    return (
      <span className={`px-2 py-1 rounded-full ${getStatusClass(status)}`}>
        {status}
      </span>
    );
  };

  // Prepare columns for the DataTable component
  const prepareColumns = (tableData) => {
    if (!tableData || tableData.length === 0) return [];
    
    return Object.keys(tableData[0]).map(key => {
      return {
        Header: key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1'),
        accessor: key
      };
    });
  };

  // Get current data and columns for selected table
  const getCurrentTableData = () => {
    let data;
    switch(selectedTable) {
      case 'Claims Tracking':
        data = claimsTrackingData;
        break;
      case 'Procedure Code':
        data = procedureCodeData;
        break;
      case 'Patient Service':
        data = patientServiceData;
        break;
      default:
        data = claimsTrackingData;
    }
    
    return {
      data: formatDataForTable(data),
      columns: prepareColumns(data)
    };
  };

  const { data, columns } = getCurrentTableData();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      const dropdownContainer = document.getElementById("table-dropdown-container");
      if (dropdownContainer && !dropdownContainer.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="h-[90vh] mt-5 overflow-y-auto relative px-[30px] py-[10px]">
      <h1 className="text-2xl font-bold mb-4" style={{ fontSize: '24px' }}>Claims</h1>
      <div className="flex justify-between items-center mb-6">
        {/* Search Bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search in tables..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 border rounded-md w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
            style={{ fontSize: '13px' }}
          />
          <Search className="absolute left-3 top-3 text-gray-400" size={16} />
        </div>

        {/* Dropdown with Table Selection */}
        <div className="relative" id="table-dropdown-container">
          <div className="text-sm text-gray-600 mb-1" style={{ fontSize: '13px' }}>Select Table</div>
          <button 
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
            style={{ fontSize: '13px' }}
          >
            <PlusCircle className="mr-2" size={16} />
            {selectedTable}
            <ChevronDown className="ml-2" size={16} />
          </button>

          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-white border rounded-md shadow-lg z-50">
              {/* Filter input within dropdown */}
              <div className="p-2 border-b">
                <input
                  type="text"
                  placeholder="Filter tables..."
                  value={searchTerm}
                  onChange={handleDropdownFilter}
                  className="w-full px-2 py-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  style={{ fontSize: '13px' }}
                />
              </div>
              <div className="p-2 max-h-60 overflow-y-auto">
                {filteredTableOptions.map((table) => (
                  <div 
                    key={table} 
                    className="flex items-center px-2 py-2 hover:bg-gray-100 cursor-pointer"
                    onClick={() => {
                      setSelectedTable(table);
                      setIsDropdownOpen(false);
                      setCurrentPage(1); // Reset to first page when changing tables
                    }}
                    style={{ fontSize: '13px' }}
                  >
                    <input
                      type="radio"
                      checked={selectedTable === table}
                      onChange={() => {}}
                      className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded-full"
                    />
                    <span>{table}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Table Heading */}
      <h2 className="text-xl font-semibold mb-4" style={{ fontSize: '20px' }}>{selectedTable} Table</h2>
      
      {/* DataTable component */}
      <div className="relative z-0">
        <DataTable columns={columns} data={data} pageName={selectedTable.toLowerCase().replace(' ', '-')} />
      </div>
    </div>
  );
};

export default Claims;