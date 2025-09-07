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

    useEffect(() => {
        console.log('currentClient updated:', currentClient);
    }, [currentClient]);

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
            default:
                return null;
        }
    };

    return (
        <div className='w-full flex flex-col overflow-hidden'>
            {/* profile and vitals display */}
            <div className='p-4 w-full flex flex-col lg:flex-row gap-5 lg:gap-10'>
                {/* Profile info */}
                <div className='w-full flex flex-col md:flex-row items-start justify-between'>
                    <div className='flex flex-col md:flex-row gap-5'>
                        <div className='h-40 w-40 retro-shadow p-2 flex  items-center justify-center overflow-hidden '>
                            <img src={user} className='w-30 h-30 object-cover' alt="User profile" />
                        </div>
                        <div className='flex flex-col gap-1'>
                            <h2 className='text-[16px] text-black font-[700]'>{selectedClient?.name}({selectedClient?.zip})</h2>
                            <div className='flex flex-col md:flex-row items-start md:items-center gap-1 md:gap-5'>
                                <span className='text-[12px] text-black lowercase font-normal'>Status: {selectedClient?.user?.chatStatus}</span>
                                <span className='text-[12px] text-black font-normal'>Location: Unit 1 101-A</span>
                            </div>
                            <div className='flex flex-col md:flex-row items-start md:items-center gap-1 md:gap-5'>
                                <span className='text-[12px] text-black font-normal'>Gender: {selectedClient.gender || 'UnKnown'}</span>
                                <span className='text-[12px] text-black font-normal'>DOB: {selectedClient?.dateOfBirth}</span>
                                <span className='text-[12px] text-black font-normal'>Age: {selectedClient.age || 'UnKnown'}</span>
                            </div>
                            <span className='text-[12px] text-black flex flex-col md:flex-row gap-1 md:gap-3 items-start md:items-center font-normal'>
                                Physician:
                                <div className='flex flex-row gap-2 items-center'>
                                    <input
                                        type="text"
                                        disabled={!edit}
                                        value={Physician}
                                        onChange={(e) => setPhysician(e.target.value)}
                                        className={`${edit ? 'retro-input' : 'border-none'} text-[12px] w-full md:w-22`}
                                    />
                                    {!edit && <EditOutlinedIcon onClick={() => setEdit(true)} className='text-[#3B5998] cursor-pointer' fontSize='medium' />}
                                    {edit && <SaveIcon onClick={() => setEdit(false)} className='text-[#3B5998] cursor-pointer' fontSize='medium' />}
                                </div>
                            </span>
                            <span className='text-[12px] text-black flex flex-col md:flex-row gap-1 md:gap-3 items-start md:items-center font-normal'>
                                Phone Number:
                                <div className='flex flex-row gap-2 items-center'>
                                    <input
                                        type="text"
                                        disabled={!edit}
                                        value={PhysicianPhone}
                                        onChange={(e) => setPhysicianPhone(e.target.value)}
                                        className={`${edit ? 'retro-input' : 'border-none'} outline-none  text-[12px] w-full md:w-44`}
                                    />
                                </div>
                            </span>
                            <div className='flex flex-row gap-3 items-center mt-2'>
                                <button className='retro-btn'>
                                    Print
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className='w-full mt-5 md:mt-0 lg:w-1/2'>
                        <table className='w-full  rounded-md'>
                            <thead className='table-background-color '>
                                <tr className='back-border-no-shadow'>
                                    <th className='text-[14px] text-start px-2 py-1 font-bold' >Current Vitals</th>
                                    <th></th>
                                    <th className='hidden md:table-cell'></th>
                                </tr>
                            </thead>
                            <tbody className='bg-[#c0c0c0]'>
                                <tr>
                                    <td className='text-[14px] text-black font-normal back-border-no-shadow p-2'>
                                        BP:
                                        <input disabled value={vitals.bloodPressure} onChange={(e) => handleVitalsOnchange('bloodPressure', e.target.value)} type="text" className={`rounded-sm text-[14px] ml-5 text-black w-full text-center px-4 outline-none`} />
                                    </td>
                                    <td className='text-[14px] text-black font-normal back-border-no-shadow p-2'>
                                        Temp:
                                        <input disabled value={vitals.temperature} onChange={(e) => handleVitalsOnchange('temperature', e.target.value)} type="text" className={`rounded-sm text-[14px] ml-5 text-black w-full text-center px-4 outline-none`} />
                                    </td>
                                    <td className='text-[14px] text-black font-normal back-border-no-shadow p-2 hidden md:table-cell'>
                                        Pulse:
                                        <input disabled value={vitals.pulse} onChange={(e) => handleVitalsOnchange('pulse', e.target.value)} type="text" className={`rounded-sm text-[14px] ml-5 text-black w-full text-center px-4 outline-none`} />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='text-[14px] text-black font-normal back-border-no-shadow p-2'>
                                        Weight:
                                        <input disabled value={vitals.weight} onChange={(e) => handleVitalsOnchange('weight', e.target.value)} type="text" className={`rounded-sm text-[14px] ml-5 text-black w-full text-center px-4 outline-none`} />
                                    </td>
                                    <td colSpan={2} className='text-[14px] text-black font-normal back-border-no-shadow p-2'>
                                        Heart Rate:
                                        <input disabled value={vitals.heartRate} onChange={(e) => handleVitalsOnchange('heartRate', e.target.value)} type="text" className={`rounded-sm text-[14px] ml-5 text-black w-full text-center px-4 outline-none`} />
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* profile page middle navigation bar */}
            <div className='w-full flex overflow-x-auto whitespace-nowrap  retro-tab-container flex-row'>
                {tabs.map((tab, index) => (
                    <div key={index} className='relative group flex-shrink-0 '>
                        <div className={`${tab.name === activeTab ? 'retro-tab-active' : 'retro-tab-inactive'} py-1 px-2 cursor-pointer`} onClick={() => setAtiveTab(tab.name)}>
                            <span className='text-[12px] font-bold capitalize dark-blue-text'>
                                {tab.name}
                            </span>
                        </div>
                        {/* Dropdown */}
                        {tab.values && (
                            <div className='absolute left-0 top-full z-10 hidden group-hover:flex flex-col bg-white text-black rounded shadow-lg p-2 min-w-[200px]'>
                                {tab.values.map((value, vIndex) => (
                                    <div key={vIndex} className='px-3 py-1 hover:bg-gray-100 text-sm capitalize cursor-pointer' onClick={() => setAtiveTab(tab.name)}>
                                        {value}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/*Main screen display*/}
            <div className='w-full h-[36vh] overflow-y-auto p-4'>
                {RenderClientProfilePage()}
            </div>
        </div>
    );
};

export default ClientProfileComp;