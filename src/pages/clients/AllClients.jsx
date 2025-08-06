import React, { useEffect, useState } from 'react';
import { AutoComplete } from "primereact/autocomplete";
import { useLocation } from 'react-router-dom';
import "primereact/resources/themes/lara-light-blue/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import NewClientCardPop from "./NewClientCardPop";
import SearchIcon from '@mui/icons-material/Search';
import { ReusableDataTable } from '../../components/datatable/Datatable';
import axios from 'axios';
import CircularProgress from '@mui/material/CircularProgress';
import { currentGeoData } from '../../api/GeoDataApi';

const AllClients = () => {
    const [statusList, setStatusList] = useState([]);
    const [selectedStatus, setSelectedStatus] = useState([]);
    const [filteredStatus, setFilteredStatus] = useState([]);
    const [filteredData, setFilteredData] = useState([]);
    const [isNewClientCardOpen, setIsNewClientCardOpen] = useState(false);
    const [selected, setSelected] = useState([]);

    const [loading, setLoading] = useState(true);
    const [setFetchClients, fetchClients] = useState(true);

    const [clients, setClients] = useState([]);

    useEffect(() => {
        const handleFetchAllClients = async () => {
            try {
                setLoading(true);
                const response = await axios.get('https://api.clockincare.com/Client/Size1/list',{
                    headers:{
                        Authorization:`Bearer ${localStorage.getItem('token')}`
                    }
                });
            
                console.log(JSON.stringify(response.data, null, 2));

                const clientsData = Array.isArray(response.data)
                    ? response.data
                    : Array.isArray(response.data?.data)
                        ? response.data.data
                        : [];

                setClients(clientsData);
            } catch (error) {
                console.error('Failed to fetch clients:', error);
            } finally {
                setLoading(false);
            }
        };

        handleFetchAllClients();
    }, []);

    const location = useLocation();

    useEffect(() => {
        setStatusList([
            { name: "Pending" },
            { name: "Active" },
            { name: "Assigned" },
            { name: "Unassigned" }
        ]);
    }, []);

    useEffect(() => {
        if (!selectedStatus || selectedStatus.length === 0) {
            setFilteredData(clients);
        } else {
            const filtered = Array.isArray(clients)
                ? clients.filter(client =>
                    selectedStatus.some(status => status.name === client.status)
                )
                : [];

            setFilteredData(filtered);
        }
    }, [selectedStatus, clients]);


    const handleOpenNewClientCard = () => setIsNewClientCardOpen(true);
    const handleCloseNewClientCard = () => setIsNewClientCardOpen(false);

    const handleSaveNewClient = (newClientData) => {
        const newClient = {
            id: clients.length + 1,
            ...newClientData,
        };
        setClients(prev => [...prev, newClient]);
        setIsNewClientCardOpen(false);
    };

    const columns = [
        { key: "name", label: "Name" },
        { key: "gender", label: "Gender" },
        { key: "dateOfBirth", label: "Date of Birth" },
        { key: "phone", label: "Phone" },
        { key: "email", label: "Email" },
        { key: "emergencyContactName", label: "Emergency Contact" },
        { key: "emergencyContactPhone", label: "Emergency Phone" },
        { key: "countryName", label: "Country" },
        { key: "insuranceProvider", label: "Insurance Provider" },
        { key: "insurancePolicyNumber", label: "Policy Number" },
    ];
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const lowerSearch = searchTerm.toLowerCase();
        const filtered = clients.filter((client) =>
            Object.values(client).some((val) =>
            val?.toString().toLowerCase().includes(lowerSearch)
            )
        );
        setFilteredData(filtered);
    }, [searchTerm, clients]);

    const [currentGeo, setCurrentGeo] = useState(null);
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
        loading ?<div className='h-[90vh] w-full flex justify-center items-center'><CircularProgress sx={{ color: '#0516FF' }} size={40} /></div>  :(
            <div className="w-full flex items-center justify-center p-4">
                <div className="flex w-full flex-col shadow-lg rounded-[3px] border-[1px] border-gray-300">
                    <div className="flex bg-blue-600 items-center justify-between px-6 py-1 rounded-t-md">
                        <span className="text-white text-[16px] font-semibold">All Clients</span>
                        <div className="flex items-center gap-4">
                            
                            {/* Search Field with Icon */}
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search clients..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="pl-10 text-[14px] pr-4 py-1 outline-blue-700 rounded-md border bg-white border-gray-300   text-gray-700 placeholder-gray-500"/>
                                <SearchIcon className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500" />
                            </div>

                            {/* New Client Button */}
                            <button
                            onClick={handleOpenNewClientCard}
                            className="bg-white text-[14px] text-blue-600 font-normal px-3 py-1 rounded-sm hover:bg-blue-100 transition"
                            >
                            + New Client
                            </button>
                        </div>
                    </div>
                    <ReusableDataTable
                        columns={columns} 
                        rows={filteredData} 
                        enableSelection={true}
                        selected={selected}
                        setSelected={setSelected}
                        route={'/clients/profile'}
                        routeColumn='name'/>

                    {isNewClientCardOpen && (
                        <div className="fixed inset-0 flex items-center justify-end z-[9999]">
                            <div className="fixed inset-0 bg-transparent backdrop-blur-xsm backdrop-brightness-30" onClick={handleCloseNewClientCard}></div>
                            <div className="transition-all duration-300 relative bg-white rounded-sm shadow-lg w-full md:w-3/4 lg:w-1/2 h-full max-h-full overflow-y-auto z-[10000]">
                                <NewClientCardPop
                                    onClose={handleCloseNewClientCard}
                                    onSave={handleSaveNewClient}
                                    setFetchClients={setFetchClients} 
                                    fetchClients={fetchClients}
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

export default AllClients;
