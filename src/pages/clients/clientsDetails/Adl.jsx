import React, { useState } from 'react';
import {
    MagnifyingGlassIcon,
    ArrowPathIcon,
    PlusIcon,
    TrashIcon,
} from '@heroicons/react/24/outline';
import { Tooltip } from '@mui/material';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AddAdls from './popUps/NewAdls';

const Adl = () => {
    const [tasks, setTasks] = useState([
        { id: 1, type: 'Bathing', label: 'Morning Bathing', time: '08:00', status: 'completed', category: 'Morning', details: 'Moderate Assist', completionTime: '12:30' },
        { id: 2, type: 'Oral Care', label: 'Oral Care', time: '06:00', status: 'completed', category: 'Morning', details: 'Supervision', completionTime: '12:30' },
        { id: 3, type: 'Toileting', label: 'Toileting Program', time: '08:00', status: 'completed', category: 'Morning', details: 'Minimal Assist', completionTime: '12:30' },
        { id: 4, type: 'Toileting', label: 'Toileting Program', time: '12:00', status: 'due', category: 'Afternoon', details: 'Minimal Assist', completionTime: '' },
        { id: 5, type: 'Feeding', label: 'Breakfast Assistance', time: '08:30', status: 'due', category: 'Morning', details: 'Full Assist', completionTime: '' },
        { id: 6, type: 'Transferring', label: 'Bed to Chair Transfer', time: '09:00', status: 'refused', category: 'Morning', details: 'Minimal Assist', completionTime: '09:15' },
    ]);

    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('All');
    const [showAddAdls, setShowAddAdls] = useState(false);

    const taskCategories = ['All', 'Morning', 'Afternoon'];

    const deleteItem = (id) => {
        setTasks((prev) => prev.filter((task) => task.id !== id));
        toast.success('Task deleted.');
    };

    const filteredData = tasks.filter((task) => {
        const matchesCategory = filterCategory === 'All' || task.category === filterCategory;
        const text = Object.values(task).join(' ').toLowerCase();
        const matchesSearch = text.includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const resetFilters = () => {
        setSearchTerm('');
        setFilterCategory('All');
    };

    return (
        <div className="flex flex-col items-center p-2">
            {/* Header with Filters and Actions */}
            <div className="w-full border-2 border-black flex flex-col md:flex-row items-stretch md:items-center justify-between p-2 mb-6 background-color">
                <div className="flex flex-wrap gap-4 items-center mb-4 md:mb-0">
                    {/* Search Input */}
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search all..."
                            className="retro-input pl-8 w-35 text-[12px]"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <MagnifyingGlassIcon className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                    </div>
                    {/* Filter by Category */}
                    <div>
                        <select
                            className="retro-input w-35 text-[12px]"
                            value={filterCategory}
                            onChange={(e) => setFilterCategory(e.target.value)}
                        >
                            {taskCategories.map((cat) => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>
                </div>
                <div className="flex flex-row gap-4 items-center mt-4 md:mt-0">
                    <button className="flex items-center retro-btn text-[12px]" onClick={resetFilters}>
                        <ArrowPathIcon className="h-4 w-4 mr-1" />
                        Reset
                    </button>
                    <button
                        onClick={() => setShowAddAdls(true)}
                        className="flex items-center retro-btn text-[12px]">
                        <PlusIcon className="h-4 w-4 mr-1" />
                        New Task
                    </button>
                </div>
            </div>

            {/* Tasks Table */}
            <div className="w-full background-color overflow-auto max-h-[62vh] border border-black">
                <table className="w-full table-auto border-collapse">
                    <thead className="table-background-color">
                        <tr className="text-left text-xs font-medium uppercase tracking-wider text-black">
                            <th className="px-2 py-2 border-b border-black">Time</th>
                            <th className="px-2 py-2 border-b border-black">Type</th>
                            <th className="px-2 py-2 border-b border-black">Label</th>
                            <th className="px-2 py-2 border-b border-black">Details</th>
                            <th className="px-2 py-2 border-b border-black">Status</th>
                            <th className="px-2 py-2 border-b border-black">Category</th>
                            <th className="px-2 py-2 border-b border-black">Completion Time</th>
                            <th className="px-2 py-2 border-b border-black text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-black">
                        {filteredData.length > 0 ? (
                            filteredData.map((task) => (
                                <tr key={task.id} className="transition-colors">
                                    <td className="px-2 py-2 text-black text-[14px]">{task.time}</td>
                                    <td className="px-2 py-2 text-black text-[14px]">{task.type}</td>
                                    <td className="px-2 py-2 text-black text-[14px]">{task.label}</td>
                                    <td className="px-2 py-2 text-black text-[14px]">{task.details}</td>
                                    <td className="px-2 py-2 text-black text-[14px] capitalize">{task.status}</td>
                                    <td className="px-2 py-2 text-black text-[14px]">{task.category}</td>
                                    <td className="px-2 py-2 text-black text-[14px]">{task.completionTime || '-'}</td>
                                    <td className="px-2 py-2 text-center">
                                        <div className="flex items-center justify-center gap-2">
                                            <Tooltip title="Delete">
                                                <button onClick={() => deleteItem(task.id)} className="p-1 rounded-full text-red-600 hover:bg-red-100 transition">
                                                    <TrashIcon className="h-4 w-4" />
                                                </button>
                                            </Tooltip>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="8" className="py-10 text-center text-gray-500 text-sm">
                                    No tasks found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <AddAdls showAddAdls={showAddAdls} setShowAddAdls={setShowAddAdls} />
            <ToastContainer />
        </div>
    );
};

export default Adl;
