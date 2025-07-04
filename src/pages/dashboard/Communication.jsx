import React, { useState, useMemo } from 'react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { NewCommunicationModal } from './DashboardModals';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import SummarizeIcon from '@mui/icons-material/Summarize';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

const sampleMessages = [
    {
        id: 1,
        datePosted: new Date('2025-07-04T07:30:00'), // NOC Shift
        createdBy: 'John Doe',
        position: 'Charge Nurse',
        shift: 'NOC',
        message: `Room 202 - Resident C. James had an episode of hypoglycemia around 06:45AM. Orange juice was administered promptly, and glucose was rechecked after 15 minutes and found to be within normal limits. Resident was alert and oriented throughout the event. No further interventions required. Staff advised to monitor blood glucose more frequently for the next 24 hours. Family was updated by phone.`,
        dontDisplayAfter: '2025-07-06',
    },
    {
        id: 2,
        datePosted: new Date('2025-07-04T09:15:00'), // DAY Shift
        createdBy: 'Maria Gonzalez',
        position: 'RN',
        shift: 'DAY',
        message: `Room 105 - S. Monroe reported dizziness after standing up from bed around 08:45AM. Vitals were taken immediately and were stable. Resident was assisted to a seated position and provided with water. After resting, dizziness subsided. Primary physician was notified, and no new orders were given. Fall precautions sign was placed, and resident instructed to request assistance when ambulating. Staff will monitor for recurrence.`,
        dontDisplayAfter: '2025-07-06',
    },
    {
        id: 3,
        datePosted: new Date('2025-07-04T15:50:00'), // DAY Shift
        createdBy: 'Kevin Hart',
        position: 'EHR Coordinator',
        shift: 'DAY',
        message: `Census update: Unit 2 has 35 residents currently. One new admission expected around 5PM today, pending ambulance arrival. Terminal clean of Room 212 was completed by housekeeping by 2PM and room is ready for occupancy. All MAR updates completed for today’s medication changes. Please verify orders during med pass. Reported minor delays with pharmacy delivery; follow-up initiated.`,
        dontDisplayAfter: '2025-07-06',
    },
    {
        id: 4,
        datePosted: new Date('2025-07-04T17:20:00'), // EVE Shift
        createdBy: 'Linda Choi',
        position: 'LVN',
        shift: 'EVE',
        message: `Room 208 - T. Lopez requested a shower at the beginning of the shift. Full assistance was provided. During ADLs, skin assessment was performed—no new bruises, rashes, or sores observed. Existing skin tear on left forearm remains clean, dry, and intact with current dressing. Resident expressed satisfaction with care. Charting completed in PointClickCare. Follow up with wound care nurse tomorrow.`,
        dontDisplayAfter: '2025-07-06',
    },
    {
        id: 5,
        datePosted: new Date('2025-07-03T21:10:00'), // EVE Shift
        createdBy: 'Raj Patel',
        position: 'Supervisor',
        shift: 'EVE',
        message: `Two CNAs called out at the start of the evening shift. Staffing office contacted float pool and two replacements were secured by 5:30PM. Staffing sheet updated and posted. All resident needs were met without delay. Thank you to remaining staff who adjusted assignments to accommodate changes. Supervisor will submit variance report to admin office in the morning.`,
        dontDisplayAfter: '2025-07-05',
    },
    {
        id: 6,
        datePosted: new Date('2025-07-02T01:10:00'), // NOC Shift
        createdBy: 'Emily Tran',
        position: 'Night RN',
        shift: 'NOC',
        message: `Room 301 - Resident reported chest tightness around 12:40AM. Vitals: BP 128/76, HR 89, O2 Sat 98%. No respiratory distress observed. EKG completed at bedside and faxed to cardiologist on call. Resident denies pain but reports mild discomfort. MD notified and advised observation with routine checks. Resident resting comfortably and will be reassessed in 2 hours.`,
        dontDisplayAfter: '2025-07-04',
    },
    {
        id: 7,
        datePosted: new Date('2025-07-01T08:30:00'), // DAY Shift
        createdBy: 'Ben Affleck',
        position: 'Charge Nurse',
        shift: 'DAY',
        message: `Staff meeting held at 7:45AM in the conference room. Topics discussed: new infection control protocols, PPE compliance audit results, and procedure changes for new admissions. Reminder given to staff to check isolation signage and follow droplet precautions where applicable. Training schedule for flu vaccine administration was distributed. Attendance sheet has been uploaded to shared drive.`,
        dontDisplayAfter: '2025-07-03',
    }
];


const Communication = () => {
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [weekStart, setWeekStart] = useState(() => {
        const now = new Date();
        now.setHours(0, 0, 0, 0);
        const start = new Date(now);
        start.setDate(now.getDate() - now.getDay());
        return start;
    });

    const weekEnd = useMemo(() => {
        const end = new Date(weekStart);
        end.setDate(weekStart.getDate() + 6);
        return end;
    }, [weekStart]);

    const goBack = () => setWeekStart(prev => new Date(prev.setDate(prev.getDate() - 7)));
    const goForward = () => setWeekStart(prev => new Date(prev.setDate(prev.getDate() + 7)));

    const filteredMessages = useMemo(() => {
        return sampleMessages.filter(msg => msg.datePosted >= weekStart && msg.datePosted <= weekEnd);
    }, [weekStart, weekEnd]);

    const formatDate = date => date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const getISODate = date => date.toISOString().split('T')[0];

    const downloadShiftReport = (messages, shift, date) => {
        const doc = new jsPDF();
        const title = `Shift Report – ${shift} – ${date}`;
        doc.setFontSize(14);
        doc.text(title, 14, 20);

        const filtered = messages.filter(
            msg => msg.shift === shift && getISODate(msg.datePosted) === date
        );

        filtered.forEach((msg, idx) => {
            const y = 30 + idx * 40;
            doc.setFontSize(12);
            doc.text(`${idx + 1}. ${msg.createdBy} (${msg.position}) – ${msg.datePosted.toLocaleTimeString()}`, 14, y);
            doc.setFontSize(10);
            doc.text(doc.splitTextToSize(msg.message, 180), 14, y + 8);
        });

        doc.save(`${title}.pdf`);
    };

    const downloadDailySummary = date => {
        const doc = new jsPDF();
        const title = `Summary Report – ${date}`;
        doc.setFontSize(14);
        doc.text(title, 14, 20);

        const grouped = {};
        sampleMessages.forEach(msg => {
            const msgDate = getISODate(msg.datePosted);
            if (msgDate === date) {
                if (!grouped[msg.shift]) grouped[msg.shift] = [];
                grouped[msg.shift].push(msg);
            }
        });

        let y = 30;
        Object.keys(grouped).forEach(shift => {
            doc.setFontSize(12);
            doc.text(`${shift} SHIFT`, 14, y);
            y += 6;

            grouped[shift].forEach((msg, idx) => {
                doc.setFontSize(11);
                doc.text(`${msg.createdBy} (${msg.position}) – ${msg.datePosted.toLocaleTimeString()}`, 14, y);
                y += 5;
                doc.setFontSize(10);
                const lines = doc.splitTextToSize(msg.message, 180);
                doc.text(lines, 14, y);
                y += lines.length * 5 + 4;
            });
        });

        doc.save(`${title}.pdf`);
    };

    return (
        <div className="p-6 w-full bg-gray-100">
            <div className="bg-blue-500 px-3 py-1">
                <div className="flex items-center justify-between">
                    <span className="font-semibold text-white text-[14px]">Messages</span>
                    <div className='flex flex-row gap-6 items-center'>
                        <div className="flex items-center gap-4 text-[14px] text-white font-medium">
                            <button onClick={goBack} className="hover:text-gray-200 border rounded-sm p-[4px] border-gray-50">
                                <ArrowBackIosNewIcon fontSize="small" />
                            </button>
                            <span>{formatDate(weekStart)} - {formatDate(weekEnd)}</span>
                            <button onClick={goForward} className="hover:text-gray-200 border rounded-sm p-[4px] border-gray-50">
                                <ArrowForwardIosIcon fontSize="small" />
                            </button>
                        </div>
                        <button
                            onClick={() => setShowCreateModal(true)}
                            className="bg-white text-sm text-gray-800 px-4 py-2 rounded shadow-sm">
                            New
                        </button>
                    </div>
                </div>
            </div>

            <div className="overflow-x-auto max-h-[55vh] overflow-y-auto pb-4">
                <table className="min-w-full text-sm bg-white shadow border-y border-gray-200">
                    <thead className="bg-gray-100 sticky top-0 z-10">
                        <tr>
                            <th className="text-left px-6 py-3 whitespace-nowrap border-y border-gray-200">Date Posted</th>
                            <th className="text-left px-6 py-3 whitespace-nowrap border-y border-gray-200">Created By</th>
                            <th className="text-left px-6 py-3 whitespace-nowrap border-y border-gray-200">Position</th>
                            <th className="text-left px-6 py-3 whitespace-nowrap border-y border-gray-200">Message</th>
                            <th className="text-left px-6 py-3 whitespace-nowrap border-y border-gray-200">Don't Display After</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredMessages.length > 0 ? (
                            filteredMessages.map((msg) => (
                                <tr key={msg.id} className="align-top">
                                    <td className="px-6 py-3 border-y border-gray-200">{msg.datePosted.toLocaleString()}</td>
                                    <td className="px-6 py-3 border-y border-gray-200 text-blue-500 font-semibold">{msg.createdBy}</td>
                                    <td className="px-6 py-3 border-y border-gray-200">{msg.position}</td>
                                    <td className="px-6 py-3 border-y border-gray-200">
                                        <div className="bg-gray-50 rounded-md p-3 text-gray-800 whitespace-pre-line">
                                            {msg.message}
                                        </div>
                                    </td>
                                    <td className="px-6 py-3 border-y border-gray-200">{msg.dontDisplayAfter}</td>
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

            <div className="grid grid-cols-2 mt-4 gap-6">
                <div className="border max-h-[20vh] border-gray-200 rounded bg-white shadow-sm p-4">
                    <h3 className="text-sm font-semibold mb-3 border-b border-gray-200 pb-2">Shift Reports</h3>
                    {['NOC', 'DAY', 'EVE'].map(shift => (
                        <p
                            key={shift}
                            onClick={() => downloadShiftReport(sampleMessages, shift, getISODate(new Date()))}
                            className="text-sm text-blue-700 font-semibold cursor-pointer">
                            <DarkModeIcon className="text-pink-500" /> {shift} Report
                        </p>
                    ))}
                </div>
                <div className="border max-h-[20vh] overflow-auto border-gray-200 rounded bg-white shadow-sm p-4">
                    <h3 className="text-sm sticky top-0 left-0 bg-white font-semibold mb-3 border-b border-gray-200 pb-2">Summary Reports</h3>
                    {[...Array(7)].map((_, i) => {
                        const d = new Date(weekStart);
                        d.setDate(d.getDate() + i);
                        return (
                            <p
                                key={i}
                                onClick={() => downloadDailySummary(getISODate(d))}
                                className="text-sm text-blue-700 font-semibold cursor-pointer">
                                <SummarizeIcon className="text-yellow-500" /> {formatDate(d)}
                            </p>
                        );
                    })}
                </div>
            </div>

            <NewCommunicationModal showModal={showCreateModal} setShowModal={setShowCreateModal} />
        </div>
    );
};

export default Communication;
