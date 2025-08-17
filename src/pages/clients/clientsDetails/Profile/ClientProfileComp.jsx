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

const ClientProfileComp = ({selectedClient}) => {
    const [activeTab, setAtiveTab] = useState('Dash');
    const [Physician, setPhysician] = useState(selectedClient?.caregiver?.name || 'N/A')
    const [PhysicianPhone, setPhysicianPhone] = useState(selectedClient?.caregiver?.phone || 'N/A')
    const [edit,setEdit] = useState(false);
    const { allClients } = useContext(ItemsContext);

    const location = useLocation();
    const pathSegments = location.pathname.split("/");
    const entityIdFromUrl = decodeURIComponent(pathSegments[4]);

    const[currentClient, setCurrentClient] = useState({});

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
            const v = selectedClient.clientVitals[selectedClient.clientVitals.length -1];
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
            [key]:value
        }))
    }

    const tabs = [
        {name:'Dash'},
        {name:'Profile'},
        {name:'Med Diag'},
        {name:'Allergy'},
        {name:'Immune'},
        {name:'Vitals'},
        {name:'MDS'},
        {name:'Assmnts'},
        {name:'Prog Notes'},
        {name:'Care Plan'},
        {name:'Insights'},
    ];

    const RenderClientProfilePage = () => {
        return(
            activeTab === 'Dash'? <Dash CurrentVitals={vitals} selectedClient={selectedClient} />:
            activeTab === 'Profile' ? <ProfileSubPage selectedClient={selectedClient} />:
            activeTab === 'Allergy' ? <Allergy selectedClient={selectedClient} />:
            activeTab === 'Med Diag' ? <Diagnosis />:
            activeTab === 'Immune' ? <Immune selectedClient={selectedClient} />:
            activeTab === 'Vitals' ? <Vitals selectedClient={selectedClient}/>:
            activeTab === 'MDS' ? <MDS />:
            activeTab === 'Assmnts' ? <AbautAssessment />:
            activeTab === 'Prog Notes' ? <ProgNotes />:
            activeTab === 'Care Plan' ? <CarePlan />:
            activeTab === 'Insights' ? <Insights />:
            null
        )
    }
    return (
        <div className='w-full flex flex-col overflow-hidden'>
            {/* profile and vitals display */}
            <div className='p-4  w-full flex flex-row gap-10'>
                {/* Profile info */}
                <div className='w-full flex flex-row items-center justify-between'>
                    <div className='flex flex-row gap-5'>
                        <div className='h-35 w-35 p-2 flex border border-gray-200 items-center justify-center overflow-hidden rounded-md shadow'>
                            <img src={user} className='w-30 h-30 object-cover' />
                        </div>
                        <div className='flex flex-col gap-1'>
                            <h2 className='text-[16px] text-gray-700 font-[700]'>{selectedClient?.name}({selectedClient?.zip})</h2>
                            <div className='flex flex-row items-center gap-5'>
                                <span className='text-[12px] text-gray-700 lowercase font-normal'>Status: {selectedClient?.user?.chatStatus}</span>
                                <span className='text-[12px] text-gray-700 font-normal'>Location: Unit 1 101-A</span>
                            </div>
                            <div className='flex flex-row items-center gap-5'>
                                <span className='text-[12px] text-gray-700 font-normal'>Gender: {selectedClient.gender || 'UnKnown'}</span>
                                <span className='text-[12px] text-gray-700 font-normal'>DOB: {selectedClient?.dateOfBirth}</span>
                                <span className='text-[12px] text-gray-700 font-normal'>Age: {selectedClient.age || 'UnKnown'}</span>
                            </div>
                            <span className='text-[12px] text-gray-700 flex flex-row gap-3 items-center font-normal'>
                                Physician:
                                <div className='flex flex-row gap-2 items-center'>
                                    <input type="text" disabled={!edit} value={Physician} onChange={(e) => setPhysician(e.target.value)} className={`${edit ? 'border border-[#3B5998]':'border-none'}  outline-none px-2 text-gray-700 text-[12px] rounded-sm w-22`}/>
                                    {!edit &&<EditOutlinedIcon onClick={() => setEdit(true)} className='text-[#3B5998] cursor-pointer' fontSize='medium'/>}
                                    {edit &&<SaveIcon onClick={() => setEdit(false)} className='text-[#3B5998] cursor-pointer' fontSize='medium' />}
                                </div>
                            </span>
                            <span className='text-[12px] text-gray-700 flex flex-row gap-3 items-center font-normal'>
                                Phone Number:
                                <div className='flex flex-row gap-2 items-center'>
                                    <input type="text" disabled={!edit} value={PhysicianPhone} onChange={(e) => setPhysicianPhone(e.target.value)} className={`${edit ? 'border border-[#3B5998]':'border-none'}  outline-none px-2  text-gray-700 text-[12px] rounded-sm w-44`}/>
                                </div>
                            </span>
                            <div className='flex flex-row gap-3 items-center'>
                                <button className='px-4  border-2 border-gray-400 cursor-pointer rounded-sm text-[12px] flex flex-row gap-2 text-gray-700 bg-gray-300 font-[600] items-center'>
                                    Print
                                </button>
                            </div>
                        </div>
                    </div>
                    <table className='w-1/2 rounded-md'>
                        <thead className='bg-[#3B5998]'>
                            <tr className='border border-gray-300'>
                                <th className='text-[14px] text-start px-2 py-1 text-white font-bold' >Current Vitals</th>
                                <th></th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className='text-[14px] text-gray-700 font-normal border border-gray-300 p-2'>
                                    BP:
                                    <input disabled value={vitals.bloodPressure}  onChange={(e) => handleVitalsOnchange('bloodPressure',e.target.value) } type="text" className={` rounded-sm text-[14px] ml-5 text-gray-700 w-30 text-center px-4  outline-none`} />
                                </td>
                                <td className='text-[14px] text-gray-700 font-normal border border-gray-300 p-2'>
                                    Temp:
                                    <input disabled   value={vitals.temeperature} onChange={(e) => handleVitalsOnchange('temeperature',e.target.value) } type="text" className={` rounded-sm text-[14px] ml-5 text-gray-700 w-30 text-center px-4  outline-none`} />
                                </td>
                                <td className='text-[14px] text-gray-700 font-normal border border-gray-300 p-2'>
                                    Pulse:
                                    <input disabled   value={vitals.pulse} onChange={(e) => handleVitalsOnchange('pulse',e.target.value) } type="text" className={` rounded-sm text-[14px] ml-5 text-gray-700 w-30 text-center px-4  outline-none`} />
                                </td>

                            </tr>
                            <tr>
                                <td className='text-[14px] text-gray-700 font-normal border border-gray-300 p-2'>
                                    Weight:
                                    <input disabled   value={vitals.weight} onChange={(e) => handleVitalsOnchange('weight',e.target.value) } type="text" className={` rounded-sm text-[14px] ml-5 text-gray-700 w-30 text-center px-4  outline-none`} />
                                </td>
                                <td colSpan={2} className='text-[14px] text-gray-700 font-normal border border-gray-300 p-2'>
                                    Heart Rate:
                                    <input disabled   value={vitals.heartRate} onChange={(e) => handleVitalsOnchange('heartRate',e.target.value) } type="text" className={` rounded-sm text-[14px] ml-5 text-gray-700 w-30 text-center px-4  outline-none`} />
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* profile page middle navigation bar */}
            <div className='w-full flex shadow-lg border border-gray-300 px-4  flex-row'>
                {tabs.map((tab, index) => (
                    <div key={index} className='relative group'>
                        <div className={`${tab.name === activeTab ? 'bg-[#3B5998] text-white': 'text-gray-700'} py-1 px-2 cursor-pointer`} onClick={() => setAtiveTab(tab.name)}>
                            <span className='text-[14px]  font-bold capitalize'>
                                {tab.name}
                            </span>
                        </div>
                        {/* Dropdown */}
                        {tab.values && (
                            <div className='absolute left-0 top-full  z-10 hidden group-hover:flex flex-col bg-white text-black rounded shadow-lg p-2 min-w-[200px]'>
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
    )
}

export default ClientProfileComp
