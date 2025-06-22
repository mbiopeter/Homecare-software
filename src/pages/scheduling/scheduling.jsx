import React, { useEffect, useRef, useState } from 'react';
import { format, addDays, startOfWeek, addWeeks } from 'date-fns';
import { DndProvider} from 'react-dnd';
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
import DoneIcon from '@mui/icons-material/Done';
import { OpenVisits, VisitsModification } from './CalenderPop';
import { DateCell, Filters, SearchInputFilter } from './SchedulingComponents';
import Settings from './Settings';
import { ToastContainer,toast } from 'react-toastify';
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';


const btnData = [
  {icon:<AddIcon fontSize='small' className='p-[2px]' />,name:'Add a visit' },
  {icon:<SearchIcon fontSize='small' className='p-[2px]' />, name:'Search' },
  {icon:<ContentPasteIcon fontSize='small' className='p-[2px]' />, name:'Clients with visits' },
  {icon:<SendIcon fontSize='small' className='p-[2px]' />, name:'Open visits' },
  {icon:<PrintIcon fontSize='small' className='p-[2px]' />, name:'Print' },
  {icon:<BackupIcon fontSize='small' className='p-[2px]' />, name:'Export' },
]

const defaultColors = {
  tableBg: '#FFFFFF',           
  tableHeader: '#e8f0fe',      
  tableBorder: '#d0d7de',       
  textColor: '#2e3a59', 
  //visit status
  unassigned: '#d93025',      
  verified: '#8bc34a',          
  completed: '#2e7d32',      
  scheduled: '#4285f4',     
  standalone: '#1565c0',    
  inProgress: '#f4b400',      
  missed: '#a142f4',            
};

const generateWeekDates = (weekOffset, startOnMonday) => {
  const today = new Date();
  const weekStart = startOfWeek(addWeeks(today, weekOffset), {
    weekStartsOn: startOnMonday ? 1 : 0, // 1 = Monday, 0 = Sunday
  });
  return Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
};

const initialVisits = [
  {
    id: 1,
    visitCode: 'PC001-DAY',
    date: '2025-06-16',
    time: '8:00 AM – 4:00 PM',
    type: 'Verified',
    totalMillage: '15.0',
    usedMillage: '12.5',
    visitDuration: '8h',
    caregiver: 'Zone 1',
    client: 'Wilson Martin',
    careType: 'Personal Care',
    clientAdmin: 'CA001',
    clientRegion: 'Region 1',
    clientClass: 'Class A',
    caregiverAdmin: 'CRA 001',
    caregiverRegion: 'Zone 1',
    caregiverClass: 'Class Z',
    shiftType: { gap: '30min', color: 'Blue', code: 'DAY' }
  },
  {
    id: 2,
    visitCode: 'PC002-EVE',
    date: '2025-06-17',
    time: '4:30 PM – 10:30 PM',
    type: 'Scheduled',
    totalMillage: '9.6',
    usedMillage: '8.0',
    visitDuration: '6h',
    caregiver: 'Adams, Douglas',
    client: 'Cornelius Abbott',
    careType: 'Companionship',
    clientAdmin: 'CA002',
    clientRegion: 'Region 2',
    clientClass: 'Class B',
    caregiverAdmin: 'CRA 002',
    caregiverRegion: 'Region D',
    caregiverClass: 'Class D',
    shiftType: { gap: '30min', color: 'Green', code: 'EVE' }
  },
  {
    id: 3,
    visitCode: 'PC003-EVE',
    date: '2025-06-18',
    time: '4:30 PM – 10:30 PM',
    type: 'Unassigned',
    totalMillage: '',
    usedMillage: '',
    visitDuration: '6h',
    caregiver: 'UNASSIGNED',
    client: 'Adams, Walldy',
    careType: 'Personal Care',
    clientAdmin: 'CA000',
    clientRegion: 'Region X',
    clientClass: 'Class X',
    caregiverAdmin: 'CRA 003',
    caregiverRegion: 'Region W',
    caregiverClass: 'Class W',
    shiftType: { gap: '30min', color: 'Green', code: 'EVE' }
  },
  {
    id: 4,
    visitCode: 'PC004',
    date: '2025-06-18',
    time: '2:30 PM – 4:00 PM',
    type: 'Completed',
    totalMillage: '12.24',
    usedMillage: '10.2',
    visitDuration: '1h 30m',
    caregiver: 'Alao Gabriel',
    client: 'Jeremy Carter',
    careType: 'Medication Support',
    clientAdmin: 'CA003',
    clientRegion: 'Region 3',
    clientClass: 'Class C',
    caregiverAdmin: 'CRA 004',
    caregiverRegion: 'Region G',
    caregiverClass: 'Class G',
    shiftType: { gap: '30min', color: 'Gray', code: 'NOC' }
  },
  {
    id: 5,
    visitCode: 'PC005-DAY',
    date: '2025-06-19',
    time: '8:00 AM – 4:00 PM',
    type: 'Standalone',
    totalMillage: '8.88',
    usedMillage: '7.4',
    visitDuration: '8h',
    caregiver: 'Allimont, Jeremy',
    client: 'Olivia Miles',
    careType: 'Domestic Assistance',
    clientAdmin: 'CA004',
    clientRegion: 'Region 4',
    clientClass: 'Class D',
    caregiverAdmin: 'CRA 005',
    caregiverRegion: 'Region J',
    caregiverClass: 'Class J',
    shiftType: { gap: '30min', color: 'Blue', code: 'DAY' }
  },
  {
    id: 6,
    visitCode: 'PC006-NOC',
    date: '2025-06-20',
    time: '11:00 PM – 7:00 AM',
    type: 'Inprogress',
    totalMillage: '6.72',
    usedMillage: '5.6',
    visitDuration: '8h',
    caregiver: 'Adams, Douglas',
    client: 'Samuel Green',
    careType: 'Personal Care',
    clientAdmin: 'CA005',
    clientRegion: 'Region 5',
    clientClass: 'Class E',
    caregiverAdmin: 'CRA 002',
    caregiverRegion: 'Region D',
    caregiverClass: 'Class D',
    shiftType: { gap: '30min', color: 'Red', code: 'NOC' }
  },
  {
    id: 7,
    visitCode: 'PC007',
    date: '2025-06-20',
    time: '11:00 AM – 12:00 PM',
    type: 'Missed',
    totalMillage: '8.16',
    usedMillage: '6.8',
    visitDuration: '1h',
    caregiver: 'Zone 1',
    client: 'Cynthia Beck',
    careType: 'Respite Care',
    clientAdmin: 'CA006',
    clientRegion: 'Region 6',
    clientClass: 'Class F',
    caregiverAdmin: 'CRA 001',
    caregiverRegion: 'Zone 1',
    caregiverClass: 'Class Z',
    shiftType: { gap: '30min', color: 'Gray', code: 'EVE' }
  },
  {
    id: 8,
    visitCode: 'PC008-DAY',
    date: '2025-06-21',
    time: '8:00 AM – 4:00 PM',
    type: 'Verified',
    totalMillage: '11.16',
    usedMillage: '9.3',
    visitDuration: '8h',
    caregiver: 'Adams, Walldy',
    client: 'Tina Alvarez',
    careType: 'Companionship',
    clientAdmin: 'CA007',
    clientRegion: 'Region 7',
    clientClass: 'Class G',
    caregiverAdmin: 'CRA 003',
    caregiverRegion: 'Region W',
    caregiverClass: 'Class W',
    shiftType: { gap: '30min', color: 'Blue', code: 'DAY' }
  },
  {
    id: 9,
    visitCode: 'PC010-NOC',
    date: '2025-06-22',
    time: '11:00 PM – 7:00 AM',
    type: 'Inprogress',
    totalMillage: '5.88',
    usedMillage: '4.9',
    visitDuration: '8h',
    caregiver: 'Allimont, Jeremy',
    client: 'Jennifer Hope',
    careType: 'Domestic Assistance',
    clientAdmin: 'CA009',
    clientRegion: 'Region 9',
    clientClass: 'Class I',
    caregiverAdmin: 'CRA 005',
    caregiverRegion: 'Region J',
    caregiverClass: 'Class J',
    shiftType: { gap: '30min', color: 'Red', code: 'NOC' }
  }
];

const allFilters = [
  {title: 'Status', desc: 'All'},
  { title: 'Clients Admin', desc: 'All' },
  { title: 'Clients Region', desc: 'All' },
  { title: 'Clients Clases', desc: 'All' },
  { title: 'Care Note status', desc: 'All' },
  { title: 'Caregiver Admin', desc: 'All' },
  { title: 'Caregiver Region', desc: 'All' },
  { title: 'Caregiver Clases', desc: 'All' },
  { title: 'Millage', desc: 'All' },
];


const SchedulingCalender = () => {

  const[reload,setReload] = useState(false);
  // load defaukt settings from localStorage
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

  //customeThemes
  const [colors,setColors] = useState(defaultColors);
  const [weekOffset, setWeekOffset] = useState(0);
  const weekDates = generateWeekDates(weekOffset,defaultSettings.startOnMonday);
  const [visits, setVisits] = useState(initialVisits);
  const caregivers = [...new Set(
    visits
      .map(v => v.caregiver)
      .filter(c => c && c !== 'UNASSIGNED')
  )];
  
  const clients = [...new Set(
    visits
      .map(v => v.client)
      .filter(Boolean)
  )];
  const [calenderType, setCalenderType] = useState('Caregivers');
  const displayDataType = calenderType === 'Caregivers' ? caregivers : clients;
  const [filterData, setFilterData] = useState(allFilters);  

  const handleDropVisit = (visitId, newCaregiver, newDate) => {
    setVisits((prev) =>
      prev.map((v) =>
        v.id === visitId
          ? { ...v, caregiver: newCaregiver, date: newDate }
          : v
      )
    );
  };

  const[activeBtn, setActiveBtn] = useState('');
  const [ showOpenVisits, setShowOpenVisits ] =useState(false);
  const [ showVisitsModification, setShowVisitsModification ] =useState(false);
  const [activeVisit, setActiveVisit] = useState();

  const renderPopups = () => {
    return(
      <>
        <OpenVisits showOpenVisits={showOpenVisits} setShowOpenVisits={setShowOpenVisits}/>
        <VisitsModification showVisitsModification={showVisitsModification} setShowVisitsModification={setShowVisitsModification} data={activeVisit}/>
      </>
    );
  }

  const[searchFilter, setSearchFilter] = useState(false);

  const handleBtnClick = (name) => {
    setActiveBtn(name);
    name === 'Add a visit' ? setShowOpenVisits(true):
    name === 'Search' ? setSearchFilter(true):
    null
  }

  const handleModifyCell = (visit) => {
    setActiveVisit(visit);
    setShowVisitsModification(true);
  }

  const visitDates = `${format(weekDates[0],'MMM dd')} - ${format(weekDates[6], 'MMM dd')}`;
  const[systemFilters,setSystemFilters] = useState(false);
  const [activeFilters,setActiveFilters] = useState([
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
    const alwaysActive = [
      'Visit Date',
      'Clients',
      'Caregiver'
    ];
  
    setActiveFilters(prev =>
      prev.filter(f => alwaysActive.includes(f.title))
    );
    setVisits(initialVisits);
    setFilterData(allFilters);
  };  
  const[showSettings,setShowSettings] = useState(false);

  useEffect(() => {
    const themes = JSON.parse(localStorage.getItem('customTheme'));
    if(!themes){
      localStorage.setItem('customTheme', JSON.stringify(defaultColors));
    }else{
      setColors(themes);
    }
  },[reload])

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

  //get saved theme
  const legends =[
    { name: 'Unassigned', key: 'unassigned'},
    { name: 'Verified', key: 'verified'},
    { name: 'Completed', key: 'completed'},
    { name: 'Scheduled', key: 'scheduled'},
    { name: 'Standalone', key: 'standalone'},
    { name: 'Inprogress', key: 'inProgress'},
    { name: 'Missed', key: 'missed'},
  ];
  const [StatusLegends, setlegendStatus] = useState(legends);
  const [removedLegends, setRemovedLegends] = useState([]);  
  const [includeRemoved, setIncludeRemoved] = useState(false);
  const [hideAllChecked, setHideAllChecked] = useState(false);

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

  const shifts = ['DAY', 'EVE', 'NOC']; 

  return (
    <DndProvider backend={HTML5Backend}>
      <ToastContainer position='top-right' autoClose={3000} pauseOnHover={false} pauseOnFocusLoss={false} />
      <div className={`px-4 py-2}`}>

        <div className='w-full flex flex-row justify-between mb-3 items-center'>
          {/**left hand side */}
          <div className='flex flex-row gap-2 items-center pt-2 '>
            <span className='text-[14px] text-gray-700 font-bold'>Real Time View</span>
            <div className='py-[1px] px-2 cursor-pointer flex flex-row text-blue-700 items-center gap-1 rounded-full bg-[#240CFF2D] '>
              <WifiTetheringIcon fontSize='small' className='p-[2px]' />
              <span className='text-[8px] font-bold text-blue-700'>LIVE</span>
            </div>
            <span onClick={handleClearFilter} className='text-[10px] font-bold text-blue-700 cursor-pointer'>CLEAR FILTERS</span>
          </div>

          {/**Calender week navigations */}
          <div className="flex flex-row gap-2 pt-1 items-center">
            <div className={`${defaultSettings.enableWeekNav ? 'cursor-pointer': 'cursor-not-allowed'} p-1 px-2 flex items-center justify-center bg-gray-100 text-gray-700 rounded  border border-gray-400`} onClick={() => {
                if (defaultSettings.enableWeekNav) {
                  setWeekOffset((prev) => prev - 1)
                }
              }}>
              <ArrowBackIosIcon fontSize='small' className='p-[2px]'/>
            </div>
            <span className="text-[12px] font-normal text-gray-700">{format(weekDates[0], 'dd MMM yyyy')} – {format(weekDates[6], 'dd MMM yyyy')}</span>
            <div className={`${defaultSettings.enableWeekNav ? 'cursor-pointer': 'cursor-not-allowed'} p-1 px-2 flex items-center justify-center  bg-gray-100 text-gray-700 rounded border border-gray-400`} onClick={() => {
                if (defaultSettings.enableWeekNav) {
                  setWeekOffset((prev) => prev + 1)
                }
              }}>
              <ArrowForwardIosIcon fontSize='small' className='p-[2px]'/>
            </div>
          </div>

        </div>

        <div className='w-full flex flex-row justify-between mb-3'>
          {/** Filters and btns */}
          <div className={`${defaultSettings.showLegends ? 'w-[70%]': 'w-full'}  flex flex-col gap-3`}>
            <div className='w-full flex flex-row gap-3 flex-wrap'>
              {activeFilters.map((item, index) => (
                <Filters key={index} title={item.title} active={activeFilters[item.title]} desc={item.desc} visitDates={visitDates} visits={visits} setVisits={setVisits} initialVisits={initialVisits}/>
              ))}
              <div >
                {!systemFilters ? <div className='p-2  rounded-full border border-gray-300 flex items-center cursor-pointer justify-center text-gray-500 bg-gray-50'>
                  <AddIcon onClick={() => setSystemFilters(true)}/>
                </div>:
                <select onChange={(e) => handleAddFilter(e.target.value)}
                  className="border h-full border-gray-300 text-gray-700 text-[14px] outline-none rounded-[2px] w-40 py-2 px-3"
                  defaultValue="">
                  <option value="" disabled>Select filter</option>
                  {filterData.map((item, index) => (
                    <option key={index} value={item.title}>{item.title}</option>
                  ))}
                </select>}
              </div>
            </div>

            {defaultSettings.showButtons &&<div className='flex flex-row gap-2 items-center' ref={wrapperRef}>
              {btnData.map((btn, index) => (
                btn.name !== 'Search' && !searchFilter ? <button key={index} onClick={() => handleBtnClick(btn.name)} className={`${activeBtn === btn.name ? 'bg-blue-700 text-white':'bg-gray-200 text-gray-700'} px-2 py-[2px] rounded-[2px] flex flex-row items-center gap-1  text-[10px] font-bold  cursor-pointer`}>
                  {btn.icon && btn.icon}
                  {btn.name}
                </button>: btn.name === 'Search' && searchFilter ?<SearchInputFilter setVisits={setVisits} visits={visits} />:
                <button key={index} onClick={() => handleBtnClick(btn.name)} className={`${activeBtn === btn.name ? 'bg-blue-700 text-white':'bg-gray-200 text-gray-700'} px-2 py-[2px] rounded-[2px] flex flex-row items-center gap-1  text-[10px] font-bold  cursor-pointer`}>
                  {btn.icon && btn.icon}
                  {btn.name}
                </button>
              ))}
            </div>}

          </div>
          {/**Key labels */}
          {defaultSettings.showLegends &&<div className='w-auto flex flex-col justify-end gap-1'>
            <div className='flex flex-row gap-4'>
              <span className='text-gray-700 font-bold text-[12px]'>Legend</span>
              <div className='flex flex-row items-center gap-1'>
              <input type="checkbox" checked={hideAllChecked}
                onChange={(e) => {
                  if (e.target.checked) {
                    handleHideAllLegend();
                  } else {
                    handleShowAllLegend();
                  }
                }}
                className='h-2.5 w-2.5'/>
                <label className='text-blue-700 font-bold text-[10px] uppercase'>HIDE ALL</label>
              </div>

              {/* INCLUDE REMOVED */}
              <div className='flex flex-row items-center gap-1'>
                <input type="checkbox" checked={includeRemoved}
                  onChange={(e) => {
                    setIncludeRemoved(e.target.checked);
                    if (e.target.checked) {
                      const merged = [...StatusLegends, ...removedLegends].filter(
                        (v, i, self) => i === self.findIndex((x) => x.key === v.key)
                      );
                      setlegendStatus(merged);
                    } else {
                      const filtered = StatusLegends.filter(
                        (l) => !removedLegends.some((r) => r.key === l.key)
                      );
                      setlegendStatus(filtered);
                    }
                  }}
                  className='h-2.5 w-2.5'/>
                <label className='text-blue-700 font-bold text-[10px] uppercase'>INCLUDE REMOVED</label>
              </div>
            </div>
            <div className='grid grid-cols-3 gap-3'>
            {StatusLegends.map((btn, index) => {
              const bg = colors?.[btn.key] || defaultColors[btn.key];
              return (
                <button
                  key={index}
                  onClick={() => setActiveBtn(btn.name)}
                  style={{ backgroundColor: bg }}
                  className={`text-white group px-2 relative py-[2px] rounded-[2px] flex flex-row items-center gap-1 text-[10px] font-bold`}>
                  <DoneIcon fontSize="small" className="p-[2px]" />
                  {btn.name}
                  <div onClick={() => handleHideOneLegend(btn.key)} className='h-4 w-4 hidden group-hover:flex items-center justify-center rounded-full border-gray-300 bg-gray-200 absolute cursor-pointer -top-1.5 -right-1.5'>
                    <CloseOutlinedIcon className='text-red-500' style={{fontSize:10}} />
                  </div>
                </button>
              );
            })}
            </div>
          </div>}
        </div>

        <div className='min-w-322 relative max-h-[65vh] overflow-auto'>    
          <div className='sticky top-0 z-2  border-l' style={{borderLeftColor: colors.tableBorder,}}>
            {/* Calendar Heading 1 */}
            <div className="grid grid-cols-8 gap-2 font-normal border-r  border-t text-[12px]"
              style={{
                backgroundColor: colors.tableHeader,
                borderRightColor: colors.tableBorder,
                borderLeftColor: colors.tableBorder,
                borderTopColor: colors.tableBorder,
              }}>
              <div className="min-w-40 flex flex-row gap-2 justify-center py-1">
                <ContentPasteIcon fontSize='small' className='p-[2px] text-blue-700' />
                <select value={calenderType} onChange={(e) => setCalenderType(e.target.value)} className='border-none outline-none w-22 text-blue-700'>
                  <option selected value="Caregivers">Caregivers</option>
                  <option value="Clients">Clients</option>
                </select>
              </div>
              {weekDates.map((day) => (
                <div key={day.toISOString()} className="text-center border-l py-1 w-40" style={{borderLeftColor: colors.tableBorder}}>
                  {format(day, 'EEE dd MMM')}
                </div>
              ))}
            </div>
            {/** Calender Heading 2 */}
            <div className="grid grid-cols-8 gap-2 font-normal border-r  border-t text-[12px]"
              style={{
                backgroundColor: colors.tableHeader,
                borderRightColor: colors.tableBorder,
                borderLeftColor: colors.tableBorder,
                borderTopColor: colors.tableBorder,
              }}>
              <div className="min-w-40 flex flex-row justify-around">
                {[
                  {name:'Visits', value:'259'},
                  {name:'Caregivers', value:'66'},
                  {name:'Clients', value:'59'},
                ].map((item,index) => (
                  <div key={index} className='flex flex-col items-start'>
                    <span className='text-[11px] font-normal text-blue-700'>{item.name}</span>
                    <span className='text-[12px] text-gray-700'>{item.value}</span>
                  </div>
                ))}
              </div>
              {weekDates.map((day) => (
                <div key={day.toISOString()} className="text-center border-l w-40" style={{borderLeftColor: colors.tableBorder}}>
                  <div className="w-40 flex flex-row justify-around">
                    {[
                      { name: 'Visits', value: Math.floor(Math.random() * 500) },
                      { name: 'Caregivers', value: Math.floor(Math.random() * 20) + 50 },
                      { name: 'Clients', value: Math.floor(Math.random() * 30) + 45 }, 
                    ].map((item,index) => (
                      <div key={index} className='flex flex-col items-start'>
                        <span className='text-[11px] font-normal text-blue-700'>{item.name}</span>
                        <span className='text-[12px] text-gray-700'>{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-8 gap-2 font-normal border-r  border-t text-[12px]"
              style={{
                backgroundColor: colors.tableHeader,
                borderRightColor: colors.tableBorder,
                borderLeftColor: colors.tableBorder,
                borderTopColor: colors.tableBorder,
              }}>
              <div className="min-w-40 flex flex-row justify-around">
                {[
                  {name:'Billable', value:'325 hrs'},
                  {name:'Payable', value:'646 hrs'},
                  {name:'Scheduled', value:'132 hrs'},
                ].map((item,index) => (
                  <div key={index} className='flex flex-col items-start'>
                    <span className='text-[11px] font-normal text-blue-700'>{item.name}</span>
                    <span className='text-[12px] text-gray-700'>{item.value}</span>
                  </div>
                ))}
              </div>
              {weekDates.map((day) => (
                <div key={day.toISOString()} className="text-center border-l w-40" style={{borderLeftColor: colors.tableBorder}}>
                  <div className="w-40 flex flex-row justify-around">
                    {[
                      { name: 'Billable', value: Math.floor(Math.random() * 10) },
                      { name: 'Payable', value: Math.floor(Math.random() * 13) + 50  },
                      { name: 'Scheduled', value: Math.floor(Math.random() * 16) + 45  }, 
                    ].map((item,index) => (
                      <div key={index} className='flex flex-col items-start'>
                        <span className='text-[11px] font-normal text-blue-700'>{item.name}</span>
                        <span className='text-[12px] text-gray-700'>{item.value} hrs</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>


          {/* Caregiver Rows */}
          {displayDataType.map((entity, index) => (
            <div
              key={entity}
              className="grid w-full border-t  border-l border-r"
              style={{ gridTemplateColumns: '107px repeat(7, 1fr)', backgroundColor:colors.tableBg,borderColor:colors.tableBorder, }}>
              {/* LEFT: ENTITY NAME */}
              <div
                className="flex text-gray-700 text-[14px] items-center justify-start px-4 font-semibold bg-blue-50 border-r"
                style={{ gridRow: `span ${shifts.length}`,backgroundColor:colors.tableHeader,borderRightColor:colors.tableBorder }}>
                {entity}
              </div>

              {/* RIGHT: SHIFT ROWS */}
              <div className="flex flex-col w-full col-span-7">
                {shifts.map((shiftCode, idx) => (
                  <div
                    key={`${entity}-${shiftCode}`}
                    style={{borderBottomColor:colors.tableBorder}}
                    className={`grid grid-cols-[60px_repeat(7,minmax(0,1fr))] ${
                      idx !== shifts.length - 1 ? 'border-b' : ''
                    } border-gray-300 text-[12px]`}>
                    {/* SHIFT LABEL */}
                    <div className="flex items-center justify-center bg-blue-100 text-gray-700 text-xs  border-gray-300" 
                    style={{
                      backgroundColor:colors.tableHeader,
                      borderRightColor:colors.tableBorder
                      }}>
                      {shiftCode}
                    </div>

                    {/* DATE CELLS */}
                    {weekDates.map((day, index) => {
                      const dateStr = format(day, 'yyyy-MM-dd');
                      return (
                        <DateCell
                          key={index}
                          caregiver={calenderType === 'Caregivers' ? entity : undefined}
                          client={calenderType === 'Clients' ? entity : undefined}
                          dateStr={dateStr}
                          shift={shiftCode}
                          visits={visits}
                          setVisits={setVisits}
                          onDropVisit={handleDropVisit}
                          calenderType={calenderType}
                          handleModifyCell={handleModifyCell}
                          activeFilter={activeFilters}
                          colors={colors}
                          defaultColors={defaultColors}
                          defaultSettings={defaultSettings}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>  
      </div>
      { renderPopups() }
      <Settings showSettings={showSettings} setShowSettings={setShowSettings} reload={reload} setReload={setReload} defaultColors={defaultColors} />
      <div className='w-15 h-12 bg-white flex items-center justify-center shadow-md border border-gray-200 rounded-bl-full rounded-tl-full fixed z-10 right-0 top-1/2 transform -translate-y-1/2'>
        <SettingsIcon className='text-blue-700 cursor-pointer animate-spin [animation-duration:5s]' fontSize='medium' onClick={() => setShowSettings(true)}/>
      </div>
    </DndProvider>
  );
};

export default SchedulingCalender;



