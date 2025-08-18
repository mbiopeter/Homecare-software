import React, { useState, useRef, useContext, useEffect } from 'react';
import NewClientCardPop from '../NewClientCardPop';
import RefillMedicationCardPop from '../RefillMedicationCardPop';
import VitalCardPop from '../VitalCardPop';
import { Medications, Notifications, PrintReports } from './medicationsComponents/Medications';
import {
  SettingsOverscan as SettingsOverscanIcon,
  ExpandLess as ExpandLessIcon,
  ExpandMore as ExpandMoreIcon,
  HealthAndSafety as HealthAndSafetyIcon,
  MedicalServices as MedicalServicesIcon,
  LocalHospital as LocalHospitalIcon,
  Female as FemaleIcon,
  FamilyRestroom as FamilyRestroomIcon,
  Favorite as FavoriteIcon,
} from '@mui/icons-material';
import LocalPrintshopIcon from '@mui/icons-material/LocalPrintshop';
import { Allergies, ChildIllness, ChronicIllness, FamilyHistory, FunctionalAbility, HealthPromotion, Immunization, LastExaminations, MajorHealthHistory, PastMedicalHistory, PersonalHabits, PresentingHealthStatus, ReasonForSeekingHomeCare, SexualActivities, SystemReview, WomenHealth } from './healthHistoryComponents/HealthHistoryComponents';
import ClientProfileComp from './Profile/ClientProfileComp';
import { useParams } from 'react-router-dom';
import { ItemsContext } from '../../../api/FetchContextApi';


const ClientProfile = () => {
  const [activeTab, setActiveTab] = useState('my-profile');
  const [isEditMode, setIsEditMode] = useState(false);
  const contentRef = useRef(null);

    const { clientId } = useParams();

    const { allClientDetails} = useContext(ItemsContext);

    const [selectedClient, setSelectedClient] = useState({});

    useEffect(() => {
        const client = allClientDetails.find(
            (c) => String(c.clientId) === String(clientId)
        );
        setSelectedClient(client || {});
    }, [clientId, allClientDetails]);
  
  // Client data that would normally come from API/database
  const clientData = {
    firstName: "Johnny",
    lastName: "Cash",
    fullName: "Johnny Cash",
    gender: "Male",
    dob: "04/15/1960",
    age: "64",
    ssn: "XXX-XX-XXXX",
    phone: "(555) 123-4567",
    email: "johnny.cash@example.com",
    address: "1659 Woodland Avenue W",
    city: "Nashville",
    state: "TN",
    zip: "37203",
    language: "English",
    emergencyContact: {
      name: "June Carter",
      relationship: "Spouse",
      phone: "(555) 987-6543"
    },
    physician: {
      name: "Dr. Robert Smith",
      phone: "(555) 456-7890"
    },
    medicalConditions: ["Hypertension", "Arthritis"],
    medications: ["Lisinopril 10mg", "Metoprolol 25mg", "Naproxen 500mg"],
    allergies: "Penicillin, Sulfa drugs",
    insurance: {
      provider: "BlueCross BlueShield",
      policyNumber: "BCB123456789"
    },
    caregiver: "Maria Johnson"
  };
  
  const treatmentHistory = [
    { id: 1, date: '2025-03-07', treatment: 'Physical therapy', caregiver: 'Maria Johnson', notes: 'Completed 20 min of assisted exercises for arthritis management.' },
    { id: 2, date: '2025-03-05', treatment: 'Blood pressure check', caregiver: 'Maria Johnson', notes: 'Blood pressure stable at 130/82.' },
    { id: 3, date: '2025-03-03', treatment: 'Fall risk assessment', caregiver: 'James Wilson', notes: 'Low risk, no interventions needed at this time.' }
  ];
  
  const [vitalHistory, setVitalHistory] = useState([
    { id: 1, date: '2025-03-07', time: '09:15', bp: '130/82', pulse: 72, temp: '98.6°F', weightLbs: 178 },
    { id: 2, date: '2025-03-05', time: '10:30', bp: '132/84', pulse: 74, temp: '98.4°F', weightLbs: 179 },
    { id: 3, date: '2025-03-03', time: '09:00', bp: '134/86', pulse: 76, temp: '98.5°F', weightLbs: 180 }
  ]);
  
  const documents = [
    { id: 1, title: 'Care Plan Summary', date: '2025-02-15', type: 'PDF' },
    { id: 2, title: 'Medication List', date: '2025-03-01', type: 'PDF' },
    { id: 3, title: 'Physical Therapy Instructions', date: '2025-03-05', type: 'PDF' },
    { id: 4, title: 'Dietary Guidelines', date: '2025-02-20', type: 'PDF' }
  ];


  const toggleEditMode = () => {
    setIsEditMode(!isEditMode);
  };

  const handleInputChange = (e, field) => {
    const value = e.target.value;
    const updateNestedField = (obj, path, val) => {
      const keys = path.split('.');
      let current = obj;
      for (let i = 0; i < keys.length - 1; i++) {
        current = current[keys[i]];
      }
      current[keys[keys.length - 1]] = val;
      return { ...obj };
    };

    setClientData(prevData => updateNestedField(prevData, field, value));
  };

  const renderProfile = () => (
    <ClientProfileComp selectedClient={selectedClient} />
  );


  
  // Scroll to top of content area when changing tabs
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (contentRef.current) {
      contentRef.current.scrollTop = 0;
    }
  };

  // Function to scroll the content area
  const scrollContent = (direction) => {
    if (contentRef.current) {
      const scrollAmount = direction === 'up' ? -100 : 100;
      contentRef.current.scrollTop += scrollAmount;
    }
  };


  const[currentMedicationPage,setCurrentMedicationPage] = useState('medications')



  const renderMedications = () => (
    currentMedicationPage === 'medications' ? <Medications setCurrentMedicationPage={setCurrentMedicationPage} />
    : currentMedicationPage ===  'Notifications' ? <Notifications setCurrentMedicationPage={setCurrentMedicationPage}  /> 
    :<PrintReports setCurrentMedicationPage={setCurrentMedicationPage}  /> 
  );


  const [expandHistory, setExpandHistory] = useState(false);
  const [expandedTabs, setExpandedTabs] = useState({});
  const [activeCategory, setActiveCategory] = useState('Overview')
  const [activeSubCategory, setActiveSubCategory] = useState('Overview');

  const handleSetActiveTab = (category, subCategory) => {
    setActiveCategory(category);
    setActiveSubCategory(subCategory);
  }
  
  const helthHistoryTab = [
    {
      name: 'Overview',
      icon: <HealthAndSafetyIcon className="text-white" />,
      subCategories: ['Overview']
    },
    {
      name: 'Medical History',
      icon: <MedicalServicesIcon className="text-white" />,
      subCategories: ['Past Medical History', 'Chronic Illness', 'Allergies', 'Childhood Illnesses',]
    },
    {
      name: 'Hospitalization & Surgeries',
      icon: <LocalHospitalIcon className="text-white" />,
      subCategories: [ 'Major Health Events','Immunization Records']
    },
    {
      name: "Exams & Women's Health",
      icon: <FemaleIcon className="text-white" />,
      subCategories: ['Last Examinations', 'Women\'s Health']
    },
    {
      name: 'Family & Functional History',
      icon: <FamilyRestroomIcon className="text-white" />,
      subCategories: ['Family History', 'Functional Abilities', 'Health Promotion']
    },
    {
      name: 'System Review & Sexual Health',
      icon: <FavoriteIcon className="text-white" />,
      subCategories: ['Review of Systems', 'Sexual Health']
    }
  ];
  
  const toggleTab = (index) => {
    setExpandedTabs((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };
  const renderTreatmentsHistoryComponents = () => (

      activeSubCategory === 'Overview' ? <div className='grid w-full grid-cols-3 gap-5'>
        <ReasonForSeekingHomeCare reasonForSeekingHomeCare={selectedClient?.clientHealthHistory?.reasonForSeekingHomeCare || 'N/A'} />
        <PresentingHealthStatus presentingHealthStatus={selectedClient?.clientHealthHistory?.presentingHealthStatus || 'N/A'} />
        <PersonalHabits clientHealthHistory={selectedClient?.clientHealthHistory} />
      </div>:
      activeSubCategory === 'Past Medical History' ? <PastMedicalHistory clientMedications={selectedClient?.clientMedications} />:
      activeSubCategory === 'Chronic Illness' ? <ChronicIllness  clientHealthHistory={selectedClient?.clientHealthHistory} />:
      activeSubCategory === 'Allergies' ? <Allergies Allergies={selectedClient?.clientHealthHistory?.allergys} />:
      activeSubCategory === 'Childhood Illnesses' ? <ChildIllness childhoodIllnesses={selectedClient?.clientHealthHistory?.childhoodIllnesses} />:
      activeSubCategory === 'Major Health Events' ? <MajorHealthHistory clientHealthHistory={selectedClient?.clientHealthHistory} />:
      activeSubCategory === 'Immunization Records' ? <Immunization clientImmunizations={selectedClient?.clientHealthHistory?.clientImmunizations} />:
      activeSubCategory === 'Last Examinations' ? <LastExaminations clientLastExaminations={selectedClient?.clientHealthHistory?.clientLastExaminations} />:
      activeSubCategory === 'Women\'s Health' ? <WomenHealth clientWomenHealths={selectedClient?.clientHealthHistory?.clientWomenHealths} />:
      activeSubCategory === 'Family History' ? <FamilyHistory clientFamilyHealthHistorys={selectedClient?.clientHealthHistory?.clientFamilyHealthHistorys} />:
      activeSubCategory === 'Functional Abilities' ? <FunctionalAbility />:
      activeSubCategory === 'Health Promotion' ? <HealthPromotion />:
      activeSubCategory === 'Review of Systems' ? <SystemReview clientReviewOfSystems={selectedClient?.clientHealthHistory?.clientReviewOfSystems} />:
      activeSubCategory === 'Sexual Health' ? <SexualActivities />:
      null
  )

  const renderTreatments = () => (
    <div className="flex w-full h-[66vh] p-4 gap-4 transition-all duration-300">
      {/* Sidebar */}
      <div className={`${expandHistory ? 'w-[25%]' : 'w-[5%]'} shadow-lg overflow-y-auto transition-all duration-500 ease-in-out flex flex-col min-h-full border rounded-lg bg-[#3B5998] text-white`}>
        <div className="flex items-center justify-between px-3 py-2 border-b border-{#4060A3FF} cursor-pointer">
          <SettingsOverscanIcon onClick={() => setExpandHistory(!expandHistory)} className="text-white" />
          {expandHistory && <span className="text-sm font-semibold transition-all text-nowrap overflow-hidden">Health History</span>}
        </div>

        {helthHistoryTab.map((tab, index) => (
          <div key={index} className="border-b border-[#4060A3FF]">
            <div onClick={() => toggleTab(index)} className="flex items-center gap-3 px-3 py-2 hover:[#4060A3FF] cursor-pointer transition-all">
              {tab.icon}
              {expandHistory && (
                <div className="flex justify-between items-center w-full">
                  <span className="text-[15px] text-nowrap truncate">{tab.name}</span>
                  {expandedTabs[index]
                    ? <ExpandLessIcon fontSize="small" className="text-white" />
                    : <ExpandMoreIcon fontSize="small" className="text-white" />
                  }
                </div>
              )}
            </div>
            {/* Subcategories */}
            {expandHistory && (
              <div className={`transition-all duration-300 ease-in-out overflow-hidden ${expandedTabs[index] ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                <ul className="px-5 py-2 space-y-1">
                  {tab.subCategories.map((sub, subIndex) => (
                    <li key={subIndex} onClick={() => handleSetActiveTab(tab.name, sub)} className={`${activeSubCategory === sub ? 'text-white border-l-2 border-white':'text-blue-100'} text-[14px] cursor-pointer pl-2 text-nowrap hover:text-white border-l-2 border-gray-400 hover:border-white transition-all`}>
                      • {sub}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
  
      {/* Main Content */}
      <div className={`transition-all duration-300 ${expandHistory ? 'w-[78%]' : 'w-[95%]'} transition-all ease-linear duration-500 h-full border border-gray-200 shadow rounded-lg bg-white`}>
        <div className='w-full flex shadow items-center justify-between px-4 py-2'>
          <h2 className="text-[16px] font-semibold text-gray-700 mb-2">{activeCategory} {`>`} <span className='text-gray-400'>{activeSubCategory} </span></h2>
          <div className='flex items-center flex-row gap-5 pr-10'>
            <button className='px-4 py-2 text-[13px] flex flex-row gap-2 items-center font-bold text-white rounded cursor-pointer bg-[#3B5998]'>
              <LocalPrintshopIcon fontSize='small' className='text-white'/>
              Print
            </button>
          </div>
        </div>
        <div className='w-full flex items-start jusstify-start p-4 h-[88%] overflow-y-auto'>
          {renderTreatmentsHistoryComponents()}
        </div>
        
      </div>
    </div>
  );
  

  
  const renderDocuments = () => (
    <div className="p-4">
      <h2 className="text-lg font-semibold">Documents</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {documents.map(doc => (
          <div key={doc.id} className="border border-gray-200 shadow-md rounded-md p-4 hover:shadow-md transition duration-200">
            <div className="flex items-start">
              <div className="bg-blue-100 p-2 rounded">
                <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="font-medium text-sm">{doc.title}</h3>
                <p className="text-xs text-gray-500">{doc.date} • {doc.type}</p>
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <button className="text-blue-600 hover:text-blue-800 text-xs mr-3">
                View
              </button>
              <button className="text-gray-600 hover:text-gray-800 text-xs">
                Download
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 border-t border-t-gray-300 pt-6">
        <h3 className="text-base font-medium mb-4">Upload Document</h3>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          <svg className="w-12 h-12 text-gray-400 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
          </svg>
          <p className="mt-2 text-gray-600 text-xs">Drag and drop files here, or click to select files</p>
          <button className="mt-4 bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded text-xs">
            Select Files
          </button>
        </div>
      </div>
    </div>
  );
  
  // Render appropriate content based on active tab
  const renderTabContent = () => {
    switch(activeTab) {
      case 'my-profile':
        return renderProfile();
      case 'medications':
        return renderMedications();
      case 'treatments':
        return renderTreatments();
      case 'vitals':
        return renderVitals();
      case 'documents':
        return renderDocuments();
      default:
        return renderProfile();
    }
  };

  return (
    <div className="flex flex-col h-[76vh] bg-gray-100">
      
      {/* EMR Navigation Tabs - Also fixed */}
      <div className="flex overflow-x-auto bg-gray-50 border-b border-gray-300 shadow-sm">
        <button 
          className={`px-4 py-2 font-medium border-b-2 whitespace-nowrap text-sm ${activeTab === 'my-profile' ? 'border-blue-500 text-blue-600' : 'border-transparent hover:border-gray-300'}`}
          onClick={() => handleTabChange('my-profile')}
        >
          My Profile
        </button>
        <button 
          className={`px-4 py-2 font-medium border-b-2 whitespace-nowrap text-sm ${activeTab === 'medications' ? 'border-blue-500 text-blue-600' : 'border-transparent hover:border-gray-300'}`}
          onClick={() => handleTabChange('medications')}
        >
          Medications
        </button>
        <button 
          className={`px-4 py-2 font-medium border-b-2 whitespace-nowrap text-sm ${activeTab === 'treatments' ? 'border-blue-500 text-blue-600' : 'border-transparent hover:border-gray-300'}`}
          onClick={() => handleTabChange('treatments')}>
          Health History
        </button>
        <button 
          className={`px-4 py-2 font-medium border-b-2 whitespace-nowrap text-sm ${activeTab === 'documents' ? 'border-blue-500 text-blue-600' : 'border-transparent hover:border-gray-300'}`}
          onClick={() => handleTabChange('documents')}>
          Documents
        </button>
      </div>
      
      {/* Main Content Area with Internal Scroll */}
      <div className="relative flex-1 flex flex-col overflow-hidden">
        {/* Internal toggle bar */}
        <div className="absolute right-4 top-2 z-10 bg-white rounded-full shadow-md flex flex-col border border-gray-200">
          <button 
            className="p-2 hover:bg-gray-100 rounded-t-full border-b border-gray-200"
            onClick={() => scrollContent('up')}
            aria-label="Scroll up"
          >
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7"></path>
            </svg>
          </button>
          <button 
            className="p-2 hover:bg-gray-100 rounded-b-full"
            onClick={() => scrollContent('down')}
            aria-label="Scroll down"
          >
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </button>
        </div>
        
        {/* Scrollable content area */}
        <div 
          ref={contentRef}
          className="flex-1  overflow-y-auto"
          style={{ maxHeight: 'calc(100vh - 150px)' }} // Adjust based on header and tabs height
        >
          <div>
            {renderTabContent()}
          </div>
        </div>
      </div>
      
      {/* Footer - Fixed at bottom */}
      <footer className="bg-gray-200 p-1z-10000 text-center text-xs text-gray-600 border-t border-gray-300">
        <div>ClockInCare • Copyright © 2025</div>
      </footer>
    </div>
  );
};

export default ClientProfile;

