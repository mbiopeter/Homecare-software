import React, { useState, useEffect } from 'react';
import SearchIcon from '@mui/icons-material/Search';
import { ReusableDataTable } from '../../components/datatable/Datatable';
import NewCaregiverPopup from './popUps/NewCaregiverPopup';
import PersonIcon from '@mui/icons-material/Person';
import ListIcon from '@mui/icons-material/List';
import InsertInvitationIcon from '@mui/icons-material/InsertInvitation';
import EmailIcon from '@mui/icons-material/Email';
import axios from 'axios';
import CircularProgress from '@mui/material/CircularProgress';
import { currentGeoData } from '../../api/GeoDataApi';

const ActionLayout = () => (
    <div className="flex flex-row gap-[10px] py-2 items-center justify-center">
        <PersonIcon className="text-[#296FB4FF] cursor-pointer" fontSize="small" />
        <ListIcon className="text-[#296FB4FF] cursor-pointer" fontSize="small" />
        <InsertInvitationIcon className="text-[#296FB4FF] cursor-pointer" fontSize="small" />
        <EmailIcon className="text-[#296FB4FF] cursor-pointer" fontSize="small" />
    </div>
);

const CareGiver = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [selected, setSelected] = useState([]);
    const [caregivers, setCaregivers] = useState([]);
    const [fetchCaregivers, setFetchCaregivers] = useState(true);
    const [currentGeo, setCurrentGeo] = useState(null);

    const [loading, setLoading] = useState(true);


    useEffect(() => {
        const handleFetchAllClients = async () => {
            try {
                setLoading(true);
                const response = await axios.get('https://api.clockincare.com/Caregiver/Size1/list',{
                    headers:{
                        Authorization:`Bearer ${localStorage.getItem('token')}`
                    }
                });
                console.log('API response:', response.data);

                const rawData = Array.isArray(response.data)
                    ? response.data
                    : Array.isArray(response.data?.data)
                    ? response.data.data
                    : [];

                const enrichedData = rawData.map(item => ({
                    ...item,
                    actions: <ActionLayout />
                }));

                setCaregivers(enrichedData);
            } catch (error) {
                console.error('Failed to fetch caregivers:', error);
            } finally {
                setLoading(false);
            }
        };

        handleFetchAllClients();
    }, [fetchCaregivers]);

    const [filteredData, setFilteredData] = useState(caregivers);

    useEffect(() => {
        const lower = searchTerm.toLowerCase();
        const filtered = caregivers.filter(cg =>
        Object.values(cg).some(val =>
            typeof val === 'string' && val.toLowerCase().includes(lower)
        )
        );
        setFilteredData(filtered);
    }, [searchTerm, caregivers]);

    const handleOpenPopup = () => setIsPopupOpen(true);
    const handleClosePopup = () => setIsPopupOpen(false);

    const handleSaveCaregiver = (newData) => {
        const newCaregiver = {
            id: caregivers.length + 1,
            ...newData,
            action: <ActionLayout />
        };
        setCaregivers(prev => [...prev, newCaregiver]);
        setIsPopupOpen(false);
    };

    const columns = [
        { key: "name", label: "Name" },
        { key: "gender", label: "Gender" },
        { key: "dateOfBirth", label: "Date of Birth" },
        { key: "phone", label: "Phone" },
        { key: "email", label: "Email" },
        { key: "countryName", label: "Country" },
        { key: "race", label: "Race" },
        { key: "zip", label: "Zip" },
        { key: "nationality", label: "Nationality" },
        { key: "city", label: "City" },
        { key: "state", label: "Actions" },
        { key: "actions", label: "Actions" },
    ];
    
    useEffect(() => {
        const fetchGeo = async () => {
            setLoading(true);
            try{
                const geo = await currentGeoData();
            setCurrentGeo(geo);
            }catch (error) {
                console.error('Failed to fetch geolocation details:', error);
            }finally{
                setLoading(false);
            }
            
        };

        fetchGeo();
    }, []);

    return (
        loading ?<div className='h-[90vh] w-full flex justify-center items-center'><CircularProgress sx={{ color: '#0516FF' }}size={40} /></div>  :(
            <div className="w-full flex items-center justify-center p-4">
                <div className="flex w-full flex-col shadow-lg rounded-[3px] border-[1px] border-gray-300">
                    {/* Header */}
                    <div className="flex bg-blue-600 items-center justify-between px-6 py-1 rounded-t-md">
                        <span className="text-white text-[16px] font-semibold">All Caregivers</span>
                        <div className="flex items-center gap-4">
                            <div className="relative">
                            <input
                                type="text"
                                placeholder="Search caregivers..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10 text-[14px] pr-4 py-1 outline-blue-700 rounded-md border bg-white border-gray-300 text-gray-700 placeholder-gray-500"/>
                            <SearchIcon className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500" />
                            </div>

                            <button
                            onClick={handleOpenPopup}
                            className="bg-white text-[14px] text-blue-600 font-normal px-3 py-1 rounded-sm hover:bg-blue-100 transition"
                            >
                            + New Caregiver
                            </button>
                        </div>
                    </div>

                    <ReusableDataTable
                        columns={columns}
                        rows={filteredData}
                        enableSelection={true}
                        selected={selected}
                        setSelected={setSelected}
                        route={'/caregiver/profile'}
                        routeColumn='name'/>

                    {/* New Caregiver Popup */}
                    {isPopupOpen && (
                    <div className="fixed inset-0 flex items-center justify-end z-[9999]">
                        <div className="fixed inset-0 bg-transparent backdrop-blur-xsm backdrop-brightness-30" onClick={handleClosePopup}></div>
                        <div className="transition-all duration-300 relative bg-white rounded-sm shadow-lg w-full md:w-3/4 lg:w-1/2 h-full max-h-full overflow-y-auto z-[10000]">
                        <NewCaregiverPopup
                            onClose={handleClosePopup}
                            onSubmit={handleSaveCaregiver}
                            fetchCaregivers={fetchCaregivers}
                            setFetchCaregivers={setFetchCaregivers}
                            currentGeo={currentGeo}
                        />
                        </div>
                    </div>
                    )}
                </div>
            </div>
        )
    );
};

export default CareGiver;
