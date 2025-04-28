import React, { useState, useRef, useEffect } from 'react';
import { initialEvents } from "../../scheduling/data/initialEvents.js";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AddAVisitPop from "../../../components/dashboard/AddAVisitPop.jsx";
import EventActionNavbar from "./clientCalenderDetails/EventActionNavbar.jsx";
import { useNavigate } from 'react-router-dom';

const ClientCalendar = () => {
  // Initialize navigate for routing
  const navigate = useNavigate();
  
  // State to track events
  const [events, setEvents] = useState(initialEvents);
  
  // State to track event being dragged
  const [draggedEvent, setDraggedEvent] = useState(null);
  
  // State to track which event's navbar is visible
  const [activeNavbarEventId, setActiveNavbarEventId] = useState(null);
  
  // State to control AddAVisit component visibility
  const [showAddVisit, setShowAddVisit] = useState(false);
  
  // State to track the selected event for AddAVisit
  const [selectedEvent, setSelectedEvent] = useState(null);
  
  // Ref to store the previous state for undo functionality
  const previousEventStateRef = useRef(null);

  // State for current date
  const [currentDate, setCurrentDate] = useState(new Date());
  
  // State for showing Add Event popup
  const [showAddEvent, setShowAddEvent] = useState(false);
  
  // State for new event data
  const [newEvent, setNewEvent] = useState({
    title: '',
    time: '',
    day: 1,
    color: 'bg-green-100',
    border: 'border-green-400',
    status: 'Staffed'
  });

  // Get the days in the current month
  const getDaysInMonth = (year, month) => {
    return new Date(year, month + 1, 0).getDate();
  };

  // Get the starting day of the month (0 = Sunday, 1 = Monday, etc.)
  const getStartingDayOfMonth = (year, month) => {
    return new Date(year, month, 1).getDay();
  };

  // Get days for the current month view
  const getDaysForCurrentMonth = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const startingDay = getStartingDayOfMonth(year, month);
    
    // Create array for calendar days
    return Array.from({ length: daysInMonth }, (_, i) => ({
      day: i + 1,
      date: new Date(year, month, i + 1),
      position: startingDay + i
    }));
  };

  // Array of month names
  const monthNames = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];

  // Navigate to previous month
  const handlePrevMonth = () => {
    setCurrentDate(prevDate => {
      const newDate = new Date(prevDate);
      newDate.setMonth(newDate.getMonth() - 1);
      return newDate;
    });
  };

  // Navigate to next month
  const handleNextMonth = () => {
    setCurrentDate(prevDate => {
      const newDate = new Date(prevDate);
      newDate.setMonth(newDate.getMonth() + 1);
      return newDate;
    });
  };

  // Navigate to previous year
  const handlePrevYear = () => {
    setCurrentDate(prevDate => {
      const newDate = new Date(prevDate);
      newDate.setFullYear(newDate.getFullYear() - 1);
      return newDate;
    });
  };

  // Navigate to next year
  const handleNextYear = () => {
    setCurrentDate(prevDate => {
      const newDate = new Date(prevDate);
      newDate.setFullYear(newDate.getFullYear() + 1);
      return newDate;
    });
  };

  // Print the calendar
  const handlePrint = () => {
    window.print();
  };

  // Get the days for the current view
  const calendarDays = getDaysForCurrentMonth();
  
  // Calculate total cells needed (days in month + empty cells for starting position)
  const startingDay = getStartingDayOfMonth(currentDate.getFullYear(), currentDate.getMonth());
  const totalCells = calendarDays.length + startingDay;
  
  // Adjust to fill complete weeks (7 days per row)
  const totalRows = Math.ceil(totalCells / 7);
  const totalCalendarCells = totalRows * 7;
  
  // Create array of all calendar cells (including empty ones)
  const allCalendarCells = Array.from({ length: totalCalendarCells }, (_, i) => {
    if (i < startingDay || i >= startingDay + calendarDays.length) {
      return { isEmpty: true, position: i };
    } else {
      const dayIndex = i - startingDay;
      return {
        ...calendarDays[dayIndex],
        isEmpty: false,
        position: i
      };
    }
  });

  // Handle adding a new event
  const handleAddEvent = () => {
    const newId = Math.max(...events.map(e => e.id)) + 1;
    const eventToAdd = {
      ...newEvent,
      id: newId
    };
    
    setEvents([...events, eventToAdd]);
    setShowAddEvent(false);
    setNewEvent({
      title: '',
      time: '',
      day: 1,
      color: 'bg-green-100',
      border: 'border-green-400',
      status: 'Staffed'
    });
    
    toast.success("Event added successfully!");
  };

  // Color and border mapping for event status
  const statusStyles = {
    'Unassigned': { color: 'bg-red-100', border: 'border-red-400' },
    'Staffed': { color: 'bg-green-100', border: 'border-green-400' },
    'Closed': { color: 'bg-gray-100', border: 'border-gray-400' },
    'In-Progress': { color: 'bg-pink-100', border: 'border-pink-400' },
    'No-Schedule': { color: 'bg-blue-100', border: 'border-blue-400' },
    'Self-Progress': { color: 'bg-yellow-100', border: 'border-yellow-400' }
  };

  // Handle status change in add event form
  const handleStatusChange = (status) => {
    setNewEvent({
      ...newEvent,
      status,
      color: statusStyles[status].color,
      border: statusStyles[status].border
    });
  };

  // Handle navigation to past events
  const handleViewPastEvents = () => {
    navigate('/clients/calendar/past-events');
  };

  // Handle drag start
  const handleDragStart = (event) => {
    setDraggedEvent(event);
    // Store the current state of events for undo functionality
    previousEventStateRef.current = [...events];
  };

  // Handle drag over
  const handleDragOver = (e) => {
    e.preventDefault(); // Required to allow dropping
  };

  // Handle drop
  const handleDrop = (day) => {
    if (draggedEvent && !day.isEmpty) {
      // Get the original day before update
      const originalDay = draggedEvent.day;
      
      // Update the events array with the new day for the dragged event
      const updatedEvents = events.map(event => {
        if (event.id === draggedEvent.id) {
          return { ...event, day: day.day };
        }
        return event;
      });
      
      setEvents(updatedEvents);
      
      // Show toast notification with undo button
      if (originalDay !== day.day) {
        const ToastContent = () => (
          <div>
            Event moved from day {originalDay} to day {day.day}
            <span 
              className="ml-2 font-bold text-blue-500 cursor-pointer"
              onClick={handleUndo}
            >
              Undo
            </span>
          </div>
        );
        
        toast(<ToastContent />, {
          position: "top-center",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
        });
      }
      
      setDraggedEvent(null);
    }
  };
  
  // Handle undo action
  const handleUndo = () => {
    if (previousEventStateRef.current) {
      setEvents(previousEventStateRef.current);
      previousEventStateRef.current = null;
      toast.dismiss();
    }
  };

  // Handle mouse enter event for showing navbar
  const handleMouseEnter = (eventId) => {
    setActiveNavbarEventId(eventId);
  };

  // Handle mouse leave event for hiding navbar
  const handleMouseLeave = () => {
    setActiveNavbarEventId(null);
  };

  // Handle closing the navbar
  const handleCloseNavbar = (e) => {
    e.stopPropagation();
    setActiveNavbarEventId(null);
  };

  // Handle action button clicks
  const handleActionClick = (e, action, eventId) => {
    e.stopPropagation();
    e.preventDefault();
    toast.info(`${action} action for event ${eventId}`);
  };

  // Handle double-click on event card
  const handleDoubleClick = (event) => {
    setSelectedEvent(event);
    setShowAddVisit(true);
  };

  // Handle closing the AddAVisit component
  const handleCloseAddVisit = () => {
    setShowAddVisit(false);
    setSelectedEvent(null);
  };

  // Handle closing the Add Event popup
  const handleCloseAddEvent = () => {
    setShowAddEvent(false);
  };

  // Initialize with current date on component mount
  useEffect(() => {
    setCurrentDate(new Date());
  }, []);

  return (
    <div className="flex flex-col max-full px-10 overflow-auto h-[70vh] bg-gray-100">
      {/* Toast Container */}
      <ToastContainer position="top-center" />
      
      {/* AddAVisit Component */}
      {showAddVisit && (
  <div className="fixed inset-0 bg-transparent backdrop-blur-xsm backdrop-brightness-30 flex items-center justify-center z-50">
    <div className="relative w-full max-w-md">
      <button 
        onClick={handleCloseAddVisit}
        className="absolute -top-4 -right-4 bg-white rounded-full p-1 shadow-md z-60"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </button>
      <div className="bg-white rounded-lg shadow-xl p-6">
        <AddAVisitPop event={selectedEvent} onClose={handleCloseAddVisit} />
      </div>
    </div>
  </div>
)}
      
      {/* Add Event Popup */}
      {showAddEvent && (
        <div className="fixed inset-0 bg-transparent backdrop-blur-xsm backdrop-brightness-30 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 relative">
            <button 
              onClick={handleCloseAddEvent}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
            
            <h2 className="text-xl font-semibold mb-4">Add New Event</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Event Title</label>
                <input 
                  type="text"
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({...newEvent, title: e.target.value})}
                  placeholder="Enter event title"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Time</label>
                <input 
                  type="time"
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                  value={newEvent.time}
                  onChange={(e) => setNewEvent({...newEvent, time: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Day</label>
                <select 
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                  value={newEvent.day}
                  onChange={(e) => setNewEvent({...newEvent, day: parseInt(e.target.value)})}
                >
                  {Array.from({ length: calendarDays.length }, (_, i) => (
                    <option key={i + 1} value={i + 1}>{i + 1}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <div className="grid grid-cols-3 gap-2 mt-1">
                  {Object.keys(statusStyles).map(status => (
                    <div 
                      key={status}
                      className={`${statusStyles[status].color} ${statusStyles[status].border} border rounded p-2 text-xs text-center cursor-pointer ${newEvent.status === status ? 'ring-2 ring-blue-500' : ''}`}
                      onClick={() => handleStatusChange(status)}
                    >
                      {status}
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex justify-end pt-2">
                <button
                  onClick={handleCloseAddEvent}
                  className="bg-gray-200 text-gray-800 px-4 py-2 rounded mr-2"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddEvent}
                  className="bg-blue-500 text-white px-4 py-2 rounded"
                  disabled={!newEvent.title || !newEvent.time}
                >
                  Add Event
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Calendar Section */}
      <div className="flex-1 p-6 bg-gray-100">
        <div className="bg-white rounded shadow">
          {/* Calendar Header */}
          <div className="px-6 py-4 border-b flex justify-between items-center">
            <h2 className="text-lg font-semibold">Calendar</h2>
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <button 
                  className="px-2 py-1 border rounded-l"
                  onClick={handlePrevMonth}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <span className="mx-2 font-medium">{monthNames[currentDate.getMonth()]}</span>
                <button 
                  className="px-2 py-1 border rounded-r"
                  onClick={handleNextMonth}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
              <div className="flex items-center">
                <button 
                  className="px-2 py-1 border rounded-l"
                  onClick={handlePrevYear}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <span className="mx-2 font-medium">{currentDate.getFullYear()}</span>
                <button 
                  className="px-2 py-1 border rounded-r"
                  onClick={handleNextYear}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
              <div className="flex items-center space-x-2">
                <button 
                  className="p-1 text-gray-500 hover:text-gray-700"
                  onClick={handleViewPastEvents}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </button>
                <button 
                  className="p-1 text-gray-500 hover:text-gray-700"
                  onClick={handlePrint}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                  </svg>
                </button>
                <button className="p-1 text-gray-500 hover:text-gray-700">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </button>
                <button className="p-1 text-gray-500 hover:text-gray-700">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </div>
              <button 
                className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
                onClick={() => setShowAddEvent(true)}
              >
                Add Event
              </button>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 border-b">
            {/* Week days */}
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <div key={day} className="p-2 text-center border-r last:border-r-0 font-medium text-sm">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 h-full">
            {/* Calendar days */}
            {allCalendarCells.map((cell, index) => {
              if (cell.isEmpty) {
                return (
                  <div 
                    key={`empty-${index}`} 
                    className="min-h-24 border-r last:border-r-0 border-b bg-gray-50"
                  ></div>
                );
              }
              
              const dayEvents = events.filter(event => event.day === cell.day);
              const isToday = cell.date.toDateString() === new Date().toDateString();
              
              // Format for display
              const dayOfWeek = cell.date.toLocaleDateString('en-US', { weekday: 'short' });
              const monthShort = cell.date.toLocaleDateString('en-US', { month: 'short' });
              
              return (
                <div 
                  key={`day-${cell.day}`} 
                  className={`min-h-24 border-r last:border-r-0 border-b relative ${
                    isToday ? 'bg-blue-50' : ((index % 7) % 2 === 0 ? 'bg-gray-50' : '')
                  }`}
                  onDragOver={handleDragOver}
                  onDrop={() => handleDrop(cell)}
                >
                  <div className="p-1 text-right text-sm">
                    <span className="text-xs text-gray-500">{dayOfWeek}, {monthShort} {cell.day}</span>
                    <span className={`font-medium ${isToday ? 'text-blue-600 bg-blue-100 px-2 py-1 rounded-full' : ''}`}>
                      {cell.day}
                    </span>
                  </div>
                  <div className="p-1">
                    {dayEvents.map(event => (
                      <div 
                        key={event.id} 
                        className={`${event.color} ${event.border} border-l-4 p-1 mb-1 text-xs rounded shadow-sm cursor-move relative`}
                        draggable="true"
                        onDragStart={() => handleDragStart(event)}
                        onMouseEnter={() => handleMouseEnter(event.id)}
                        onMouseLeave={handleMouseLeave}
                        onDoubleClick={() => handleDoubleClick(event)}
                      >
                        <div className="font-medium">{event.time}</div>
                        <div>{event.title}</div>
                        
                        {/* Using the imported EventActionNavbar component */}
                        {activeNavbarEventId === event.id && (
                          <EventActionNavbar 
                            onClose={handleCloseNavbar}
                            onActionClick={handleActionClick}
                            eventId={event.id}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Event Status Legend */}
          <div className="p-4 grid grid-cols-3 gap-2">
            <div className="flex items-center">
              <div className="w-20 h-6 bg-red-200 border border-red-400 rounded text-xs flex items-center justify-center">
                Unassigned
              </div>
            </div>
            <div className="flex items-center">
              <div className="w-20 h-6 bg-green-200 border border-green-400 rounded text-xs flex items-center justify-center">
                Staffed
              </div>
            </div>
            <div className="flex items-center">
              <div className="w-20 h-6 bg-gray-200 border border-gray-400 rounded text-xs flex items-center justify-center">
                Closed
              </div>
            </div>
            <div className="flex items-center">
              <div className="w-20 h-6 bg-pink-200 border border-pink-400 rounded text-xs flex items-center justify-center">
                In-Progress
              </div>
            </div>
            <div className="flex items-center">
              <div className="w-20 h-6 bg-blue-200 border border-blue-400 rounded text-xs flex items-center justify-center">
                No-Schedule
              </div>
            </div>
            <div className="flex items-center">
              <div className="w-20 h-6 bg-yellow-200 border border-yellow-400 rounded text-xs flex items-center justify-center">
                Self-Progress
              </div>
            </div>
          </div>

          {/* Footer Tip */}
          <div className="p-2 text-xs text-center text-gray-500 border-t">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 inline mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Tip: Click and drag events to move them to different days. Double-click an event to add a visit.
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientCalendar;