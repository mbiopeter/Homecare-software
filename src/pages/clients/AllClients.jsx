import React, { useContext, useEffect, useState } from 'react';
import "primereact/resources/themes/lara-light-blue/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import NewClientCardPop from "./NewClientCardPop";
import SearchIcon from '@mui/icons-material/Search';
import { ReusableDataTable } from '../../components/datatable/Datatable';
import { ItemsContext } from '../../api/FetchContextApi';

import PersonIcon from '@mui/icons-material/Person';
import ListIcon from '@mui/icons-material/List';
import InsertInvitationIcon from '@mui/icons-material/InsertInvitation';
import EmailIcon from '@mui/icons-material/Email';
import CircularProgress from '@mui/material/CircularProgress';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';

const ActionLayout = () => (
    <div className="flex flex-row gap-[10px] py-2 items-center justify-center">
        <PersonIcon className="text-[#296FB4FF] cursor-pointer" fontSize="small" />
        <ListIcon className="text-[#296FB4FF] cursor-pointer" fontSize="small" />
        <InsertInvitationIcon className="text-[#296FB4FF] cursor-pointer" fontSize="small" />
        <EmailIcon className="text-[#296FB4FF] cursor-pointer" fontSize="small" />
        <DeleteOutlineOutlinedIcon className="text-[#296FB4FF] cursor-pointer" fontSize="small" />
    </div>
);

const allClients = () => {
    const [statusList, setStatusList] = useState([]);
    const [isNewClientCardOpen, setIsNewClientCardOpen] = useState(false);
    const [selected, setSelected] = useState([]);

    const [setFetchallClients, fetchallClients] = useState(true);



    const {loading, allClients,setAllClients} = useContext(ItemsContext);

    const clientsWithActions = allClients.map(cg => ({
        ...cg,
        actions: <ActionLayout />
    }));

    const [filteredData, setFilteredData] = useState(clientsWithActions);

    useEffect(() => {
        setStatusList([
            { name: "Pending" },
            { name: "Active" },
            { name: "Assigned" },
            { name: "Unassigned" }
        ]);
    }, []);

    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const lowerSearch = searchTerm.toLowerCase();
        const filtered = clientsWithActions.filter((client) =>
            Object.values(client).some((val) =>
            val?.toString().toLowerCase().includes(lowerSearch)
            )
        );
        setFilteredData(filtered);
    }, [searchTerm, clientsWithActions]);


    const handleOpenNewClientCard = () => setIsNewClientCardOpen(true);
    const handleCloseNewClientCard = () => setIsNewClientCardOpen(false);

const handleSaveNewClient = (newData, userId) => {
    const client = newData.client || {};
    const location = newData.location || {};
    const address = newData.address || {};
    const createdDate = new Date().toISOString();

    const newClient = {
        clientId: userId,
        name: client.name || null,
        emergencyContactName: client.clientResponsibleParty?.emergencyContacts?.[0]?.fullName || null,
        emergencyContactPhone: client.clientResponsibleParty?.emergencyContacts?.[0]?.phone || null,
        countryName: location.countryName || address.country || null,
        insuranceProvider: client.primaryInsuarance || null,
        insurancePolicyNumber: client.policyNumber || null,
        isActive: true,
        firstName: client.firstName || null,
        middleName: client.middleName || null,
        lastName: client.lastName || null,
        nickName: client.nickName || null,
        gender: client.gender || null,
        dateOfBirth: client.dateOfBirth || null,
        age: client.age || null,
        race: client.race || null,
        occupation: client.occupation || null,
        maritalStatus: client.maritalStatus || null,
        phone: client.phone || null,
        email: client.email || null,
        primaryInsuarance: client.primaryInsuarance || null,
        policyNumber: client.policyNumber || null,
        billingStreet: client.billingStreet || null,
        billingCity: client.billingCity || null,
        billingState: client.billingState || null,
        billingZip: client.billingZip || null,
        admin: client.admin || null,
        status: client.status || null,
        exeStatus: client.exeStatus || null,
        locationX: client.location || null,
        classX: client.class || null,
        street: client.street || address.street || null,
        city: client.city || address.city || null,
        state: client.state || address.state || null,
        zip: client.zip || address.postalCode || null,
        region: client.region || location.region || null,
        createdDate: createdDate,
        lastModifiedDate: createdDate,
        createdBy: `${userId}-SYS`,
        lastModifiedBy: null,
        actions: <ActionLayout />
    };

    setAllClients(prev => [...prev, newClient]);
    console.log(newClient);
};

    const columns = [
        { key: "name", label: "Name" },
        { key: "gender", label: "Gender" },
        { key: "dateOfBirth", label: "Date of Birth" },
        { key: "phone", label: "Phone" },
        { key: "email", label: "Email" },
        { key: "admin", label: "Caregiver Admin" },
        { key: "race", label: "Race" },
        { key: "maritalStatus", label: "Marital Status" },
        { key: "primaryInsuarance", label: "Insurance Provider" },
        { key: "policyNumber", label: "Policy Number" },
        { key: "actions", label: "Action" },
    ];

    return (
        loading ?<div className='h-[90vh] w-full flex justify-center items-center'><CircularProgress sx={{ color: '#0516FF' }} size={40} /></div>  :(
            <div className="w-full flex items-center justify-center p-4">
                <div className="flex w-full flex-col shadow-lg rounded-[3px] border-[1px] border-gray-300">
                    <div className="flex bg-blue-600 items-center justify-between px-6 py-1 rounded-t-md">
                        <span className="text-white text-[16px] font-semibold">All allClients</span>
                        <div className="flex items-center gap-4">
                            
                            {/* Search Field with Icon */}
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search allClients..."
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
                        route={'/allClients/profile'}
                        routeColumn='name'/>

                    {isNewClientCardOpen && (
                        <div className="fixed inset-0 flex items-center justify-end z-[9999]">
                            <div className="fixed inset-0 bg-transparent backdrop-blur-xsm backdrop-brightness-70"></div>
                            <div className="transition-all duration-300 relative bg-white rounded-sm shadow-lg w-full md:w-3/4 lg:w-1/2 h-full max-h-full overflow-y-auto z-[10000]">
                                <NewClientCardPop
                                    onClose={handleCloseNewClientCard}
                                    onSave={handleSaveNewClient}
                                    setFetchallClients={setFetchallClients} 
                                    fetchallClients={fetchallClients}
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        )
    );
};

export default allClients;
