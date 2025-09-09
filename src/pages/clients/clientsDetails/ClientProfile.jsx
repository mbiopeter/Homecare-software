import React, { useState, useRef, useContext, useEffect } from 'react';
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
  const contentRef = useRef(null);

    const {clientId } = useParams();

    const { allClientDetails} = useContext(ItemsContext);

    const [selectedClient, setSelectedClient] = useState({});

    useEffect(() => {
        const client = allClientDetails.find(
            (c) => String(c.clientId) === String(clientId)
        );
        setSelectedClient(client || {});
    }, [clientId, allClientDetails]);





  return (
    <div className="flex flex-col h-[79vh] bg-gray-100">
        <div 
          ref={contentRef}
          className="flex-1  overflow-y-auto" >
          <div>
            <ClientProfileComp selectedClient={selectedClient} />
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

export const RenderTreatments = () => {
    const { allClientDetails} = useContext(ItemsContext);
   const { category, clientId } = useParams();

    const [expandHistory, setExpandHistory] = useState(false);
    const [expandedTabs, setExpandedTabs] = useState({});
    const [activeCategory, setActiveCategory] = useState('Overview')
    const [activeSubCategory, setActiveSubCategory] = useState('Overview');

    const handleSetActiveTab = (category, subCategory) => {
      setActiveCategory(category);
      setActiveSubCategory(subCategory);
    }

    const [selectedClient, setSelectedClient] = useState({});

    useEffect(() => {
        const client = allClientDetails.find(
            (c) => String(c.clientId) === String(clientId)
        );
        setSelectedClient(client || {});
    }, [clientId, allClientDetails]);
    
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
    return(
      <div className="flex w-full h-[66vh] p-2 gap-4 transition-all duration-300">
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
    )
};

