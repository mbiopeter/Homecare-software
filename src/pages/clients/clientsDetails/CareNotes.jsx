import React, { useEffect, useState } from 'react';
import{ Emar, PocADLs, PocHandOff, PocIncidents, PocMedications, PocObservations, PocVitals, TodaysADLs, TodaysHandOffNotes, TodaysIncidents, TodaysMedications, TodaysObservations, TodaysVital } from './pocComponents/Poc';
import LocalPrintshopIcon from '@mui/icons-material/LocalPrintshop';
import { DateFilter } from './Profile/subPages/subPagesComponents/DateFilter';
import { ToastModal } from '../../../components/ToastModal';


const navLinks = ['Vitals','ADLs','EMAR','Observations','Handoff Notes','Incidents'];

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


const CareNotes = () => {

  const [pocData, setPocData] = useState(() => {
    const data = initialPocData;
    const todayStr = new Date().toISOString().slice(0, 10);
    if (!data.some(e => e.date.slice(0,10) === todayStr)) {
      data.push(createEmptyPocEntry(new Date()));
    }
    return data;
  });

  const [selectedDate, setSelectedDate] = useState(new Date());

  const [activePocData, setActivePocData] = useState(() => {
    const selectedDateStr = selectedDate.toISOString().slice(0, 10);
    return pocData.find(item => item.date.slice(0, 10) === selectedDateStr) || createEmptyPocEntry(selectedDate);
  });
  
  // Keep activePocData in sync with selectedDate
  useEffect(() => {
    const selectedDateStr = selectedDate.toISOString().slice(0, 10);
    const found = pocData.find(item => item.date.slice(0, 10) === selectedDateStr);
    if (found) {
      setActivePocData(found);
    } else {
      setActivePocData(createEmptyPocEntry(selectedDate));
    }
  }, [selectedDate, pocData]);

  const [activeTab, setActiveTab] = useState('EMAR')

  const[medicationDetails, setMedicationDetails]  = useState({})

  //new poc new pop ups usestates
  const [showTodaysVitals, setShowTodaysVitals] = useState(false);
  const [showTodaysMedications, setShowTodaysMedications] = useState(false);
  const [showTodaysObservations, setShowTodaysObservations] = useState(false);
  const [showTodaysHandOffNotes, setShowTodaysHandOffNotes] = useState(false);
  const [showTodaysIncidents, setShowTodaysIncidents] = useState(false);

  const handleNewPoc = () => {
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

  const [showPopup, setShowPopup] = useState(false);
  const [popupTitle, setPopupTitle] = useState('');
  const [popupMessage, setPopupMessage] = useState('');

  const handleAdministerMedication = (details) => {
      console.log('Administer medication clicked:', JSON.stringify(details, null, 2));

      const nextTimeToBeGivenDate = new Date(details.nextTimeTimeToBeGiven);
      const now = new Date();
      const oneHour = 60 * 60 * 1000;
      const isToday = nextTimeToBeGivenDate.getFullYear() === now.getFullYear() &&
        nextTimeToBeGivenDate.getMonth() === now.getMonth() &&
        nextTimeToBeGivenDate.getDate() === now.getDate();

      if (!isToday) {
          setShowPopup(true);
          setPopupTitle('Medication!');
          setPopupMessage(`${details.medicationName}  is not scheduled for today.!`);
          return;
      }
      
      const [hours, minutes] = details.time.split(':').map(Number);
      const scheduledTime = new Date();
      scheduledTime.setHours(hours, minutes, 0, 0);
      const timeDifference = scheduledTime.getTime() - now.getTime();
      if (timeDifference < -oneHour) {
          setShowPopup(true);
          setPopupTitle('Medication!');
          setPopupMessage(`${details.medicationName} is overdue and can no longer be administered!`);
          return;
      }

      // Check if the medication is due in the future
      if (timeDifference > oneHour) {
          const adminStartTime = new Date(scheduledTime.getTime() - oneHour);
          const adminEndTime = new Date(scheduledTime.getTime() + oneHour);
          setShowPopup(true);
          setPopupTitle('Medication!');
          setPopupMessage(`${details.medicationName} can be administered between ${adminStartTime.toLocaleTimeString()} and ${adminEndTime.toLocaleTimeString()}`);
          return;
      }

      // If it's within the window, proceed
      setShowTodaysMedications(true);
      setMedicationDetails(details);
  };

  const selectedDateStr = selectedDate.toISOString().slice(0, 10);
  const todayStr = new Date().toISOString().slice(0, 10);
  const renderComponents = () => {
    const isNotCreated = activePocData?.notCreated;
  
    // Find the last available (non-notCreated) data for each tab except ADLs
    const getLastAvailableData = (key) => {

      const sorted = [...pocData]
        .filter(item => !item.notCreated && item[key])
        .sort((a, b) => new Date(b.date) - new Date(a.date));
      const exactMatch = sorted.find(item => item.date.slice(0, 10) === selectedDateStr);
      if (exactMatch) return exactMatch[key];
      if (selectedDateStr === todayStr && sorted.length > 0) {
        return sorted[0][key];
      }
      return null;
    };
    
    if (isNotCreated) {
      return (
        activeTab === 'Vitals' ? (
          <PocVitals vitals={getLastAvailableData('vitals') || {}} showTodaysVitals={showTodaysVitals} setShowTodaysVitals={setShowTodaysVitals}/>
        ) : activeTab === 'ADLs' ? (
          <TodaysADLs selectedDateStr={selectedDateStr} todayStr={todayStr}  />
        ) : activeTab === 'EMAR' ? (
          <Emar selectedDateStr={selectedDateStr} handleAdministerMedication={handleAdministerMedication}/>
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
      ) : activeTab === 'EMAR' ? (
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

  console.log(selectedDate);
  //add medication: classification:PRN,  shift, vitals (if required),site (if required), 
  //vitals required 
  //give modal below: add taken instruction
  //Vitals(if applicable)
  //Site  (if applicable)


  return (
    <>
      {showPopup && <ToastModal
          title={popupTitle}
          message={popupMessage}
          onClose={() => setShowPopup(false)}
      />}
      <div className="flex flex-col gap-2  overflow-auto">


{/*         <div className='w-full p-4  flex justify-between flex-col gap-2 md:flex-row items-center'>
          <div className='flex flex-row flex-wrap gap-4'>
            <div className='p-2 h-12 hidden w-12 rounded-full text-gray-700 text-[20px] md:flex items-center justify-center uppercase font-bold bg-gray-300'>
              SJ
            </div>
            <div className='flex flex-col items-start justify-start'>
              <span className='text-[16px] text-gray-700 font-[700]'>Caregiver: Sarah Johnson</span>
              {activePocData ? (
                <span className='text-[14px] text-gray-700 font-normal'>
                  Date: {new Date(activePocData.date).toLocaleDateString('en-US', {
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

          <DateFilter selectedDate={selectedDate} setSelectedDate={setSelectedDate} />
        </div> */}

        {/** Main specific info view */}
        <div className='w-full flex flex-col gap-2  rounded-md shadow-md border bg-[#f8f8f8] border-gray-200'>
          
          <div className='flex flex-col-reverse overflow-auto md:flex-row pr-4 justify-between items-center retro-shadow'>

            <div className="flex overflow-x-auto retro-tab-container">
                {navLinks.map((item, index) => (
                    <div 
                        onClick={() => setActiveTab(item)} 
                        key={index} 
                        className={`cursor-pointer px-3 py-1 font-medium whitespace-nowrap text-xs ${activeTab === item ? 'retro-tab-active' : 'retro-tab-inactive'}`}  >
                        <span className="uppercase dark-blue-text">{item}</span>
                    </div>
                ))}
            </div>
            <div className='flex overflow-auto flex-row items-center gap-2 py-1'>
              <DateFilter selectedDate={selectedDate} setSelectedDate={setSelectedDate} />
              {activePocData && activePocData.notCreated && activeTab !== 'ADLs' && activeTab !== 'EMAR' && selectedDateStr === todayStr && <button onClick={handleNewPoc}  className='retro-btn '>
                Create Record
              </button>}
            </div>


          </div>
          <div className='h-[68vh] md:p-4 overflow-auto'>
            {renderComponents()}
            <TodaysVital showTodaysVitals={showTodaysVitals} setShowTodaysVitals={setShowTodaysVitals}/>
            <TodaysMedications showTodaysMedications={showTodaysMedications} setShowTodaysMedications={setShowTodaysMedications} details={medicationDetails} />
            <TodaysObservations showTodaysObservations={showTodaysObservations} setShowTodaysObservations={setShowTodaysObservations}/>
            <TodaysHandOffNotes showTodaysHandOffNotes={showTodaysHandOffNotes} setShowTodaysHandOffNotes={setShowTodaysHandOffNotes}/>
            <TodaysIncidents showTodaysIncidents={showTodaysIncidents} setShowTodaysIncidents={setShowTodaysIncidents}/>
          </div>
          
        </div>
      </div>
    </>
  );
};

export default CareNotes;