import React, { useState, useMemo } from 'react';
import { NewCommunicationModal } from './DashboardModals';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import SummarizeIcon from '@mui/icons-material/Summarize';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

const sampleMessages = [
    {
        id: 1,
        datePosted: new Date('2025-07-03T01:49:00'),
        createdBy: 'Vania Loppe',
        position: 'EHR Manager',
        message: `Unit 1  Census=38  Empty 2
        Room 100 - M. Jackson discharged to home with wife present. All meds and DME arranged for delivery to home.
        Room 101 - Expected admission for 6pm. Terminal clean pending. Follow up with hskp.
        Room 102 - R. Royce - Resident awaiting pick up to dialysis. Pre-dialysis vitals completed.
        Room 103 - R. Prince - Post PRN medication administration for agitation. Monitor for changes in behavior. New orders initiated.
        Room 104 - N. Neyo - Resident s/p fall. Neurochecks in progress. New initial event completed, awaiting RN narrative.
        Room 105 - L. Lisa - Resident declined shower this shift. Requesting shower for this evening instead.
        Medication Room cleaning scheduled for this evening.`,
        dontDisplayAfter: '2025-04-12',
    },
];

const Communication = () => {
    const [showCreateModal, setShowCreateModal] = useState(false);

    const [weekStart, setWeekStart] = useState(() => {
        const now = new Date();
        now.setHours(0, 0, 0, 0);
        const start = new Date(now);
        start.setDate(now.getDate() - now.getDay()); // Sunday
        return start;
    });

    const weekEnd = useMemo(() => {
        const end = new Date(weekStart);
        end.setDate(weekStart.getDate() + 6);
        return end;
    }, [weekStart]);

    const goBack = () => {
        setWeekStart(prev => {
            const newDate = new Date(prev);
            newDate.setDate(newDate.getDate() - 7);
            return newDate;
        });
    };

    const goForward = () => {
        setWeekStart(prev => {
            const newDate = new Date(prev);
            newDate.setDate(newDate.getDate() + 7);
            return newDate;
        });
    };

    const filteredMessages = useMemo(() => {
        return sampleMessages.filter((msg) => {
            return (
                msg.datePosted >= weekStart &&
                msg.datePosted <= weekEnd
            );
        });
    }, [weekStart, weekEnd]);

    const formatDate = (date) =>
        date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });

    return (
        <div className="p-4 w-full bg-gray-100">
            {/* Header Bar with Filter Below Title */}
            <div className="bg-blue-500 px-4 pt-1 pb-2">
                <div className="flex items-center justify-between">
                    
                        <span className="font-semibold text-white text-[14px]">Messages</span>
                    
                <div className='flex flex-row gap-4 items-center'>
                    {/* Filter Bar */}
                    <div className="flex items-center gap-2  text-[14px] text-white font-medium">
                        <button onClick={goBack} className="hover:text-gray-200 border rounded-sm p-[2px] cursor-pointer border-gray-50">
                            <ArrowBackIosNewIcon fontSize="small" />
                        </button>
                        <span>
                            {formatDate(weekStart)} - {formatDate(weekEnd)}
                        </span>
                        <button onClick={goForward} className="hover:text-gray-200 border rounded-sm p-[2px] cursor-pointer border-gray-50">
                            <ArrowForwardIosIcon fontSize="small" />
                        </button>
                    </div> 
                    <button
                        onClick={() => setShowCreateModal(true)}
                        className="bg-white text-sm text-gray-800 px-3 py-1 rounded shadow-sm">
                        New
                    </button>
                </div> 
                
                </div>

            </div>

            {/* Table */}
            <div className="overflow-x-auto pb-4">
                <table className="min-w-full text-sm bg-white shadow">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="text-left px-3 py-2">Date Posted</th>
                            <th className="text-left px-3 py-2">Created By</th>
                            <th className="text-left px-3 py-2">Position</th>
                            <th className="text-left px-3 py-2">Message</th>
                            <th className="text-left px-3 py-2 text-nowrap">
                                Don't display after
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredMessages.length > 0 ? (
                            filteredMessages.map((msg) => (
                                <tr key={msg.id} className="align-top border-t">
                                    <td className="px-3 py-2">{msg.datePosted.toLocaleString()}</td>
                                    <td className="px-3 text-blue-500 font-semibold py-2">{msg.createdBy}</td>
                                    <td className="px-3 py-2">{msg.position}</td>
                                    <td className="px-3 py-2 align-top">
                                        <div className="bg-gray-50 rounded-md p-3 text-gray-800 whitespace-pre-line">
                                            {msg.message}
                                        </div>
                                    </td>
                                    <td className="px-3 py-2">{msg.dontDisplayAfter}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="text-center text-gray-500 py-4">
                                    No messages for this week.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Show Expired */}
            <div className="flex items-center mt-2">
                <input type="checkbox" id="expired" className="mr-2" />
                <label htmlFor="expired" className="text-sm text-gray-700">
                    Show expired
                </label>
            </div>

            {/* Reports */}
            <div className="grid grid-cols-2 mt-2 gap-4">
                <div className="border border-gray-200 rounded bg-white shadow-sm p-3">
                    <h3 className="text-sm font-semibold mb-2 border-b border-gray-200 pb-1">
                        Shift Reports
                    </h3>
                    <p className="text-sm text-blue-700 font-semibold cursor-pointer">
                        <DarkModeIcon className="text-pink-500" /> 176-4b (0000 to 0800)
                    </p>
                </div>
                <div className="border border-gray-200 rounded bg-white shadow-sm p-3">
                    <h3 className="text-sm font-semibold mb-2 border-b border-gray-200 pb-1">
                        Summary Reports
                    </h3>
                    <p className="text-sm text-blue-700 font-semibold cursor-pointer">
                        <SummarizeIcon className="text-yellow-500" /> 24 Hour Report
                    </p>
                </div>
            </div>

            <NewCommunicationModal showModal={showCreateModal} setShowModal={setShowCreateModal}/>
        </div>
    );
};

export default Communication;
