import React, { useContext, useEffect, useState } from 'react';
import ProfileSubPage from './subPages/ProfileSubPage';
import Dash from './subPages/Dash';
import Allergy from './subPages/Allergy';
import Diagnosis from './subPages/Diagnosis';
import Immune from './subPages/Immune';
import ProgNotes from './subPages/ProgNotes';
import CarePlan from './subPages/CarePlan';
import MDS from './subPages/MDS';
import AbautAssessment from './subPages/AbautAssessment ';
import Insights from './subPages/Insights';
import { useLocation } from 'react-router-dom';
import { Medications } from '../medicationsComponents/Medications';
import { RenderTreatments } from '../ClientProfile';
import { getGlobalClients, VisitsContext } from '../../../../api/FetchContextApi';

const ClientProfileComp = ({ selectedClient }) => {
    const {clientId} = useState(false);
    const [activeTab, setAtiveTab] = useState(
        localStorage.getItem('clientProfileNav') || 'Dash'
    );

    const { fetchClientDetails } = useContext(VisitsContext);

    useEffect(() => {
        fetchClientDetails();
    },[clientId])


    const allClients = getGlobalClients();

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


    const tabs = [
        { name: 'Dash' },
        { name: 'Profile' },
        { name: 'Orders' },
        { name: 'Health History' },
        { name: 'Med Diag' },
        { name: 'Allergy' },
        { name: 'Immune' },
        { name: 'MDS' },
        { name: 'Assmnts' },
        { name: 'Prog Notes' },
        { name: 'Care Plan' },
        { name: 'Insights' },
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
    <div className='w-full sticky top-0 z-3 flex overflow-x-auto whitespace-nowrap retro-tab-container flex-row'>
        {tabs.map((tab, index) => (
            <button 
                key={index}
                className={`px-3 py-1 font-medium  whitespace-nowrap text-xs ${tab.name === activeTab ? 'retro-tab-active' : 'retro-tab-inactive'}`}
                onClick={() => {
                    setAtiveTab(tab.name);
                    localStorage.setItem('clientProfileNav',tab.name )
                }}>
                {tab.name}
            </button>
        ))}
    </div>

    {/* Main screen display (scrolls inside this component) */}
    <div className='w-full overflow-y-auto'>
        {RenderClientProfilePage()}
    </div>
</div>

    );
};

export default ClientProfileComp;