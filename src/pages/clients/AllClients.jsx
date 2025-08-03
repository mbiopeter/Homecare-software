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

const AllClients = () => {
    const [statusList, setStatusList] = useState([]);
    const [selectedStatus, setSelectedStatus] = useState([]);
    const [filteredStatus, setFilteredStatus] = useState([]);
    const [filteredData, setFilteredData] = useState([]);
    const [isNewClientCardOpen, setIsNewClientCardOpen] = useState(false);
    const [selected, setSelected] = useState([]);

    const handleFetcAllClients = async () => {
        try{
            //const 
        }catch (error) {

        }finally{

        }
    }

    const [clients, setClients] = useState([
        { id: 1, name: "Acuff, Roy", status: "Active", admin: "Will Martin", gender: "Male", phone: "5555551234", email: "", location: "3315 Austin Ave., Waco, 76710", exeStatus: "Pending", class: "A", respParty1: "Party A", respParty2: "Party B" },
        { id: 2, name: "Aldean, Jason", status: "Active", admin: "Will Martin", gender: "Male", phone: "2545413714", email: "", location: "1105 WOODED ACRES DR., Waco, 76710", exeStatus: "Completed", class: "B", respParty1: "Party C", respParty2: "Party D" },
        { id: 3, name: "Bettis, Jerome", status: "Pending", admin: "Johnny Marketing Rep", gender: "Male", phone: "64654", email: "", location: "1105 WOODED ACRES DR., Waco, 76710", exeStatus: "In Progress", class: "C", respParty1: "Party E", respParty2: "Party F" },
        { id: 4, name: "Aldean, Jason", status: "Assigned", admin: "Will Martin", gender: "Male", phone: "2545413714", email: "", location: "1105 WOODED ACRES DR., Waco, 76710", exeStatus: "Pending", class: "A", respParty1: "Party M", respParty2: "Party N" },
        { id: 5, name: "Bettis, Jerome", status: "Unassigned", admin: "Johnny Marketing Rep", gender: "Male", phone: "64654", email: "", location: "1105 WOODED ACRES DR., Waco, 76710", exeStatus: "Completed", class: "B", respParty1: "Party O", respParty2: "Party P" }
    ]);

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
            setFilteredData(clients.filter(client =>
                selectedStatus.some(status => status.name === client.status)
            ));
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
        { key: "status", label: "Status" },
        { key: "exeStatus", label: "Exe Status" },
        { key: "class", label: "Class" },
        { key: "respParty1", label: "Resp Party#1" },
        { key: "respParty2", label: "Resp Party#2" },
        { key: "admin", label: "Administrator" },
        { key: "gender", label: "Gender" },
        { key: "phone", label: "Phone" },
        { key: "location", label: "Location" }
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
    return (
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
                            />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AllClients;
