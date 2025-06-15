import React, { useState } from 'react';
import { format, addDays, startOfWeek, addWeeks } from 'date-fns';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import WifiTetheringIcon from '@mui/icons-material/WifiTethering';
import PushPinIcon from '@mui/icons-material/PushPin';

import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import ContentPasteIcon from '@mui/icons-material/ContentPaste';
import SendIcon from '@mui/icons-material/Send';
import PrintIcon from '@mui/icons-material/Print';
import BackupIcon from '@mui/icons-material/Backup';
import SettingsIcon from '@mui/icons-material/Settings';

import DoneIcon from '@mui/icons-material/Done';

import DirectionsCarOutlinedIcon from '@mui/icons-material/DirectionsCarOutlined';
import { OpenVisits, VisitsModification } from './CalenderPop';

const ITEM_TYPE = 'VISIT';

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
    date: '2025-06-09',
    time: '8:00 AM – 10:00 AM',
    type: 'Verified',
    millage: 12.5,
    visitDuration: '2h',
    travelDuration: '30m',
    caregiver: 'Zone 1',
    client: 'Wilson Martin',
    careType: 'Personal Care',
  },
  {
    id: 2,
    visitCode: 'PC002',
    date: '2025-06-10',
    time: '10:00 AM – 11:30 AM',
    type: 'Scheduled',
    millage: 8.0,
    visitDuration: '1h 30m',
    travelDuration: '20m',
    caregiver: 'Adams, Douglas',
    client: 'Cornelius Abbott',
    careType: 'Companionship',
  },
  {
    id: 3,
    visitCode: 'PC003',
    date: '2025-06-11',
    time: '1:00 PM – 2:00 PM',
    type: 'Unassigned',
    visitDuration: '1h',
    caregiver: 'Adams, Walldy',
    client: 'UNASSIGNED',
    careType: 'Personal Care'
  },
  {
    id: 4,
    visitCode: 'PC004',
    date: '2025-06-12',
    time: '2:30 PM – 4:00 PM',
    type: 'Completed',
    millage: 10.2,
    visitDuration: '1h 30m',
    travelDuration: '25m',
    caregiver: 'Alao, Gabriel',
    client: 'Jeremy Carter',
    careType: 'Medication Support',
  },
  {
    id: 5,
    visitCode: 'PC005',
    date: '2025-06-13',
    time: '4:00 PM – 5:30 PM',
    type: 'Standalone',
    millage: 7.4,
    visitDuration: '1h 30m',
    travelDuration: '15m',
    caregiver: 'Allimont, Jeremy',
    client: 'Olivia Miles',
    careType: 'Domestic Assistance',
  },
  {
    id: 6,
    visitCode: 'PC006',
    date: '2025-06-14',
    time: '9:00 AM – 10:30 AM',
    type: 'Inprogress',
    millage: 5.6,
    visitDuration: '1h 30m',
    travelDuration: '10m',
    caregiver: 'Adams, Douglas',
    client: 'Samuel Green',
    careType: 'Personal Care',
  },
  {
    id: 7,
    visitCode: 'PC007',
    date: '2025-06-15',
    time: '11:00 AM – 12:00 PM',
    type: 'Missed',
    millage: 6.8,
    visitDuration: '1h',
    travelDuration: '15m',
    caregiver: 'Zone 1',
    client: 'Cynthia Beck',
    careType: 'Respite Care',
  },
  {
    id: 8,
    visitCode: 'PC008',
    date: '2025-06-10',
    time: '3:00 PM – 4:00 PM',
    type: 'Verified',
    millage: 9.3,
    visitDuration: '1h',
    travelDuration: '18m',
    caregiver: 'Adams, Walldy',
    client: 'Tina Alvarez',
    careType: 'Companionship',
  },
  {
    id: 9,
    visitCode: 'PC009',
    date: '2025-06-11',
    time: '5:00 PM – 6:00 PM',
    type: 'Scheduled',
    millage: 11.1,
    visitDuration: '1h',
    travelDuration: '22m',
    caregiver: 'Alao, Gabriel',
    client: 'Mario Salazar',
    careType: 'Medication Support',
  },
  {
    id: 10,
    visitCode: 'PC010',
    date: '2025-06-13',
    time: '6:00 PM – 7:00 PM',
    type: 'Inprogress',
    millage: 4.9,
    visitDuration: '1h',
    travelDuration: '12m',
    caregiver: 'Allimont, Jeremy',
    client: 'Jennifer Hope',
    careType: 'Domestic Assistance',
  }
];


const statusColor = {
  Unassigned: 'bg-red-300 ',
  Verified: 'bg-green-200 ',
  Completed: 'bg-green-400 ',
  Scheduled: 'bg-blue-200 ',
  Standalone: 'bg-blue-400 ',
  Inprogress: 'bg-blue-300 ',
  Missed: 'bg-yellow-500 ',
};

const VisitCard = ({ visit, calenderType, handleModifyCell }) => {
  const [{ isDragging }, dragRef] = useDrag({
    type: ITEM_TYPE,
    item: visit,
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  return (
    <div ref={dragRef} onClick={() => handleModifyCell(visit)} className={`rounded-[2px] ${statusColor[visit.type]} text-xs cursor-move transition-opacity`} style={{opacity: isDragging ? 0.5 : 1,  }}>
      {visit.millage && <div className='w-full flex flex-row items-center gap-1 px-2 py-1 text-[10px] border-b border-b-gray-400'><DirectionsCarOutlinedIcon style={{fontSize:12}} />{visit.millage} ml</div>}
      <div className='px-2 py-1'>
        <div className='text-[9px]'><span className='font-[600]'>{visit.time}</span> {visit.visitDuration}</div>
        {visit.visitCode &&<div className='text-[10px]'>{visit.visitCode}</div>}
        {visit.careType &&<div className='text-[11px]'>{visit.careType}</div>}
        <div className='text-[11px]'>{calenderType === 'Caregivers' ? visit.client: visit.caregiver}</div>
      </div>
      {visit.travelDuration && <div className='w-full flex flex-row items-center gap-1 px-2 py-1 text-[10px] border-t border-t-gray-400'><DirectionsCarOutlinedIcon style={{fontSize:12}} />{visit.travelDuration}</div>}
    </div>
  );
};

const DateCell = ({ caregiver, client, dateStr, visits, onDropVisit,calenderType, handleModifyCell }) => {
  const [, dropRef] = useDrop({
    accept: ITEM_TYPE,
    drop: (item) => {
      const target = caregiver || client;
      onDropVisit(item.id, target, dateStr);
    },
  });

  const target = caregiver || client;

  const cellVisits = visits.filter(
    (v) =>
      (caregiver ? v.caregiver === caregiver : v.client === client) &&
      v.date === dateStr
  );

  return (
    <div ref={dropRef} className="min-h-[60px] border-l w-40 p-1 flex flex-col gap-1">
      {cellVisits.map((visit) => (
        <VisitCard key={visit.id} visit={visit} calenderType={calenderType} handleModifyCell={handleModifyCell} />
      ))}
    </div>
  );
};
const SchedulingCalender = () => {
  const [weekOffset, setWeekOffset] = useState(0);
  const weekDates = generateWeekDates(weekOffset);
  const [visits, setVisits] = useState(initialVisits);
  const [calenderType, setCalenderType] = useState('Caregivers');
  
  const displayDataType = calenderType === 'Caregivers' ? caregivers : clients;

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
      <div className={`px-4 py-2 ${showVisitsModification && 'h-[94vh] overflow-hidden'}`}>

        <div className='w-full flex flex-row justify-between mb-3 items-center'>
          {/**left hand side */}
          <div className='flex flex-row gap-2 items-center '>
            <span className='text-[14px] text-gray-700 font-bold'>Real Time View</span>
            <div className='py-[1px] px-2 cursor-pointer flex flex-row text-blue-700 items-center gap-1 rounded-full bg-[#240CFF2D] '>
              <WifiTetheringIcon fontSize='small' className='p-[2px]' />
              <span className='text-[8px] font-bold text-blue-700'>LIVE</span>
            </div>
            <span className='text-[10px] font-bold text-blue-700 cursor-pointer'>CLEAR FILTERS</span>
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
                <Filters key={index} title={item.title} desc={item.desc}/>
              ))}
              <div className='p-2 rounded-full border border-gray-300 flex items-center cursor-pointer justify-center text-gray-500 bg-gray-50'>
                <AddIcon />
              </div>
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

        {/* Calendar Heading 1 */}
        <div className="grid grid-cols-8 gap-2  font-normal bg-gray-200 border-r border-l  border-t text-[12px] ">
          <div className="w-40 flex flex-row gap-2 justify-center py-1">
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
          <div className="w-40 flex flex-row justify-around">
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
          <div className="w-40 flex flex-row justify-around">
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
                onDropVisit={handleDropVisit}
                calenderType={calenderType}
                handleModifyCell={handleModifyCell}
              />
              );
            })}
          </div>
        ))}
      </div>
      { renderPopups() }
    </DndProvider>
  );
};

export default SchedulingCalender;

const filterData = [
  {title:'Visit Date',desc:'Mar 3 - Mar 9'},
  {title:'Clients',desc:'All'},
  {title:'Clients Admin',desc:'All'},
  {title:'Clients Clases',desc:'All'},
  {title:'Clients Regions',desc:'All'},
  {title:'Caregiver',desc:'All'},
  {title:'Caregiver Admin',desc:'All'},
  {title:'Caregiver Clases',desc:'All'},
  {title:'Care Note status',desc:'All'},
  {title:'Conflict',desc:'All'},
];

const Filters = ({title,desc}) => {
  return(
    <div className='relative flex flex-col pr-6 border border-gray-300 rounded-sm p-1 shadow'>
      <span className='text-[10px] font-semibold text-blue-700 capitalize text-nowrap'>{title}</span>
      <span className='text-[11px] text-gray-700  text-nowrap'>{desc}</span>
      <div className='absolute z-2 h-5 w-5 flex items-center bg-white justify-center border border-gray-300 -right-2 -top-2 rounded-full text-blue-700'>
        <PushPinIcon fontSize='small' className='p-[3px]'/>
      </div>
    </div>
  )
}

