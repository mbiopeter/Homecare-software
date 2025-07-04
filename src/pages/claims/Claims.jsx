import React, { useState, useEffect } from 'react';
import SearchIcon from '@mui/icons-material/Search';
import { ReusableDataTable } from '../../components/datatable/Datatable';

const formatStatusCell = (status) => {
  const getStatusClass = (status) => {
    switch (status.toLowerCase()) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'denied': return 'bg-red-100 text-red-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'processed': return 'bg-blue-100 text-blue-800';
      case 'submitted': return 'bg-indigo-100 text-indigo-800';
      case 'review': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusClass(status)}`}>
      {status}
    </span>
  );
};

const Claims = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selected, setSelected] = useState([]);
  const [selectedTable, setSelectedTable] = useState('Claims Tracking');

  const claimsTracking = [
    {
      id: 1,
      name: 'John Doe',
      insuranceStatus: 'Approved',
      claimStatus: 'Submitted',
      dateOfService: '2023-07-01',
      provider: 'Dr. Smith',
      amount: '$120.00',
    },
    {
      id: 2,
      name: 'Jane Smith',
      insuranceStatus: 'Denied',
      claimStatus: 'Processed',
      dateOfService: '2023-06-15',
      provider: 'Dr. Adams',
      amount: '$200.00',
    },
  ].map((item) => ({
    ...item,
    insuranceStatus: formatStatusCell(item.insuranceStatus),
    claimStatus: formatStatusCell(item.claimStatus),
  }));

  const procedureCodes = [
    { id: 1, code: '99213', description: 'Office/outpatient visit', type: 'CPT', cost: '$75.00' },
    { id: 2, code: 'A0429', description: 'Ambulance service', type: 'HCPCS', cost: '$150.00' },
  ];

  const nameServices = [
    { id: 1, name: 'John Doe', service: 'Blood Test', date: '2023-07-01', provider: 'Dr. Smith', cost: '$50.00' },
    { id: 2, name: 'Jane Smith', service: 'MRI Scan', date: '2023-06-15', provider: 'Dr. Adams', cost: '$300.00' },
  ];

  const tableMap = {
    'Claims Tracking': claimsTracking,
    'Procedure Code': procedureCodes,
    'name Service': nameServices,
  };

  const allColumns = {
    'Claims Tracking': [
      { key: 'name', label: 'name' },
      { key: 'insuranceStatus', label: 'Insurance Status' },
      { key: 'claimStatus', label: 'Claim Status' },
      { key: 'dateOfService', label: 'Date of Service' },
      { key: 'provider', label: 'Provider' },
      { key: 'amount', label: 'Amount' },
    ],
    'Procedure Code': [
      { key: 'code', label: 'Code' },
      { key: 'description', label: 'Description' },
      { key: 'type', label: 'Type' },
      { key: 'cost', label: 'Cost' },
    ],
    'name Service': [
      { key: 'name', label: 'name' },
      { key: 'service', label: 'Service' },
      { key: 'date', label: 'Date' },
      { key: 'provider', label: 'Provider' },
      { key: 'cost', label: 'Cost' },
    ],
  };

  const [filteredData, setFilteredData] = useState(tableMap[selectedTable]);

  useEffect(() => {
    const lower = searchTerm.toLowerCase();
    const filtered = tableMap[selectedTable].filter((row) =>
      Object.values(row).some(
        (val) => typeof val === 'string' && val.toLowerCase().includes(lower)
      )
    );
    setFilteredData(filtered);
  }, [searchTerm, selectedTable]);

  return (
    <div className="w-full flex items-center justify-center p-4">
      <div className="flex w-full flex-col shadow-lg rounded-[3px] border-[1px] border-gray-300">
        {/* Header */}
        <div className="flex bg-blue-600 items-center justify-between px-6 py-1 rounded-t-md">
          <span className="text-white text-[16px] font-semibold">{selectedTable}</span>
          <div className="flex items-center gap-4">
            <div className="relative">
              <input
                type="text"
                placeholder={`Search ${selectedTable.toLowerCase()}...`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 text-[14px] pr-4 py-1 outline-blue-700 rounded-md border bg-white border-gray-300 text-gray-700 placeholder-gray-500"
              />
              <SearchIcon className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500" />
            </div>

            <select
              className="text-sm px-2 py-1 bg-white text-blue-700 border border-gray-300 rounded-md"
              value={selectedTable}
              onChange={(e) => {
                setSelectedTable(e.target.value);
                setSearchTerm('');
              }}
            >
              {Object.keys(tableMap).map((tableName) => (
                <option key={tableName} value={tableName}>
                  {tableName}
                </option>
              ))}
            </select>
          </div>
        </div>

        <ReusableDataTable
          columns={allColumns[selectedTable]}
          rows={filteredData}
          enableSelection={true}
          selected={selected}
          setSelected={setSelected}
          route="/name/profile"
          routeColumn="name"
        />
      </div>
    </div>
  );
};

export default Claims;
