import React, { useState } from 'react';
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
import { DateCell, Filters } from './SchedulingComponents';

const caregivers = ['Zone 1', 'Adams, Douglas', 'Adams, Walldy', 'Alao, Gabriel', 'Allimont, Jeremy'];
const clients = ['Wilson Martin', 'Cornelius Abbott', 'Jeremy Carter', 'Olivia Miles', 'Samuel Green', 'Cynthia Beck', 'Tina Alvarez', 'Mario Salazar', 'Jennifer Hope'];

const btnData = [
  {icon:<AddIcon fontSize='small' className='p-[2px]' />,name:'Add a visit' },
  {icon:<SearchIcon fontSize='small' className='p-[2px]' />, name:'Search' },
  {icon:<ContentPasteIcon fontSize='small' className='p-[2px]' />, name:'Clients with visits' },
  {icon:<SendIcon fontSize='small' className='p-[2px]' />, name:'Open visits' },
  {icon:<PrintIcon fontSize='small' className='p-[2px]' />, name:'Print' },
  {icon:<BackupIcon fontSize='small' className='p-[2px]' />, name:'Export' },
  {icon:<SettingsIcon fontSize='small' className='p-[2px]' />, name:'Settings' },
]

const generateWeekDates = (weekOffset) => {
  const today = new Date();
  const weekStart = startOfWeek(addWeeks(today, weekOffset), { weekStartsOn: 1 });
  return Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
};

const initialVisits = [
  {
    id: 1,
    visitCode: 'PC001',
    date: '2025-06-16', // Monday
    time: '8:00 AM – 10:00 AM',
    type: 'Verified',
    totalMillage: '15.0',
    usedMillage: '12.5',
    visitDuration: '2h',
    caregiver: 'Zone 1',
    client: 'Wilson Martin',
    careType: 'Personal Care',
    clientAdmin: 'CA001',
    clientRegion: 'Region 1',
    clientClass: 'Class A',
    caregiverAdmin: 'CRA 001',
    caregiverRegion: 'Zone 1',
    caregiverClass: 'Class Z',
  },
  {
    id: 2,
    visitCode: 'PC002',
    date: '2025-06-17', // Tuesday
    time: '10:00 AM – 11:30 AM',
    type: 'Scheduled',
    totalMillage: '9.6',
    usedMillage: '8.0',
    visitDuration: '1h 30m',
    caregiver: 'Adams, Douglas',
    client: 'Cornelius Abbott',
    careType: 'Companionship',
    clientAdmin: 'CA002',
    clientRegion: 'Region 2',
    clientClass: 'Class B',
    caregiverAdmin: 'CRA 002',
    caregiverRegion: 'Region D',
    caregiverClass: 'Class D',
  },
  {
    id: 3,
    visitCode: 'PC003',
    date: '2025-06-18', // Wednesday
    time: '1:00 PM – 2:00 PM',
    type: 'Unassigned',
    visitDuration: '1h',
    caregiver: 'Adams, Walldy',
    client: 'UNASSIGNED',
    careType: 'Personal Care',
    clientAdmin: 'CA000',
    clientRegion: 'Region X',
    clientClass: 'Class X',
    caregiverAdmin: 'CRA 003',
    caregiverRegion: 'Region W',
    caregiverClass: 'Class W',
  },
  {
    id: 4,
    visitCode: 'PC004',
    date: '2025-06-18', // Wednesday
    time: '2:30 PM – 4:00 PM',
    type: 'Completed',
    totalMillage: '12.24',
    usedMillage: '10.2',
    visitDuration: '1h 30m',
    caregiver: 'Alao, Gabriel',
    client: 'Jeremy Carter',
    careType: 'Medication Support',
    clientAdmin: 'CA003',
    clientRegion: 'Region 3',
    clientClass: 'Class C',
    caregiverAdmin: 'CRA 004',
    caregiverRegion: 'Region G',
    caregiverClass: 'Class G',
  },
  {
    id: 5,
    visitCode: 'PC005',
    date: '2025-06-19', // Thursday
    time: '4:00 PM – 5:30 PM',
    type: 'Standalone',
    totalMillage: '8.88',
    usedMillage: '7.4',
    visitDuration: '1h 30m',
    caregiver: 'Allimont, Jeremy',
    client: 'Olivia Miles',
    careType: 'Domestic Assistance',
    clientAdmin: 'CA004',
    clientRegion: 'Region 4',
    clientClass: 'Class D',
    caregiverAdmin: 'CRA 005',
    caregiverRegion: 'Region J',
    caregiverClass: 'Class J',
  },
  {
    id: 6,
    visitCode: 'PC006',
    date: '2025-06-20', // Friday
    time: '9:00 AM – 10:30 AM',
    type: 'Inprogress',
    totalMillage: '6.72',
    usedMillage: '5.6',
    visitDuration: '1h 30m',
    caregiver: 'Adams, Douglas',
    client: 'Samuel Green',
    careType: 'Personal Care',
    clientAdmin: 'CA005',
    clientRegion: 'Region 5',
    clientClass: 'Class E',
    caregiverAdmin: 'CRA 002',
    caregiverRegion: 'Region D',
    caregiverClass: 'Class D',
  },
  {
    id: 7,
    visitCode: 'PC007',
    date: '2025-06-20', // Friday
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
  },
  {
    id: 8,
    visitCode: 'PC008',
    date: '2025-06-21', // Saturday
    time: '3:00 PM – 4:00 PM',
    type: 'Verified',
    totalMillage: '11.16',
    usedMillage: '9.3',
    visitDuration: '1h',
    caregiver: 'Adams, Walldy',
    client: 'Tina Alvarez',
    careType: 'Companionship',
    clientAdmin: 'CA007',
    clientRegion: 'Region 7',
    clientClass: 'Class G',
    caregiverAdmin: 'CRA 003',
    caregiverRegion: 'Region W',
    caregiverClass: 'Class W',
  },
  {
    id: 9,
    visitCode: 'PC009',
    date: '2025-06-21', // Saturday
    time: '5:00 PM – 6:00 PM',
    type: 'Scheduled',
    totalMillage: '13.32',
    usedMillage: '11.1',
    visitDuration: '1h',
    caregiver: 'Alao, Gabriel',
    client: 'Mario Salazar',
    careType: 'Medication Support',
    clientAdmin: 'CA008',
    clientRegion: 'Region 8',
    clientClass: 'Class H',
    caregiverAdmin: 'CRA 004',
    caregiverRegion: 'Region G',
    caregiverClass: 'Class G',
  },
  {
    id: 10,
    visitCode: 'PC010',
    date: '2025-06-22', // Sunday
    time: '6:00 PM – 7:00 PM',
    type: 'Inprogress',
    totalMillage: '5.88',
    usedMillage: '4.9',
    visitDuration: '1h',
    caregiver: 'Allimont, Jeremy',
    client: 'Jennifer Hope',
    careType: 'Domestic Assistance',
    clientAdmin: 'CA009',
    clientRegion: 'Region 9',
    clientClass: 'Class I',
    caregiverAdmin: 'CRA 005',
    caregiverRegion: 'Region J',
    caregiverClass: 'Class J',
  }
];

const caregiverFilterData = [
  { title: 'Visit Date', desc: 'Mar 3 - Mar 9' },
  { title: 'Caregiver', desc: 'All' },
  { title: 'Clients Admin', desc: 'All' },
  { title: 'Clients Region', desc: 'All' },
  { title: 'Clients Clases', desc: 'All' },
  { title: 'Care Note status', desc: 'All' },
  { title: 'Millage', desc: 'All' },
];

const clientsFilterData = [
  { title: 'Visit Date', desc: 'Mar 3 - Mar 9' },
  { title: 'Clients', desc: 'All' },
  { title: 'Caregiver Admin', desc: 'All' },
  { title: 'Caregiver Region', desc: 'All' },
  { title: 'Caregiver Clases', desc: 'All' },
  { title: 'Care Note status', desc: 'All' },
  { title: 'Millage', desc: 'All' },
];


const SchedulingCalender = () => {

  const [activeFilter, setActiveFilter] = useState({
    'Visit Date': true,
    'Clients': true,
    'Clients Admin': false,
    'Clients Clases': false,
    'Clients Regions': false,
    'Caregiver': true,
    'Caregiver Admin': false,
    'Caregiver Clases': false,
    'Care Note status': false,
    'Millage': false,
  });

  const alwaysActiveKeys = ['Visit Date', 'Clients', 'Caregiver'];


  const handleFilterChange = (key) => {
    if (alwaysActiveKeys.includes(key)) return; 
  
    setActiveFilter(prev => ({
      ...prev,
      [key]: !prev[key],
      ...Object.fromEntries(alwaysActiveKeys.map(k => [k, true])),
    }));
  };
  
  const handleClearFilter = () => {
    setActiveFilter(prev => ({
      ...Object.fromEntries(
        Object.keys(prev).map(key => [
          key,
          alwaysActiveKeys.includes(key) ? true : false
        ])
      )
    }));
  };

  const [weekOffset, setWeekOffset] = useState(0);
  const weekDates = generateWeekDates(weekOffset);
  const [visits, setVisits] = useState(initialVisits);
  const [calenderType, setCalenderType] = useState('Caregivers');
  
  const displayDataType = calenderType === 'Caregivers' ? caregivers : clients;

  const filterData = calenderType === 'Caregivers' ? caregiverFilterData : clientsFilterData;  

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

  const handleBtnClick = (name) => {
    setActiveBtn(name);
    name === 'Add a visit' ? setShowOpenVisits(true):
    null
  }

  const handleModifyCell = (visit) => {
    setActiveVisit(visit);
    setShowVisitsModification(true);
  }

  return (
    <DndProvider backend={HTML5Backend}>
      <div className={`px-4 py-2 }`}>

        <div className='w-full flex flex-row justify-between mb-3 items-center'>
          {/**left hand side */}
          <div className='flex flex-row gap-2 items-center '>
            <span className='text-[14px] text-gray-700 font-bold'>Real Time View</span>
            <div className='py-[1px] px-2 cursor-pointer flex flex-row text-blue-700 items-center gap-1 rounded-full bg-[#240CFF2D] '>
              <WifiTetheringIcon fontSize='small' className='p-[2px]' />
              <span className='text-[8px] font-bold text-blue-700'>LIVE</span>
            </div>
            <span onClick={handleClearFilter} className='text-[10px] font-bold text-blue-700 cursor-pointer'>CLEAR FILTERS</span>
          </div>

          {/**Calender week navigations */}
          <div className="flex flex-row gap-2 items-center">
            <div className="p-1 px-2 flex items-center justify-center cursor-pointer bg-gray-100 text-gray-700 rounded  border border-gray-400" onClick={() => setWeekOffset((prev) => prev - 1)}>
              <ArrowBackIosIcon fontSize='small' className='p-[2px]'/>
            </div>
            <span className="text-[12px] font-normal text-gray-700">{format(weekDates[0], 'dd MMM yyyy')} – {format(weekDates[6], 'dd MMM yyyy')}</span>
            <div className="p-1 px-2 flex items-center justify-center cursor-pointer bg-gray-100 text-gray-700 rounded border border-gray-400" onClick={() => setWeekOffset((prev) => prev + 1)}>
              <ArrowForwardIosIcon fontSize='small' className='p-[2px]'/>
            </div>
          </div>
        </div>

        <div className='w-full flex flex-row justify-between mb-3'>
          {/** Filters and btns */}
          <div className='w-[70%] flex flex-col gap-3'>
            <div className='w-full flex flex-row gap-3 flex-wrap'>
              {filterData.map((item, index) => (
                <Filters key={index} title={item.title} active={activeFilter[item.title]} handleFilterChange={handleFilterChange}  desc={item.desc}/>
              ))}
            {/*   <div className='p-2 rounded-full border border-gray-300 flex items-center cursor-pointer justify-center text-gray-500 bg-gray-50'>
                <AddIcon />
              </div> */}
            </div>
            <div className='flex flex-row gap-2 items-center'>
              {btnData.map((btn, index) => (
                <button key={index} onClick={() => handleBtnClick(btn.name)} className={`${activeBtn === btn.name ? 'bg-blue-700 text-white':'bg-gray-200 text-gray-700'} px-2 py-[2px] rounded-[2px] flex flex-row items-center gap-1  text-[10px] font-bold  cursor-pointer`}>
                  {btn.icon && btn.icon}
                  {btn.name}
                </button>
              ))}
            </div>
          </div>
          {/**Key labels */}
          <div className='w-auto flex flex-col justify-end gap-1'>
            <div className='flex flex-row gap-4'>
              <span className='text-gray-700 font-bold text-[12px]'>Legend</span>
              <div className='flex flex-row items-center gap-1'>
                <input type="checkbox" className='h-2.5 w-2.5' />
                <label className='text-blue-700 font-bold text-[10px] uppercase'>HIDE ALL</label>
              </div>
              <div className='flex flex-row items-center gap-1'>
                <input type="checkbox" className='h-2.5 w-2.5' />
                <label className='text-blue-700 font-bold text-[10px] uppercase'>INCLUDE REMOVED</label>
              </div>
            </div>
            <div className='grid grid-cols-3 gap-2'>
              {[
                {name:'Unassigned',bgColor:'bg-red-300',color:'text-white'},
                {name:'Verrified',bgColor:'bg-green-200',color:'text-gray-700'},
                {name:'Completed',bgColor:'bg-green-400',color:'text-gray-700'},
                {name:'Scheduled',bgColor:'bg-blue-200',color:'text-gray-700'},
                {name:'Standalone',bgColor:'bg-blue-400',color:'text-white'},
                {name:'Inprogress',bgColor:'bg-blue-300',color:'text-gray-700'},
                {name:'Missed',bgColor:'bg-yellow-500',color:'text-gray-700'},
              ].map((key,index) => (
                <button key={index} onClick={() => setActiveBtn(btn.name)} className={`${key.bgColor} ${key.color} px-2 py-[2px] rounded-[2px] flex flex-row items-center gap-1 text-[10px] font-bold  cursor-pointer`}>
                  <DoneIcon fontSize='small' className='p-[2px]' />
                  {key.name}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className='h-[63vh] min-w-320 overflow-auto'>    
          {/* Calendar Heading 1 */}
          <div className="grid grid-cols-8 gap-2  font-normal bg-gray-200 border-r border-l  border-t text-[12px] ">
            <div className="min-w-40 flex flex-row gap-2 justify-center py-1">
              <ContentPasteIcon fontSize='small' className='p-[2px] text-blue-700' />
              <select value={calenderType} onChange={(e) => setCalenderType(e.target.value)} className='border-none outline-none w-22 text-blue-700'>
                <option selected value="Caregivers">Caregivers</option>
                <option value="Clients">Clients</option>
              </select>
            </div>
            {weekDates.map((day) => (
              <div key={day.toISOString()} className="text-center border-l py-1 w-40">
                {format(day, 'EEE dd MMM')}
              </div>
            ))}
          </div>
          {/** Calender Heading 2 */}
          <div className="grid grid-cols-8 gap-2  font-normal bg-gray-200 border-r border-l  border-t text-[12px] ">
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
              <div key={day.toISOString()} className="text-center border-l w-40">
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
          {/** Calender Heading 3 */}
          <div className="grid grid-cols-8 gap-2  font-normal bg-gray-200 border-r border-l  border-t text-[12px] ">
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
              <div key={day.toISOString()} className="text-center border-l w-40">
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


          {/* Caregiver Rows */}
          {displayDataType.map((entity, index) => (
            <div key={index} className={`grid grid-cols-8 gap-2 border-t border-l text-[12px] border-r ${index === displayDataType.length - 1 && 'border-b'}`}>
              <div className="font-normal p-2 bg-gray-200 w-40">{entity}</div>
              {weekDates.map((day) => {
                const dateStr = format(day, 'yyyy-MM-dd');
                return (
                  <DateCell
                  key={dateStr + entity}
                  caregiver={calenderType === 'Caregivers' ? entity : undefined}
                  client={calenderType === 'Clients' ? entity : undefined}
                  dateStr={dateStr}
                  visits={visits}
                  setVisits={setVisits}
                  onDropVisit={handleDropVisit}
                  calenderType={calenderType}
                  handleModifyCell={handleModifyCell}
                  activeFilter={activeFilter}
                />
                );
              })}
            </div>
          ))}
        </div>  
      </div>
      { renderPopups() }
    </DndProvider>
  );
};

export default SchedulingCalender;



