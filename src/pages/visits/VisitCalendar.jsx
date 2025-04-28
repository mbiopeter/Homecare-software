import React, { useState } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import AddVisitPopup from './popUp/AddVisitPopup';

const localizer = momentLocalizer(moment);

const VisitCalendar = () => {
  const [showAddVisitPopup, setShowAddVisitPopup] = useState(false);
  const [selectedVisit, setSelectedVisit] = useState(null);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [visits, setVisits] = useState([
    {
      id: 1,
      title: 'Check-up Visit',
      start: new Date(2025, 2, 20, 10, 0),
      end: new Date(2025, 2, 20, 11, 0),
      clientName: 'Margaret Wilson',
      caregiverName: 'John Smith',
      visitType: 'Check-up',
      status: 'Scheduled',
      location: 'In-home',
      duration: '1 hour',
      notes: 'Check vitals and medication compliance',
      notificationReminder: '1 hour before'
    },
    // ... (rest of the visits remain the same)
  ]);

  const handleAddVisit = (newVisit) => {
    if (selectedVisit) {
      // Update existing visit
      const updatedVisits = visits.map(visit => 
        visit.id === selectedVisit.id ? { ...newVisit, id: selectedVisit.id } : visit
      );
      setVisits(updatedVisits);
    } else {
      // Add new visit
      setVisits([...visits, { ...newVisit, id: visits.length + 1 }]);
    }
    
    closePopup();
  };

  const handleSelectEvent = (event) => {
    setSelectedVisit(event);
    setShowAddVisitPopup(true);
  };

  const closePopup = () => {
    setShowAddVisitPopup(false);
    setSelectedVisit(null);
  };

  // Visit type color mapping
  const visitTypeColors = {
    'Check-up': '#805ad5', // purple
    'Personal Care': '#38a169', // green
    'Family Visit': '#3182ce', // blue
    'Emergency Visit': '#e53e3e', // red
    'default': '#3174ad'
  };

  // Custom Toolbar Component
  const CustomToolbar = (toolbar) => {
    const navigatePrevious = () => {
      const newDate = new Date(currentDate);
      switch (toolbar.view) {
        case 'month':
          newDate.setMonth(newDate.getMonth() - 1);
          break;
        case 'week':
          newDate.setDate(newDate.getDate() - 7);
          break;
        case 'day':
          newDate.setDate(newDate.getDate() - 1);
          break;
        default:
          newDate.setMonth(newDate.getMonth() - 1);
      }
      setCurrentDate(newDate);
      toolbar.onNavigate('DATE', newDate);
    };

    const navigateNext = () => {
      const newDate = new Date(currentDate);
      switch (toolbar.view) {
        case 'month':
          newDate.setMonth(newDate.getMonth() + 1);
          break;
        case 'week':
          newDate.setDate(newDate.getDate() + 7);
          break;
        case 'day':
          newDate.setDate(newDate.getDate() + 1);
          break;
        default:
          newDate.setMonth(newDate.getMonth() + 1);
      }
      setCurrentDate(newDate);
      toolbar.onNavigate('DATE', newDate);
    };

    const navigateToday = () => {
      const today = new Date();
      setCurrentDate(today);
      toolbar.onNavigate('TODAY', today);
    };

    return (
      <div className="flex justify-between items-center p-4 border-b">
        <div className="flex items-center gap-2">
          <div className="font-bold text-xl mr-4">Visits</div>
          <button
            className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 transition"
            onClick={navigatePrevious}
          >
            &lt;
          </button>
          <button
            className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 transition"
            onClick={navigateToday}
          >
            Today
          </button>
          <button
            className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 transition"
            onClick={navigateNext}
          >
            &gt;
          </button>
          <h2 className="text-xl font-medium ml-4">{toolbar.label}</h2>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center mr-4">
            <span className="inline-block w-3 h-3 rounded-full mr-1" style={{ backgroundColor: visitTypeColors['Check-up'] }}></span>
            <span className="text-sm text-gray-600">Check-up</span>
            <span className="inline-block w-3 h-3 rounded-full ml-3 mr-1" style={{ backgroundColor: visitTypeColors['Personal Care'] }}></span>
            <span className="text-sm text-gray-600">Personal Care</span>
            <span className="inline-block w-3 h-3 rounded-full ml-3 mr-1" style={{ backgroundColor: visitTypeColors['Family Visit'] }}></span>
            <span className="text-sm text-gray-600">Family Visit</span>
            <span className="inline-block w-3 h-3 rounded-full ml-3 mr-1" style={{ backgroundColor: visitTypeColors['Emergency Visit'] }}></span>
            <span className="text-sm text-gray-600">Emergency</span>
          </div>
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            onClick={() => {
              setSelectedVisit(null);
              setShowAddVisitPopup(true);
            }}
          >
            Add New Visit
          </button>
        </div>
      </div>
    );
  };

  // Custom date cell component for month view
  const DateCellWrapper = ({ children, value }) => {
    // Filter visits for this date
    const dateString = value.toISOString().split('T')[0];
    const dayVisits = visits.filter(visit => 
      visit.start.toISOString().split('T')[0] === dateString
    );
    
    // Sort visits by visit type
    const sortedVisits = [...dayVisits].sort((a, b) => {
      const visitTypeOrder = { 'Emergency Visit': 1, 'Check-up': 2, 'Personal Care': 3, 'Family Visit': 4 };
      return (visitTypeOrder[a.visitType] || 5) - (visitTypeOrder[b.visitType] || 5);
    });
    
    return (
      <div 
        className="rbc-day-bg border border-gray-200 relative" 
        style={{ 
          minHeight: '120px', 
          borderWidth: '1px', 
          borderStyle: 'solid', 
          borderColor: '#e2e8f0' 
        }}
      >
        {children}
        <div className="absolute top-1 right-1 text-xs text-gray-500">
          {value.getDate()}
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-1">
          {sortedVisits.length > 3 ? (
            <div className="flex items-center justify-between px-1 bg-gray-100 text-xs text-gray-700 rounded">
              <span>{sortedVisits.length} visits</span>
              {sortedVisits.slice(0, 3).map((visit, index) => (
                <span 
                  key={index} 
                  className="w-2 h-2 rounded-full ml-1" 
                  style={{ backgroundColor: visitTypeColors[visit.visitType] }}
                ></span>
              ))}
            </div>
          ) : (
            sortedVisits.map((visit, index) => (
              <div 
                key={index}
                className="text-xs truncate px-1 mb-1 rounded text-white"
                style={{ 
                  backgroundColor: visitTypeColors[visit.visitType],
                  marginBottom: '2px'
                }}
              >
                {visit.title}
              </div>
            ))
          )}
        </div>
      </div>
    );
  };

  // Event style and month event components remain the same
  const eventStyleGetter = (event) => {
    let backgroundColor = visitTypeColors[event.visitType] || visitTypeColors.default;
    
    if (event.status === 'Cancelled') {
      backgroundColor = '#718096'; // gray for cancelled visits
    }
    
    return {
      style: {
        backgroundColor,
        borderRadius: '5px',
        opacity: 0.8,
        color: 'white',
        border: '0px',
        display: 'block'
      }
    };
  };

  const MonthEvent = ({ event }) => {
    return (
      <div 
        className="text-xs truncate text-white px-1 py-0.5 rounded flex items-center"
        style={{ backgroundColor: visitTypeColors[event.visitType] }}
      >
        <span className="w-2 h-2 bg-white rounded-full mr-1 flex-shrink-0"></span>
        <span className="truncate">{event.title}</span>
      </div>
    );
  };

  return (
    <div className="h-screen p-4 bg-gray-50">
      <div className="bg-white rounded-lg shadow h-full">
        <Calendar
          localizer={localizer}
          events={visits}
          startAccessor="start"
          endAccessor="end"
          style={{ height: 'calc(100% - 20px)' }}
          eventPropGetter={eventStyleGetter}
          components={{
            toolbar: CustomToolbar,
            dateCellWrapper: DateCellWrapper,
            month: {
              event: MonthEvent
            }
          }}
          views={['month', 'week', 'day', 'agenda']}
          onSelectEvent={handleSelectEvent}
          date={currentDate}
          onNavigate={date => setCurrentDate(date)}
        />
      </div>
      {showAddVisitPopup && (
        <AddVisitPopup 
          onClose={closePopup} 
          onSave={handleAddVisit}
          visitData={selectedVisit}
          isEditing={!!selectedVisit}
        />
      )}
    </div>
  );
};

export default VisitCalendar;