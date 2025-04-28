import React, { useState } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import AddTaskPopup from './popUp/AddTaskPopup';

const localizer = momentLocalizer(moment);

const TaskCalendar = () => {
  const [showAddTaskPopup, setShowAddTaskPopup] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: 'Medication Reminder',
      start: new Date(2025, 2, 20, 9, 0),
      end: new Date(2025, 2, 20, 9, 30),
      clientName: 'Margaret Wilson',
      taskType: 'Medication',
      status: 'Pending',
      assignedCaregiver: 'John Smith',
      notes: 'Blood pressure medication - 1 tablet',
      recurring: 'Daily'
    },
    {
      id: 2,
      title: 'Exercise Session',
      start: new Date(2025, 2, 21, 14, 0),
      end: new Date(2025, 2, 21, 15, 0),
      clientName: 'Robert Johnson',
      taskType: 'Exercise',
      status: 'Pending',
      assignedCaregiver: 'Sarah Davis',
      notes: 'Light stretching and walking exercises',
      recurring: 'Weekly'
    }
  ]);

  const handleAddTask = (newTask) => {
    if (selectedTask) {
      // Update existing task
      const updatedTasks = tasks.map(task => 
        task.id === selectedTask.id ? { ...newTask, id: selectedTask.id } : task
      );
      setTasks(updatedTasks);
    } else {
      // Add new task
      setTasks([...tasks, { ...newTask, id: tasks.length + 1 }]);
    }
    closePopup();
  };

  const handleSelectEvent = (event) => {
    setSelectedTask(event);
    setShowAddTaskPopup(true);
  };

  const closePopup = () => {
    setShowAddTaskPopup(false);
    setSelectedTask(null);
  };

  // Task type color mapping
  const taskTypeColors = {
    'Medication': '#805ad5', // purple
    'Personal Care': '#38a169', // green
    'Exercise': '#3182ce', // blue
    'Emergency': '#e53e3e', // red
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
          <div className="font-bold text-xl mr-4">Tasks</div>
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
            <span className="inline-block w-3 h-3 rounded-full mr-1" style={{ backgroundColor: taskTypeColors['Medication'] }}></span>
            <span className="text-sm text-gray-600">Medication</span>
            <span className="inline-block w-3 h-3 rounded-full ml-3 mr-1" style={{ backgroundColor: taskTypeColors['Personal Care'] }}></span>
            <span className="text-sm text-gray-600">Personal Care</span>
            <span className="inline-block w-3 h-3 rounded-full ml-3 mr-1" style={{ backgroundColor: taskTypeColors['Exercise'] }}></span>
            <span className="text-sm text-gray-600">Exercise</span>
            <span className="inline-block w-3 h-3 rounded-full ml-3 mr-1" style={{ backgroundColor: taskTypeColors['Emergency'] }}></span>
            <span className="text-sm text-gray-600">Emergency</span>
          </div>
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            onClick={() => {
              setSelectedTask(null);
              setShowAddTaskPopup(true);
            }}
          >
            Add New Task
          </button>
        </div>
      </div>
    );
  };

  // Custom date cell component for month view
  const DateCellWrapper = ({ children, value }) => {
    // Filter tasks for this date
    const dateString = value.toISOString().split('T')[0];
    const dayTasks = tasks.filter(task => 
      task.start.toISOString().split('T')[0] === dateString
    );
    
    // Sort tasks by task type priority
    const sortedTasks = [...dayTasks].sort((a, b) => {
      const taskTypeOrder = { 'Emergency': 1, 'Medication': 2, 'Personal Care': 3, 'Exercise': 4 };
      return (taskTypeOrder[a.taskType] || 5) - (taskTypeOrder[b.taskType] || 5);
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
          {sortedTasks.length > 3 ? (
            <div className="flex items-center justify-between px-1 bg-gray-100 text-xs text-gray-700 rounded">
              <span>{sortedTasks.length} tasks</span>
              {sortedTasks.slice(0, 3).map((task, index) => (
                <span 
                  key={index} 
                  className="w-2 h-2 rounded-full ml-1" 
                  style={{ backgroundColor: taskTypeColors[task.taskType] }}
                ></span>
              ))}
            </div>
          ) : (
            sortedTasks.map((task, index) => (
              <div 
                key={index}
                className="text-xs truncate px-1 mb-1 rounded text-white"
                style={{ 
                  backgroundColor: taskTypeColors[task.taskType],
                  marginBottom: '2px'
                }}
              >
                {task.title}
              </div>
            ))
          )}
        </div>
      </div>
    );
  };

  // Event style and month event components
  const eventStyleGetter = (event) => {
    let backgroundColor = taskTypeColors[event.taskType] || taskTypeColors.default;
    
    if (event.status === 'Cancelled') {
      backgroundColor = '#718096'; // gray for cancelled tasks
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
        style={{ backgroundColor: taskTypeColors[event.taskType] }}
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
          events={tasks}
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
      {showAddTaskPopup && (
        <AddTaskPopup 
          onClose={closePopup} 
          onSave={handleAddTask}
          taskData={selectedTask}
          isEditing={!!selectedTask}
        />
      )}
    </div>
  );
};

export default TaskCalendar;