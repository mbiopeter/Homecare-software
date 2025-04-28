import React, { useEffect, useState } from 'react';
import { AutoComplete } from "primereact/autocomplete";
import { useLocation } from 'react-router-dom';
import "primereact/resources/themes/lara-light-blue/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import Table from '../../components/clients/Table';
import NewClientCardPop from "./NewClientCardPop";
import TableTwo from '../../components/CustomeTable/TableTwo';
import DataTable from '../../components/Table';

const AllClients = () => {
    const [statusList, setStatusList] = useState([]);
    const [selectedStatus, setSelectedStatus] = useState(null);
    const [filteredStatus, setFilteredStatus] = useState([]);
    const [filteredData, setFilteredData] = useState([]);
    const [isNewClientCardOpen, setIsNewClientCardOpen] = useState(false);
    const [clients, setClients] = useState([
        { name: "Acuff, Roy", status: "Active", admin: "Will Martin", gender: "Male", phone: "5555551234", email: "", location: "3315 Austin Ave., Waco, 76710", exeStatus: "Pending", class: "A", respParty1: "Party A", respParty2: "Party B", action: true },
        { name: "Aldean, Jason", status: "Active", admin: "Will Martin", gender: "Male", phone: "2545413714", email: "", location: "1105 WOODED ACRES DR., Waco, 76710", exeStatus: "Completed", class: "B", respParty1: "Party C", respParty2: "Party D", action: true },
        { name: "Bettis, Jerome", status: "Pending", admin: "Johnny Marketing Rep", gender: "Male", phone: "64654", email: "", location: "1105 WOODED ACRES DR., Waco, 76710", exeStatus: "In Progress", class: "C", respParty1: "Party E", respParty2: "Party F", action: true },
        { name: "Aldean, Jason", status: "Assigned", admin: "Will Martin", gender: "Male", phone: "2545413714", email: "", location: "1105 WOODED ACRES DR., Waco, 76710", exeStatus: "Pending", class: "A", respParty1: "Party M", respParty2: "Party N", action: true },
        { name: "Bettis, Jerome", status: "Unassigned", admin: "Johnny Marketing Rep", gender: "Male", phone: "64654", email: "", location: "1105 WOODED ACRES DR., Waco, 76710", exeStatus: "Completed", class: "B", respParty1: "Party O", respParty2: "Party P", action: true }
    ]);

    const location = useLocation(); 

    // Initialize status options
    useEffect(() => {
        setStatusList([
            { name: "Pending" },
            { name: "Active" },
            { name: "Assigned" },
            { name: "Unassigned" }
        ]);
    }, []);

    // Ensure filtering does not interfere with routing
    useEffect(() => {
        if (!selectedStatus || selectedStatus.length === 0) {
            setFilteredData(clients); 
        } else {
            setFilteredData(clients.filter(client => 
                selectedStatus.some(status => status.name === client.status)
            ));
        }
    }, [selectedStatus, clients]);

    // Ensure filtering logic does not affect route changes
    useEffect(() => {
        console.log("Route changed:", location.pathname);
    }, [location]);

    const search = (event) => {
        let _filteredStatus = !event.query.trim().length 
            ? [...statusList] 
            : statusList.filter((status) => 
                status.name.toLowerCase().startsWith(event.query.toLowerCase())
            );
        setFilteredStatus(_filteredStatus);
    };

    const handleOpenNewClientCard = () => {
        setIsNewClientCardOpen(true);
    };

    const handleCloseNewClientCard = () => {
        setIsNewClientCardOpen(false);
    };

    const handleSaveNewClient = (newClientData) => {
        // Add new client to the list
        const newClient = {
            ...newClientData,
            action: true
        };
        setClients([...clients, newClient]);
        setIsNewClientCardOpen(false);
    };

    const columns = [
        { accessor: "name", Header: "Name" },
        { accessor: "status", Header: "Status" },
        { accessor: "exeStatus", Header: "Exe Status" },
        { accessor: "class", Header: "Class" },
        { accessor: "respParty1", Header: "Resp Party#1" },
        { accessor: "respParty2", Header: "Resp Party#2" },
        { accessor: "admin", Header: "Administrator" },
        { accessor: "gender", Header: "Gender" },
        { accessor: "phone", Header: "Phone" },
        { accessor: "location", Header: "Location" },
        { accessor: "action", Header: "Action" },
    ];

    return (
        <div className="w-full flex items-center justify-center px-[40px] py-[60px]">
            <div className="flex w-full flex-col shadow-lg rounded-[3px] border-[1px] border-gray-300">
                    
                <DataTable columns={columns} data={filteredData} pageName='clients' handleNew={handleOpenNewClientCard}/>  
                
                {/* New Client Card Popup - UPDATED to match MiddleNavbar.jsx popup style */}
                {isNewClientCardOpen && (
                    <div className="fixed inset-0 flex items-center justify-center z-[9999]">
                        {/* Changed to a transparent background with blur and brightness for dimming */}
                        <div className="fixed inset-0 bg-transparent backdrop-blur-xsm backdrop-brightness-30" onClick={handleCloseNewClientCard}></div>
                        <div className="relative bg-white rounded-lg shadow-lg w-[500px] max-h-[90vh] overflow-y-auto z-[10000]">
                            <NewClientCardPop 
                                onClose={handleCloseNewClientCard} 
                                onSave={handleSaveNewClient} 
                            />
                        </div>
                    </div>
                )}
            </div>
            
        </div> 
    );
};

export default AllClients;

