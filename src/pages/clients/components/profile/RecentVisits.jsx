import React, { useState } from 'react';

const visitData = [
    {
        date: '12/02/2025',
        time: '09:00 AM – 01:00 PM',
        caregiver: 'Garcia, Ana',
        type: 'Personal Care + Meds',
        status: 'Completed',
        notes: 'Mild shortness of breath with exertion; vitals within baseline.',
    },
    {
        date: '11/30/2025',
        time: '02:00 PM – 06:00 PM',
        caregiver: 'Lee, Marcus',
        type: 'Companion + Safety Check',
        status: 'Completed',
        notes: 'Encouraged walker use. One near fall reported previous week.',
    },
    {
        date: '11/27/2025',
        time: '09:00 AM – 01:00 PM',
        caregiver: 'Garcia, Ana',
        type: 'Personal Care + Meds',
        status: 'Late clock-in',
        notes: 'Heavy snow, 18-minute delay. Scheduler notified.',
    },
    {
        date: '11/25/2025',
        time: '09:00 AM – 01:00 PM',
        caregiver: 'Garcia, Ana',
        type: 'Personal Care + Meds',
        status: 'Completed',
        notes: 'Tolerated shower well; no skin issues noted.',
    },
];

const statusClasses = {
    Completed: 'bg-green-200 text-green-700 border-green-200',
    'Late clock-in': 'bg-yellow-200 text-yellow-700 border-yellow-200',
};

const RecentVisits = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const rowsPerPage = 3;
    const totalPages = Math.ceil(visitData.length / rowsPerPage);

    const paginatedData = visitData.slice(
        (currentPage - 1) * rowsPerPage,
        currentPage * rowsPerPage
    );

    const handlePrev = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
    const handleNext = () => setCurrentPage((prev) => Math.min(prev + 1, totalPages));

    return (
        <div>
            <div className="bg-white border shadow-legacy space-y-3">
                <div className="flex items-center px-2 py-1 justify-between background-color border-b">
                    <h3 className="text-[11px] font-semibold text-black uppercase tracking-wide">Recent Visits</h3>
                    <button className="retro-btn text-[12px]">View Full Visit History</button>
                </div>

                <div className="p-2 overflow-x-auto">
                    <table className="w-full text-[11px] border bg-legacy-surface">
                        <thead className="bg-white border-b border-slate-400 text-black">
                            <tr>
                                <th className="px-2 py-1 text-left font-semibold">Date</th>
                                <th className="px-2 py-1 text-left font-semibold">Time</th>
                                <th className="px-2 py-1 text-left font-semibold">Caregiver</th>
                                <th className="px-2 py-1 text-left font-semibold">Visit Type</th>
                                <th className="px-2 py-1 text-left font-semibold">Status</th>
                                <th className="px-2 py-1 text-left font-semibold">Notes</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                            {paginatedData.map((visit, index) => (
                                <tr key={index}>
                                    <td className="px-2 py-1">{visit.date}</td>
                                    <td className="px-2 py-1">{visit.time}</td>
                                    <td className="px-2 py-1">{visit.caregiver}</td>
                                    <td className="px-2 py-1">{visit.type}</td>
                                    <td className="px-2 py-1">
                                        <span
                                            className={`border px-1 py-[1px] rounded-full ${
                                                statusClasses[visit.status] || 'bg-gray-200 text-gray-700 border-gray-200'
                                            }`}
                                        >
                                            {visit.status}
                                        </span>
                                    </td>
                                    <td className="px-2 py-1 text-black">{visit.notes}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Controls on Right */}
                <div className="flex justify-end items-center gap-2 px-2 py-1">
                    <button
                        className="retro-btn"
                        onClick={handlePrev}
                        disabled={currentPage === 1}
                    >
                        Previous
                    </button>
                    <span className="text-[11px] font-semibold">
                        Page {currentPage} of {totalPages}
                    </span>
                    <button
                        className="retro-btn"
                        onClick={handleNext}
                        disabled={currentPage === totalPages}
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RecentVisits;
