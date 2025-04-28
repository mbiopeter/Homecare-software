import React, { useState } from 'react';
import { toast } from 'react-toastify';
import CloseIcon from '@mui/icons-material/Close'; // Add this import for the X icon

const TaskPopup = ({ isOpen, onClose, onAddTask }) => {
  const [newTask, setNewTask] = useState({
    task: '',
    date: new Date().toISOString().split('T')[0],
    taskStatus: 'Pending'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewTask({
      ...newTask,
      [name]: value
    });
  };

  const handleAddTask = () => {
    if (!newTask.task.trim()) {
      toast.error("Task description cannot be empty!");
      return;
    }

    onAddTask(newTask);
    setNewTask({
      task: '',
      date: new Date().toISOString().split('T')[0],
      taskStatus: 'Pending'
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-[9999]">
      {/* Transparent background with blur and brightness for dimming */}
      <div className="fixed inset-0 bg-transparent backdrop-blur-xsm backdrop-brightness-30" onClick={onClose}></div>
      <div className="relative bg-white rounded-lg shadow-lg w-[500px] max-h-[90vh] overflow-y-auto z-[10000]">
        <div className="bg-gray-100 p-4 border-b border-gray-300 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800">Add New Task</h2>
          <button 
            onClick={onClose} 
            className="text-gray-500 hover:text-gray-700 focus:outline-none"
          >
            <CloseIcon fontSize="small" />
          </button>
        </div>
        <div className="p-[20px]">
          <div className="space-y-4">
            <div className="flex flex-col">
              <label className="text-[13px] mb-[5px] text-gray-700">Task Description</label>
              <textarea 
                name="task"
                value={newTask.task}
                onChange={handleInputChange}
                rows="3"
                className="border-[1px] border-gray-300 rounded-[2px] p-[8px] text-[13px] focus:outline-none focus:border-blue-500"
                placeholder="Enter task description"
              ></textarea>
            </div>
            <div className="flex flex-col">
              <label className="text-[13px] mb-[5px] text-gray-700">Due Date</label>
              <input 
                type="date"
                name="date"
                value={newTask.date}
                onChange={handleInputChange}
                className="border-[1px] border-gray-300 rounded-[2px] p-[8px] text-[13px] focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-[13px] mb-[5px] text-gray-700">Status</label>
              <select 
                name="taskStatus"
                value={newTask.taskStatus}
                onChange={handleInputChange}
                className="border-[1px] border-gray-300 rounded-[2px] p-[8px] text-[13px] focus:outline-none focus:border-blue-500"
              >
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
                <option value="Overdue">Overdue</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end mt-[20px] gap-[10px]">
            <button 
              onClick={onClose}
              className="bg-gray-200 text-[12px] rounded-[2px] font-[500] w-[100px] text-gray-700 cursor-pointer px-[6px] py-[5px] shadow-md hover:bg-gray-300"
            >
              Cancel
            </button>
            <button 
              onClick={handleAddTask}
              className="bg-blue-500 text-[12px] rounded-[2px] font-[500] w-[100px] text-white cursor-pointer px-[6px] py-[5px] shadow-md hover:bg-blue-600"
            >
              Add Task
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskPopup;
