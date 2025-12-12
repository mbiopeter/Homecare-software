import React, { useContext, useEffect, useRef, useState } from 'react';
import { format, addDays, startOfWeek,endOfWeek,differenceInCalendarWeeks, addWeeks, parseISO, isWithinInterval, startOfDay, endOfDay } from 'date-fns';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import WifiTetheringIcon from '@mui/icons-material/WifiTethering';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import ContentPasteIcon from '@mui/icons-material/ContentPaste';
import SendIcon from '@mui/icons-material/Send';
import PrintIcon from '@mui/icons-material/Print';
import BackupIcon from '@mui/icons-material/Backup';
import SettingsIcon from '@mui/icons-material/Settings';
import { AssignCaregiverModal, OpenVisits, StandaloneDetailsModal, StandaloneModification, StandaloneVisitModal, VisitDetailsModal, VisitsModification } from './CalenderPop';
import { DateCell, Filters, SearchInputFilter } from './SchedulingComponents';
import Settings from './Settings';
import { ToastContainer } from 'react-toastify';
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';
import { getGlobalCaregivers, getGlobalClients, getGlobalShifts, VisitsContext } from '../../api/FetchContextApi';
import * as XLSX from 'xlsx';
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';

import {
    UserX,
    BadgeCheck,
    CheckCircle2,
    CalendarCheck2,
    CircleDashed,
    AlertTriangle, 
    Clock,
    AlarmClockOff,
    RefreshCcw 
} from "lucide-react";
import Loader from '../../components/Loader';
import { VisitTypeModal } from './visitType';
import { BulkScheduleModal } from '../clients/clientsDetails/ClientSchedule';


const defaultColors = {
  tableBg: '#FFFFFF',
  tableHeader: '#e8f0fe',
  tableBorder: '#000000FF',
  textColor: '#2e3a59',
  unassigned: '#d93025',
  verified: '#8bc34a',
  completed: '#2e7d32',
  scheduled: '#4285f4',
  standalone: '#1565c0',
  inProgress: '#f4b400',
  missed: '#a142f4',
  requested: '#9C1368FF',
  cancelled: '#691212FF',
};

const generateWeekDates = (weekOffset, startOnMonday) => {
  const today = new Date();
  const weekStart = startOfWeek(addWeeks(today, weekOffset), {
    weekStartsOn: startOnMonday ? 1 : 0,
  });
  return Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
};

const allFilters = [
  { title: 'Status', desc: 'All' },
  { title: 'Clients Admin', desc: 'All' },
  { title: 'Clients Region', desc: 'All' },
  { title: 'Clients Clases', desc: 'All' },
  { title: 'Care Note status', desc: 'All' },
  { title: 'Caregiver Admin', desc: 'All' },
  { title: 'Caregiver Region', desc: 'All' },
  { title: 'Caregiver Clases', desc: 'All' },
  { title: 'Millage', desc: 'All' },
];
//On-shift
//icon
const SchedulingCalender = ({ type, data, name }) => {
  const { loading, setInitialVisits,initialVisits,connectWebSocket, manualRefresh } = useContext(VisitsContext);


  const baseButtons = [
      { icon: <CalendarMonthOutlinedIcon fontSize='small' className='p-[2px]' />, name: 'Schedule visits' },
      { icon: <AddIcon fontSize='small' className='p-[2px]' />, name: 'Add a visit' },
      { icon: <SearchIcon fontSize='small' className='p-[2px]' />, name: 'Search' },
      { icon: <PrintIcon fontSize='small' className='p-[2px]' />, name: 'Print' },
      { icon: <BackupIcon fontSize='small' className='p-[2px]' />, name: 'Export' }
  ];

  const allButtons = [
      ...baseButtons,
      { icon: <ContentPasteIcon fontSize='small' className='p-[2px]' />, name: 'Clients with visits' },
      { icon: <SendIcon fontSize='small' className='p-[2px]' />, name: 'Open visits' },

  ];

  // ------------------------------------------------------
  // FINAL BUTTON SET (same conditional style as keyMap)
  // ------------------------------------------------------
  const btnData = type === "clients" || type === "caregivers" ? baseButtons : allButtons;


  useEffect(() => {
    const cleanup = connectWebSocket();
    return () => {
      if (cleanup) cleanup();
    };
  }, []);

  const allCaregivers = getGlobalCaregivers();
  const allClients = getGlobalClients();
  const shiftTemplates = getGlobalShifts();

  const [reload, setReload] = useState(false);
  const [defaultSettings, setDefaultSettings] = useState(() => {
    const saved = localStorage.getItem('calendar_settings');
    return saved ? JSON.parse(saved) : {
      startOnMonday: true,
      use24Hour: false,
      autoRefreshInterval: '',
      enableDrag: false,
      showButtons: true,
      showLegends: true,
      enableWeekNav: true,
    };
  });

  useEffect(() => {
    const saved = localStorage.getItem('calendar_settings');
    if (saved) {
      setDefaultSettings(JSON.parse(saved));
    }
  }, [reload]);

  const calenderData = type ? data : initialVisits;
  const [colors, setColors] = useState(defaultColors);
  const [weekOffset, setWeekOffset] = useState(0);
  const weekDates = generateWeekDates(weekOffset, defaultSettings.startOnMonday);
  const [visits, setVisits] = useState(calenderData);
  const [isSearching, setIsSearching] = useState(false);


  useEffect(() => {
    if (!loading) {
      setVisits(data || initialVisits);
    }
  }, [loading, initialVisits, data]);

  const caregivers = [...new Map((visits || []).filter(v => v.caregiver && v.caregiver !== 'UNASSIGNED').map(v => [v.caregiverId, { name: v.caregiver, id: v.caregiverId }])).values()];
  const clients = [...new Map((visits || []).filter(v => v.client).map(v => [v.clientId, { name: v.client, id: v.clientId }])).values()];

  const [calenderType, setCalenderType] = useState(localStorage.getItem('calenderType') || 'Caregivers');

  useEffect(() => {
    localStorage.setItem('calenderType', calenderType);
  }, [calenderType]);

  const displayDataType = calenderType === 'Caregivers' ? caregivers : clients;
  const [filterData, setFilterData] = useState(allFilters);

  const handleDropVisit = (visitCode, newCaregiver, newDate) => {
    setVisits((prev) =>
      prev.map((v) =>
        v.visitCode === visitCode
          ? { ...v, caregiver: newCaregiver, date: newDate }
          : v
      )
    );
  };

  const [activeBtn, setActiveBtn] = useState('');
  const [showOpenVisits, setShowOpenVisits] = useState(false);
  const [bulkScheduleModalOpen, setBulkScheduleModalOpen] = useState(false);
  const [showVisitsModification, setShowVisitsModification] = useState(false);
  const [showStandaloneVisitsModification, setShowStandaloneVisitsModification] = useState(false);
  const [activeVisit, setActiveVisit] = useState();
  const [standAloneDetails,setStandAloneDetails] = useState(false);

  const renderPopups = () => (
    <>
      <OpenVisits 
        type={type}
        showOpenVisits={showOpenVisits} 
        setShowOpenVisits={setShowOpenVisits} />
      <BulkScheduleModal 
        type={type}
        isOpen={bulkScheduleModalOpen} 
        onClose={() => setBulkScheduleModalOpen(false)} 
        title="New Schedule"/>
      <StandaloneVisitModal   showStandAlone={showStandAlone} setShowStandAlone={setShowStandAlone} type={type} />
      <VisitsModification
        showVisitsModification={showVisitsModification}
        setShowVisitsModification={setShowVisitsModification}
        data={activeVisit}
        type={type}
        allCaregivers={allCaregivers}
        allClients={allClients}
        setInitialVisits={setInitialVisits}
        shiftTemplates={shiftTemplates}
      />
      <StandaloneModification
        data={activeVisit} 
        open={showStandaloneVisitsModification} 
        onClose={() => setShowStandaloneVisitsModification(false)}
      />
      <VisitDetailsModal
        data={activeVisit}
        verifyModalType={verifyModalType}
        showVisitDetails={showVerifyModal}
        setShowVisitDetails={setShowVerifiedModal}
        colors={colors}
        defaultColors={defaultColors}
      />
      <StandaloneDetailsModal
        data={activeVisit}
        standAloneDetails={standAloneDetails}
        setStandAloneDetails={setStandAloneDetails}
      />
      <AssignCaregiverModal
        data={activeVisit}
        setShowAssignCaregiver={setShowAssignedModal}
        showAssignCaregiver={showAssignModal}
      />
    </>
  );

  const [searchFilter, setSearchFilter] = useState(false);


  const handlePrint = () => {
    const doc = new jsPDF();
    const tableColumn = [
      "Visit Code",
      "Date",
      "Time Range",
      "Caregiver",
      "Client",
      "Status",
      "Duration (h)",
    ];

    const tableRows = visits.map(v => [
      v.visitCode || "",
      v.date || "",
      v.time || "",
      v.caregiver || "",
      v.client || "",
      v.status || "",
      v.visitDuration || "",
    ]);

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 20,
      styles: { fontSize: 8 },
    });

    doc.save("Visits_Calendar.pdf");
  };

  const handleExport = () => {
    const exportData = visits.map(v => ({
      'Visit Code': v.visitCode,
      'Date': v.date,
      'Time Range':v.time,
      'Caregiver': v.caregiver,
      'Client': v.client,
      'Status': v.status,
      'Duration (h)': v.visitDuration,
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Visits');
    XLSX.writeFile(workbook, 'Visits_Calendar.xlsx');
  };

  const [visitType, setVisitType] = useState(false);
  const [showStandAlone, setShowStandAlone] =  useState(false);
  const handleBtnClick = (name) => {
    setActiveBtn(name);
    if (name === 'Add a visit') {
      if(type === 'caregivers'){
        setShowOpenVisits(true);      
      }else{
        setVisitType(true);
      }
    } else if (name === 'Search') {
      setSearchFilter(true);
    } else if (name === 'Schedule visits'){
      setBulkScheduleModalOpen(true)
    }
    else if (name === 'Open visits') {
      const unassignedVisits = initialVisits?.filter(v => v?.status?.toLowerCase() === 'unassigned');
      setVisits(unassignedVisits);
      setIsSearching(true);
    } else if (name === 'Clients with visits') {
      const assignedVisits = initialVisits?.filter(v => v?.status?.toLowerCase() !== 'unassigned');
      setVisits(assignedVisits);
      setIsSearching(true);
    } else if (name === 'Print') {
      handlePrint();
    } else if (name === 'Export') {
      handleExport();
    }
  };

  const handleModifyCell = (visit) => {
    setActiveVisit(visit);
    if(visit.status === 'Standalone'){
      setShowStandaloneVisitsModification(true)
    }else{
      setShowVisitsModification(true);
    }
  };

  const [showVerifyModal, setShowVerifiedModal] = useState(false);
  const [verifyModalType,setVerifyModalType] = useState();
  const handleVerify = async (visit, type) => {
    if(visit.status === 'Standalone'){
      setStandAloneDetails(true);
      setActiveVisit(visit);
      setVerifyModalType(type);
    }else{
      setShowVerifiedModal(true);
      setActiveVisit(visit);
      setVerifyModalType(type);      
    }

  }

  const [showAssignModal, setShowAssignedModal] = useState(false);
  const handleAssign = async (visit) => {
    setShowAssignedModal(true);
    setActiveVisit(visit);
  }


  const visitDates = `${format(weekDates[0], 'MMM dd')} - ${format(weekDates[6], 'MMM dd')}`;
  const [systemFilters, setSystemFilters] = useState(false);
  const [activeFilters, setActiveFilters] = useState([
    { title: 'Visit Date', desc: visitDates },
    { title: 'Clients', desc: 'All' },
    { title: 'Caregiver', desc: 'All' },
  ]);

  const handleAddFilter = (value) => {
    if (activeFilters.some(filter => filter.title === value)) return;
    const selected = filterData.find(item => item.title === value);
    if (!selected) return;
    setActiveFilters([...activeFilters, selected]);
    setFilterData(filterData.filter(item => item.title !== value));
    setSystemFilters(false);
  };

  const handleClearFilter = () => {
    const alwaysActive = ['Visit Date', 'Clients', 'Caregiver'];
    setActiveFilters(prev => prev.filter(f => alwaysActive.includes(f.title)));
    setVisits(calenderData);
    setFilterData(allFilters);
    setIsSearching(false);
    setSearchFilter(false);
  };

  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    const themes = JSON.parse(localStorage.getItem('customTheme'));
    if (!themes) {
      localStorage.setItem('customTheme', JSON.stringify(defaultColors));
    } else {
      setColors(themes);
    }
  }, [reload]);

  const wrapperRef = useRef(null);
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        if (searchFilter) {
          setSearchFilter(false);
        }
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [searchFilter]);

  const legends = [
      ...(type !== "caregivers" ? [
          { name: "Unassigned", key: "unassigned" },
          { name: "On-Shift", key: "standalone" },
      ] : []),
      { name: "Verified", key: "verified" },
      { name: "Completed", key: "completed" },
      { name: "Scheduled", key: "scheduled" },
      { name: "Inprogress", key: "inProgress" },
      { name: "Missed", key: "missed" },
      { name: "Requested", key: "requested" }
  ];
  const [StatusLegends, setlegendStatus] = useState(legends);
  const [removedLegends, setRemovedLegends] = useState([]);
  const [includeRemoved, setIncludeRemoved] = useState(false);
  const [hideAllChecked, setHideAllChecked] = useState(false);

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());


  const jumpToWeek = (date) => {
    const targetWeekStart = startOfWeek(date, {
      weekStartsOn: defaultSettings.startOnMonday ? 1 : 0
    });

    const todayWeekStart = startOfWeek(new Date(), {
      weekStartsOn: defaultSettings.startOnMonday ? 1 : 0
    });

    const offset = differenceInCalendarWeeks(targetWeekStart, todayWeekStart);

    setWeekOffset(offset);
  };

  const weekRange = selectedDate
    ? {
        start: startOfWeek(selectedDate, {
          weekStartsOn: defaultSettings.startOnMonday ? 1 : 0
        }),
        end: endOfWeek(selectedDate, {
          weekStartsOn: defaultSettings.startOnMonday ? 1 : 0
        })
      }
    : null;

  const formattedRange =
    weekRange
      ? `${format(weekRange.start, "d MMM yyyy")} – ${format(
          weekRange.end,
          "d MMM yyyy"
        )}`
      : "";

  const wrapperCalenderRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperCalenderRef.current && !wrapperCalenderRef.current.contains(event.target)) {
        setShowDatePicker(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleHideOneLegend = (key) => {
    const toRemove = StatusLegends.find((l) => l.key === key);
    if (toRemove) {
      setlegendStatus((prev) => prev.filter((l) => l.key !== key));
      setRemovedLegends((prev) => [...prev, toRemove]);
    }
  };

  const handleHideAllLegend = () => {
    setRemovedLegends(StatusLegends);
    setlegendStatus([]);
    setHideAllChecked(true);
  };

  const handleShowAllLegend = () => {
    setlegendStatus(legends);
    setRemovedLegends([]);
    setHideAllChecked(false);
    setIncludeRemoved(false);
  };

  const shifts = shiftTemplates?.map(({ code, color }) => ({
    name: code,
    color: color,
  }));

  const calculateCountsForWeek = (visits, weekDates) => {
    const counts = { totalVisits: 0, uniqueCaregivers: new Set(), uniqueClients: new Set() };
    const weekStart = startOfDay(weekDates[0]);
    const weekEnd = endOfDay(weekDates[weekDates.length - 1]);

    visits?.forEach(visit => {
      const visitDate = parseISO(visit.date);
      if (isWithinInterval(visitDate, { start: weekStart, end: weekEnd })) {
        counts.totalVisits++;
        if (visit.caregiverId) {
          counts.uniqueCaregivers.add(visit.caregiverId);
        }
        if (visit.clientId) {
          counts.uniqueClients.add(visit.clientId);
        }
      }
    });

    return {
      visits: counts.totalVisits,
      caregivers: counts.uniqueCaregivers.size,
      clients: counts.uniqueClients.size,
    };
  };

  const calculateDailyCounts = (visits, day) => {
    const dayStart = startOfDay(day);
    const dayEnd = endOfDay(day);

    let billable = 0;
    let payable = 0;
    let scheduled = 0;

    //Get only visits that fall on this day
    const dailyVisits = visits?.filter(visit =>
      isWithinInterval(parseISO(visit.date), { start: dayStart, end: dayEnd })
    );

    dailyVisits?.forEach(visit => {
      const duration = visit?.visitDuration
        ? parseFloat(visit.visitDuration.replace('h', ''))
        : 0;
      if (visit?.isBilled) billable += duration;
      if (visit?.isPaid) payable += duration;
      if (visit?.status === 'Scheduled') scheduled += duration;
    });

    // Count unique caregivers and clients
    const uniqueDailyCaregivers = new Set(
      dailyVisits
        ?.filter(v => v.caregiver !== 'UNASSIGNED')
        .map(v => v.caregiverId)
    ).size;

    const uniqueDailyClients = new Set(
      dailyVisits?.map(v => v.clientId)
    ).size;

    return {
      visits: dailyVisits?.length, 
      caregivers: uniqueDailyCaregivers,
      clients: uniqueDailyClients,
      billable: billable.toFixed(1), 
      payable: payable.toFixed(1), 
      scheduled: scheduled.toFixed(1), 
    };
  };

  const weeklySummary = calculateCountsForWeek(visits, weekDates);
  const dailySummaries = weekDates.map(day => calculateDailyCounts(visits, day));

  const tableWrapperRef = useRef(null);

  const handleSearchFilter = (searchTerm) => {
    setIsSearching(true);
    const lowerCaseSearchTerm = searchTerm.toLowerCase();

    if (!searchTerm.trim()) {
      // Reset if search is cleared
      setVisits(initialVisits);
      return;
    }

    const filteredVisits = initialVisits.filter(visit => {
      if (calenderType === 'Caregivers') {
        return visit.caregiver && visit.caregiver.toLowerCase().includes(lowerCaseSearchTerm);
      } else if (calenderType === 'Clients') {
        return visit.client && visit.client.toLowerCase().includes(lowerCaseSearchTerm);
      } else {
        // Default: search in multiple fields (client + caregiver + status)
        return (
          (visit.client && visit.client.toLowerCase().includes(lowerCaseSearchTerm)) ||
          (visit.caregiver && visit.caregiver.toLowerCase().includes(lowerCaseSearchTerm)) ||
          (visit.status && visit.status.toLowerCase().includes(lowerCaseSearchTerm))
        );
      }
    });

    setVisits(filteredVisits);
  };

  const renderLegendsIcons = (name) => {
    switch (name) {
      case 'Unassigned':
          return <AlertTriangle size={18} className="text-white" />;
      case 'Verified':
          return <BadgeCheck size={18} className="text-white" />;
      case 'Completed':
          return <CheckCircle2 size={18} className="text-white" />;
      case 'Scheduled':
          return <CalendarCheck2 size={18} className="text-white" />;
      case 'On-shift':
          return <CircleDashed size={18} className="text-white" />;
      case 'Inprogress':
          return <Clock  size={18} className="text-white" />;
      case 'Missed':
          return <AlarmClockOff size={18} className="text-white" />;
      default:
          return <UserX size={18} className="text-white" />; 
    }
  };

  return (
    loading ?
      <div className='h-[90vh] w-full flex justify-center items-center'>
        <Loader type="blue"/>
      </div>:
      <DndProvider backend={HTML5Backend}>
        {visitType && (
            <VisitTypeModal
                onClose={() => setVisitType(false)}
                onSelectRegular={() => {
                  setShowOpenVisits(true);
                  setVisitType(false);
                }}
                onSelectStandalone={() => {
                  setShowStandAlone(true);
                  setVisitType(false);
                }}
            />
        )}
        <ToastContainer />
        <div className='h-full ml-[2px] flex flex-col w-full overflow-hidden p-2'>
          
          <div className='flex w-full flex-col md:flex-row  pt-4 items-start'>
            <div className='mb-3 flex w-full md:w-[60%] flex-col gap-6 justify-between '>
              {/**left hand side */}
              <div className='mb-2 flex  flex-row items-center gap-2 md:mb-0'>
                <span className='text-[14px] font-bold text-gray-700'>Real Time View</span>
                <div className='flex cursor-pointer flex-row items-center gap-2 rounded-full bg-[#ff510c4d] px-2 py-[1px] text-red-600'>
                  <WifiTetheringIcon className='text-[8px] p-[2px] animate-pulse text-red-600 [animation-duration:2s]' />
                  <span className='text-[10px] font-bold text-red-600'>
                    LIVE
                  </span>
                </div>
              </div>

              {/** Filters and btns */}
              <div className={`flex flex-col-reverse gap-3`}>
                <div className='flex w-full flex-wrap gap-3'>
                  {activeFilters.map((item, index) => (
                    <Filters
                      key={index}
                      title={item.title}
                      active={activeFilters[item.title]}
                      desc={item.desc}
                      visitDates={visitDates}
                      visits={visits}
                      setVisits={setVisits}
                      type={type}
                      initialVisits={calenderData}/>
                  ))}
                  <div className='flex flex-row items-center gap-2'>
                    {!systemFilters ? (
                      <div className='flex cursor-pointer items-center justify-center rounded-full border  bg-gray-50 p-2 text-gray-500'>
                        <AddIcon onClick={() => setSystemFilters(true)} />
                      </div>
                    ) : (
                      <select
                        onChange={(e) => handleAddFilter(e.target.value)}
                        className='h-full w-40 z-5 rounded-[2px] border  px-3 py-2 text-[14px] text-gray-700 outline-none'
                        defaultValue=''>
                        <option value='' disabled>
                          Select filter
                        </option>
                        {filterData.map((item, index) => (
                          <option key={index} value={item.title}>
                            {item.title}
                          </option>
                        ))}
                      </select>
                    )}
                    <span onClick={handleClearFilter} className='cursor-pointer text-[10px] font-bold dark-blue-text'>
                      CLEAR FILTERS
                    </span>
                  </div>
                </div>

                {defaultSettings.showButtons && (
                  <div className='flex flex-row-reverse w-full flex-wrap items-center justify-end gap-2' ref={wrapperRef}>
                    {btnData.map((btn, index) => (
                      btn.name !== 'Search' && !searchFilter ? (
                        <button
                          key={index}
                          onClick={() => handleBtnClick(btn.name)}
                          className={`${activeBtn === btn.name ? 'schedule-btn-active' : ' schedule-btn'} flex cursor-pointer flex-row items-center gap-1 px-2 py-[2px] text-[10px] font-bold`}>
                          {btn.icon && btn.icon}
                          {btn.name}
                        </button>
                      ) : btn.name === 'Search' && searchFilter ? (
                        <SearchInputFilter
                          setVisits={setVisits}   
                          initialVisits={initialVisits} 
                          calenderType={calenderType}
                          handleSearchFilter={handleSearchFilter} 
                          isSearching={isSearching}
                        />
                      ) : (
                        <button
                          key={index}
                          onClick={() => handleBtnClick(btn.name)}
                          className={`flex flex-row items-center gap-1 schedule-btn px-2 py-[2px] text-[10px] font-bold`}>
                          {btn.icon && btn.icon}
                          {btn.name}
                        </button>
                      )
                    ))}
                    
                  </div>
                )}
                
              </div>

            </div>

            <div className='mb-3 flex w-full md:w-[40%] flex-col gap-2 items-end '>
              {/**Key labels */}
              {defaultSettings.showLegends && (
                <div className='mt-4 flex w-full flex-col justify-end gap-1 lg:mt-0 lg:w-auto'>
                  <div className='flex flex-row flex-wrap gap-4'>
                    <span className='text-[12px] font-bold text-gray-700'>Legend</span>
                    <div className='flex flex-row items-center gap-1'>
                      <input
                        type='checkbox'
                        checked={hideAllChecked}
                        onChange={(e) => {
                          if (e.target.checked) {
                            handleHideAllLegend();
                          } else {
                            handleShowAllLegend();
                          }
                        }}
                        className='h-2.5 w-2.5'
                      />
                      <label className='text-[10px] font-bold uppercase dark-blue-text'>HIDE ALL</label>
                    </div>

                    {/* INCLUDE REMOVED */}
                    <div className='flex flex-row items-center gap-1'>
                      <input
                        type='checkbox'
                        checked={includeRemoved}
                        onChange={(e) => {
                          setIncludeRemoved(e.target.checked);
                          if (e.target.checked) {
                            const merged = [...StatusLegends, ...removedLegends].filter(
                              (v, i, self) => i === self.findIndex((x) => x.key === v.key)
                            );
                            setlegendStatus(merged);
                          } else {
                            const filtered = StatusLegends.filter((l) => !removedLegends.some((r) => r.key === l.key));
                            setlegendStatus(filtered);
                          }
                        }}
                        className='h-2.5 w-2.5'
                      />
                      <label className='text-[10px] font-bold uppercase dark-blue-text'>INCLUDE REMOVED</label>
                    </div>
                  </div>
                  <div className={`grid grid-cols-2 gap-3 ${type === 'caregivers' ? 'md:grid-cols-3' :'md:grid-cols-4'}`}>
                    {StatusLegends.map((btn, index) => {
                      const bg = colors?.[btn.key] || defaultColors[btn.key];
                      return (
                        <button
                          key={index}
                          onClick={() => setActiveBtn(btn.name)}
                          style={{ backgroundColor: bg }}
                          className={`group relative flex flex-row items-center gap-1 px-2 py-[2px]  retro-btn-schedule font-bold text-white`}>
                            {renderLegendsIcons(btn.name)}
                            <span className='text-[12px]'>{btn.name}</span>
                          <div
                            onClick={() => handleHideOneLegend(btn.key)}
                            className='absolute -right-1.5 -top-1.5 hidden h-4 w-4 cursor-pointer items-center justify-center rounded-full border-gray-300 bg-gray-200 group-hover:flex'>
                            <CloseOutlinedIcon className='text-red-500' style={{ fontSize: 10 }} />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className='flex flex-row gap-2 items-center'>
                {/**Calender week navigations */}
                <div className='flex flex-row items-center mt-2 gap-2 '>
                  <div
                    className={`${defaultSettings.enableWeekNav ? 'cursor-pointer' : 'cursor-not-allowed'} px-2 text-[12px] py-1 border rounded disabled:opacity-40`}
                    onClick={() => {
                      if (defaultSettings.enableWeekNav) {
                        setWeekOffset((prev) => prev - 1);
                      }
                    }}>
                    ◀ Prev
                  </div>
                  <span className='text-[12px] font-normal dark-blue-text'>
                    {format(weekDates[0], 'dd MMM yyyy')} – {format(weekDates[6], 'dd MMM yyyy')}
                  </span>
                  <div
                    className={`${defaultSettings.enableWeekNav ? 'cursor-pointer' : 'cursor-not-allowed'} px-2 text-[12px] py-1 border rounded disabled:opacity-40`}
                    onClick={() => {
                      if (defaultSettings.enableWeekNav) {
                        setWeekOffset((prev) => prev + 1);
                      }
                    }}> 
                    Next ▶
                  </div>
                </div>

                {/* Jump To Year / Month / Week */}
                <div className="relative flex flex-row gap-2 items-center " ref={wrapperCalenderRef}>
                  <button
                    onClick={() => setShowDatePicker(true)}
                    className="retro-btn mt-[8px] text-xs">
                    Jump to Week
                  </button>

                  {showDatePicker && (
                    <div className="absolute top-full right-0 retro-tab-container mt-1 background-color  p-4 shadow-lg z-50">
                      <Calendar
                        onChange={(date) => setSelectedDate(date)}
                        value={selectedDate}/>
                      <div className='flex flex-row justify-between items-center'>
                        <div className="text-xs font-semibold mt-2 text-gray-700">
                          {formattedRange}
                        </div>
                        <div className="flex justify-end gap-2 mt-3">
                          <button
                            className="text-sm retro-btn bg-gray-300"
                            onClick={() => setShowDatePicker(false)}>
                            Cancel
                          </button>

                          <button
                            className="text-sm retro-btn"
                            onClick={() => {
                              jumpToWeek(selectedDate);
                              setShowDatePicker(false);
                            }}>
                            Jump To
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                  <button
                    className="retro-btn mt-[8px] flex-row gap-1 text-xs"
                    onClick={() => {
                      manualRefresh()
                    }}>
                    <RefreshCcw className="text-white  h-3 w-3" />
                    Refresh
                  </button>
                </div>


              </div>
            </div>
          </div>

          <div ref={tableWrapperRef} className={`relative overflow-auto ${type ? 'max-h-[45vh]' : 'max-h-[65vh]'}`}>
            <table className='w-full min-w-max h-full border-b border-separate border-spacing-0' style={{borderColor: colors.tableBorder,}}>
              <thead className='sticky top-0 z-4' style={{
                backgroundColor: colors.tableHeader,
                }}>
                <tr className='text-[12px]  font-normal' style={{ borderColor: colors.tableBorder, backgroundColor: colors.tableHeader }}>
                  {!type && (
                    <td
                      className='left-0 border-t border-l'
                      style={{
                        backgroundColor: colors.tableHeader,
                        borderColor: colors.tableBorder,
                      }}>
                      <div className='flex flex-row justify-center gap-2 py-1'>
                        <ContentPasteIcon fontSize='small' className='p-[2px] dark-blue-text' />
                        <select
                          value={calenderType}
                          onChange={(e) => setCalenderType(e.target.value)}
                          className='w-22 border-none outline-none dark-blue-text'>
                          <option value='Caregivers'>Caregivers</option>
                          <option value='Clients'>Clients</option>
                        </select>
                      </div>
                    </td>
                  )}
                  <td className='border-l border-r border-t px-1 font-bold text-blue-600' style={{ borderColor: colors.tableBorder }}></td>
                  {weekDates.map((day, index) => (
                    <td key={day.toISOString()} className={`sticky top-0 border-r border-t py-1 text-center`} style={{ borderColor: colors.tableBorder }}>
                      {format(day, 'EEE dd MMM')}
                    </td>
                  ))}
                </tr>

                <tr className='text-[12px] font-normal' style={{ borderColor: colors.tableBorder, backgroundColor: colors.tableHeader }}>
                  {!type && (
                    <td
                      className='flex flex-row border-t border-l border-b justify-center gap-2'
                      style={{
                        backgroundColor: colors.tableHeader,
                        borderColor: colors.tableBorder,
                      }}>
                      <div className='flex flex-col items-start'>
                        <span className='text-[11px] font-normal dark-blue-text'>Visits</span>
                        <span className='text-[12px] text-gray-700'>{weeklySummary.visits}</span>
                      </div>
                      <div className='flex flex-col items-start'>
                        <span className='text-[11px] font-normal dark-blue-text'>Caregivers</span>
                        <span className='text-[12px] text-gray-700'>{weeklySummary.caregivers}</span>
                      </div>
                      <div className='flex flex-col items-start'>
                        <span className='text-[11px] font-normal dark-blue-text'>Clients</span>
                        <span className='text-[12px] text-gray-700'>{weeklySummary.clients}</span>
                      </div>
                    </td>
                  )}
                  <td className='border px-1 font-bold text-blue-600' style={{ borderColor: colors.tableBorder }}>
                    {type === 'clients' || type === 'caregivers' ? 'SHIFTS': ''}
                  </td>
                  {weekDates.map((day, index) => {
                    const dailySummary = dailySummaries[index];
                    return (
                      <td key={day.toISOString()} className='border-t border-r border-b text-center' style={{ borderColor: colors.tableBorder }}>
                        <div className='flex flex-row justify-around'>
                          <div className='flex flex-col items-start'>
                            <span className='text-[11px] font-normal dark-blue-text'>Visits</span>
                            <span className='text-[12px] text-gray-700'>{dailySummary.visits}</span>
                          </div>
                          <div className='flex flex-col items-start'>
                            <span className='text-[11px] font-normal dark-blue-text'>Caregivers</span>
                            <span className='text-[12px] text-gray-700'>{dailySummary.caregivers}</span>
                          </div>
                          <div className='flex flex-col items-start'>
                            <span className='text-[11px] font-normal dark-blue-text'>Clients</span>
                            <span className='text-[12px] text-gray-700'>{dailySummary.clients}</span>
                          </div>
                        </div>
                      </td>
                    );
                  })}
                </tr>

                <tr className='text-[12px] font-normal' style={{ borderColor: colors.tableBorder, backgroundColor: colors.tableHeader }}>
                  {!type && (
                    <td
                      className='flex flex-row justify-center gap-2 border-l border-b'
                      style={{
                        backgroundColor: colors.tableHeader,
                        borderColor: colors.tableBorder,
                      }}>
                      <div className='flex flex-col items-start'>
                        <span className='text-[12px] font-normal dark-blue-text'>Billable</span>
                        <span className='text-[11px] text-gray-700'>{weeklySummary.billable || 0} hrs</span>
                      </div>
                      <div className='flex flex-col items-start'>
                        <span className='text-[12px] font-normal dark-blue-text'>Payable</span>
                        <span className='text-[11px] text-gray-700'>{weeklySummary.payable || 0} hrs</span>
                      </div>
                      <div className='flex flex-col items-start'>
                        <span className='text-[12px] font-normal dark-blue-text'>Scheduled</span>
                        <span className='text-[11px] text-gray-700'>{weeklySummary.scheduled || 0} hrs</span>
                      </div>
                    </td>
                  )}
                  <td className='border-l border-r border-b px-[2px] text-[12px]' style={{ borderColor: colors.tableBorder }}></td>
                  {weekDates.map((day, index) => {
                    const dailySummary = dailySummaries[index];
                    return (
                      <td key={day.toISOString()} className='border-r border-b text-center' style={{ borderColor: colors.tableBorder }}>
                        <div className='flex flex-row justify-center gap-2'>
                          <div className='flex flex-col items-start'>
                            <span className='text-[12px] font-normal dark-blue-text'>Billable</span>
                            <span className='text-[11px] text-gray-700'>{dailySummary.billable} hrs</span>
                          </div>
                          <div className='flex flex-col items-start'>
                            <span className='text-[12px] font-normal dark-blue-text'>Payable</span>
                            <span className='text-[11px] text-gray-700'>{dailySummary.payable} hrs</span>
                          </div>
                          <div className='flex flex-col items-start'>
                            <span className='text-[12px] font-normal dark-blue-text'>Scheduled</span>
                            <span className='text-[11px] text-gray-700'>{dailySummary.scheduled} hrs</span>
                          </div>
                        </div>
                      </td>
                    );
                  })}
                </tr>
              </thead>

              <tbody>
                {displayDataType?.map((entity, entityIndex) => (
                  <React.Fragment key={entityIndex}>
                    {shifts?.map((shift, shiftIndex) => (
                      <tr
                        key={`${entityIndex}-${shiftIndex}`}
                        className={`border-l ${entityIndex === 0 && 'mt-10'}`}
                        style={{
                          borderBottomColor: colors.tableBorder,
                          borderLeftColor: colors.tableBorder,
                          borderTopColor: colors.tableBorder,
                        }}>
                        {!type && (
                          <td
                            className={`border-l left-0 p-0 ${displayDataType === shifts.length - 1 === entityIndex && 'border-b'} ${shiftIndex === 0 && entityIndex !==0 &&  'border-t'}`}
                            style={{
                              backgroundColor: colors.tableHeader,
                              borderColor: colors.tableBorder,
                            }}>
                            <div className='flex h-full flex-row items-stretch justify-between'>
                              {shiftIndex === 1 ? (
                                <div className='flex items-center pl-2 text-[14px] font-bold text-gray-700'>
                                  {entity.name}
                                </div>
                              ) : (
                                <div className='w-[100px] pl-2'></div>
                              )}
                            </div>
                          </td>
                        )}

                        <td
                          className='h-full border-b border-r border-l'
                          style={{
                            borderColor: colors.tableBorder,
                            backgroundColor: colors.tableHeader,
                          }}>
                          <div className={`flex h-full w-10 items-center justify-center text-[12px] font-bold`} style={{ color: shift.color }}>
                            {shift.name}
                          </div>
                        </td>

                        {weekDates.map((day, dayIndex) => {
                          const dateStr = format(day, 'yyyy-MM-dd');
                          return (
                            <td
                              key={`${entityIndex}-${shiftIndex}-${dayIndex}`}
                              className='border-r border-b '
                              style={{
                                borderColor: colors.tableBorder,
                                backgroundColor: colors.tableBg,
                              }}
                            >
                              <DateCell
                                caregiver={calenderType === 'Caregivers' ? entity.name : undefined}
                                client={calenderType === 'Clients' ? entity.name : undefined}
                                caregiverId={calenderType === 'Caregivers' ? entity.id : undefined}
                                clientId={calenderType === 'Clients' ? entity.id : undefined}
                                dateStr={dateStr}
                                shift={shift.name}
                                visits={visits}
                                setVisits={setVisits}
                                onDropVisit={handleDropVisit}
                                calenderType={calenderType}
                                handleModifyCell={handleModifyCell}
                                handleVerify={handleVerify}
                                handleAssign={handleAssign}
                                activeFilter={activeFilters}
                                colors={colors}
                                defaultColors={defaultColors}
                                defaultSettings={defaultSettings}
                                setInitialVisits={setInitialVisits}
                              />
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        {renderPopups()}
        <Settings showSettings={showSettings} setShowSettings={setShowSettings} reload={reload} setReload={setReload} defaultColors={defaultColors} />
        <div className='fixed right-0 top-1/2 z-10 h-12 w-15 -translate-y-1/2 transform flex items-center justify-center rounded-bl-full rounded-tl-full border border-gray-200 bg-white shadow-md'>
          <SettingsIcon className='animate-spin cursor-pointer dark-blue-text [animation-duration:5s]' fontSize='medium' onClick={() => setShowSettings(true)} />
        </div>
      </DndProvider>
  );
};

export default SchedulingCalender;