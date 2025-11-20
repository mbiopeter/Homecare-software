import React from "react";

const SummaryCard = ({ title, value, unit, description, varianceColorClass }) => {
    const valueColor = varianceColorClass || "text-gray-700";
    return (
        <div className="p-2 border table-background-color  flex flex-col ">
            <div className="text-[14px] font-medium text-gray-900 mb-1">
                {title}
            </div>
            <div className={`text-[16px] font-semibold leading-tight ${valueColor}`}>
                {value}
                <span className="text-xl ml-1 font-normal">{unit}</span>
            </div>
            {description && <div className="text-xs text-gray-700 mt-0 leading-snug">{description}</div>}
        </div>
    );
};


const DataPanel = ({ title, children, note }) => {
    return (
        <div className=" border table-background-color">
            <div className="text-[16px] font-semibold text-gray-900 background-color mb-2 border-b 0 p-2">
                {title}
            </div>
            {children}
            {note && (
                <div className="text-xs border-t border-dotted text-green-800  p-2 text-right">
                    {note}
                </div>
            )}
        </div>
    );
};


const PanelItem = ({ label, value, colorClass, secondaryLabel }) => (
    <div className="flex justify-between text-sm px-2 leading-relaxed">
        <div className={secondaryLabel ? "text-gray-700" : "text-gray-800"}>
            {label}
            {secondaryLabel && <span className="text-gray-700 ml-1">({secondaryLabel})</span>}
        </div>
        <div className={`font-semibold ${colorClass || "text-gray-800"} ${secondaryLabel ? "font-normal" : "font-semibold"}`}>{value}</div>
    </div>
);


const Badge = ({ text, type }) => {
    let classes = "";
    switch (type) {
        case 'completed':
            classes = "bg-green-100 border border-green-200  text-green-700";
            break;
        case 'missed':
            classes = "bg-red-100 border border-red-200  text-red-800";
            break;
        case 'exception':
        default:
            classes = "bg-amber-100 border border-amber-200 text-amber-800";
            break;
    }

    return (
        <span className={`inline-block px-1.5 py-0.5  text-xs font-semibold whitespace-nowrap ${classes}`}>{text}</span>
    );
};

const allData = {
    summary: {
        scheduled: 40.00, worked: 37.75, variance: -2.25, shiftsTotal: 8, shiftsCompleted: 7, shiftsMissed: 1,
    },
    distribution: {
        regular: 32.75, overtime: 5.00, night: 4.00, totalPayable: 37.75,
    },
    exceptions: {
        lateClockIn: 2, earlyClockOut: 1, noClockOut: 1, missed: 1, compliance: 92,
    },
    payrollImpact: {
        payableVisits: 7, nonPayableVisits: 1, nonPayableHours: 2.00, utilization: 94.4,
    },
    visits: [
        { date: "Mon 10 Nov", client: "Robert Paul", clientId: "CI: 2041", visitType: "Routine Care — DAY", sched: "06:00 - 10:00", clockIn: "06:05", clockOut: "09:50", schedHrs: 4.00, workedHrs: 3.75, var: -0.25, payroll: "REG", statusType: "completed", statusText: "Completed", exceptions: ["Late clock-in"] },
        { date: "Mon 10 Nov", client: "Julia Hart", clientId: "CI: 2197", visitType: "Medication — EVE", sched: "16:00 - 18:00", clockIn: "15:55", clockOut: "18:10", schedHrs: 2.00, workedHrs: 2.25, var: 0.25, payroll: "REG / OT", statusType: "completed", statusText: "Completed", exceptions: [] },
        { date: "Tue 11 Nov", client: "Evan Stone", clientId: "CI: 1870", visitType: "Routine Care — NO NOC Prep", sched: "19:00 - 21:00", clockIn: "-- no clock-in", clockOut: "-- no clock-out", schedHrs: 2.00, workedHrs: 0.00, var: -2.00, payroll: "UNPAID", statusType: "missed", statusText: "Missed / No-show", exceptions: ["review required"] },
        { date: "Wed 12 Nov", client: "Robert Paul", clientId: "CI: 2041", visitType: "Routine Care — DAY", sched: "06:00 - 10:00", clockIn: "06:05", clockOut: "10:05", schedHrs: 4.00, workedHrs: 4.08, var: 0.08, payroll: "REG", statusType: "completed", statusText: "Completed", exceptions: [] },
        { date: "Thu 13 Nov", client: "Julia Hart", clientId: "CI: 2197", visitType: "Medication — EVE", sched: "16:00 - 18:00", clockIn: "16:02", clockOut: "18:00", schedHrs: 2.00, workedHrs: 1.97, var: -0.03, payroll: "REG", statusType: "completed", statusText: "Completed", exceptions: ["Late clock-in"] },
        { date: "Fri 14 Nov", client: "Community Visit", clientId: "COMM-310", visitType: "Community Health Worker Visit", sched: "10:00 - 12:00", clockIn: "09:55", clockOut: "12:05", schedHrs: 2.00, workedHrs: 2.17, var: 0.17, payroll: "REG", statusType: "completed", statusText: "Completed", exceptions: [] },
        { date: "Sat 15 Nov", client: "Robert Paul", clientId: "CI: 2041", visitType: "Night Coverage", sched: "22:00 - 06:00", clockIn: "21:55", clockOut: "06:05", schedHrs: 8.00, workedHrs: 8.17, var: 0.17, payroll: "NIGHT / OT", statusType: "completed", statusText: "Completed", exceptions: ["overtime premium"] },
        { date: "Sun 16 Nov", client: "Julia Hart", clientId: "CI: 2197", visitType: "Respite Care", sched: "14:00 - 18:00", clockIn: "14:00", clockOut: "17:50", schedHrs: 4.00, workedHrs: 3.83, var: -0.17, payroll: "REG", statusType: "completed", statusText: "Completed", exceptions: ["Early clock-out"] },
    ]
};


const CaregiverTimesheetTailwind = () => {
    const { summary, distribution, exceptions, payrollImpact, visits } = allData;
    let varianceColorClass = "text-gray-700";
    if (summary.variance < 0) {
        varianceColorClass = "text-red-700";
    } else if (summary.variance > 0) {
        varianceColorClass = "text-green-700";
    }

    return (
        <div className="p-2 font-sans h-[72vh] bg-white flex overflow-auto flex-col">

            <div className="grid grid-cols-4 gap-2 mb-2">
                <SummaryCard
                    title="SCHEDULED HOURS"
                    value={summary.scheduled.toFixed(2)}
                    unit="hrs"
                    description={`Across ${summary.shiftsTotal} scheduled visits / shifts.`}
                />
                <SummaryCard
                    title="WORKED (CLOCKED) HOURS"
                    value={summary.worked.toFixed(2)}
                    unit="hrs"
                    description="Based on clock-in / clock-out records only."
                />
                <SummaryCard
                    title="VARIANCE (SCHEDULED VS WORKED)"
                    value={summary.variance.toFixed(2)}
                    unit="hrs"
                    description={`Under scheduled hours by ${Math.abs(summary.variance).toFixed(2)} hours.`}
                    varianceColorClass={varianceColorClass}
                />
                <SummaryCard
                    title="SHIFTS & COMPLETION"
                    value={summary.shiftsTotal}
                    description={`${summary.shiftsCompleted} completed • ${summary.shiftsMissed} missed / no-show`}
                />
            </div>

            {/* MIDDLE PANELS */}
            <div className="grid grid-cols-[1.2fr_1.2fr_1fr] gap-2 mb-2">
                <DataPanel title="HOURS DISTRIBUTION (PAYROLL BASIS)">
                    <PanelItem label="Regular hours" value={distribution.regular.toFixed(2)} />
                    <PanelItem label="Overtime hours" value={distribution.overtime.toFixed(2)} />
                    <PanelItem label="Night / weekend hours" value={distribution.night.toFixed(2)} />
                    <PanelItem label="Total payable hours" value={distribution.totalPayable.toFixed(2)} secondaryLabel="payroll basis" />
                </DataPanel>

                <DataPanel title="EXCEPTIONS & ATTENDANCE">
                    <PanelItem label="Late clock-ins" value={exceptions.lateClockIn} />
                    <PanelItem label="Early clock-outs" value={exceptions.earlyClockOut} />
                    <PanelItem label="No clock-out" secondaryLabel="auto-closed" value={exceptions.noClockOut} />
                    <PanelItem label="Missed / no-show visits" value={exceptions.missed} />
                    <PanelItem label="Attendance compliance score" value={`${exceptions.compliance}%`} colorClass="text-green-700" />
                </DataPanel>

                <DataPanel title="PAYROLL IMPACT SUMMARY">
                    <PanelItem label="Payable visits" value={payrollImpact.payableVisits} />
                    <PanelItem label="Non-payable visits" value={payrollImpact.nonPayableVisits} />
                    <PanelItem label="Non-payable hours" secondaryLabel="missed" value={payrollImpact.nonPayableHours.toFixed(2)} />
                    <div className="border-t border-gray-600 my-2"></div>
                    <PanelItem label="Utilization vs scheduled" value={`${payrollImpact.utilization.toFixed(1)}%`} colorClass="text-green-700" />
                </DataPanel>
            </div>

            <div className="flex justify-between items-center text-xs text-gray-500 mb-4">
                <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    Show exceptions only (missed, late, early, no clock-out)
                </label>
                <div>
                    All times in 24-hour format. Durations in decimal hours.
                </div>
            </div>

            {/* VISIT DETAIL TABLE */}
            <div className="border bg-white w-auto shadow-sm">
                <div className="p-3 text-sm font-semibold text-gray-700 border-b  flex justify-between items-center table-background-color">
                    <div>PER-VISIT / PER-SHIFT DETAIL</div>
                    <div className="text-xs font-medium text-gray-500">
                        Legend:
                        <span className="text-green-700 ml-2 mr-1">•</span> Completed
                        <span className="text-red-700 ml-2 mr-1">•</span> Missed / Exception
                    </div>
                </div>

                <div className="text-xs text-gray-500 px-4 py-2 border-b border-gray-600">
                    Variance = Worked - Scheduled. Negative variance indicates underworked hours.
                </div>

                <table className="w-full table-fixed border-collapse">
                    <thead className="bg-white">
                        <tr>
                            {[
                                { title: "DATE", width: "9%" },
                                { title: "CLIENT / VISIT", width: "22%" },
                                { title: "VISIT TYPE", width: "13%" },
                                { title: "SCHEDULED TIME", width: "8%" },
                                { title: "CLOCK IN", width: "6%" },
                                { title: "CLOCK OUT", width: "6%" },
                                { title: "SCHED HRS", width: "6%" },
                                { title: "WORKED HRS", width: "6%" },
                                { title: "VARIANCE", width: "6%" },
                                { title: "PAYROLL CODE", width: "6%" },
                                { title: "STATUS / EXCEPTIONS", width: "12%" }
                            ].map((h, i) => (
                                <th key={i} className="px-2 py-2 text-[10px] font-bold text-gray-500 text-left uppercase border-b border-gray-700" style={{ width: h.width }}>
                                    {h.title}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody>
                        {visits.map((v, i) => {
                            const varianceClass = v.var < 0 ? "text-red-700 font-semibold" : v.var > 0 ? "text-green-700 font-semibold" : "text-gray-700 font-normal";
                            return (
                                <tr key={i} className={i < visits.length - 1 ? "border-b border-gray-400" : ""}>
                                    <td className="p-2 text-xs">{v.date}</td>

                                    <td className="p-2 text-xs">
                                        <div className="font-semibold">{v.client}</div>
                                        <div className="text-[11px] text-gray-500">Case ID: {v.clientId}</div>
                                    </td>

                                    <td className="p-2 text-xs text-gray-700">{v.visitType}</td>

                                    <td className="p-2 text-xs">{v.sched}</td>
                                    <td className="p-2 text-xs">{v.clockIn}</td>
                                    <td className="p-2 text-xs">{v.clockOut}</td>
                                    <td className="p-2 text-xs">{v.schedHrs.toFixed(2)}</td>
                                    <td className="p-2 text-xs">{v.workedHrs.toFixed(2)}</td>

                                    <td className={`p-2 text-xs ${varianceClass}`}>{v.var.toFixed(2)}</td>

                                    <td className="p-2 text-xs">{v.payroll}</td>

                                    <td className="p-2 text-xs">
                                        <Badge text={v.statusText} type={v.statusType} />
                                        {v.exceptions.length > 0 && v.exceptions.map((ex, exIndex) => (
                                            <div key={exIndex} className="mt-1">
                                                <Badge text={ex} type="exception" />
                                            </div>
                                        ))}
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default CaregiverTimesheetTailwind;