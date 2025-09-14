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
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';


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
  const { allClientDetails } = useContext(ItemsContext);
  const { category, clientId } = useParams();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedTabs, setExpandedTabs] = useState({});
  const [activeCategory, setActiveCategory] = useState('Overview');
  const [activeSubCategory, setActiveSubCategory] = useState('Overview');

  const handleSetActiveTab = (category, subCategory) => {
    setActiveCategory(category);
    setActiveSubCategory(subCategory);
    setIsMobileMenuOpen(false); // Close menu on selection
  };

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
      subCategories: ['Overview'],
    },
    {
      name: 'Medical History',
      icon: <MedicalServicesIcon className="text-white" />,
      subCategories: [
        'Past Medical History',
        'Chronic Illness',
        'Allergies',
        'Childhood Illnesses',
      ],
    },
    {
      name: 'Hospitalization & Surgeries',
      icon: <LocalHospitalIcon className="text-white" />,
      subCategories: ['Major Health Events', 'Immunization Records'],
    },
    {
      name: "Exams & Women's Health",
      icon: <FemaleIcon className="text-white" />,
      subCategories: ['Last Examinations', "Women's Health"],
    },
    {
      name: 'Family & Functional History',
      icon: <FamilyRestroomIcon className="text-white" />,
      subCategories: ['Family History', 'Functional Abilities', 'Health Promotion'],
    },
    {
      name: 'System Review & Sexual Health',
      icon: <FavoriteIcon className="text-white" />,
      subCategories: ['Review of Systems', 'Sexual Health'],
    },
  ];

  const toggleTab = (index) => {
    setExpandedTabs((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const renderTreatmentsHistoryComponents = () => {
    switch (activeSubCategory) {
      case 'Overview':
        return (
          <div className='grid w-full grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
            <ReasonForSeekingHomeCare reasonForSeekingHomeCare={selectedClient?.clientHealthHistory?.reasonForSeekingHomeCare || 'N/A'} />
            <PresentingHealthStatus presentingHealthStatus={selectedClient?.clientHealthHistory?.presentingHealthStatus || 'N/A'} />
            <PersonalHabits clientHealthHistory={selectedClient?.clientHealthHistory} />
          </div>
        );
      case 'Past Medical History':
        return <PastMedicalHistory clientMedications={selectedClient?.clientMedications} />;
      case 'Chronic Illness':
        return <ChronicIllness clientHealthHistory={selectedClient?.clientHealthHistory} />;
      case 'Allergies':
        return <Allergies Allergies={selectedClient?.clientHealthHistory?.allergys} />;
      case 'Childhood Illnesses':
        return <ChildIllness childhoodIllnesses={selectedClient?.clientHealthHistory?.childhoodIllnesses} />;
      case 'Major Health Events':
        return <MajorHealthHistory clientHealthHistory={selectedClient?.clientHealthHistory} />;
      case 'Immunization Records':
        return <Immunization clientImmunizations={selectedClient?.clientHealthHistory?.clientImmunizations} />;
      case 'Last Examinations':
        return <LastExaminations clientLastExaminations={selectedClient?.clientHealthHistory?.clientLastExaminations} />;
      case "Women's Health":
        return <WomenHealth clientWomenHealths={selectedClient?.clientHealthHistory?.clientWomenHealths} />;
      case 'Family History':
        return <FamilyHistory clientFamilyHealthHistorys={selectedClient?.clientHealthHistory?.clientFamilyHealthHistorys} />;
      case 'Functional Abilities':
        return <FunctionalAbility />;
      case 'Health Promotion':
        return <HealthPromotion />;
      case 'Review of Systems':
        return <SystemReview clientReviewOfSystems={selectedClient?.clientHealthHistory?.clientReviewOfSystems} />;
      case 'Sexual Health':
        return <SexualActivities />;
      default:
        return null;
    }
  };

  return (
    <div className="flex w-full h-[66vh] p-2 gap-4 transition-all duration-300">
      {/* Mobile Menu Overlay */}
      <div
        className={`fixed top-0 left-0 w-full h-full z-40 bg-black/10 bg-opacity-50 lg:hidden transition-opacity duration-300 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      ></div>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-[80%] max-w-sm overflow-y-auto transition-transform duration-500 ease-in-out flex flex-col back-color text-white z-50 transform lg:static lg:h-auto lg:w-72 lg:max-w-none lg:translate-x-0 ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-3 py-2 border-b border-[#4060A3FF] cursor-pointer">
          <span className="text-sm font-semibold transition-all text-nowrap overflow-hidden">
            Health History
          </span>
          <button onClick={() => setIsMobileMenuOpen(false)} className="lg:hidden text-white">
            <CloseIcon />
          </button>
        </div>
        {helthHistoryTab.map((tab, index) => (
          <div key={index} className="border-b border-[#4060A3FF]">
            <div
              onClick={() => toggleTab(index)}
              className="flex items-center gap-3 px-3 py-2 hover:bg-[#4060A3FF] cursor-pointer transition-all"
            >
              {tab.icon}
              <div className="flex justify-between items-center w-full">
                <span className="text-xs text-nowrap truncate">{tab.name}</span>
                {expandedTabs[index] ? (
                  <ExpandLessIcon fontSize="small" className="text-white" />
                ) : (
                  <ExpandMoreIcon fontSize="small" className="text-white" />
                )}
              </div>
            </div>
            {expandedTabs[index] && (
              <div className={`transition-all duration-300 ease-in-out`}>
                <ul className="px-5 py-2 space-y-1">
                  {tab.subCategories.map((sub, subIndex) => (
                    <li
                      key={subIndex}
                      onClick={() => handleSetActiveTab(tab.name, sub)}
                      className={`${
                        activeSubCategory === sub
                          ? 'text-white border-l-2 border-white'
                          : 'text-blue-100'
                      } text-xs cursor-pointer pl-2 text-nowrap hover:text-white border-l-2 border-gray-400 hover:border-white transition-all`}
                    >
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
      <div className={`flex-1 min-w-0 transition-all ease-linear duration-500 h-full border  ${isMobileMenuOpen ? 'pointer-events-none' : ''}`}>
        <div className="w-full flex overflow-hidden border-b background-color items-center justify-between px-4 py-2">
          <h2 className="text-[16px] font-semibold mb-2 flex items-center gap-2">
            <button onClick={() => setIsMobileMenuOpen(true)} className="lg:hidden ">
              <MenuIcon />
            </button>
            <span className="text-nowrap text-xs md:text-sm">{activeCategory}</span>
            {`>`}
            <span className=" truncate text-xs md:text-sm">{activeSubCategory}</span>
          </h2>
          <div className="md:flex hidden items-center flex-row gap-5 pr-10">
            <button className="flex flex-row gap-2 items-center font-bold text-white back-color retro-btn">
              <LocalPrintshopIcon fontSize="small" className="text-white" />
              <span className='text-sm'>Print</span>
            </button>
          </div>
        </div>
        <div className="w-full flex items-start justify-start p-4 h-[88%] overflow-y-auto">
          {renderTreatmentsHistoryComponents()}
        </div>
      </div>
    </div>
  );
};
