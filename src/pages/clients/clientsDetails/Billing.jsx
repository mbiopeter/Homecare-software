import React, { useState,useMemo, useEffect, useRef } from "react";
import { RetroModal } from "../../../components/RetroModal";
import { Edit, Landmark, MoreVertical, Settings, Trash2 } from "lucide-react";

// ------------------- Main Component -------------------
export default function ClientBillingTabs() {
  const [activeTab, setActiveTab] = useState("Primary Payer Summary");

  const [primaryPayer, setPrimaryPayer] = useState({
    payer: "Medicare",
    plan: "Plan G",
    memberId: "MCR-4421-993A",
    responsible: "Mary Johnson",
    totalAuthorized: 240,
    used: 72.5,
    remaining: 167.5,
  });

  const [privatePay, setPrivatePay] = useState({
    rate: 34.0,
    frequency: "Bi-weekly",
    balance: 142.5,
    responsible: "Mary Johnson",
  });

  const [authorizations, setAuthorizations] = useState([
    {
      id: 1,
      payer: "Medicare · Plan G",
      authNumber: "AUTH-2025-1187",
      startDate: "2025-11-01",
      endDate: "2026-01-31",
      authorized: 240.0,
      used: 72.5,
      remaining: 167.5,
      rate: "",
      status: "Active",
      notes: "",
    },
    {
      id: 2,
      payer: "United HealthCare",
      authNumber: "AUTH-2025-2201",
      startDate: "2025-11-01",
      endDate: "2026-01-31",
      authorized: 60.0,
      used: 18.0,
      remaining: 42.0,
      rate: "",
      status: "Active",
      notes: "",
    },
  ]);

  const [payers, setPayers] = useState([
    {
      id: 1,
      name: "Medicare",
      plan: "Plan G",
      type: "Medicare",
      memberId: "MCR-4421-993A",
      isPrimary: true,
      notes: "Primary payer.",
    },
    {
      id: 2,
      name: "United HealthCare",
      plan: "Supplemental",
      type: "Private Insurance",
      memberId: "UHC-9987-441B",
      isPrimary: false,
      notes: "Secondary, covers co-pays.",
    },
  ]);

  const [statements, setStatements] = useState([
    {
      id: 1,
      period: "10/15/2025 – 10/31/2025",
      amount: 142.5,
      due: "2025-12-13",
      status: "Open",
      sent: "2025-11-29",
      notes: "",
    },
    {
      id: 2,
      period: "10/01/2025 – 10/14/2025",
      amount: 98.0,
      due: "2025-11-01",
      status: "Paid",
      sent: "2025-10-20",
      notes: "",
    },
  ]);

  const [activityData ] = useState([
    { id: 1, date: "2025-12-02", time: "09:18 AM", type: "visit", icon: "🩺", title: "Completed visit for Mary Johnson", detail: "Clock-out recorded: 09:18 AM · 3.0 hours billed.", meta: "Client: Mary Johnson · Shift: 06:15–09:15" },
    { id: 2, date: "2025-12-02", time: "08:45 AM", type: "note", icon: "📝", title: "Supervisor note added", detail: "“Arrived early and assisted with extra meal prep at client request.”", meta: "By: Jane Smith (RN)" },
    { id: 3, date: "2025-12-02", time: "07:55 AM", type: "schedule", icon: "📅", title: "Schedule updated for Thursday", detail: "Visit with James Martin extended by 1 hour (extra ADL support).", meta: "Effective: Thu, 10:00 AM – 3:00 PM" },
    { id: 4, date: "2025-12-01", time: "04:05 PM", type: "payroll", icon: "💵", title: "Timesheet approved for pay period 11/16–11/30", detail: "32.0 regular hours · 0.0 overtime · 2.5 travel hours.", meta: "Approved by Payroll: R. Turner" },
    { id: 5, date: "2025-12-01", time: "02:32 PM", type: "visit", icon: "🕒", title: "Late clock-in flagged", detail: "Visit with Robert Young – 14 minutes late.", meta: "Exception cleared by Scheduler · No further action." },
    { id: 6, date: "2025-12-01", time: "10:08 AM", type: "compliance", icon: "✅", title: "Infection Control training completed", detail: "Online module via LMS · Score: 96%.", meta: "Renewal due: 12/01/2026" },
    { id: 7, date: "2025-11-29", time: "03:11 PM", type: "profile", icon: "👤", title: "Preferred service radius updated", detail: "Max miles adjusted from 25 to 20.", meta: "Updated by: Scheduler Team" },
    { id: 8, date: "2025-11-29", time: "11:45 AM", type: "compliance", icon: "📄", title: "TB test recorded", detail: "Result: Negative · Next due: 11/29/2026.", meta: "Recorded by: HR/Compliance" },
    { id: 9, date: "2025-11-28", time: "05:20 PM", type: "visit", icon: "🩺", title: "Completed visit for James Martin", detail: "Clock-out: 05:20 PM · 4.0 hours billed.", meta: "Client: James Martin · Shift: 1:15–5:15" },
    { id: 10, date: "2025-11-26", time: "09:05 AM", type: "note", icon: "📝", title: "Internal note: Strong client feedback", detail: "“Hallison consistently arrives on time and communicates changes.”", meta: "By: Client Services" },
    { id: 11, date: "2025-11-24", time: "03:30 PM", type: "schedule", icon: "📅", title: "New recurring schedule created", detail: "Mon/Wed/Fri · 9:00 AM–12:00 PM for Mary Johnson.", meta: "Effective starting 11/25/2025" },
    { id: 12, date: "2025-11-23", time: "01:15 PM", type: "payroll", icon: "💵", title: "Mileage payout processed", detail: "12.4 miles @ $0.65/mile.", meta: "Included in pay period 11/01–11/15" },
  ]);

  function useDebounce(value, delay) {
    const [debouncedValue, setDebouncedValue] = useState(value);
    React.useEffect(() => {
      const handler = setTimeout(() => {
          setDebouncedValue(value);
      }, delay);
      return () => {
          clearTimeout(handler);
      };
    }, [value, delay]);
    return debouncedValue;
  }

    const [timeframe, setTimeframe] = useState('30');
    const [typeFilter, setTypeFilter] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [visibleLimit, setVisibleLimit] = useState(10);

    const debouncedSearchTerm = useDebounce(searchTerm, 200);

    const filteredActivity = useMemo(() => {
      let list = [...activityData];

      const days = parseInt(timeframe, 10);
      if (timeframe !== 'all' && !isNaN(days)) {
        const today = new Date();
        const cutoff = new Date(today);
        cutoff.setDate(today.getDate() - days);
        cutoff.setHours(0, 0, 0, 0);

        list = list.filter(item => {
            const itemDate = new Date(item.date + "T00:00:00");
            return itemDate >= cutoff;
        });
      }

      if (typeFilter) {
        list = list.filter(item => item.type === typeFilter);
      }

      const term = debouncedSearchTerm.trim().toLowerCase();
      if (term) {
          list = list.filter(item => {
              const blob = (item.title + item.detail + item.meta).toLowerCase();
              return blob.includes(term);
          });
      }

      list.sort((a, b) => {
        if (a.date !== b.date) {
          return b.date.localeCompare(a.date);
        }
        return b.time.localeCompare(a.time);
      });

      return list;
    }, [timeframe, typeFilter, debouncedSearchTerm]);

    const loadMore = () => {
      setVisibleLimit(prev => prev + 10);
    };

    const handleFilterChange = (setter) => (e) => {
      setter(e.target.value);
    };

    React.useEffect(() => {
      setVisibleLimit(10);
    }, [timeframe, typeFilter, debouncedSearchTerm]);

    const groupedActivity = useMemo(() => {
      const map = new Map();
      const slice = filteredActivity.slice(0, visibleLimit);

      slice.forEach(item => {
          if (!map.has(item.date)) map.set(item.date, []);
          map.get(item.date).push(item);
      });

      return Array.from(map.entries());
    }, [filteredActivity, visibleLimit]);

    const formatDateLabel = (iso) => {
      const d = new Date(iso + "T00:00:00");
      const today = new Date();
      const yesterday = new Date(today);
      yesterday.setDate(today.getDate() - 1);

      const isSameDay = (d1, d2) => d1.toDateString() === d2.toDateString();

      if (isSameDay(d, today)) return "Today";
      if (isSameDay(d, yesterday)) return "Yesterday";

      return d.toLocaleDateString("en-US", {
        weekday: "short",
        year: "numeric",
        month: "short",
        day: "numeric"
      });
    };


  // ---------- Modal Logic ----------
  const [modal, setModal] = useState({ type: null, data: null });
  const tempFormState = useRef(null);

  const openModal = (type, data = null) => {
    setModal({ type, data });
    tempFormState.current = data;
  };

  const closeModal = () => {
    setModal({ type: null, data: null });
    tempFormState.current = null;
  };

  const handleSave = () => {
    const newData = tempFormState.current;
    if (!newData) return closeModal();

    if (modal.type === "auth") {
      setAuthorizations((prev) =>
        modal.data?.id
          ? prev.map((a) => (a.id === newData.id ? newData : a))
          : [...prev, { ...newData, id: Date.now() }]
      );
    } else if (modal.type === "payer") {
      setPayers((prev) =>
        modal.data?.id
          ? prev.map((p) => (p.id === newData.id ? newData : p))
          : [...prev, { ...newData, id: Date.now() }]
      );
    } else if (modal.type === "statement") {
      setStatements((prev) =>
        modal.data?.id
          ? prev.map((s) => (s.id === newData.id ? newData : s))
          : [...prev, { ...newData, id: Date.now() }]
      );
    } else if (modal.type === "privatepay") {
      setPrivatePay(newData);
    }

    closeModal();
  };

  const handleSetPrimary = (idToSetPrimary) => {
    setPayers((prev) =>
      prev.map((p) => ({ ...p, isPrimary: p.id === idToSetPrimary }))
    );
  };

  useEffect(() => {
    const newPrimary = payers.find((p) => p.isPrimary);
    if (newPrimary) {
      setPrimaryPayer((prev) => ({
        ...prev,
        payer: newPrimary.name,
        plan: newPrimary.plan,
        memberId: newPrimary.memberId,
      }));
    }
  }, [payers]);

  const tabs = [
    "Primary Payer Summary",
    "Authorizations",
    "Payers",
    "Private Pay & Rates",
    "Statements",
    "Billing Activity",
  ];

  // ---------- Main Render ----------
  return (
    <div className="bg-gray-50 h-[80vh] flex flex-col">
      {/* Tabs */}
      <div className='w-full sticky top-0 z-3 flex overflow-x-auto whitespace-nowrap retro-tab-container flex-row'>
        {tabs.map((tab, index) => (
          <button 
              key={index}
              className={`px-3 py-1 font-medium  whitespace-nowrap text-xs ${tab === activeTab ? 'retro-tab-active' : 'retro-tab-inactive'}`}
              onClick={() => { setActiveTab(tab);}}>
              {tab}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="flex-1 overflow-auto p-2 space-y-2">

        {activeTab === "Primary Payer Summary" && (
          <div className="border relative">
            <div className="flex items-center back-color border-b px-2 py-1 justify-between">
              <h3 className="text-xs font-bold text-white uppercase tracking-wide">
                Primary Payer Summary
              </h3>
              <div className='group'>
                  <div className='p-1 absolute top-[1px] right-1 hover:bg-blue-900'>
                    <MoreVertical size={14} className='text-white'/>
                  </div>
                  <div className='absolute right-2 top-7 z-10 px-2 py-1 border border-gray-100 bg-white shadow flex flex-col gap-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150'>
                    <button  onClick={() => openModal("payer", payers.find((p) => p.isPrimary))} className='text-xs flex flex-row items-center gap-1'>
                        <Edit size={12}/>
                        Manage Payers
                    </button>
                  </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 p-2">
              <InfoField label="Payer" value={primaryPayer.payer} />
              <InfoField label="Plan" value={primaryPayer.plan} />
              <InfoField label="Member ID" value={primaryPayer.memberId} />
              <InfoField label="Responsible Party" value={primaryPayer.responsible} />
              <InfoField label="Total Authorized (Hrs)" value={primaryPayer.totalAuthorized.toFixed(1)}/>
              <InfoField label="Used (Hrs)" value={primaryPayer.used.toFixed(1)} />
              <InfoField label="Remaining (Hrs)" value={primaryPayer.remaining.toFixed(1)} sub="Est. 9.3 weeks at current usage"/>
            </div>
          </div>
        )}

        {activeTab === "Authorizations" && (
          <div className="border">
            <div className="flex items-center background-color border-b px-2 py-1 justify-between">
              <h3 className="text-[11px] font-bold text-black uppercase tracking-wide">
                Authorizations
              </h3>
              <PrimaryBtn onClick={() => openModal("auth")}>
                + Add Authorization
              </PrimaryBtn>
            </div>

            <div className="overflow-x-auto border min-h-[60vh] m-2">
              <table className="w-full text-left">
                <thead className="text-white p-2 font-semibold border-b back-color">
                  <tr className="p-2">
                    {[
                      "Payer",
                      "Auth #",
                      "Period",
                      "Authorized",
                      "Used",
                      "Remaining",
                      "Rate",
                      "Status",
                      "Action",
                    ].map((h) => (
                      <th key={h} className={`p-2 text-[12px] ${h === 'Action' && 'text-right'}`}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {authorizations.map((auth) => (
                    <tr key={auth.id} className="even:bg-gray-100 odd:bg-white">
                      <td className="p-2 text-[12px]">{auth.payer}</td>
                      <td className="p-2 text-[12px]">{auth.authNumber}</td>
                      <td className="p-2 text-[12px]">
                        {auth.startDate} – {auth.endDate}
                      </td>
                      <td className="p-2 text-[12px]">{auth.authorized}</td>
                      <td className="p-2 text-[12px]">{auth.used}</td>
                      <td className="p-2 text-[12px]">{auth.remaining}</td>
                      <td className="p-2 text-[12px]">{auth.rate || "—"}</td>
                      <td className="p-2 text-[12px]">
                        <Badge status={auth.status} />
                      </td>
                      <td className="px-2 relative py-1 text-right flex gap-1">
                        <div className='group'>
                            <div className='p-1 absolute top-[1px] right-1 hover:bg-gray-100'>
                                <MoreVertical size={14}/>
                            </div>
                            <div className='absolute right-2 top-7 z-10 px-2 py-1 border border-gray-100 bg-white shadow flex flex-col gap-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150'>
                                <button
                                    onClick={() => openModal("auth", auth)} className='text-xs flex flex-row items-center gap-2'>
                                    <Edit size={12}/>
                                    Edit
                                </button>
                                <button
                                    className='text-xs flex flex-row items-center gap-2'>
                                    <Trash2 size={12} className='text-red-700'/>
                                    Delete
                                </button>
                            </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "Payers" && (
          <div className="border">
            <div className="flex items-center background-color border-b px-2 py-1 justify-between">
              <h3 className="text-[11px] font-semibold text-black uppercase tracking-wide">
                payers
              </h3>
              <ActionBtn onClick={() => openModal("payer")}>+ Add Payer</ActionBtn>
            </div>
            
            {payers.map((payer) => (
              <div key={payer.id} className="border p-2 m-2 flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-sm">{payer.name}</span>
                    <span className="text-xs">· {payer.plan}</span>
                    {payer.isPrimary && (
                      <span className="text-[12px] bg-green-50 text-green-600 px-1.5 py-0.5 rounded border border-green-200 font-bold uppercase">
                        Primary
                      </span>
                    )}
                  </div>
                  <div className="text-xs">Member ID: {payer.memberId}</div>
                  <div className="text-xs mt-1">{payer.notes}</div>
                </div>
                <div className="flex gap-2 relative">
                  <div className='group'>
                      <div className='p-1 absolute top-[1px] right-1 hover:bg-gray-100'>
                          <MoreVertical size={14}/>
                      </div>
                      <div className='absolute right-2 top-7 z-10 px-2 py-1 border border-gray-100 bg-white shadow flex flex-col gap-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150'>
                          <button
                              onClick={() => openModal("payer", payer)} className='text-xs flex flex-row items-center gap-2'>
                              <Edit size={12}/>
                              Edit
                          </button>
                          {!payer.isPrimary && (<button
                              onClick={() => handleSetPrimary(payer.id)}
                              className='text-xs flex flex-row text-nowrap items-center gap-2'>
                              <Settings size={12} className='text-blue-700'/>
                              Set Primary
                          </button>)}
                          <button
                              className='text-xs flex flex-row items-center gap-2'>
                              <Trash2 size={12} className='text-red-700'/>
                              Delete
                          </button>
                      </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "Private Pay & Rates" && (
          <div className="border">
            <div className="flex items-center relative back-color border-b px-2 py-1 justify-between">
              <h3 className="text-xs font-bold text-white uppercase tracking-wide">
                Private Pay & Rates
              </h3>
              <div className='group'>
                  <div className='p-1 absolute top-[1px] right-1 hover:bg-blue-900'>
                    <MoreVertical size={14} className='text-white'/>
                  </div>
                  <div className='absolute right-2 top-7 z-10 px-2 py-1 border border-gray-100 bg-white shadow flex flex-col gap-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150'>
                    <button onClick={() => openModal("privatepay", privatePay)} className='text-xs flex flex-row items-center gap-1'>
                        <Edit size={12}/>
                        Edit Private Pay
                    </button>
                  </div>
              </div>
            </div>
            <div className="grid grid-cols-2 p-2 gap-4">
              <InfoField
                label="Private Pay Rate"
                value={`$${privatePay.rate.toFixed(2)} / hr`}
              />
              <InfoField label="Billing Frequency" value={privatePay.frequency} />
              <InfoField
                label="Outstanding Balance"
                value={`$${privatePay.balance.toFixed(2)}`}
              />
              <InfoField label="Responsible Party" value={privatePay.responsible} />
            </div>
          </div>
        )}

        {activeTab === "Statements" && (
          <div className="border">
            <div className="flex items-center background-color border-b px-2 py-1 justify-between">
              <h3 className="text-xs font-bold text-black uppercase tracking-wide">
                Statements
              </h3>
              <div className="flex items-center flex-row gap-2">
                <ActionBtn onClick={() => openModal("statement")}>+ New Statement</ActionBtn>
                <ActionBtn>Export CSV</ActionBtn>
              </div>
            </div>
            <div className="overflow-x-auto min-h-[60vh]">
              <table className="w-full text-left">
                <thead className="back-color text-white font-semibold border-b">
                  <tr>
                    {["Period", "Amount", "Due", "Status", "Sent", "Action"].map((h) => (
                      <th key={h}  className={`p-2 text-[12px] ${h === 'Action' && 'text-right'}`}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  {statements.map((stmt) => (
                    <tr key={stmt.id} className="even:bg-gray-100 odd:bg-whit">
                      <td className="p-2 text-[12px]">{stmt.period}</td>
                      <td className="p-2 text-[12px]">${stmt.amount}</td>
                      <td className="p-2 text-[12px]">{stmt.due}</td>
                      <td className="p-2 text-[12px]">
                        <Badge status={stmt.status} />
                      </td>
                      <td className="p-2 text-[12px]">{stmt.sent}</td>
                      <td className="p-2 text-right relative flex gap-1">
                        <div className='group'>
                            <div className='p-1 absolute top-[1px] right-1 hover:bg-gray-100'>
                                <MoreVertical size={14}/>
                            </div>
                            <div className='absolute right-2 top-7 z-10 px-2 py-1 border border-gray-100 bg-white shadow flex flex-col gap-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150'>
                                <button
                                    onClick={() => openModal("statement", stmt)}  className='text-xs flex flex-row items-center gap-2'>
                                    <Edit size={12}/>
                                    Edit
                                </button>
                                <button
                                    className='text-xs flex flex-row items-center gap-2'>
                                    <Landmark size={12} />
                                    Paid
                                </button>
                            </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "Billing Activity" && (
        <section id="tab-activity" className="tab-panel space-y-4">
          <div className="bg-white border  px-4 py-3 text-[11px]">

            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between mb-3">
                <div>
                    <h2 className="text-[11px] font-semibold text-legacy-header uppercase tracking-wide">
                        Recent Activity
                    </h2>
                    <p className="text-[10px] text-legacy-muted">
                        Stream of visits, schedules, payroll, compliance, and profile changes.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    {/* Timeframe Filter */}
                    <div>
                        <label className="block text-[10px] text-legacy-muted uppercase font-semibold mb-0.5">
                            Timeframe
                        </label>
                        <select
                            id="timeframeFilter"
                            value={timeframe}
                            onChange={handleFilterChange(setTimeframe)}
                            className="retro-input">
                            <option value="7">Last 7 days</option>
                            <option value="30">Last 30 days</option>
                            <option value="90">Last 90 days</option>
                            <option value="all">All</option>
                        </select>
                    </div>
                    {/* Type Filter */}
                    <div>
                        <label className="block text-[10px] text-legacy-muted uppercase font-semibold mb-0.5">
                            Type
                        </label>
                        <select
                            id="typeFilter"
                            value={typeFilter}
                            onChange={handleFilterChange(setTypeFilter)}
                            className="retro-input">
                            <option value="">All</option>
                            <option value="visit">Visits</option>
                            <option value="schedule">Schedule</option>
                            <option value="payroll">Payroll</option>
                            <option value="compliance">Compliance</option>
                            <option value="profile">Profile/Admin</option>
                            <option value="note">Notes</option>
                        </select>
                    </div>
                    {/* Search Input */}
                    <div>
                        <label className="block text-[10px] text-legacy-muted uppercase font-semibold mb-0.5">
                            Search
                        </label>
                        <input
                            id="activitySearch"
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Client, action, keyword..."
                            className="retro-input"/>
                    </div>
                </div>
            </div>

            {/* Scrollable list */}
            <div className="border  max-h-[420px] overflow-y-auto">
                <div id="activityList" className="divide-y divide-legacy-border">
                    {groupedActivity.length === 0 ? (
                        <div className="px-4 py-6 text-center text-[11px] text-legacy-muted">
                            No activity matches the current filters.
                        </div>
                    ) : (
                        groupedActivity.map(([date, items]) => (
                            <div key={date} className="">
                                {/* Date Group Header */}
                                <div className="sticky top-0 back-color text-white p-2 border-b flex items-center justify-between z-10">
                                    <div className="text-[10px] font-semibold uppercase tracking-wide text-legacy-muted">
                                        {formatDateLabel(date)}
                                    </div>
                                    <div className="text-[10px] text-legacy-muted">
                                        {items.length} entr{items.length === 1 ? "y" : "ies"}
                                    </div>
                                </div>

                                {/* Activity Items */}
                                {items.map(item => (
                                    <div key={item.id} className="flex gap-3 py-2 p-2 border-b last:border-b-0">
                                        <div className="pt-0.5">
                                            <div className="h-6 w-6 rounded border bg-white flex items-center justify-center text-[12px]">
                                                {item.icon}
                                            </div>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center justify-between gap-2">
                                                <div className="flex items-center gap-2 min-w-0">
                                                    <div className="font-semibold text-legacy-header truncate">
                                                        {item.title}
                                                    </div>
                                                    <span className="inline-flex items-center px-1.5 py-0.5 rounded-full border bg-white text-[10px] text-legacy-muted">
                                                        {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                                                    </span>
                                                </div>
                                                <div className="text-[10px] text-legacy-muted whitespace-nowrap">
                                                    {item.time}
                                                </div>
                                            </div>
                                            <div className="mt-0.5 text-legacy-text">
                                                {item.detail}
                                            </div>
                                            <div className="mt-0.5 text-[10px] text-legacy-muted">
                                                {item.meta}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Footer and Load More */}
            <div className="mt-2 flex items-center justify-between text-[10px] text-legacy-muted">
                <div>
                    Older items are retained in the audit log and may be archived per policy.
                </div>
                <button
                    id="loadMoreBtn"
                    onClick={loadMore}
                    disabled={visibleLimit >= filteredActivity.length}
                    className="text-[10px] retro-btn py-1 disabled:opacity-50">
                    {visibleLimit >= filteredActivity.length ? 'All Activity Loaded' : 'Load older activity'}
                </button>
            </div>
          </div>
        </section>
        )}
      </div>

      {/* ---------------- Modals ---------------- */}
      <RetroModal
        open={modal.type === "auth"}
        onClose={closeModal}
        title={modal.data ? "Edit Authorization" : "Add Authorization"}
        onSave={handleSave}
      >
        <AuthForm initialData={modal.data} onChange={(data) => (tempFormState.current = data)} />
      </RetroModal>

      <RetroModal
        open={modal.type === "payer"}
        onClose={closeModal}
        title={modal.data ? "Edit Payer" : "Add Payer"}
        onSave={handleSave}
      >
        <PayerForm initialData={modal.data} onChange={(data) => (tempFormState.current = data)} />
      </RetroModal>

      <RetroModal
        open={modal.type === "statement"}
        onClose={closeModal}
        title={modal.data ? "Edit Statement" : "New Statement"}
        onSave={handleSave}
      >
        <StatementForm initialData={modal.data} onChange={(data) => (tempFormState.current = data)} />
      </RetroModal>

      <RetroModal
        open={modal.type === "privatepay"}
        onClose={closeModal}
        title="Edit Private Pay"
        onSave={handleSave}
      >
        <PrivatePayForm initialData={modal.data} onChange={(data) => (tempFormState.current = data)} />
      </RetroModal>
    </div>
  );
}

// ------------------- Reusable Components -------------------
const InfoField = ({ label, value, sub }) => (
  <div>
    <div className="text-[12px] font-bold uppercase tracking-wider mb-1">{label}</div>
    <div className="text-[12px] text-black">{value}</div>
    {sub && <div className="text-[12px] text-black mt-1">{sub}</div>}
  </div>
);

const Badge = ({ status }) => {
  const styles = {
    Active: "bg-green-50 text-green-700 border-green-200",
    Paid: "bg-green-50 text-green-700 border-green-200",
    Open: "bg-orange-50 text-orange-700 border-orange-200",
  };
  return (
    <span
      className={`px-2 py-0.5 rounded-full text-[12px] font-bold border ${
        styles[status] || "bg-gray-100 border-gray-200 text-black"
      }`}
    >
      {status}
    </span>
  );
};

const ActionBtn = ({ children, onClick }) => (
  <button onClick={onClick} className="text-[12px] retro-btn">
    {children}
  </button>
);

const PrimaryBtn = ({ children, onClick }) => (
  <button onClick={onClick} className="retro-btn text-[12px]">
    {children}
  </button>
);

const ActionSmallBtn = ({ children, onClick, danger }) => (
  <button
    onClick={onClick}
    className={`retro-btn text-[12px] font-medium ${
      danger ? "bg-red-600 hover:bg-red-700" : "bg-blue-600 hover:bg-blue-700"
    } text-white`}
  >
    {children}
  </button>
);

// ------------------- Forms -------------------
const AuthForm = ({ initialData, onChange }) => {
  const [form, setForm] = useState(
    initialData || {
      payer: "Medicare · Plan G",
      authNumber: "",
      startDate: "",
      endDate: "",
      authorized: "",
      used: "",
      rate: "",
      status: "Active",
      notes: "",
    }
  );

  const updateField = (key, value) => {
    const updated = { ...form, [key]: value };
    setForm(updated);
    onChange(updated);
  };

  return (
    <div className="space-y-2 text-[12px]">
      <div>
        <label className="text-xs uppercase text-black">Payer</label>
        <input
          type="text"
          placeholder="Payer"
          value={form.payer}
          onChange={(e) => updateField("payer", e.target.value)}
          className="retro-input w-full"
        />
      </div>
      <div>
        <label className="text-xs uppercase text-black">auth number</label>
        <input
          type="text"
          placeholder="Auth #"
          value={form.authNumber}
          onChange={(e) => updateField("authNumber", e.target.value)}
          className="retro-input w-full"
        />
      </div>
      <div>
        <label className="text-xs uppercase text-black">Start date</label>
        <input
          type="date"
          value={form.startDate}
          onChange={(e) => updateField("startDate", e.target.value)}
          className="retro-input w-full"
        />
      </div>
      <div>
        <label className="text-xs uppercase text-black">End date</label>
        <input
          type="date"
          value={form.endDate}
          onChange={(e) => updateField("endDate", e.target.value)}
          className="retro-input w-full"
        />
      </div>
      <div>
        <label className="text-xs uppercase text-black">Authorized</label>
        <input
          type="number"
          placeholder="Authorized"
          value={form.authorized}
          onChange={(e) => updateField("authorized", e.target.value)}
          className="retro-input w-full"
        />
      </div>
      <div>
        <label className="text-xs uppercase text-black">Used</label>
        <input
          type="number"
          placeholder="Used"
          value={form.used}
          onChange={(e) => updateField("used", e.target.value)}
          className="retro-input w-full"
        />
      </div>
      <div>
        <label className="text-xs uppercase text-black">Rate</label>
        <input
          type="text"
          placeholder="Rate"
          value={form.rate}
          onChange={(e) => updateField("rate", e.target.value)}
          className="retro-input w-full"
        />
      </div>
      <div>
        <label className="text-xs uppercase text-black">Notes</label>
        <textarea
          placeholder="Notes"
          value={form.notes}
          onChange={(e) => updateField("notes", e.target.value)}
          className="retro-input w-full"
        />
      </div>
    </div>
  );
};

const PayerForm = ({ initialData, onChange }) => {
  const [form, setForm] = useState(
    initialData || { name: "", plan: "", type: "", memberId: "", isPrimary: false, notes: "" }
  );

  const updateField = (key, value) => {
    const updated = { ...form, [key]: value };
    setForm(updated);
    onChange(updated);
  };

  return (
    <div className="space-y-2 text-[12px]">
      <div>
        <label className="text-xs uppercase text-black">Name</label>
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => updateField("name", e.target.value)}
          className="retro-input w-full"
        />
      </div>
      <div>
        <label className="text-xs uppercase text-black">Plan</label>
        <input
          type="text"
          placeholder="Plan"
          value={form.plan}
          onChange={(e) => updateField("plan", e.target.value)}
          className="retro-input w-full"
        />
      </div>
      <div>
        <label className="text-xs uppercase text-black">Type</label>
        <input
          type="text"
          placeholder="Type"
          value={form.type}
          onChange={(e) => updateField("type", e.target.value)}
          className="retro-input w-full"
        />
      </div>
      <div>
        <label className="text-xs uppercase text-black">Member ID</label>
        <input
          type="text"
          placeholder="Member ID"
          value={form.memberId}
          onChange={(e) => updateField("memberId", e.target.value)}
          className="retro-input w-full"
        />
      </div>
      <div>
        <label className="text-xs uppercase text-black">Notes</label>
        <textarea
          placeholder="Notes"
          value={form.notes}
          onChange={(e) => updateField("notes", e.target.value)}
          className="retro-input w-full"
        />
      </div>
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={form.isPrimary}
          onChange={(e) => updateField("isPrimary", e.target.checked)}
        />
        Primary
      </label>
    </div>
  );
};

const StatementForm = ({ initialData, onChange }) => {
  const [form, setForm] = useState(
    initialData || { period: "", amount: "", due: "", status: "Open", sent: "", notes: "" }
  );

  const updateField = (key, value) => {
    const updated = { ...form, [key]: value };
    setForm(updated);
    onChange(updated);
  };

  return (
    <div className="space-y-2 text-[12px]">
      <div>
        <label className="text-xs uppercase text-black">Period</label>
        <input
          type="text"
          placeholder="Period"
          value={form.period}
          onChange={(e) => updateField("period", e.target.value)}
          className="retro-input w-full"/>
      </div>
      <div>
        <label className="text-xs uppercase text-black">Amount</label>
        <input
          type="number"
          placeholder="Amount"
          value={form.amount}
          onChange={(e) => updateField("amount", e.target.value)}
          className="retro-input w-full"/>
      </div>
      <div>
        <label className="text-xs uppercase text-black">Due</label>
        <input
          type="date"
          placeholder="Due"
          value={form.due}
          onChange={(e) => updateField("due", e.target.value)}
          className="retro-input w-full"/>
      </div>
      <div>
        <label className="text-xs uppercase text-black">Sent</label>
        <input
          type="date"
          placeholder="Sent"
          value={form.sent}
          onChange={(e) => updateField("sent", e.target.value)}
          className="retro-input w-full"/>
      </div>
      <div>
        <label className="text-xs uppercase text-black">Status</label>
        <select
          value={form.status}
          onChange={(e) => updateField("status", e.target.value)}
          className="retro-input w-full">
          <option>Open</option>
          <option>Paid</option>
        </select>
      </div>
      <div>
        <label className="text-xs uppercase text-black">Notes</label>
        <textarea
          placeholder="Notes"
          value={form.notes}
          onChange={(e) => updateField("notes", e.target.value)}
          className="retro-input w-full"
        />
      </div>
    </div>
  );
};

const PrivatePayForm = ({ initialData, onChange }) => {
  const [form, setForm] = useState(
    initialData || { rate: 0, frequency: "Bi-weekly", balance: 0, responsible: "" }
  );

  const updateField = (key, value) => {
    const updated = { ...form, [key]: value };
    setForm(updated);
    onChange(updated);
  };

  return (
    <div className="space-y-2 text-[12px]">
      <div>
        <label className="text-xs uppercase text-black">Rate</label>
        <input
          type="number"
          placeholder="Rate"
          value={form.rate}
          onChange={(e) => updateField("rate", parseFloat(e.target.value))}
          className="retro-input w-full"
        />
      </div>
      <div>
        <label className="text-xs uppercase text-black">Frequency</label>
        <input
          type="text"
          placeholder="Frequency"
          value={form.frequency}
          onChange={(e) => updateField("frequency", e.target.value)}
          className="retro-input w-full"
        />
      </div>
      <div>
        <label className="text-xs uppercase text-black">Outstanding Balance</label>
        <input
          type="number"
          placeholder="Outstanding Balance"
          value={form.balance}
          onChange={(e) => updateField("balance", parseFloat(e.target.value))}
          className="retro-input w-full"
        />
      </div>
      <div>
        <label className="text-xs uppercase text-black">Responsible Party</label>
        <input
          type="text"
          placeholder="Responsible Party"
          value={form.responsible}
          onChange={(e) => updateField("responsible", e.target.value)}
          className="retro-input w-full"
        />
      </div>
    </div>
  );
};
