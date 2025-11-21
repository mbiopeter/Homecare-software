import React, { useContext, useMemo, useState } from "react";
import { VisitsContext } from "../../../api/FetchContextApi";
import { useParams } from "react-router-dom";
import dayjs from "dayjs";
import isoWeek from "dayjs/plugin/isoWeek";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";
import isSameOrBefore from "dayjs/plugin/isSameOrBefore";
import customParseFormat from "dayjs/plugin/customParseFormat";

dayjs.extend(customParseFormat);
dayjs.extend(isoWeek);
dayjs.extend(isSameOrAfter);
dayjs.extend(isSameOrBefore);

/* ============================================================================
    HEADER COMPONENT – WEEK NAVIGATION + EXPORT BUTTON
============================================================================ */
const TimesheetHeader = ({ weekStart, weekEnd, onPrevWeek, onNextWeek, isPrevDisabled, isNextDisabled, onExport }) => {
    return (
        <div className="flex justify-end gap-2 items-center px-4 py-2 border-b mb-3 bg-white shadow-sm">
            <div className="flex items-center space-x-3">
                <button
                    className="px-3 py-1 border rounded disabled:opacity-40"
                    onClick={onPrevWeek}
                    disabled={isPrevDisabled}>
                    ◀ Prev
                </button>

                <div className="font-semibold">
                    {weekStart.format("MMM D")} - {weekEnd.format("MMM D, YYYY")}
                </div>

                <button
                    className="px-3 py-1 border rounded disabled:opacity-40"
                    onClick={onNextWeek}
                    disabled={isNextDisabled}>
                    Next ▶
                </button>
            </div>

            <button
                className="retro-btn text-sm"
                onClick={onExport}>
                Export
            </button>
        </div>
    );
};


/* ============================================================================
    SUMMARY CARD COMPONENT
============================================================================ */
const SummaryCard = ({ title, value, unit, description, varianceColorClass }) => {
    const valueColor = varianceColorClass || "text-gray-700";
    return (
        <div className="p-2 border table-background-color flex flex-col">
            <div className="text-[14px] font-medium text-gray-900 mb-1">{title}</div>
            <div className={`text-[16px] font-semibold leading-tight ${valueColor}`}>
                {value}
                <span className="text-xl ml-1 font-normal">{unit}</span>
            </div>
            {description && (
                <div className="text-xs text-gray-700 mt-0 leading-snug">{description}</div>
            )}
        </div>
    );
};

/* ============================================================================
    DATA PANELS
============================================================================ */
const DataPanel = ({ title, children, note }) => {
    return (
        <div className="border table-background-color">
            <div className="text-[16px] font-semibold text-white bg-[#466eaa] mb-2 border-b p-2">
                {title}
            </div>
            {children}
            {note && (
                <div className="text-xs border-t border-dotted text-green-800 p-2 text-right">{note}</div>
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
        <div
            className={`font-semibold ${colorClass || "text-gray-800"} ${secondaryLabel ? "font-normal" : "font-semibold"}`}>
            {value}
        </div>
    </div>
);

/* ============================================================================
    BADGE COMPONENT
============================================================================ */
const Badge = ({ text, type }) => {
    let classes = "";
    switch (type) {
        case "completed":
            classes = "bg-green-100 border border-green-200 text-green-700";
            break;
        case "missed":
            classes = "bg-red-100 border border-red-200 text-red-800";
            break;
        case "exception":
        default:
            classes = "bg-amber-100 border border-amber-200 text-amber-800";
            break;
    }

    return (
        <span className={`inline-block px-1.5 py-0.5 text-xs font-semibold whitespace-nowrap ${classes}`}>{text}</span>
    );
};

/* ============================================================================
    MAIN COMPONENT
============================================================================ */
const CaregiverTimesheetTailwind = () => {
    const { initialVisits } = useContext(VisitsContext);
    const { clientId } = useParams();
    const caregiverId = clientId;

    /* --------------------------- Week Logic --------------------------- */
    const [weekOffset, setWeekOffset] = useState(0);

    const weekStart = useMemo(
        () => dayjs().startOf("isoWeek").add(weekOffset, "week"),
        [weekOffset]
    );

    const weekEnd = useMemo(
        () => weekStart.endOf("isoWeek"),
        [weekStart]
    );


    const isPrevDisabled = false
    const isNextDisabled = weekOffset === 0

    const onPrevWeek = () => setWeekOffset((w) => w - 1);
    const onNextWeek = () => setWeekOffset((w) => w + 1);

    const onExport = () => {
        const headers = [
            'Date','Client','Client ID','Visit Type','Scheduled Time','Clock In','Clock Out','Scheduled Hours','Worked Hours','Variance','Payroll Code','Status'
        ];
        const rows = filtered.map(v => [
            v.date,
            v.client,
            v.clientId,
            v.visitType,
            v.sched,
            v.clockIn,
            v.clockOut,
            v.schedHrs.toFixed(2),
            v.workedHrs.toFixed(2),
            v.var.toFixed(2),
            v.payroll,
            v.statusText
        ]);
        const csv = [headers, ...rows]
        .map(r => r.map(v => `"${v}"`).join(','))
        .join('\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Timesheet_${weekStart.format('YYYY_MM_DD')}.csv`;
        a.click();
        URL.revokeObjectURL(url);
    };

    /* --------------------------- Filter Visits --------------------------- */
    const filtered = useMemo(() => {
        if (!initialVisits) return [];

        return initialVisits
            .filter((v) => v.caregiverId === caregiverId)
            .filter((v) => ["Verified", "Completed"].includes(String(v.status)))
            .filter((v) => dayjs(v.date).isSameOrAfter(weekStart, "day") && dayjs(v.date).isSameOrBefore(weekEnd, "day"))
            .map((v) => {
                const schedStart = dayjs(v.startingTime);
                const schedEnd = dayjs(v.endingTime);
                const schedHours = schedEnd.diff(schedStart, "minute") / 60;

                const parseLocal = (t) => t ? dayjs(t, "YYYY-MM-DD HH:mm:ss.SSSSSS") : null;

                const actualIn = parseLocal(v.clockInTime);
                const actualOut = parseLocal(v.clockOutTime);
                const workedHours = actualIn && actualOut ? actualOut.diff(actualIn, "minute") / 60 : 0;

                return {
                    date: dayjs(v.date).format("ddd D MMM"),
                    client: v.client,
                    clientId: v.clientId,
                    visitType: v.visitType?.label || "Visit",
                    sched: `${schedStart.format("HH:mm")} - ${schedEnd.format("HH:mm")}`,
                    clockIn: actualIn ? actualIn.format("HH:mm") : "--",
                    clockOut: actualOut ? actualOut.format("HH:mm") : "--",
                    schedHrs: schedHours,
                    workedHrs: workedHours,
                    var: workedHours - schedHours,
                    payroll: workedHours > 40 ? "OT" : "REG",
                    statusType: workedHours === 0 ? "missed" : "completed",
                    statusText: workedHours === 0 ? "Missed" : "Completed",
                    exceptions: []
                };
            });
    }, [initialVisits, caregiverId, weekStart, weekEnd]);

    /* --------------------------- Aggregations --------------------------- */
    const summary = useMemo(() => {
        const scheduled = filtered.reduce((a, b) => a + b.schedHrs, 0);

        // Worked = sum of (clockOut - clockIn) for completed/verified only
        const worked = filtered.reduce((a, b) => a + b.workedHrs, 0);

        // Variance = worked - 40 if comparing to standard 40hr week
        const variance = worked - 40;

        const shiftsTotal = filtered.length;
        const shiftsCompleted = filtered.filter((v) => v.workedHrs > 0).length;
        const shiftsMissed = shiftsTotal - shiftsCompleted;

        return { scheduled, worked, variance, shiftsTotal, shiftsCompleted, shiftsMissed };
    }, [filtered]);

    const distribution = useMemo(() => {
        const totalWorked = summary.worked; // hours from clock-in/out only

        // Regular = up to 40 hrs
        const regular = Math.min(40, totalWorked);

        // Overtime = worked - 40 if above 40
        const overtime = totalWorked > 40 ? totalWorked - 40 : 0;

        return {
            regular,
            overtime,
            night: 0,
            totalPayable: totalWorked
        };
    }, [summary]);

    const exceptions = useMemo(() => ({
        lateClockIn: 0,
        earlyClockOut: 0,
        noClockOut: 0,
        missed: summary.shiftsMissed,
        compliance: summary.shiftsTotal ? Math.round((summary.shiftsCompleted / summary.shiftsTotal) * 100) : 0
    }), [summary]);

    const payrollImpact = useMemo(() => ({
        payableVisits: summary.shiftsCompleted,
        nonPayableVisits: summary.shiftsMissed,
        nonPayableHours: filtered.filter((v) => v.workedHrs === 0).reduce((a, b) => a + b.schedHrs, 0),
        utilization: summary.scheduled ? (summary.worked / summary.scheduled) * 100 : 0
    }), [filtered, summary]);

    const varianceColorClass = summary.variance < 0
        ? "text-red-700"
        : summary.variance > 0
        ? "text-green-700"
        : "text-gray-700";

    /* ===================================================================== */
    return (
        <div className="p-2 font-sans h-[72vh] bg-white flex overflow-auto flex-col">

            {/* ===================== HEADER (Week Navigation) ===================== */}
            <TimesheetHeader
                weekStart={weekStart}
                weekEnd={weekEnd}
                onPrevWeek={onPrevWeek}
                onNextWeek={onNextWeek}
                isPrevDisabled={isPrevDisabled}
                isNextDisabled={isNextDisabled}
                onExport={onExport}
            />

            {/* ===================== SUMMARY ===================== */}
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
                    description={`Difference of ${summary.variance.toFixed(2)} hrs.`}
                    varianceColorClass={varianceColorClass}
                />
                <SummaryCard
                    title="SHIFTS & COMPLETION"
                    value={summary.shiftsTotal}
                    description={`${summary.shiftsCompleted} completed • ${summary.shiftsMissed} missed / no-show`}
                />
            </div>

            {/* ===================== MID PANELS ===================== */}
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

            {/* ===================== VISIT TABLE ===================== */}
            <div className="border bg-white w-auto shadow-sm">
                <div className="p-3 text-sm font-semibold text-gray-700 border-b flex justify-between items-center table-background-color">
                    <div>PER-VISIT / PER-SHIFT DETAIL</div>
                    <div className="text-xs font-medium text-gray-500">
                        Legend:
                        <span className="text-green-700 ml-2 mr-1">•</span> Completed
                        <span className="text-red-700 ml-2 mr-1">•</span> Missed
                    </div>
                </div>

                <table className="w-full table-fixed border-collapse text-xs">
                    <thead className="bg-[#466eaa]">
                        <tr>
                            {["DATE", "CLIENT / VISIT", "VISIT TYPE", "SCHEDULED TIME", "CLOCK IN", "CLOCK OUT", "SCHED HRS", "WORKED HRS", "VARIANCE", "PAYROLL CODE", "STATUS"]
                                .map((h, i) => (
                                    <th key={i} className="px-2 py-2 text-[10px] font-bold text-white text-left uppercase border-b border-gray-700">
                                        {h}
                                    </th>
                                ))}
                        </tr>
                    </thead>

                    <tbody>
                        {filtered.map((v, i) => {
                            const varianceClass = v.var < 0
                                ? "text-red-700 font-semibold"
                                : v.var > 0
                                ? "text-green-700 font-semibold"
                                : "text-gray-700 font-normal";

                            return (
                                <tr key={i} className="border-b border-gray-300">
                                    <td className="p-2">{v.date}</td>
                                    <td className="p-2">
                                        <div className="font-semibold text-[11px]">{v.client}</div>
                                        <div className="text-[10px] text-gray-500">ID: {v.clientId}</div>
                                    </td>
                                    <td className="p-2">{v.visitType}</td>
                                    <td className="p-2">{v.sched}</td>
                                    <td className="p-2">{v.clockIn}</td>
                                    <td className="p-2">{v.clockOut}</td>
                                    <td className="p-2">{v.schedHrs.toFixed(2)}</td>
                                    <td className="p-2">{v.workedHrs.toFixed(2)}</td>
                                    <td className={`p-2 ${varianceClass}`}>{v.var.toFixed(2)}</td>
                                    <td className="p-2">{v.payroll}</td>
                                    <td className="p-2">
                                        <Badge text={v.statusText} type={v.statusType} />
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default CaregiverTimesheetTailwind;
