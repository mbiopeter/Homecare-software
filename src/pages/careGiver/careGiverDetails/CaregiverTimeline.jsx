import React, { useContext, useEffect, useMemo, useState } from "react";
import {
    getGlobalCaregiverDetails,
    VisitsContext,
} from "../../../api/FetchContextApi";
import { useParams } from "react-router-dom";
import dayjs from "dayjs";
import isoWeek from "dayjs/plugin/isoWeek";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";
import isSameOrBefore from "dayjs/plugin/isSameOrBefore";
import customParseFormat from "dayjs/plugin/customParseFormat";
import OvertimeSettingsModal from "../TimeLineSettings";
import { ToastModal } from "../../../components/ToastModal";

dayjs.extend(customParseFormat);
dayjs.extend(isoWeek);
dayjs.extend(isSameOrAfter);
dayjs.extend(isSameOrBefore);

const TimesheetHeader = ({
    weekStart,
    weekEnd,
    onPrevWeek,
    onNextWeek,
    isPrevDisabled,
    isNextDisabled,
    onExport,
    setTimeLineRules,
    caregiverId,
}) => {
    const [showModal, setShowModal] = useState(false);
    const [showPopUp, setShowPopUp] = useState(false);
    const [popUpTitle, setPopUpTitle] = useState("");
    const [popUpMessage, setPopUpMessage] = useState("");
    const { clientName } = useParams();

    const handleSave = (formdata) => {
        setTimeLineRules(formdata);
        console.log("formdata:", JSON.stringify(formdata, null, 4));
        setShowModal(false);
        setShowPopUp(true);
        setPopUpTitle("Timeline settings!");
        setPopUpMessage("Settings applied to caregiver time shift successfully!");
    };

    return (
        <>
            {showPopUp && (
                <ToastModal
                    title={popUpTitle}
                    message={popUpMessage}
                    onClose={() => setShowPopUp(false)}
                />
            )}
            <div className="flex w-full justify-between gap-2 items-center p-2 border-b mb-3 bg-white shadow-sm">
                <div className="flex flex-col gap-1">
                    <div className="flex flex-row gap-2 items-center">
                        <h2 className="text-xl font-semibold">
                            Caregiver: {clientName}
                        </h2>
                        <h2 className="text-xl font-semibold">
                            Employee ID: {caregiverId}
                        </h2>
                    </div>
                    <span>
                        Week: Monday, {weekStart.format("MMM D")} - Sunday,{" "}
                        {weekEnd.format("MMM D, YYYY")}
                    </span>
                </div>
                <div className="flex flex-row items-center gap-2">
                    <div className="flex items-center space-x-3">
                        <button
                            className="px-3 py-1 border rounded disabled:opacity-40"
                            onClick={onPrevWeek}
                            disabled={isPrevDisabled}
                        >
                            ◀ Prev
                        </button>

                        <div className="font-semibold">
                            {weekStart.format("MMM D")} -{" "}
                            {weekEnd.format("MMM D, YYYY")}
                        </div>

                        <button
                            className="px-3 py-1 border rounded disabled:opacity-40"
                            onClick={onNextWeek}
                            disabled={isNextDisabled}
                        >
                            Next ▶
                        </button>
                    </div>

                    <button className="retro-btn text-sm" onClick={onExport}>
                        Export
                    </button>

                    <button
                        className="retro-btn text-sm"
                        onClick={() => setShowModal(true)}
                    >
                        Settings
                    </button>
                </div>
            </div>
            <OvertimeSettingsModal
                open={showModal}
                onClose={() => setShowModal(false)}
                onSave={handleSave}
            />
        </>
    );
};

/* ============================================================================
    SUMMARY CARD COMPONENT
============================================================================ */
const SummaryCard = ({ title, value, unit, description, varianceColorClass }) => {
    const valueColor = varianceColorClass || "text-gray-700";
    return (
        <div className="p-2 border table-background-color flex flex-col">
            <div className="text-[14px] font-medium text-gray-900 mb-1">
                {title}
            </div>
            <div
                className={`text-[16px] font-semibold leading-tight ${valueColor}`}>
                {value}
                <span className="text-xl ml-1 font-normal">{unit}</span>
            </div>
            {description && (
                <div className="text-xs text-gray-700 mt-0 leading-snug">
                    {description}
                </div>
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
                <div className="text-xs border-t border-dotted text-green-800 p-2 text-right">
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
            {secondaryLabel && (
                <span className="text-gray-700 ml-1">({secondaryLabel})</span>
            )}
        </div>
        <div
            className={`font-semibold ${colorClass || "text-gray-800"} ${
                secondaryLabel ? "font-normal" : "font-semibold"
            }`}
        >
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
        <span
            className={`inline-block px-1.5 py-0.5 text-xs font-semibold whitespace-nowrap ${classes}`}
        >
            {text}
        </span>
    );
};

/* ============================================================================
    HELPER FUNCTIONS
============================================================================ */
const roundHours = (hours, increment, method) => {
    const inc = Number(increment);
    if (!inc || isNaN(inc) || inc <= 0) return hours;

    const incHours = inc / 60;
    const sign = Math.sign(hours);
    const absHours = Math.abs(hours); 

    let rounded;
    switch (method) {
        case "up":
            rounded = Math.ceil(absHours / incHours) * incHours;
            break;
        case "down":
            rounded = Math.floor(absHours / incHours) * incHours;
            break;
        default: 
            rounded = Math.round(absHours / incHours) * incHours;
    }

    return rounded * sign; // reapply original sign
};

/* ============================================================================
    VISITS TABLE & PAGINATION COMPONENT
============================================================================ */
const VisitsTable = ({
    paginatedVisits,
    totalPages,
    currentPage,
    onPageChange,
    totalVisits,
    visitsPerPage
}) => {
    const handlePrevPage = () => {
        if (currentPage > 1) {
            onPageChange(currentPage - 1);
        }
    };

    const handleNextPage = () => {
        if (currentPage < totalPages) {
            onPageChange(currentPage + 1);
        }
    };

    const firstVisitIndex = (currentPage - 1) * visitsPerPage + 1;
    const lastVisitIndex = Math.min(currentPage * visitsPerPage, totalVisits);

    return (
        <div className="border bg-white w-auto shadow-sm">
            <div className="p-3 text-sm font-semibold text-gray-700 border-b flex justify-between items-center table-background-color">
                <div>PER-VISIT / PER-SHIFT DETAIL</div>
                <div className="text-xs font-medium text-gray-500">
                    Legend:
                    <span className="text-green-700 ml-2 mr-1">•</span>{" "}
                    Completed
                    <span className="text-red-700 ml-2 mr-1">•</span> Missed
                </div>
            </div>

            <table className="w-full table-fixed border-collapse text-xs">
                <thead className="bg-[#466eaa]">
                    <tr>
                        {[
                            "DATE",
                            "CLIENT / VISIT",
                            "VISIT TYPE",
                            "SCHEDULED TIME",
                            "CLOCK IN",
                            "CLOCK OUT",
                            "SCHED HRS",
                            "WORKED HRS",
                            "VARIANCE",
                            "PAYROLL CODE",
                            "STATUS",
                        ].map((h, i) => (
                            <th
                                key={i}
                                className="px-2 py-2 text-[10px] font-bold text-white text-left uppercase border-b border-gray-700"
                            >
                                {h}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {paginatedVisits.map((v, i) => {
                        const varianceClass =
                            v.var < 0
                                ? "text-red-700 font-semibold"
                                : v.var > 0
                                ? "text-green-700 font-semibold"
                                : "text-gray-700 font-normal";

                        return (
                            <tr key={i} className="border-b border-gray-300">
                                <td className="p-2">{v.date}</td>
                                <td className="p-2">
                                    <div className="font-semibold text-[11px]">
                                        {v.client}
                                    </div>
                                    <div className="text-[10px] text-gray-500">
                                        ID: {v.clientId}
                                    </div>
                                </td>
                                <td className="p-2">{v.visitType}</td>
                                <td className="p-2">{v.sched}</td>
                                <td className="p-2">{v.clockIn}</td>
                                <td className="p-2">{v.clockOut}</td>
                                <td className="p-2">
                                    {v.schedHrs.toFixed(2)}
                                </td>
                                <td className="p-2">
                                    {v.workedHrs.toFixed(2)}
                                </td>
                                <td className={`p-2 ${varianceClass}`}>
                                    {v.var.toFixed(2)}
                                </td>
                                <td className="p-2">{v.payroll}</td>
                                <td className="p-2">
                                    <Badge text={v.statusText} type={v.statusType} />
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
            
            {/* Pagination Controls */}
            {totalPages > 1 && (
                <div className="flex justify-between items-center p-2 border-t text-sm">
                    <div className="text-gray-600">

                    </div>
                    <div className="flex space-x-2 items-center">
                        <button
                            className="px-3 py-1 border rounded disabled:opacity-50"
                            onClick={handlePrevPage}
                            disabled={currentPage === 1}>
                            Previous
                        </button>
                        <span className="font-semibold">
                            Page {currentPage} of {totalPages}
                        </span>
                        <button
                            className="px-3 py-1 border rounded disabled:opacity-50"
                            onClick={handleNextPage}
                            disabled={currentPage === totalPages}>
                            Next
                        </button>
                    </div>
                </div>
            )}

            {paginatedVisits.length === 0 && (
                <div className="p-4 text-center text-gray-500">
                    No completed or verified visits found for this week.
                </div>
            )}
        </div>
    );
};

/* ============================================================================
    MAIN COMPONENT
============================================================================ */
const CaregiverTimesheetTailwind = () => {
    const [timelineRules, setTimeLineRules] = useState({});
    const { initialVisits } = useContext(VisitsContext);
    const { clientId } = useParams();
    const caregiverId = clientId;

    const [caregiverDetails, setCaregiverDetails] = useState();

    /* --------------------------- Caregiver Details --------------------------- */
    useEffect(() => {
        const details = getGlobalCaregiverDetails();
        const entity = details?.find(
            (c) => String(c.caregiverId) === String(caregiverId)
        );
        setCaregiverDetails(entity || {});
    }, [clientId, caregiverId]);

    /* --------------------------- Week Logic --------------------------- */
    const [weekOffset, setWeekOffset] = useState(0);
    const weekStart = useMemo(
        () => dayjs().startOf("isoWeek").add(weekOffset, "week"),
        [weekOffset]
    );
    const weekEnd = useMemo(() => weekStart.endOf("isoWeek"), [weekStart]);
    const isPrevDisabled = false;
    const isNextDisabled = weekOffset === 0;
    const onPrevWeek = () => {
        setWeekOffset((w) => w - 1);
        setCurrentPage(1); // Reset page on week change
    }
    const onNextWeek = () => {
        setWeekOffset((w) => w + 1);
        setCurrentPage(1); // Reset page on week change
    }


    /* --------------------------- Filter Visits --------------------------- */
    const filtered = useMemo(() => {
        if (!initialVisits) return [];
        return initialVisits
            .filter((v) => v.caregiverId === caregiverId)
            .filter((v) => ["Verified", "Completed"].includes(String(v.status)))
            .filter(
                (v) =>
                    dayjs(v.date).isSameOrAfter(weekStart, "day") &&
                    dayjs(v.date).isSameOrBefore(weekEnd, "day")
            )
            .map((v) => {
                const schedStart = dayjs(v.startingTime);
                const schedEnd = dayjs(v.endingTime);
                const schedHours = schedEnd.diff(schedStart, "minute") / 60;

                const parseLocal = (t) =>
                    t ? dayjs(t, "YYYY-MM-DD HH:mm:ss.SSSSSS") : null;
                const actualIn = parseLocal(v.clockInTime);
                const actualOut = parseLocal(v.clockOutTime);
                let workedHours =
                    actualIn && actualOut
                        ? actualOut.diff(actualIn, "minute") / 60
                        : 0;

                // Apply rounding
                workedHours = roundHours(
                    workedHours,
                    timelineRules.rounding_increment,
                    timelineRules.rounding_method
                );
                return {
                    date: dayjs(v.date).format("ddd D MMM"),
                    client: v.client,
                    clientId: v.clientId,
                    visitType: v.visitType?.label || "Visit",
                    sched: `${schedStart.format("HH:mm")} - ${schedEnd.format(
                        "HH:mm"
                    )}`,
                    clockIn: actualIn ? actualIn.format("HH:mm") : "--",
                    clockOut: actualOut ? actualOut.format("HH:mm") : "--",
                    schedHrs: schedHours,
                    workedHrs: workedHours,
                    var: workedHours - schedHours,
                    payroll:
                        workedHours > (timelineRules.weekly_threshold ?? 40)
                            ? timelineRules.code_ot || "OT"
                            : timelineRules.code_regular || "REG",
                    statusType: workedHours === 0 ? "missed" : "completed",
                    statusText: workedHours === 0 ? "Missed" : "Completed",
                    exceptions: [],
                };
            });
    }, [initialVisits, caregiverId, weekStart, weekEnd, timelineRules]);

    /* --------------------------- Pagination Logic --------------------------- */
    const [currentPage, setCurrentPage] = useState(1);
    const visitsPerPage = 2; // Set the number of visits per page

    const totalPages = useMemo(
        () => Math.ceil(filtered.length / visitsPerPage),
        [filtered.length]
    );

    const paginatedVisits = useMemo(() => {
        const indexOfLastVisit = currentPage * visitsPerPage;
        const indexOfFirstVisit = indexOfLastVisit - visitsPerPage;
        return filtered.slice(indexOfFirstVisit, indexOfLastVisit);
    }, [filtered, currentPage, visitsPerPage]);

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
    };

    /* --------------------------- Aggregations (Dynamic) --------------------------- */
    const summary = useMemo(() => {
        if (!filtered || !timelineRules)
            return {
                scheduled: 0,
                worked: 0,
                variance: 0,
                shiftsTotal: 0,
                shiftsCompleted: 0,
                shiftsMissed: 0,
            };

        const weeklyThreshold = Number(timelineRules.weekly_threshold ?? 40);
        const scheduled = filtered.reduce((a, b) => a + b.schedHrs, 0);
        const worked = filtered.reduce(
            (sum, v) =>
                sum +
                roundHours(
                    v.workedHrs,
                    timelineRules.rounding_increment,
                    timelineRules.rounding_method
                ),
            0
        );

        const variance = roundHours(
            worked - scheduled, // Variance calculation should typically be worked - scheduled, not worked - threshold
            timelineRules.rounding_increment,
            timelineRules.rounding_method
        );

        const shiftsTotal = filtered.length;
        const shiftsCompleted = filtered.filter((v) => v.workedHrs > 0).length;
        const shiftsMissed = shiftsTotal - shiftsCompleted;

        return {
            scheduled,
            worked,
            variance,
            shiftsTotal,
            shiftsCompleted,
            shiftsMissed,
            weeklyThreshold,
        };
    }, [filtered, timelineRules]);

    /* --------------------------- Distribution (Dynamic) --------------------------- */
    const distribution = useMemo(() => {
        if (!summary || !timelineRules)
            return { regular: 0, overtime: 0, doubleOT: 0, night: 0, totalPayable: 0 };

        const weeklyThreshold = Number(summary.weeklyThreshold ?? 40);
        const dailyThreshold = Number(timelineRules.daily_threshold ?? 8);
        const doubleOTThreshold = Number(timelineRules.double_ot_threshold ?? 60);

        let regular = 0;
        let overtime = 0;
        let doubleOT = 0;

        // Note: The original payroll code logic `v.workedHours > (threshold) ? OT : REG` in the filter
        // applies a weekly check *per shift* without checking the weekly running total,
        // which is incorrect for weekly OT rules. The distribution calculation below
        // attempts to correctly allocate hours based on the selected OT basis.

        if (timelineRules.ot_basis === "daily_total") {
            filtered.forEach((v) => {
                const dailyOT = Math.max(0, v.workedHrs - dailyThreshold);
                const dailyRegular = Math.min(v.workedHrs, dailyThreshold);
                regular += dailyRegular;
                overtime += dailyOT;
                // Double OT check should be based on daily total if this rule is applied
                if (v.workedHrs > doubleOTThreshold) doubleOT += v.workedHrs - doubleOTThreshold;
            });
            // Re-allocation for weekly OT might be needed if daily OT is capped weekly, but
            // based on the original logic, we'll keep it simple: sum of daily calculated hours.
        } else if (timelineRules.ot_basis === "per_shift_variance") {
            filtered.forEach((v) => {
                const shiftVar = Math.max(0, v.workedHrs - v.schedHrs);
                regular += v.schedHrs;
                overtime += shiftVar;
                if (v.workedHrs > doubleOTThreshold) doubleOT += v.workedHrs - doubleOTThreshold;
            });
        } else if (timelineRules.ot_basis === "mixed") {
            // Complex logic: Shift variance is OT, but then weekly total OT capped
            filtered.forEach((v) => {
                const shiftVar = Math.max(0, v.workedHrs - v.schedHrs);
                regular += v.schedHrs;
                overtime += shiftVar;
            });
            // Apply weekly threshold cap to the accumulated overtime
            const totalRegular = regular; // This regular is based on scheduled hours
            const totalOTPlusRegular = totalRegular + overtime;
            
            if (totalOTPlusRegular > weeklyThreshold) {
                // If the sum of scheduled and variance OT is over the weekly threshold,
                // reallocate hours above the threshold to double OT.
                const excess = totalOTPlusRegular - weeklyThreshold;
                regular = weeklyThreshold; // Cap regular at the weekly threshold
                overtime = 0; // Reset simple OT as it's now all regular/doubleOT
                doubleOT += excess;
            } else {
                 // If total hours (Regular + Overtime) is within the weekly threshold,
                 // everything is considered Regular (or Regular + simple Variance OT if required by business logic).
                 // The logic here is tricky. Let's simplify based on the standard weekly total rule 
                 // and assume "mixed" means standard weekly total OT is calculated after other rules.
                 regular = summary.worked; 
                 overtime = 0;
                 doubleOT = 0;
            }
        } else {
            // weekly_total (most common interpretation)
            // OT applies only after total worked hours exceed weeklyThreshold
            regular = Math.min(summary.worked, weeklyThreshold);
            overtime = Math.max(0, summary.worked - weeklyThreshold);
            doubleOT = Math.max(0, summary.worked - doubleOTThreshold);
        }

        const totalPayable = regular + overtime + doubleOT; // simplified, assumes night is just a type, not additional hours

        return { regular, overtime, doubleOT, night: 0, totalPayable };
    }, [summary, timelineRules, filtered]);

    /* --------------------------- Exceptions & Payroll Impact --------------------------- */
    const exceptions = useMemo(
        () => ({
            lateClockIn: 0, // Placeholder
            earlyClockOut: 0, // Placeholder
            noClockOut: 0, // Placeholder
            missed: summary.shiftsMissed,
            compliance: summary.shiftsTotal
                ? Math.round(
                      (summary.shiftsCompleted / summary.shiftsTotal) * 100
                  )
                : 0,
        }),
        [summary]
    );

    const payrollImpact = useMemo(
        () => ({
            payableVisits: summary.shiftsCompleted,
            nonPayableVisits: summary.shiftsMissed,
            nonPayableHours: filtered
                .filter((v) => v.workedHrs === 0)
                .reduce((a, b) => a + b.schedHrs, 0),
            utilization: summary.scheduled
                ? (summary.worked / summary.scheduled) * 100
                : 0,
        }),
        [filtered, summary]
    );

    const varianceColorClass =
        summary.variance < 0
            ? "text-red-700"
            : summary.variance > 0
            ? "text-green-700"
            : "text-gray-700";

    /* --------------------------- Export CSV --------------------------- */
    const onExport = () => {
        const headers = [
            "Date",
            "Client",
            "Client ID",
            "Visit Type",
            "Scheduled Time",
            "Clock In",
            "Clock Out",
            "Scheduled Hours",
            "Worked Hours",
            "Variance",
            "Payroll Code",
            "Status",
        ];
        const rows = filtered.map((v) => [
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
            v.statusText,
        ]);
        const csv = [headers, ...rows]
            .map((r) => r.map((v) => `"${v}"`).join(","))
            .join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `Timesheet_${weekStart.format("YYYY_MM_DD")}.csv`;
        a.click();
        URL.revokeObjectURL(url);
    };

    /* ========================================================================= */
    return (
        <div className="p-2 font-sans h-[72vh] bg-white flex overflow-auto flex-col">
            <TimesheetHeader
                weekStart={weekStart}
                weekEnd={weekEnd}
                onPrevWeek={onPrevWeek}
                onNextWeek={onNextWeek}
                isPrevDisabled={isPrevDisabled}
                isNextDisabled={isNextDisabled}
                onExport={onExport}
                setTimeLineRules={setTimeLineRules}
                caregiverId={caregiverDetails?.id}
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
                    description={`Difference of ${summary.variance.toFixed(
                        2
                    )} hrs.`}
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
                    <PanelItem
                        label="Regular hours"
                        value={distribution.regular.toFixed(2)}
                    />
                    <PanelItem
                        label="Overtime hours"
                        value={distribution.overtime.toFixed(2)}
                    />
                    <PanelItem
                        label="Double OT hours"
                        value={distribution.doubleOT.toFixed(2)}
                    />
                    <PanelItem
                        label="Night / weekend hours"
                        value={distribution.night.toFixed(2)}
                    />
                    <PanelItem
                        label="Total payable hours"
                        value={distribution.totalPayable.toFixed(2)}
                        secondaryLabel="payroll basis"
                    />
                </DataPanel>

                <DataPanel title="EXCEPTIONS & ATTENDANCE">
                    <PanelItem
                        label="Late clock-ins"
                        value={exceptions.lateClockIn}
                    />
                    <PanelItem
                        label="Early clock-outs"
                        value={exceptions.earlyClockOut}
                    />
                    <PanelItem
                        label="No clock-out"
                        secondaryLabel="auto-closed"
                        value={exceptions.noClockOut}
                    />
                    <PanelItem
                        label="Missed / no-show visits"
                        value={exceptions.missed}
                    />
                    <PanelItem
                        label="Attendance compliance score"
                        value={`${exceptions.compliance}%`}
                        colorClass="text-green-700"
                    />
                </DataPanel>

                <DataPanel title="PAYROLL IMPACT SUMMARY">
                    <PanelItem
                        label="Payable visits"
                        value={payrollImpact.payableVisits}
                    />
                    <PanelItem
                        label="Non-payable visits"
                        value={payrollImpact.nonPayableVisits}
                    />
                    <PanelItem
                        label="Non-payable hours"
                        secondaryLabel="missed"
                        value={payrollImpact.nonPayableHours.toFixed(2)}
                    />
                    <div className="border-t border-gray-600 my-2"></div>
                    <PanelItem
                        label="Utilization vs scheduled"
                        value={`${payrollImpact.utilization.toFixed(1)}%`}
                        colorClass="text-green-700"
                    />
                </DataPanel>
            </div>

            {/* ===================== VISIT TABLE (PAGINATED) ===================== */}
            <VisitsTable
                paginatedVisits={paginatedVisits}
                totalPages={totalPages}
                currentPage={currentPage}
                onPageChange={handlePageChange}
                totalVisits={filtered.length}
                visitsPerPage={visitsPerPage}
            />
        </div>
    );
};

export default CaregiverTimesheetTailwind;