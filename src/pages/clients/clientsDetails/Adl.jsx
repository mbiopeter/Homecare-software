import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    MagnifyingGlassIcon,
    ArrowPathIcon,
    PlusIcon,
    TrashIcon,
} from '@heroicons/react/24/outline';
import { CircularProgress, Tooltip } from '@mui/material';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AddAdls from './popUps/NewAdls';
import { useParams } from 'react-router-dom';
import { ConfirmationModal } from '../../../components/ConfirmationModal';
import { ToastModal } from '../../../components/ToastModal';
import Loader from '../../../components/Loader';

const Adl = () => {
    const {clientId} = useParams();
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleFetchAlds = async () => {
        try {
            setLoading(true);

            const token = localStorage.getItem("token");

            const { data } = await axios.get(
                `https://api.clockincare.com/SYS/sys?clientId=${clientId}&desc=fetchingADLOfAClient&token=bEec35emIXU%2Bgo%2BcTGLw0i62eA1AleqUUcj%2BxPoTOFLLgCWE%2BteFxkGGixfLdUBTk9bL7sO0d%2FjQx1OTdeX2NcJ3eHJ%2B%2B0%2BVDbrQ05H1F4QFJxRsinEbVPnENbMBRnf9DamQb6R24IWFhKGCrNulB1XUrbzNKaS%2BY9e%2FHCyNcqt%2FgYzFOrs1Mg1vcwZJvb2Aj738IOR%2BXLW9EwqQvI%2Fo2k0bWL8PeIIJ5DiFpF%2F1KOYm4bXIIVGXAe65qBH6PwrRJCrjbHW%2F5NbJ6TL%2BzqccMwLoW7%2FPyMdaNzZRfnBkhyel7DN4c4kIYHHG9QhiC53E5f7eijL%2BPqs2C6JilsjD6kCKQgQMOTJGsXz%2BAfkYjhBeBM6EhDOIpRYnJV7pgvr8WnUd8%2B7R0A4Mm7gNBeVadULPoYN3C6Bj%2BEXtJEsGGunxvRR8tOsOD4%2BKuDollsel74LJdQQi52RBsYb9KaLx%2BHAWRLf2mk6967xcX%2FnAfKBxLMuNf0k3fgYbSBXMR3bhxzwIv0RQV%2FvRI4KMnK82LemGtwiMxsvg7RCBnlySogrLtv5UdIDilX42FMImmaGL`,
                { headers: { Authorization: `Bearer ${token}` } }
            );

            const client = data[0];
            if (!client || !client.clientADLs) {
                setTasks([]);
                return;
            }

            // 🔥 Convert API ADL structure into your flat table format
            const mapped = client.clientADLs.map(adl => {
                return {
                    id: adl.clientADLId,
                    type: adl.taskName,
                    label: adl.taskName,
                    details: adl.assistanceLevel,
                    time: adl.customTime || "-",
                    status: "due", // API does not return status
                    category: resolveCategory(adl.clientADLTimesOfDay),
                    completionTime: "-"
                };
            });

            setTasks(mapped);

        } catch (error) {
            console.error("Error fetching ADLs:", error);
        } finally {
            setLoading(false);
        }
    };

    const resolveCategory = (timeObj) => {
        if (!timeObj) return "Other";

        if (timeObj.morning) return "Morning";
        if (timeObj.noon) return "Afternoon";
        if (timeObj.evening) return "Evening";
        if (timeObj.night) return "Night";

        return "Other";
    };

    useEffect(() => {
        handleFetchAlds();
    }, []);

    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('All');
    const [showAddAdls, setShowAddAdls] = useState(false);
    const [selectTaskId,setSelectTaskId] = useState('');

    const taskCategories = ['All', 'Morning', 'Afternoon', 'Evening', 'Night'];

    const [showAlert, setShowAlert] = useState(false);
    const [alertTitle, setAlertTitle] = useState(false);
    const [alertMessage, setAlertMessage] = useState(false);
    const [showDeleteConfirmation, setShowDeleteConfirmation]= useState(false);
    const deleteItem = async() => {
        if(!selectTaskId){
            return;
        }
        try{
            const response = await axios.delete(
                `https://api.clockincare.com/ClientADL/${selectTaskId}`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );
            if(response){
                setTasks(prev => prev.filter(task => task.id !== selectTaskId));
                setShowAlert(true);
                setShowDeleteConfirmation(false);
                setAlertTitle('Delete Task');
                setAlertMessage('Task was deleted sucessfully!')
            }
        }catch(error){
            setShowAlert(true);
            setShowDeleteConfirmation(false);
            setAlertTitle('Delete Task');
            setAlertMessage('Task was deleted unsucessfull!')
        }
    }

    const filteredData = tasks.filter(task => {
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
        <>
            {showDeleteConfirmation &&<ConfirmationModal
                title='Delete Task'
                message='Are you sure you want to delete the selected task!'
                onClose={() => setShowDeleteConfirmation(false)}
                onSave={deleteItem}/>}
            {showAlert && <ToastModal 
                title={alertTitle}
                message={alertMessage}
                onClose={() => setShowAlert(false)}/>}
            {loading ? <div className='h-[60vh] w-full flex justify-center items-center'>
                    <Loader type="blue"/>
                </div>:
                <div className="flex flex-col items-center p-2">
                {/*                     <svg fill="#000000" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" transform="rotate(90)"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M21,21H3L12,3Z"></path></g></svg> */}
                {/* <svg fill="#000000" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" transform="rotate(180)"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M21,21H3L12,3Z"></path></g></svg> */}
                    {/* Header */}
                    <div className="w-full border-2 border-black flex flex-col md:flex-row items-stretch md:items-center justify-between p-2 mb-6 background-color">
                        <div className="flex flex-wrap gap-4 items-center mb-4 md:mb-0">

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

                            <div>
                                <select
                                    className="retro-input w-35 text-[12px]"
                                    value={filterCategory}
                                    onChange={(e) => setFilterCategory(e.target.value)}>
                                    {taskCategories.map(cat => (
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

                    {/* Table */}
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
                                    <th className="px-2 py-2 border-b border-black">Completion</th>
                                    <th className="px-2 py-2 border-b border-black text-center">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-black">
                                {filteredData.length > 0 ? (
                                    filteredData.map(task => (
                                        <tr key={task.id}>
                                            <td className="px-2 py-2 text-[14px]">{task.time}</td>
                                            <td className="px-2 py-2 text-[14px]">{task.type}</td>
                                            <td className="px-2 py-2 text-[14px]">{task.label}</td>
                                            <td className="px-2 py-2 text-[14px]">{task.details}</td>
                                            <td className="px-2 py-2 text-[14px] capitalize">{task.status}</td>
                                            <td className="px-2 py-2 text-[14px]">{task.category}</td>
                                            <td className="px-2 py-2 text-[14px]">{task.completionTime}</td>
                                            <td className="px-2 py-2 text-center">
                                                <Tooltip title="Delete">
                                                    <button
                                                        onClick={() => {
                                                            setSelectTaskId(task.id);
                                                            setShowDeleteConfirmation(true);
                                                        }}
                                                        className="p-1 rounded-full text-red-600 hover:bg-red-100">
                                                        <TrashIcon className="h-4 w-4" />
                                                    </button>
                                                </Tooltip>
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
            }
        </>
    );
};

export default Adl;
