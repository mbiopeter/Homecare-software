import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import 'react-datepicker/dist/react-datepicker.css';
import VisitPop from './dashboard/AddAVisitPop.jsx';
import SettingsDropdown from './SettingsDropdown';
import dropdownData from '../components/middleNavbarData/dropdowndata';

const MiddleNavbar = ({ onFilterChange, appointmentsData = [] }) => {
  const navigate = useNavigate();
  const [showPopup, setShowPopup] = useState(false);
  const [showSettingsDropdown, setShowSettingsDropdown] = useState(false);
  const [settingsPosition, setSettingsPosition] = useState({ top: 0, right: 0 });
  const [openDropdown, setOpenDropdown] = useState(null);
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [activeFilters, setActiveFilters] = useState([]);
  const [filters, setFilters] = useState({
    visitDate: 'current',
    caregiver: 'all',
    caregiverClasses: 'all',
    caregiverRegions: 'all',
    clientClasses: 'all',
    clientRegions: 'all',
    client: 'all',
    status: 'all',
    caregiverAddress: 'all',
    clientAddress: 'all'
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredAppointments, setFilteredAppointments] = useState(appointmentsData);
  const settingsButtonRef = useRef(null);
  const filterDropdownRef = useRef(null);
  const filterSelectorRef = useRef(null);
  // New ref for the settings dropdown
  const settingsDropdownRef = useRef(null);

  // Effect to handle search term changes
  useEffect(() => {
    if (!appointmentsData.length) return;
    
    if (searchTerm.trim() === '') {
      // If no search term, just apply the filters
      if (onFilterChange) {
        onFilterChange(filters, searchTerm);
      }
      return;
    }

    const term = searchTerm.toLowerCase().trim();
    const filtered = appointmentsData.filter(appointment => {
      // Check multiple fields for the search term
      return (
        (appointment.client && appointment.client.toLowerCase().includes(term)) ||
        (appointment.caregiverName && appointment.caregiverName.toLowerCase().includes(term)) ||
        (appointment.time && appointment.time.toLowerCase().includes(term)) ||
        (appointment.status && appointment.status.toLowerCase().includes(term))
        // Add more fields to search as needed
      );
    });

    setFilteredAppointments(filtered);
    
    // Notify parent component about search results
    if (onFilterChange) {
      onFilterChange(filters, searchTerm);
    }
  }, [searchTerm, appointmentsData, filters, onFilterChange]);

  // Add click outside listener to close dropdowns
  useEffect(() => {
    function handleClickOutside(event) {
      // Close filter dropdown if clicked outside
      if (
        showFilterDropdown && 
        filterSelectorRef.current && 
        !filterSelectorRef.current.contains(event.target)
      ) {
        setShowFilterDropdown(false);
      }
      
      // Close open filter if clicked outside
      if (
        openDropdown && 
        filterDropdownRef.current && 
        !filterDropdownRef.current.contains(event.target)
      ) {
        setOpenDropdown(null);
      }
      
      // Modified: Close settings dropdown if clicked outside both the button AND the dropdown
      if (
        showSettingsDropdown && 
        settingsButtonRef.current && 
        !settingsButtonRef.current.contains(event.target) &&
        // Check if we have a ref to the dropdown and if the click was outside it
        (!document.querySelector('.settings-dropdown-container') || 
         !document.querySelector('.settings-dropdown-container').contains(event.target))
      ) {
        setShowSettingsDropdown(false);
      }
    }
    
    // Add event listener
    document.addEventListener("mousedown", handleClickOutside);
    
    // Remove event listener on cleanup
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showFilterDropdown, openDropdown, showSettingsDropdown]);

  // Toggle dropdown
  const toggleDropdown = (dropdownName) => {
    setOpenDropdown(openDropdown === dropdownName ? null : dropdownName);
    // Close filter selector dropdown when opening a filter dropdown
    if (showFilterDropdown) {
      setShowFilterDropdown(false);
    }
  };
  
  // Toggle filter selection dropdown
  const toggleFilterDropdown = () => {
    setShowFilterDropdown(!showFilterDropdown);
    // Close any open filter dropdown when toggling the filter selector
    setOpenDropdown(null);
  };

  // Handle filter selection
  const handleFilterSelection = (filterType, value) => {
    const newFilters = {
      ...filters,
      [filterType]: value
    };
    
    setFilters(newFilters);
    setOpenDropdown(null);
    
    // Add the filter to active filters if it's not already there
    if (!activeFilters.includes(filterType)) {
      setActiveFilters(prev => [...prev, filterType]);
    }
    
    // Notify parent component about filter changes
    if (onFilterChange) {
      onFilterChange(newFilters, searchTerm);
    }
  };

  // Add a new filter to the active filters
  const addNewFilter = (filterType) => {
    if (!activeFilters.includes(filterType)) {
      const newActiveFilters = [...activeFilters, filterType];
      setActiveFilters(newActiveFilters);
      setShowFilterDropdown(false);
      
      // Notify parent component about filter changes
      if (onFilterChange) {
        onFilterChange(filters, searchTerm);
      }
    }
  };

  // Remove a filter from active filters
  const removeFilter = (filterType) => {
    const newActiveFilters = activeFilters.filter(filter => filter !== filterType);
    setActiveFilters(newActiveFilters);
    
    // Reset the removed filter to 'all'
    const newFilters = {
      ...filters,
      [filterType]: 'all'
    };
    
    setFilters(newFilters);
    
    // Notify parent component about filter changes
    if (onFilterChange) {
      onFilterChange(newFilters, searchTerm);
    }
  };

  // Clear all filters
  const clearAllFilters = () => {
    const defaultFilters = {
      visitDate: 'current',
      caregiver: 'all',
      caregiverClasses: 'all',
      caregiverRegions: 'all',
      clientClasses: 'all',
      clientRegions: 'all',
      client: 'all',
      status: 'all',
      caregiverAddress: 'all',
      clientAddress: 'all'
    };
    
    setActiveFilters([]);
    setFilters(defaultFilters);
    
    // Notify parent component about filter changes
    if (onFilterChange) {
      onFilterChange(defaultFilters, searchTerm);
    }
  };

  // Get available filters (ones not already active)
  const getAvailableFilters = () => {
    const allFilters = Object.keys(dropdownData);
    return allFilters.filter(filter => !activeFilters.includes(filter));
  };

  // Handle print functionality
  const handlePrint = () => {
    window.print();
  };

  // Handle download functionality
  const handleDownload = () => {
    // Create a table-like representation of the data
    let csvContent = "data:text/csv;charset=utf-8,";
    
    // Add headers
    csvContent += "Client,Caregiver,Day,Time,Status\n";
    
    // Add data rows
    filteredAppointments.forEach(appointment => {
      const row = [
        appointment.client || '',
        appointment.caregiverName || '',
        appointment.day !== undefined ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][appointment.day] : '',
        appointment.time || '',
        appointment.status || ''
      ].join(',');
      csvContent += row + '\n';
    });
    
    // Create download link and click it
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "schedule_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Handle export functionality
  const handleExport = () => {
    // Could offer different export formats or options
    // For now, we'll use the same download function
    handleDownload();
  };

  // Handle settings dropdown - FIXED
  const handleSettings = (e) => {
    e.stopPropagation(); // Prevent event bubbling
    
    // Get button position for dropdown placement
    if (settingsButtonRef.current) {
      const rect = settingsButtonRef.current.getBoundingClientRect();
      setSettingsPosition({
        top: rect.bottom,
        left: rect.left,
        right: window.innerWidth - rect.right
      });
    }
    
    setShowSettingsDropdown(!showSettingsDropdown);
  };

  // Render generic dropdown for filters
  const renderFilterDropdown = (filterType) => {
    const filterOptions = dropdownData[filterType] || [{ id: 'all', label: 'All' }];

    return (
      <div 
        ref={filterDropdownRef}
        className="absolute z-50 bg-white border rounded shadow-lg"
      >
        {filterOptions.map((item) => (
          <div 
            key={item.id}
            className="px-2 py-1 hover:bg-gray-100 cursor-pointer text-xs"
            onClick={(e) => {
              e.stopPropagation(); // Prevent the event from bubbling up
              handleFilterSelection(filterType, item.id);
            }}
          >
            {item.label}
          </div>
        ))}
      </div>
    );
  };

  // Render filter selector dropdown
  const renderFilterSelectorDropdown = () => {
    const availableFilters = getAvailableFilters();
    
    if (availableFilters.length === 0) return null;
    
    return (
      <div 
        ref={filterSelectorRef}
        className="absolute right-0 top-8 z-50 bg-white border rounded shadow-lg"
      >
        {availableFilters.map((filterType) => {
          // Convert camelCase to space-separated words with capitalization
          const filterName = filterType
            .replace(/([A-Z])/g, ' $1')
            .replace(/^./, str => str.toUpperCase());
            
          return (
            <div 
              key={filterType}
              className="px-2 py-1 hover:bg-gray-100 cursor-pointer text-xs"
              onClick={(e) => {
                e.stopPropagation(); // Prevent the event from bubbling up
                addNewFilter(filterType);
              }}
            >
              {filterName}
            </div>
          );
        })}
      </div>
    );
  };

  // Render selected filter label
  const renderFilterLabel = (filterType) => {
    // Ensure filterType exists in dropdownData, otherwise use a default
    const filterOptions = dropdownData[filterType] || [{ id: 'all', label: 'All' }];
    
    // Use the current filter value, defaulting to 'all' if not set
    const currentFilterValue = filters[filterType] || 'all';
    
    // Find the matching label, or default to 'All'
    const selectedItem = filterOptions.find(
      item => item.id === currentFilterValue
    ) || { label: 'All' };

    return selectedItem.label;
  };

  // Format filter name for display
  const formatFilterName = (filterType) => {
    return filterType
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toUpperCase());
  };

  // Handle search input change
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  // Handle search submit (e.g., when pressing Enter)
  const handleSearchSubmit = (e) => {
    if (e.key === 'Enter') {
      // Perform search
      if (onFilterChange) {
        onFilterChange(filters, searchTerm);
      }
    }
  };

  return (
    <div className="bg-white border-b">
      <div className="flex justify-between p-2">
        {/* Legend section - left side - fixed width to prevent overflow */}
        <div className="flex flex-col w-1/3">
          <div className="flex items-center">
            <span className="font-medium text-sm mr-2">Legend</span>
            <button className="text-blue-500 text-xs">VIEW ALL</button>
          </div>
          <div className="flex flex-wrap gap-1 mt-1">
            <div className="flex items-center text-xs border rounded px-1">
              <span className="bg-red-200 w-3 h-3 mr-1 rounded-sm"></span>
              <span>Unassigned</span>
              <span className="ml-1 bg-gray-200 rounded-full px-1">7</span>
            </div>
            <div className="flex items-center text-xs border rounded px-1">
              <span className="bg-blue-200 w-3 h-3 mr-1 rounded-sm"></span>
              <span>Scheduled</span>
              <span className="ml-1 bg-gray-200 rounded-full px-1">43</span>
            </div>
            <div className="flex items-center text-xs border rounded px-1">
              <span className="bg-green-200 w-3 h-3 mr-1 rounded-sm"></span>
              <span>Verified</span>
              <span className="ml-1 bg-gray-200 rounded-full px-1">3</span>
            </div>
            <div className="flex items-center text-xs border rounded px-1">
              <span className="bg-purple-200 w-3 h-3 mr-1 rounded-sm"></span>
              <span>Completed</span>
              <span className="ml-1 bg-gray-200 rounded-full px-1">3</span>
            </div>
            <div className="flex items-center text-xs border rounded px-1">
              <span className="bg-blue-600 w-3 h-3 mr-1 rounded-sm"></span>
              <span>Standalone</span>
              <span className="ml-1 bg-gray-200 rounded-full px-1">1</span>
            </div>
            <div className="flex items-center text-xs border rounded px-1">
              <span className="bg-yellow-200 w-3 h-3 mr-1 rounded-sm"></span>
              <span>In Progress</span>
              <span className="ml-1 bg-gray-200 rounded-full px-1">1</span>
            </div>
            <div className="flex items-center text-xs border rounded px-1">
              <span className="bg-orange-200 w-3 h-3 mr-1 rounded-sm"></span>
              <span>Missed</span>
              <span className="ml-1 bg-gray-200 rounded-full px-1">4</span>
            </div>
          </div>
        </div>
        
        {/* Filters section - center - fixed width and position */}
        <div className="flex flex-col w-1/3 items-center">
          <div className="flex items-center">
            <span className="font-medium text-sm mr-2">Filters</span>
            <button 
              className="text-blue-500 text-xs"
              onClick={clearAllFilters}
            >
              CLEAR ALL
            </button>
          </div>
          <div className="flex flex-wrap gap-1 mt-1 relative min-h-[28px] justify-center">
            {/* Only render active filters */}
            {activeFilters.map(filterType => (
              <div 
                key={filterType}
                className="flex items-center text-xs border rounded relative group"
                onClick={(e) => {
                  e.stopPropagation(); // Prevent event from propagating
                  toggleDropdown(filterType);
                }}
              >
                <div className="px-2 py-1 border-r bg-gray-100">{formatFilterName(filterType)}</div>
                <div className="px-2 py-1">
                  {renderFilterLabel(filterType)}
                </div>
                <button 
                  className="absolute opacity-0 group-hover:opacity-100 right-0 top-0 text-gray-400 hover:text-gray-700 p-1"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFilter(filterType);
                  }}
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </button>
                {openDropdown === filterType && renderFilterDropdown(filterType)}
              </div>
            ))}
  
            {/* Add Filter Button - always centered when no filters */}
            <div className="relative">
              <button 
                className="border rounded-full p-1 hover:bg-gray-100"
                onClick={(e) => {
                  e.stopPropagation(); // Prevent event from propagating
                  toggleFilterDropdown();
                }}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                </svg>
              </button>
              {showFilterDropdown && renderFilterSelectorDropdown()}
            </div>
          </div>
        </div>
        
        {/* Right side - search, buttons, icons */}
        <div className="flex flex-col items-end space-y-2 w-1/3">
          {/* Icons and Add Visit Button */}
          <div className="flex items-center space-x-2">
            <div className="flex space-x-1">
              <button 
                className="border border-gray-300 rounded p-1.5 hover:bg-gray-100" 
                onClick={handleDownload}
                title="Download Schedule"
              >
                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"></path>
                </svg>
              </button>
              <button 
                className="border border-gray-300 rounded p-1.5 hover:bg-gray-100"
                onClick={handlePrint}
                title="Print Schedule"
              >
                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path>
                </svg>
              </button>
              <button className="border border-gray-300 rounded p-1.5 hover:bg-gray-100">
                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
                </svg>
              </button>
              <button 
                ref={settingsButtonRef}
                className="border border-gray-300 rounded p-1.5 hover:bg-gray-100 relative"
                onClick={handleSettings}
                title="Settings"
              >
                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
              </button>
            </div>
            <button 
              className="bg-blue-500 text-white rounded px-10 py-2 text-sm hover:bg-blue-600 whitespace-nowrap pl-1.5 pr-1.5" 
              onClick={() => setShowPopup(true)}
            >
              ADD A VISIT
            </button>
          </div>
          
          {/* Search Bar */}
          <div className="flex flex-col items-end w-full max-w-xs space-y-1">
            <div className="flex items-center w-full border border-gray-300 rounded-full overflow-hidden">
              <button 
                className="p-2 bg-gray-100 border-r border-gray-300"
                onClick={() => {
                  if (onFilterChange) {
                    onFilterChange(filters, searchTerm);
                  }
                }}
              >
                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
              </button>
              <input 
                type="text" 
                placeholder="Search by anything..." 
                className="px-3 py-2 text-sm w-full focus:outline-none"
                value={searchTerm}
                onChange={handleSearchChange}
                onKeyDown={handleSearchSubmit}
              />
            </div>

            {/* Export Button */}
            <button 
              className="text-blue-500 text-xs self-end"
              onClick={handleExport}
            >
              EXPORT
            </button>
          </div>
        </div>
      </div>

      {/* Visit PopUp Modal */}
      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center z-[9999]">
          <div className="fixed inset-0 bg-transparent backdrop-blur-xsm backdrop-brightness-30" onClick={() => setShowPopup(false)}></div>
          <div className="relative bg-white rounded-lg shadow-lg w-full max-w-md h-[80vh] overflow-hidden z-[10000]">
            <VisitPop isOpen={showPopup} onClose={() => setShowPopup(false)} />
          </div>
        </div>
      )}

      {/* Settings Dropdown - Render at component level instead of inside button */}
      <SettingsDropdown 
        isOpen={showSettingsDropdown}
        onClose={() => setShowSettingsDropdown(false)}
        position={settingsPosition}
      />
    </div>
  );
};

export default MiddleNavbar;