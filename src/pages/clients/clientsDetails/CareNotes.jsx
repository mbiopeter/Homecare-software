import React, { useEffect, useState } from 'react';
import { PocADLs, PocHandOff, PocIncidents, PocMedications, PocObservations, PocVitals, TodaysADLs, TodaysHandOffNotes, TodaysIncidents, TodaysMedications, TodaysObservations, TodaysVital } from './pocComponents/Poc';
import LocalPrintshopIcon from '@mui/icons-material/LocalPrintshop';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';


const navLinks = ['Vitals','ADLs','Medications','Observations','Handoff Notes','Incidents'];

const innitialpocData = [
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
      mobility: false,       // Assisted ambulation = false (needs help)
      bathing: false,        // Completed with 2-person assist = false
      feeding: false,        // Self-fed with supervision = false (supervised)
      toileting: false,      // Requires assistance = false
      dressing: false,       // Partial assistance needed = false
      continence: false,     // Occasional urge incontinence = false (impaired)
      cognitiveStatus: true, // Alert and oriented x3 = true (normal)
    },
    medications: [
      {
        name: "Lisinopril",
        dose: "10 mg",
        route: "oral",
        timeGiven: "08:00",
        givenBy: "RN001",
        type: "Scheduled",
      },
      {
        name: "Metformin",
        dose: "500 mg",
        route: "oral",
        timeGiven: "08:00",
        givenBy: "RN001",
        type: "Scheduled",
      },
    ],
    observation:
      "Patient appears alert and oriented. Slight swelling observed in the left ankle. No signs of acute distress. Skin intact without wounds.",
    handoffNotes:
      "Monitor ankle swelling; continue diuretic therapy. Await imaging results. Encourage fluid intake.",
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
      mobility: true,        // Ambulated with PT = true (independent or assisted but counted as functional)
      bathing: true,         // No assistance needed = true
      feeding: true,         // Ate 100% of lunch = true
      toileting: true,       // Independent = true
      dressing: true,        // Independent = true
      continence: true,      // Continent = true
      cognitiveStatus: true, // Alert and oriented x3 = true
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
      },
    ],
    observation:
      "Pain reported at 3/10 in knees post-PT. No redness or signs of inflammation noted.",
    handoffNotes: "Pain well managed; continue PT per schedule.",
    incidents: [
      {
        time: "12:50",
        description: "Patient reported mild dizziness during PT session; session paused briefly.",
        staffNotified: "PT Therapist",
        location: "Rehab Gym",
      },
    ],
  },
  {
    date: "2025-05-24T18:45:00Z",
    vitals: {
      temperature: "38.3°C",
      heartRate: "96 bpm",
      respiratoryRate: "22 breaths/min",
      bloodPressure: "130/84 mmHg",
      oxygenSaturation: "95%",
      painScale: "4/10",
      bloodGlucose: "140 mg/dL",
    },
    adls: {
      mobility: false,       // Bed rest ordered = false
      bathing: false,        // Sponge bath provided = false (not independent)
      feeding: false,        // Fed 50% of dinner, nausea noted = false (partially independent)
      toileting: false,      // Bedpan used = false (dependent)
      dressing: false,       // Assisted = false
      continence: false,     // Urinary catheter in place = false (dependent)
      cognitiveStatus: false,// Mildly confused = false
    },
    medications: [
      {
        name: "Ceftriaxone",
        dose: "1g",
        route: "IV",
        timeGiven: "18:30",
        givenBy: "RN003",
        type: "Scheduled",
      },
    ],
    observation:
      "Febrile with flushed skin, mildly confused. Awaiting cultures. IV fluids started.",
    handoffNotes:
      "Watch for signs of sepsis. Maintain IV access and monitor vitals every 2 hours.",
    incidents: [
      {
        time: "18:10",
        description:
          "Patient vomited after dinner; emesis basin provided. No aspiration observed.",
        staffNotified: "RN003",
        location: "Room 210",
      },
      {
        time: "19:45",
        description:
          "Patient became mildly agitated; responded to verbal reassurance.",
        staffNotified: "RN003",
        location: "Room 210",
      },
    ],
  },
  {
    date: "2025-05-25T02:00:00Z",
    vitals: {
      temperature: "37.0°C",
      heartRate: "88 bpm",
      respiratoryRate: "20 breaths/min",
      bloodPressure: "124/82 mmHg",
      oxygenSaturation: "96%",
      painScale: "0/10",
    },
    adls: {
      mobility: false,       // Transferred to wheelchair with assist = false
      bathing: true,         // Not required at night = true (no bathing done but no assistance needed)
      feeding: false,        // NPO = false
      toileting: false,      // Urinary catheter in place = false
      dressing: false,       // Changed into hospital gown = false (dependent)
      continence: false,     // Catheterized = false
      cognitiveStatus: false,// Alert but mildly agitated = false (impaired)
    },
    medications: [
      {
        name: "Ondansetron",
        dose: "4 mg",
        route: "IV",
        timeGiven: "01:45",
        givenBy: "RN004",
        type: "PRN",
        reason: "Nausea",
      },
    ],
    observation:
      "Resting comfortably, nausea resolved. Mild agitation noted during shift change.",
    handoffNotes:
      "Observe for return of GI symptoms. Patient to remain NPO until AM rounds.",
    incidents: [
      {
        time: "02:15",
        description: "Patient attempted to get out of bed unassisted, assisted back safely to bed.",
        staffNotified: "RN004",
        location: "Room 210",
      },
    ],
  },
  {
    date: "2025-05-26T07:30:00Z",
    vitals: {
      temperature: "36.7°C",
      heartRate: "76 bpm",
      respiratoryRate: "16 breaths/min",
      bloodPressure: "117/73 mmHg",
      oxygenSaturation: "98%",
      painScale: "0/10",
    },
    adls: {
      mobility: true,        // Independent = true
      bathing: true,         // Completed in shower with minimal supervision = true
      feeding: true,         // Ate full breakfast = true
      toileting: true,       // Independent = true
      dressing: true,        // Independent = true
      continence: true,      // Continent = true
      cognitiveStatus: true, // Fully alert and oriented x3 = true
    },
    medications: [
      {
        name: "Levothyroxine",
        dose: "50 mcg",
        route: "oral",
        timeGiven: "07:00",
        givenBy: "RN005",
        type: "Scheduled",
      },
    ],
    observation:
      "Patient appears in good spirits, cooperative, and fully oriented. Normal bowel movement reported.",
    handoffNotes: "Patient stable; clear for discharge tomorrow pending labs.",
    incidents: [
      {
        time: "06:50",
        description: "Patient requested assistance to bathroom, assisted without issues.",
        staffNotified: "RN005",
        location: "Room 210",
      },
    ],
  },
]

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

const createEmptyPocEntry = (date) => ({
  date: date.toISOString(),
  notCreated:true,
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
  medications: [],
  observation: "",
  handoffNotes: "",
  incidents: [],
});


const CareNotes = () => {

  const [pocData, setPocData] = useState(() => {
    const data = innitialpocData;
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

  //new poc usestates
  const [showTodaysVitals, setShowTodaysVitals] = useState(false);
  const [showTodaysADLs, setShowTodaysADLs] = useState(false);
  const [showTodaysMedications, setShowTodaysMedications] = useState(false);
  const [showTodaysObservations, setShowTodaysObservations] = useState(false);
  const [showTodaysHandOffNotes, setShowTodaysHandOffNotes] = useState(false);
  const [showTodaysIncidents, setShowTodaysIncidents] = useState(false);

  const handleNewPoc = () => {
    console.log('Function called!');
    activeTab === 'Vitals' ? setShowTodaysVitals(true):
    activeTab === 'ADLs' ? setShowTodaysADLs(true):
    activeTab === 'Medications' ? setShowTodaysMedications(true):
    activeTab === 'Observations' ? setShowTodaysObservations(true):
    activeTab === 'Handoff Notes' ? setShowTodaysHandOffNotes(true):
    activeTab === 'Incidents' ? setShowTodaysIncidents(true):
    null;
  }

  const renderComponents = () => {
    if (!activePocData || activePocData.notCreated) return <div className="text-center text-gray-500">
        {activePocData ? 'Todays record not yet created' : 'No data available for the selected date.'}
      </div>;
    
    return(
        activeTab === 'Vitals' ? <PocVitals vitals={activePocData.vitals} showTodaysVitals={showTodaysVitals} setShowTodaysVitals={setShowTodaysVitals} />:
        activeTab === 'ADLs' ? <PocADLs adls={activePocData.adls} />:
        activeTab === 'Medications' ? <PocMedications medications={activePocData.medications} />:
        activeTab === 'Observations' ? <PocObservations observation={activePocData.observation} />:
        activeTab === 'Handoff Notes' ? <PocHandOff handoffNotes={activePocData.handoffNotes} />:
        activeTab === 'Incidents' ? <PocIncidents incidents={activePocData.incidents} />:
        null
    )
  }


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
            />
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

          {activePocData && activePocData.notCreated ?<button onClick={handleNewPoc}  className='px-4 py-2 text-[13px] flex flex-row gap-2 items-center mb-2 font-bold text-white rounded cursor-pointer bg-[#3B5998]'>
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
          <TodaysADLs showTodaysADLs={showTodaysADLs} setShowTodaysADLs={setShowTodaysADLs}/>
          <TodaysMedications showTodaysMedications={showTodaysMedications} setShowTodaysMedications={setShowTodaysMedications}/>
          <TodaysObservations showTodaysObservations={showTodaysObservations} setShowTodaysObservations={setShowTodaysObservations}/>
          <TodaysHandOffNotes showTodaysHandOffNotes={showTodaysHandOffNotes} setShowTodaysHandOffNotes={setShowTodaysHandOffNotes}/>
          <TodaysIncidents showTodaysIncidents={showTodaysIncidents} setShowTodaysIncidents={setShowTodaysIncidents}/>
        </div>
        
      </div>
    </div>
  );
};

export default CareNotes;