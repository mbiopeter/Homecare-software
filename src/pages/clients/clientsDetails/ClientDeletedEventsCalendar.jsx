import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Printer, Mail, ChevronDown } from 'lucide-react';
import { Calendar } from 'lucide-react';
import { events } from '../../scheduling/data/events.js';

const ClientDeletedEventsCalendar = () => {
  const [currentMonth, setCurrentMonth] = useState('Feb');
  const [currentYear, setCurrentYear] = useState('2022');
  
  // Days of the week
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  // Generate calendar grid (simplified for demo)
  const generateCalendarGrid = () => {
    const days = [];
    for (let i = 0; i < 12; i++) {
      days.push(i + 1);
    }
    return days;
  };

  // Group events by day
  const eventsByDay = {};
  events.forEach(event => {
    if (!eventsByDay[event.day]) {
      eventsByDay[event.day] = [];
    }
    eventsByDay[event.day].push(event);
  });

  return (
    <div className="bg-white rounded-lg shadow w-full max-w-6xl mx-auto">
      {/* Calendar Section */}
      <div className="p-6">
        <h2 className="text-lg font-medium mb-4">Calendar</h2>
        
        {/* Calendar Controls */}
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center space-x-2">
            <button className="p-1 rounded hover:bg-gray-100">
              <ChevronLeft className="h-4 w-4" />
            </button>
            
            <div className="flex items-center">
              <button className="flex items-center px-2 py-1 hover:bg-gray-100 rounded">
                {currentMonth} <ChevronDown className="h-4 w-4 ml-1" />
              </button>
              
              <button className="flex items-center px-2 py-1 hover:bg-gray-100 rounded">
                {currentYear} <ChevronDown className="h-4 w-4 ml-1" />
              </button>
            </div>
            
            <button className="p-1 rounded hover:bg-gray-100">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          
          <div className="flex items-center space-x-2">
            <button className="p-1 rounded hover:bg-gray-100">
              <Calendar className="h-4 w-4" />
            </button>
            <button className="p-1 rounded hover:bg-gray-100">
              <Printer className="h-4 w-4" />
            </button>
            <button className="p-1 rounded hover:bg-gray-100">
              <Mail className="h-4 w-4" />
            </button>
            <button className="bg-blue-500 text-white px-3 py-1 rounded text-sm flex items-center">
              <Plus className="h-4 w-4 mr-1" /> Add Event
            </button>
          </div>
        </div>
        
        {/* Calendar Grid */}
        <div className="border rounded">
          {/* Calendar Header */}
          <div className="grid grid-cols-7 bg-gray-50 border-b">
            {daysOfWeek.map((day, index) => (
              <div key={index} className="p-2 text-center font-medium text-gray-600 text-sm">
                {day}
              </div>
            ))}
          </div>
          
          {/* Calendar Body - First Row (days 1-7) */}
          <div className="grid grid-cols-7">
            {generateCalendarGrid().slice(0, 7).map((day, index) => (
              <div key={index} className={`border-r border-b min-h-32 ${index === 0 || index === 6 ? 'bg-blue-50' : 'bg-white'}`}>
                <div className="p-1 text-right text-sm text-gray-600">{day}</div>
                <div className="px-1">
                  {eventsByDay[index]?.map(event => (
                    <div 
                      key={event.id} 
                      className={`${event.color} rounded p-1 mb-1 text-xs cursor-pointer`}
                    >
                      <div className="flex justify-between">
                        <span>{event.startTime} - {event.endTime}</span>
                        <span>✓</span>
                      </div>
                      <div>{event.title}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          {/* Calendar Body - Second Row (days 8-14) */}
          <div className="grid grid-cols-7">
            {generateCalendarGrid().slice(7, 12).map((day, index) => (
              <div key={index} className={`border-r border-b min-h-32 ${index === 0 || index === 6 ? 'bg-blue-50' : 'bg-white'}`}>
                <div className="p-1 text-right text-sm text-gray-600">{day}</div>
                {/* Events would go here */}
              </div>
            ))}
            {/* Filling in the last two cells */}
            <div className="border-r border-b min-h-32 bg-white">
              <div className="p-1 text-right text-sm text-gray-600">13</div>
            </div>
            <div className="border-r border-b min-h-32 bg-blue-50">
              <div className="p-1 text-right text-sm text-gray-600">14</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientDeletedEventsCalendar;