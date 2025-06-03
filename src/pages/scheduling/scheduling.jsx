import React, { useState, useRef, useEffect } from 'react';
import { caregivers } from '../scheduling/data/caregivers';
import { appointments as initialAppointments } from '../scheduling/data/appointments';
import { statusFilters } from '../scheduling/data/statusFilters';
import { days } from '../scheduling/data/days';
import MiddleNavbar from '../../components/MiddleNavbar';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import VisitPop from '../../components/dashboard/VisitPop'; // Import the VisitPop component

// Appointment component with drag functionality
const DraggableAppointment = ({ appointment, index, moveAppointment, onOpenVisitPop }) => {
  const [{ isDragging }, drag] = useDrag({
    type: 'APPOINTMENT',
    item: { 
      id: appointment.id, 
      index, 
      caregiverId: appointment.caregiver,
      dayIndex: appointment.day,
      originalCaregiverId: appointment.caregiver, // Track original position
      originalDayIndex: appointment.day
    },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  // Add a lastClickTime ref to track double clicks
  const lastClickTime = useRef(0);

  // Handle click to detect double clicks
  const handleClick = (e) => {
    // Prevent click event from propagating to parent elements
    e.stopPropagation();
    
    const currentTime = new Date().getTime();
    const timeSinceLastClick = currentTime - lastClickTime.current;
    
    // Check if this is a double click (within 300ms)
    if (timeSinceLastClick < 300) {
      // Double click detected, open the VisitPop
      onOpenVisitPop(appointment);
      // Reset the timer
      lastClickTime.current = 0;
    } else {
      // First click, store the time
      lastClickTime.current = currentTime;
    }
  };

  return (
    <div
      ref={drag}
      style={{ opacity: isDragging ? 0.5 : 1, cursor: 'move' }}
      className={`${appointment.color} p-1 text-xs mb-1 rounded relative ${appointment.status ? 'border border-red-500' : ''}`}
      onClick={handleClick}
    >
      <div className="flex">
        <span className="font-bold">{appointment.time}</span>
      </div>
      <div>{appointment.client}</div>
      {appointment.status && (
        <div className="absolute top-0 right-1 text-[10px] text-red-600 font-bold">
          {appointment.status}
        </div>
      )}
    </div>
  );
};

// Droppable cell component
const DroppableCell = ({ caregiverId, dayIndex, appointments, children, moveAppointment }) => {
  const [{ isOver }, drop] = useDrop({
    accept: 'APPOINTMENT',
    drop: (item) => {
      if (item.caregiverId !== caregiverId || item.dayIndex !== dayIndex) {
        moveAppointment(
          item.id, 
          caregiverId, 
          dayIndex, 
          item.originalCaregiverId || item.caregiverId, 
          item.originalDayIndex || item.dayIndex
        );
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  return (
    <div 
      ref={drop} 
      className={`border-b border-r p-1 relative ${isOver ? 'bg-green-100' : caregivers.find(c => c.id === caregiverId)?.selected ? 'bg-blue-50' : ''}`}
      style={{ 
        minHeight: '64px',
        height: 'auto',
        position: 'relative'
      }}
    >
      <div className="flex flex-col">
        {children}
      </div>
    </div>
  );
};

const AxisCareSchedule = () => {
  // State for appointments
  const [appointments, setAppointments] = useState(initialAppointments);
  
  // State for filtered appointments to display
  const [filteredAppointments, setFilteredAppointments] = useState(initialAppointments);
  
  // State for filters
  const [activeFilters, setActiveFilters] = useState({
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
  
  // New state to toggle between Client and Caregiver view
  const [viewMode, setViewMode] = useState('client');
  
  // State for current dates based on system date
  const [currentDates, setCurrentDates] = useState([]);
  
  // State for selected appointment for visit popup
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [showVisitPop, setShowVisitPop] = useState(false);
  
  // Toggle between Client and Caregiver view
  const toggleViewMode = () => {
    setViewMode(viewMode === 'client' ? 'caregiver' : 'client');
  };
  
  // Ref to store the last move for undo functionality
  const lastMoveRef = useRef(null);

  // Handle filter changes from MiddleNavbar
  const handleFilterChange = (newFilters) => {
    setActiveFilters(newFilters);
  };

  // Calculate current week dates based on system date
  useEffect(() => {
    const today = new Date();
    const dayOfWeek = today.getDay(); // 0 = Sunday, 1 = Monday, etc.
    
    // Calculate the start of the week (Sunday)
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - dayOfWeek);
    
    // Generate array of dates for the week
    const weekDates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      weekDates.push(date);
    }
    
    setCurrentDates(weekDates);
  }, []);

  // Apply filters to appointments
  useEffect(() => {
    let result = [...appointments];
    
    // Filter by client if not 'all'
    if (activeFilters.client !== 'all') {
      result = result.filter(app => app.client === activeFilters.client);
    }
    
    // Filter by status if not 'all'
    if (activeFilters.status !== 'all') {
      result = result.filter(app => app.status === activeFilters.status);
    }
    
    // Additional filter logic for other filter types can be added here
    // For example:
    
    // Handle caregiver filter
    if (activeFilters.caregiver === 'unassigned') {
      result = result.filter(app => app.status === 'UNASSIGNED');
    } else if (activeFilters.caregiver === 'assigned') {
      result = result.filter(app => app.status !== 'UNASSIGNED');
    }
    
    // Date range filtering could be added here
    // For this example, we'll just use the current appointments since we don't have actual date data
    
    setFilteredAppointments(result);
  }, [activeFilters, appointments]);

  // Function to move an appointment with undo functionality
  const moveAppointment = (id, newCaregiverId, newDayIndex, originalCaregiverId, originalDayIndex) => {
    // Store the move information for potential undo
    lastMoveRef.current = {
      id,
      originalCaregiverId,
      originalDayIndex
    };
    
    // Find the appointment details for toast message
    const appointment = appointments.find(app => app.id === id);
    const caregiver = caregivers.find(c => c.id === newCaregiverId);
    
    // Update the appointments state
    const updatedAppointments = appointments.map(app => 
      app.id === id 
        ? { ...app, caregiver: newCaregiverId, day: newDayIndex } 
        : app
    );
    
    setAppointments(updatedAppointments);
    
    // Show toast notification with undo button
    toast(
      <div>
        Moved appointment for {appointment?.client} to {caregiver?.name} on {formatDate(currentDates[newDayIndex])}
        <button 
          onClick={handleUndo} 
          className="ml-3 bg-blue-500 text-white px-2 py-1 rounded text-xs"
        >
          Undo
        </button>
      </div>,
      {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
      }
    );
  };
  
  // Function to handle undo
  const handleUndo = () => {
    if (lastMoveRef.current) {
      const { id, originalCaregiverId, originalDayIndex } = lastMoveRef.current;
      
      // Update appointments state with the original position
      const updatedAppointments = appointments.map(app => 
        app.id === id 
          ? { ...app, caregiver: originalCaregiverId, day: originalDayIndex } 
          : app
      );
      
      setAppointments(updatedAppointments);
      
      // Clear the last move after undo
      lastMoveRef.current = null;
      
      // Close all toasts
      toast.dismiss();
      
      // Show confirmation toast
      toast.success("Appointment moved back to original position", {
        position: "top-center",
        autoClose: 3000,
      });
    }
  };
  
  // Parse time string into Date objects
  const parseTime = (timeStr) => {
    if (!timeStr) return { startTime: null, endTime: null };
    
    const [startStr, endStr] = timeStr.split('-').map(t => t.trim());
    
    // Create Date objects for today with the specified times
    const today = new Date();
    const startDate = new Date(today);
    const endDate = new Date(today);
    
    // Parse start time
    if (startStr.includes(':')) {
      const [hours, minutes] = startStr.split(':').map(Number);
      startDate.setHours(hours, minutes, 0);
    } else {
      startDate.setHours(parseInt(startStr), 0, 0);
    }
    
    // Parse end time
    if (endStr.includes(':')) {
      const [hours, minutes] = endStr.split(':').map(Number);
      endDate.setHours(hours, minutes, 0);
    } else {
      endDate.setHours(parseInt(endStr), 0, 0);
    }
    
    return { startTime: startDate, endTime: endDate };
  };
  
  // Handle opening Visit Pop
// Handle opening Visit Pop
const handleOpenVisitPop = (appointment) => {
  // Find the full appointment data with all details
  const fullAppointmentData = appointments.find(app => app.id === appointment.id);
  
  if (!fullAppointmentData) return;
  
  // Get additional data needed for the visit popup
  const caregiverName = caregivers.find(c => c.id === fullAppointmentData.caregiver)?.name || '';
  const appointmentDate = currentDates[fullAppointmentData.day];
  
  // Parse time strings into Date objects
  const { startTime, endTime } = parseTime(fullAppointmentData.time);
  
  // Create an enhanced appointment object with all the data VisitPop needs
  const enhancedAppointment = {
    ...fullAppointmentData,
    caregiver: caregiverName, // Change caregiverName to caregiver to match props in Details
    appointmentDate: formatDate(appointmentDate),
    date: appointmentDate, // Add the actual Date object
    startTime,
    endTime,
    // Additional fields can be added here
  };
  
  setSelectedAppointment(enhancedAppointment);
  setShowVisitPop(true);
};
  
  // Handle closing Visit Pop
  const handleCloseVisitPop = () => {
    setShowVisitPop(false);
    setSelectedAppointment(null);
  };
  
  // Handle saving changes from VisitPop
  const handleSaveVisitChanges = (updatedAppointment) => {
    // Update the appointment in the appointments array
    const updatedAppointments = appointments.map(app =>
      app.id === updatedAppointment.id ? { ...app, ...updatedAppointment } : app
    );
    
    setAppointments(updatedAppointments);
    setShowVisitPop(false);
    setSelectedAppointment(null);
    
    // Show confirmation toast
    toast.success("Appointment updated successfully", {
      position: "top-center",
      autoClose: 3000,
    });
  };
  
  // Format date for display
  const formatDate = (date) => {
    if (!date) return "";
    
    const options = { weekday: 'short', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };
  
  // Count filtered appointments per day
  const getAppointmentCountsByDay = () => {
    const counts = Array(7).fill(0);
    
    filteredAppointments.forEach(app => {
      counts[app.day]++;
    });
    
    return counts;
  };
  
  // Get client counts per day
  const getClientCountsByDay = () => {
    const clients = Array(7).fill().map(() => new Set());
    
    filteredAppointments.forEach(app => {
      clients[app.day].add(app.client);
    });
    
    return clients.map(set => set.size);
  };

  // Get caregiver counts per day
  const getCaregiverCountsByDay = () => {
    const caregiverSets = Array(7).fill().map(() => new Set());
    
    filteredAppointments.forEach(app => {
      caregiverSets[app.day].add(app.caregiver);
    });
    
    return caregiverSets.map(set => set.size);
  };
  
  // Calculate hours per day (assuming each appointment's time format is "start-end" in hours)
  const getHoursPerDay = () => {
    const hours = Array(7).fill(0);
    
    filteredAppointments.forEach(app => {
      // Parse time like "7:30-9:30" to hours
      const timeStr = app.time;
      const [startStr, endStr] = timeStr.split('-');
      
      // Simple parsing for this example - would need more robust solution for production
      let startHours = 0;
      let endHours = 0;
      
      if (startStr.includes(':')) {
        const [h, m] = startStr.split(':');
        startHours = parseFloat(h) + parseFloat(m) / 60;
      } else {
        startHours = parseFloat(startStr);
      }
      
      if (endStr.includes(':')) {
        const [h, m] = endStr.split(':');
        endHours = parseFloat(h) + parseFloat(m) / 60;
      } else {
        endHours = parseFloat(endStr);
      }
      
      const duration = endHours - startHours;
      hours[app.day] += duration;
    });
    
    return hours.map(h => h.toFixed(1));
  };
  
  const appointmentCounts = getAppointmentCountsByDay();
  const clientCounts = getClientCountsByDay();
  const caregiverCounts = getCaregiverCountsByDay();
  const hoursPerDay = getHoursPerDay();

  // Prepare data for clients if in client view mode
  const getClients = () => {
    // Extract unique clients from appointments
    const uniqueClients = Array.from(new Set(appointments.map(app => app.client)))
      .map(client => ({
        id: client, // Using client name as ID for simplicity
        name: client
      }));
    
    return uniqueClients;
  };

  const clients = getClients();

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="flex flex-col h-screen bg-gray-100">
        {/* Toast Container */}
        <ToastContainer
          position="top-center"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
        
        {/* Visit Pop Modal - with proper backdrop styling */}
        {showVisitPop && selectedAppointment && (
          <div className="fixed inset-0 bg-transparent backdrop-blur-xsm backdrop-brightness-30 z-50 flex items-center justify-center">
            <VisitPop
              isOpen={showVisitPop}
              visitData={{
                client: selectedAppointment.client,
                caregiver: selectedAppointment.caregiverName,
                service: selectedAppointment.service || 'Regular Care',
                date: selectedAppointment.date,
                startTime: selectedAppointment.startTime,
                endTime: selectedAppointment.endTime
              }}
              onClose={handleCloseVisitPop}
              onSave={handleSaveVisitChanges}
            />
          </div>
        )}
        
        {/* Legend and filters */}
        <div className="bg-white border-b">
          <MiddleNavbar onFilterChange={handleFilterChange} /> 
        </div>

        {/* Main calendar grid */}
        <div className="flex-1 overflow-auto px-4 py-2"> {/* Added padding on sides */}
          <div className="grid grid-cols-[200px_repeat(7,1fr)] min-w-full border border-gray-300"> {/* Added border around entire table */}
            {/* Header row with toggle between Client/Caregiver */}
            <div 
              className="sticky top-0 bg-white border-b z-10 col-span-1 flex items-center justify-center font-medium text-sm border-r border-l cursor-pointer" 
              onClick={toggleViewMode}
            >
              <span>{viewMode === 'client' ? 'Client' : 'Caregiver'}</span>
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </div>
            
            {/* Use current dates from system instead of static day names */}
            {currentDates.map((date, index) => (
              <div key={index} className={`sticky top-0 bg-white border-b z-10 py-2 border-r ${index === 6 ? 'border-r' : ''}`}>
                <div className="font-medium text-center">{formatDate(date)}</div>
                <div className="grid grid-cols-4 text-center text-xs mt-1">
                  <div className="text-gray-500">Visits</div>
                  <div className="text-gray-500">{viewMode === 'client' ? 'Clients' : 'Caregivers'}</div>
                  <div className="text-gray-500">Hours</div>
                  <div className="text-gray-500">Units</div>
                </div>
                <div className="grid grid-cols-4 text-center text-xs mt-1">
                  <div>{appointmentCounts[index]}</div>
                  <div>{viewMode === 'client' ? clientCounts[index] : caregiverCounts[index]}</div>
                  <div>{hoursPerDay[index]}</div>
                  <div>{Math.ceil(parseFloat(hoursPerDay[index]) / 3)}</div>
                </div>
                <div className="flex justify-center text-xs mt-1">
                  <div className="bg-blue-200 px-1 rounded">Scheduled</div>
                </div>
                <div className="text-center text-xs text-gray-500 mt-1">{hoursPerDay[index]} hrs</div>
              </div>
            ))}

            {/* Render either caregivers or clients based on viewMode */}
            {viewMode === 'client' ? (
              // Caregiver rows (original view)
              caregivers.map((caregiver, caregiverIndex) => (
                <React.Fragment key={caregiver.id}>
                  {/* Caregiver name cell */}
                  <div className={`border-b border-r border-l p-1 ${caregiver.selected ? 'bg-blue-50' : ''}`}>
                    <div className="text-sm font-medium">{caregiver.name}</div>
                  </div>
                  
                  {/* Calendar cells for each day */}
                  {currentDates.map((_, dayIndex) => {
                    // Filter appointments by caregiver, day, and active filters
                    const dayAppointments = filteredAppointments.filter(
                      app => app.caregiver === caregiver.id && app.day === dayIndex);
                    
                    return (
                      <DroppableCell
                        key={dayIndex}
                        caregiverId={caregiver.id}
                        dayIndex={dayIndex}
                        appointments={dayAppointments}
                        moveAppointment={moveAppointment}>
                        {dayAppointments.map((appointment, appIndex) => (
                          <div key={appointment.id} className="mb-1">
                            <DraggableAppointment
                              appointment={appointment}
                              index={appIndex}
                              moveAppointment={moveAppointment}
                              onOpenVisitPop={handleOpenVisitPop}
                            />
                            <div className="text-xs mt-1 text-gray-600">
                              <div>Client: <strong>{appointment.client}</strong></div>
                              {appointment.status === "UNASSIGNED" ? (
                                <div className="text-red-600">Status: Unassigned</div>
                              ) : (
                                <>
                                  <div>Caregiver: {appointment.caregiverDetails?.name}</div>
                                  <div>Email: {appointment.caregiverDetails?.email}</div>
                                  <div>Phone: {appointment.caregiverDetails?.phone}</div>
                                </>
                              )}
                            </div>
                          </div>
                        ))}
                      </DroppableCell>
                    );
                  })}
                </React.Fragment>
              ))
            ) : (
              // Client rows (new view)
              clients.map((client, clientIndex) => (
                <React.Fragment key={client.id}>
                  {/* Client name cell */}
                  <div className="border-b border-r border-l p-1">
                    <div className="text-sm font-medium">{client.name}</div>
                  </div>
                  
                  {/* Calendar cells for each day */}
                  {currentDates.map((_, dayIndex) => {
                    // Filter appointments by client and day
                    const dayAppointments = filteredAppointments.filter(
                      app => app.client === client.name && app.day === dayIndex
                    );
                    
                    return (
                      <div key={dayIndex} className={`border-b border-r p-1 relative ${dayIndex === 6 ? 'border-r' : ''}`} style={{ minHeight: '64px' }}>
                        <div className="flex flex-col">
                          {dayAppointments.map((appointment, appIndex) => (
                            <DraggableAppointment
                              key={appointment.id}
                              appointment={appointment}
                              index={appIndex}
                              moveAppointment={moveAppointment}
                              onOpenVisitPop={handleOpenVisitPop}
                            />
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </React.Fragment>
              ))
            )}
          </div>
        </div>
      </div>
    </DndProvider>
  );
};

export default AxisCareSchedule;