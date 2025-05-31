import React, { useEffect, useState } from 'react';
import { PocADLs, PocHandOff, PocIncidents, PocMedications, PocObservations, PocVitals, TodaysADLs, TodaysHandOffNotes, TodaysIncidents, TodaysMedications, TodaysObservations, TodaysVital } from './pocComponents/Poc';
import LocalPrintshopIcon from '@mui/icons-material/LocalPrintshop';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';


const navLinks = ['Vitals','ADLs','Medications','Observations','Handoff Notes','Incidents'];

const initialPocData = [
  {
    date: "2025-05-22T08:30:00Z",
    vitals: {
      temperature: "37.2°C",
      heartRate: "82 bpm",
      respiratoryRate: "18 breaths/min",
      bloodPressure: "122/78 mmHg",
      oxygenSaturation: "97%",
      painScale: "1/10",
      bloodGlucose: "110 mg/dL",
    },
    adls: {
      mobility: false,
      bathing: false,
      feeding: false,
      toileting: false,
      dressing: false,
      continence: false,
      cognitiveStatus: true,
    },
    medications: [
      {
        name: "Lisinopril",
        dose: "10 mg",
        route: "oral",
        timeGiven: "08:00",
        givenBy: "RN001",
        type: "Scheduled",
        status: "administered",
      },
      {
        name: "Metformin",
        dose: "500 mg",
        route: "oral",
        timeGiven: "08:00",
        givenBy: "RN001",
        type: "Scheduled",
        status: "administered",
      },
      {
        name: "Atorvastatin",
        dose: "20 mg",
        route: "oral",
        timeGiven: "20:00",
        givenBy: "RN002",
        type: "Scheduled",
        status: "overdued",
      },
    ],
    observation:"Patient appears alert and oriented. Slight swelling observed in the left ankle. No signs of acute distress. Skin intact without wounds.",
    handoffNotes: [
      "Monitor ankle swelling; continue diuretic therapy.",
      "Await imaging results.",
      "Encourage fluid intake."
    ],
    generalNotes: [
      "Patient interacted well with staff.",
      "Tolerated breakfast."
    ],
    patientRequestNotes: [
      "Requested warm blanket in the morning."
    ],
    familyInputNotes: [
      "Daughter called, asked about dietary restrictions."
    ],
    callLogNotes: [
      "Call from pharmacy confirming prescription delivery."
    ],
    healthConcernNotes: [
      "Monitor blood pressure trend.",
      "Slight elevation noted past two mornings."
    ],
    incidents: [
      {
        time: "07:45",
        description: "Patient experienced mild dizziness when standing, assisted to sit down.",
        staffNotified: "RN001",
        location: "Room 210",
      },
    ],
  },
  {
    date: "2025-05-23T14:00:00Z",
    vitals: {
      temperature: "36.9°C",
      heartRate: "78 bpm",
      respiratoryRate: "17 breaths/min",
      bloodPressure: "118/75 mmHg",
      oxygenSaturation: "96%",
      painScale: "3/10",
    },
    adls: {
      mobility: true,
      bathing: true,
      feeding: true,
      toileting: true,
      dressing: true,
      continence: true,
      cognitiveStatus: true,
    },
    medications: [
      {
        name: "Acetaminophen",
        dose: "650 mg",
        route: "oral",
        timeGiven: "13:45",
        givenBy: "RN002",
        type: "PRN",
        reason: "Knee pain",
        status: "administered",
      },
      {
        name: "Ibuprofen",
        dose: "200 mg",
        route: "oral",
        timeGiven: "12:00",
        givenBy: "RN002",
        type: "PRN",
        reason: "Back pain",
        status: "administered",
      },
      {
        name: "Vitamin D",
        dose: "1000 IU",
        route: "oral",
        timeGiven: "08:00",
        givenBy: "RN001",
        type: "Scheduled",
        status: "overdued",
      },
    ],
    observation: "Pain reported at 3/10 in knees post-PT. No redness or signs of inflammation noted.",
    handoffNotes: [
      "Monitor ankle swelling; continue diuretic therapy.",
      "Await imaging results.",
      "Encourage fluid intake."
    ],
    generalNotes: [
      "Patient interacted well with staff.",
      "Tolerated breakfast."
    ],
    patientRequestNotes: [
      "Requested warm blanket in the morning."
    ],
    familyInputNotes: [
      "Daughter called, asked about dietary restrictions."
    ],
    callLogNotes: [
      "Call from pharmacy confirming prescription delivery."
    ],
    healthConcernNotes: [
      "Monitor blood pressure trend.",
      "Slight elevation noted past two mornings."
    ],
    incidents: [
      {
        time: "12:50",
        description: "Patient reported mild dizziness during PT session; session paused briefly.",
        staffNotified: "PT Therapist",
        location: "Rehab Gym",
      },
    ],
  },
];

const createEmptyPocEntry = (date) => ({
  date: date.toISOString(),
  notCreated: true,
  vitals: {
    temperature: "",
    heartRate: "",
    respiratoryRate: "",
    bloodPressure: "",
    oxygenSaturation: "",
    painScale: "",
    bloodGlucose: "",
  },
  adls: {
    mobility: false,
    bathing: false,
    feeding: false,
    toileting: false,
    dressing: false,
    continence: false,
    cognitiveStatus: false,
  },
  medications: [
    {
      name: "Lisinopril",
      dose: "10 mg",
      route: "oral",
      timeGiven: "08:00",
      givenBy: "RN001",
      type: "Scheduled",
      status: "administered",
    },
    {
      name: "Metformin",
      dose: "500 mg",
      route: "oral",
      timeGiven: "08:00",
      givenBy: "RN002",
      type: "Scheduled",
      status: "waiting",
    },
    {
      name: "Acetaminophen",
      dose: "650 mg",
      route: "oral",
      timeGiven: "12:00",
      givenBy: "RN003",
      type: "PRN",
      reason: "Headache",
      status: "waiting",
    },
  ],
  observation: "",
  handoffNotes: [],
  generalNotes: [],
  patientRequestNotes: [],
  familyInputNotes: [],
  callLogNotes: [],
  healthConcernNotes: [],
  incidents: [],
});

const CustomInput = React.forwardRef(({ value, onClick, onChange, placeholder }, ref) => (
  <input
    ref={ref}
    value={value}
    onClick={onClick}
    onChange={onChange}
    placeholder={placeholder}
    className='outline-none cursor-pointer'
  />
));

const CareNotes = () => {

  const [pocData, setPocData] = useState(() => {
    const data = initialPocData;
    const todayStr = new Date().toISOString().slice(0, 10);
    if (!data.some(e => e.date.slice(0,10) === todayStr)) {
      data.push(createEmptyPocEntry(new Date()));
    }
    return data;
  });


  const lastSevenItems = pocData.slice(-5);
  const [activePocData, setActivePocData] = useState(lastSevenItems[lastSevenItems.length - 1]);

  const [activeTab, setActiveTab] = useState('Vitals')

  const [selectedDate, setSelectedDate] = useState(null);
  const [filteredData, setFilteredData] = useState(pocData.slice(-5)); 
  

  const filterByDate = (date) => {
    if (!date) {
      setFilteredData(pocData.slice(-5));
      setActivePocData(pocData[pocData.length - 1]);
      return;
    }
  
    // Filter entries where date matches (ignoring time)
    const filtered = pocData.filter(item => {
      const itemDate = new Date(item.date);
      return (
        itemDate.getFullYear() === date.getFullYear() &&
        itemDate.getMonth() === date.getMonth() &&
        itemDate.getDate() === date.getDate()
      );
    });
  
    if (filtered.length === 0) {
      setFilteredData([]);
      setActivePocData(null);
    } else {
      setFilteredData(filtered);
      setActivePocData(filtered[0]);
    }
  };

  const[medicationDetails, setMedicationDetails]  = useState({})

  //new poc new pop ups usestates
  const [showTodaysVitals, setShowTodaysVitals] = useState(false);
  const [showTodaysMedications, setShowTodaysMedications] = useState(false);
  const [showTodaysObservations, setShowTodaysObservations] = useState(false);
  const [showTodaysHandOffNotes, setShowTodaysHandOffNotes] = useState(false);
  const [showTodaysIncidents, setShowTodaysIncidents] = useState(false);

  const handleNewPoc = () => {
    //console.log('Function called!');
    activeTab === 'Vitals' ? setShowTodaysVitals(true):
    activeTab === 'Observations' ? setShowTodaysObservations(true):
    activeTab === 'Handoff Notes' ? setShowTodaysHandOffNotes(true):
    activeTab === 'Incidents' ? setShowTodaysIncidents(true):
    null;
  }

  const formatToDateOnly = (isoString) => {
    const date = new Date(isoString);
    if (isNaN(date.getTime())) return null;
    return date.toISOString().split("T")[0];
  };

  const handleAdministerMedication = (details) => {
    const medDate = formatToDateOnly(pocData[pocData.length - 1].date);
    const todayDate = new Date().toISOString().split("T")[0];
  
    if (details.status === 'waiting' && medDate && medDate === todayDate) {
      setShowTodaysMedications(true);
      setMedicationDetails(details);
    }
  };


  const renderComponents = () => {
    const isNotCreated = activePocData?.notCreated;
  
    // Find the last available (non-notCreated) data for each tab except ADLs
    const getLastAvailableData = (key) => {
      return [...pocData]
        .filter(item => !item.notCreated && item[key])
        .sort((a, b) => new Date(b.date) - new Date(a.date))[0]?.[key];
    };
  
    if (isNotCreated) {
      return (
        activeTab === 'Vitals' ? (
          <PocVitals vitals={getLastAvailableData('vitals')} showTodaysVitals={showTodaysVitals} setShowTodaysVitals={setShowTodaysVitals}/>
        ) : activeTab === 'ADLs' ? (
          <TodaysADLs />
        ) : activeTab === 'Medications' ? (
          <PocMedications medications={pocData[pocData.length - 1].medications} handleAdministerMedication={handleAdministerMedication}/>
        ) : activeTab === 'Observations' ? (
          <PocObservations observation={getLastAvailableData('observation')} />
        ) : activeTab === 'Handoff Notes' ? (
          <PocHandOff
            handoffNotes={getLastAvailableData('handoffNotes')}
            generalNotes={getLastAvailableData('generalNotes')}
            patientRequestNotes={getLastAvailableData('patientRequestNotes')}
            familyInputNotes={getLastAvailableData('familyInputNotes')}
            callLogNotes={getLastAvailableData('callLogNotes')}
            healthConcernNotes={getLastAvailableData('healthConcernNotes')}/>
        ) : activeTab === 'Incidents' ? (
          <PocIncidents incidents={getLastAvailableData('incidents')} />
        ) : null
      );
    }
  
    return (
      activeTab === 'Vitals' ? (
        <PocVitals vitals={activePocData.vitals} showTodaysVitals={showTodaysVitals} setShowTodaysVitals={setShowTodaysVitals}/>
      ) : activeTab === 'ADLs' ? (
        <PocADLs adls={activePocData.adls} />
      ) : activeTab === 'Medications' ? (
        <PocMedications medications={activePocData.medications} handleAdministerMedication={handleAdministerMedication}/>
      ) : activeTab === 'Observations' ? (
        <PocObservations observation={activePocData.observation} />
      ) : activeTab === 'Handoff Notes' ? (
        <PocHandOff handoffNotes={activePocData.handoffNotes} />
      ) : activeTab === 'Incidents' ? (
        <PocIncidents incidents={activePocData.incidents} />
      ) : null
    );
  };


  return (
    <div className="flex flex-col gap-2 p-4 overflow-auto">

      {/** Date View */}
      <div className="flex flex-row p-3 overflow-auto h-auto w-full gap-2 items-center">
        <div className="flex gap-2 overflow-x-auto flex-1">
          {[...filteredData]
            .sort((a, b) => new Date(a.date) - new Date(b.date))
            .map((entry, index) => {
              const dateObj = new Date(entry.date);
              const isActive = activePocData && activePocData.date === entry.date;

              const today = new Date();
              const isToday = dateObj.toDateString() === today.toDateString();
              const bgColor = isToday ? 'bg-yellow-300' : 'bg-green-300';

              const borderColor = isActive ? 'border-blue-500' : 'border-gray-300';

              return (
                <div
                  key={index}
                  onClick={() => setActivePocData(entry)}
                  className={`py-1 px-3 rounded-full border ${borderColor} cursor-pointer shadow-md ${bgColor}`}>
                  <span className="text-[14px] whitespace-nowrap text-gray-700 font-normal">
                    {dateObj.toLocaleDateString('en-US', {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              );
          })}
        </div>

        {/* Datepicker */}
        <div className="ml-4 shadow px-4 py-2 rounded-full border border-gray-200 cursor-pointer">
          <DatePicker
            selected={selectedDate}
            onChange={(date) => {
              setSelectedDate(date);
              filterByDate(date);
            }}
            placeholderText="Filter by date"
            dateFormat="MMMM d, yyyy"
            isClearable
            customInput={<CustomInput />}
            includeDates={pocData.map(item => item.date)}/>
        </div>

      </div>

      {/** Basic info view */}
      <div className='w-full px-4 py-2 '>
        <div className='flex flex-row gap-4'>
          <div className='p-2 h-12 w-12 rounded-full text-gray-700 text-[20px] flex items-center justify-center uppercase font-bold bg-gray-300'>
            SJ
          </div>
          <div className='flex flex-col items-start justify-start'>
            <span className='text-[16px] text-gray-700 font-[700]'>Caregiver: Sarah Johnson</span>
            {activePocData ? (
              <span className='text-[14px] text-gray-700 font-normal'>
                Visit Date: {new Date(activePocData.date).toLocaleDateString('en-US', {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </span>
              ) : (
                <span className="text-red-600 font-semibold">No POC items on the selected date.</span>
              )}
          </div>
        </div>
      </div>

      {/** Main specific info view */}
      <div className='w-full flex flex-col gap-2 p-4 rounded-md shadow-md border bg-[#f8f8f8] border-gray-200'>
        
        <div className='flex flex-row justify-between items-center border-b border-b-gray-200'>

          <div className='flex flex-row gap-4'>
            {navLinks.map((item, index) => (
              <div onClick={() => setActiveTab(item)} key={index} className={`cursor-pointer ${activeTab === item && 'border-b-3 border-b-blue-600'}`}>
                <span className='text-[14px] capitalize text-gray-700 font-[600]'>{item}</span>
              </div>
            ))}
          </div>

          {activePocData && activePocData.notCreated && activeTab !== 'ADLs' && activeTab !== 'Medications' ?<button onClick={handleNewPoc}  className='px-4 py-2 text-[13px] flex flex-row gap-2 items-center mb-2 font-bold text-white rounded cursor-pointer bg-[#3B5998]'>
            Create Record
          </button>:
          <button className='px-4 py-2 text-[13px] flex flex-row gap-2 items-center mb-2 font-bold text-white rounded cursor-pointer bg-[#3B5998]'>
            <LocalPrintshopIcon fontSize='small' className='text-white'/>
            Print
          </button>}

        </div>
        <div className='p-4 h-[38vh] overflow-auto'>
          {renderComponents()}
          <TodaysVital showTodaysVitals={showTodaysVitals} setShowTodaysVitals={setShowTodaysVitals}/>
          <TodaysMedications showTodaysMedications={showTodaysMedications} setShowTodaysMedications={setShowTodaysMedications} details={medicationDetails} />
          <TodaysObservations showTodaysObservations={showTodaysObservations} setShowTodaysObservations={setShowTodaysObservations}/>
          <TodaysHandOffNotes showTodaysHandOffNotes={showTodaysHandOffNotes} setShowTodaysHandOffNotes={setShowTodaysHandOffNotes}/>
          <TodaysIncidents showTodaysIncidents={showTodaysIncidents} setShowTodaysIncidents={setShowTodaysIncidents}/>
        </div>
        
      </div>
    </div>
  );
};

export default CareNotes;