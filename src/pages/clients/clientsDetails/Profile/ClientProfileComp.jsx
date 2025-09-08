import React, { useContext, useEffect, useState } from 'react';
import user from '../../../../assets/user.png';
import KeyboardArrowDownOutlinedIcon from '@mui/icons-material/KeyboardArrowDownOutlined';
import ProfileSubPage from './subPages/ProfileSubPage';
import Dash from './subPages/Dash';
import Allergy from './subPages/Allergy';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import SaveIcon from '@mui/icons-material/Save';
import Diagnosis from './subPages/Diagnosis';
import Immune from './subPages/Immune';
import Vitals from './subPages/Vitals';
import ProgNotes from './subPages/ProgNotes';
import CarePlan from './subPages/CarePlan';
import MDS from './subPages/MDS';
import AbautAssessment from './subPages/AbautAssessment ';
import Insights from './subPages/Insights';
import { useLocation } from 'react-router-dom';
import { ItemsContext } from '../../../../api/FetchContextApi';
import { Medications } from '../medicationsComponents/Medications';
import { RenderTreatments } from '../ClientProfile';

const ClientProfileComp = ({ selectedClient }) => {
    const [activeTab, setAtiveTab] = useState('Dash');
    const [Physician, setPhysician] = useState(selectedClient?.caregiver?.name || 'N/A');
    const [PhysicianPhone, setPhysicianPhone] = useState(selectedClient?.caregiver?.phone || 'N/A');
    const [edit, setEdit] = useState(false);
    const { allClients } = useContext(ItemsContext);

    const location = useLocation();
    const pathSegments = location.pathname.split("/");
    const entityIdFromUrl = decodeURIComponent(pathSegments[4]);

    const [currentClient, setCurrentClient] = useState({});

    useEffect(() => {
        setCurrentClient(
            allClients?.find((client) => client.clientId === entityIdFromUrl) || {}
        );
    }, [allClients, entityIdFromUrl]);


    const [vitals, setVitals] = useState({
        bloodPressure: selectedClient?.clientVitals?.[0]?.bloodPressure || "N/A",
        temperature: selectedClient?.clientVitals?.[0]?.temperature || "N/A",
        pulse: selectedClient?.clientVitals?.[0]?.pulse || "N/A",
        weight: selectedClient?.clientVitals?.[0]?.weight || "N/A",
        heartRate: selectedClient?.clientVitals?.[0]?.heartRate || "N/A",
    });

    useEffect(() => {
        if (selectedClient?.clientVitals?.length > 0) {
            const v = selectedClient.clientVitals[selectedClient.clientVitals.length - 1];
            setVitals({
                bloodPressure: v.bloodPressure ?? "N/A",
                temperature: v.temperature ?? "N/A",
                pulse: v.pulse ?? "N/A",
                weight: v.weight ?? "N/A",
                heartRate: v.heartRate ?? "N/A",
            });
        }
    }, [selectedClient]);

    const handleVitalsOnchange = (key, value) => {
        setVitals(prev => ({
            ...prev,
            [key]: value
        }));
    };

    const tabs = [
        { name: 'Dash' },
        { name: 'Profile' },
        { name: 'Med Diag' },
        { name: 'Allergy' },
        { name: 'Immune' },
        { name: 'Vitals' },
        { name: 'MDS' },
        { name: 'Assmnts' },
        { name: 'Prog Notes' },
        { name: 'Care Plan' },
        { name: 'Insights' },
        { name: 'Orders' },
        { name: 'Health History' },
    ];

    const RenderClientProfilePage = () => {
        switch (activeTab) {
            case 'Dash':
                return <Dash CurrentVitals={vitals} selectedClient={selectedClient} />;
            case 'Profile':
                return <ProfileSubPage selectedClient={selectedClient} />;
            case 'Allergy':
                return <Allergy selectedClient={selectedClient} />;
            case 'Med Diag':
                return <Diagnosis />;
            case 'Immune':
                return <Immune selectedClient={selectedClient} />;
            case 'Vitals':
                return <Vitals selectedClient={selectedClient} />;
            case 'MDS':
                return <MDS />;
            case 'Assmnts':
                return <AbautAssessment />;
            case 'Prog Notes':
                return <ProgNotes />;
            case 'Care Plan':
                return <CarePlan />;
            case 'Insights':
                return <Insights />;
            case 'Orders':
                return <Medications />;
            case 'Health History':
                return <RenderTreatments />;
            default:
                return null;
        }
    };

    return (
<div className='w-full relative flex flex-col'>

    {/* Navigation Tabs */}
    <div className='w-full sticky top-0 z-3 flex overflow-x-auto whitespace-nowrap retro-tab-container flex-row bg-white'>
        {tabs.map((tab, index) => (
            <button 
                key={index}
                className={`px-3 py-1 font-medium dark-blue-text whitespace-nowrap text-xs ${tab.name === activeTab ? 'retro-tab-active' : 'retro-tab-inactive'}`}
                onClick={() => setAtiveTab(tab.name)}>
                {tab.name}
            </button>
        ))}
    </div>

    {/* Main screen display (scrolls inside this component) */}
    <div className='w-full overflow-y-auto p-4'>
        {RenderClientProfilePage()}
    </div>
</div>

    );
};

export default ClientProfileComp;