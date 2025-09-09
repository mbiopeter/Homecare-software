import React, { useContext, useEffect, useState } from 'react';
import SearchIcon from '@mui/icons-material/Search';
import { ReusableDataTable } from '../../components/datatable/Datatable';
import NewClientCardPop from './NewClientCardPop';
import { ItemsContext } from '../../api/FetchContextApi';
import PersonIcon from '@mui/icons-material/Person';
import ListIcon from '@mui/icons-material/List';
import InsertInvitationIcon from '@mui/icons-material/InsertInvitation';
import EmailIcon from '@mui/icons-material/Email';
import CircularProgress from '@mui/material/CircularProgress';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { RetroModal } from '../../components/RetroModal';

const ActionLayout = () => (
    <div className="flex flex-row gap-[10px] py-2 items-center justify-center">
        <PersonIcon className="text-[#296FB4FF]" fontSize="small" />
        <ListIcon className="text-[#296FB4FF]" fontSize="small" />
        <InsertInvitationIcon className="text-[#296FB4FF]" fontSize="small" />
        <EmailIcon className="text-[#296FB4FF]" fontSize="small" />
        <DeleteOutlineOutlinedIcon className="text-[#296FB4FF]" fontSize="small" />
    </div>
);

const AllClients = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isNewClientCardOpen, setIsNewClientCardOpen] = useState(false);
    const [selected, setSelected] = useState([]);
    const [fetchAllClients, setFetchAllClients] = useState(true);

    const { loading, allClients, setAllClients } = useContext(ItemsContext);

    const clientsWithActions = allClients?.map(client => ({
        ...client,
    }));

    const [filteredData, setFilteredData] = useState(clientsWithActions);

    useEffect(() => {
        const lower = searchTerm.toLowerCase();
        const filtered = allClients?.filter(client =>
            Object.values(client).some(val =>
                typeof val === 'string' && val.toLowerCase().includes(lower)
            )
        );
        const filteredWithActions = filtered?.map(client => ({
            ...client,

        }));
        setFilteredData(filteredWithActions);
    }, [searchTerm, allClients]);

    const handleOpenNewClientCard = () => setIsNewClientCardOpen(true);
    const handleCloseNewClientCard = () => setIsNewClientCardOpen(false);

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
    ];

    return loading ? (
        <div className='h-[90vh] w-full flex justify-center items-center'>
            <CircularProgress sx={{ color: '#0516FF' }} size={40} />
        </div>
    ) : (
        <div className="w-full flex items-center justify-center p-4">
            <div className="flex w-full flex-col shadow-lg rounded-[3px] border-[1px] border-gray-300">
                <div className="flex back-color items-center justify-between px-6 py-1">
                    <span className="text-white text-[16px] font-semibold">All Clients</span>
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search clients..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10 text-[14px] pr-4 py-1 retro-input"/>
                            <SearchIcon className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500" />
                        </div>
                        <button
                            onClick={handleOpenNewClientCard}
                            className=" text-[14px] dark-blue-text font-normal px-3 py-1 retro-btn">
                            + New Client
                        </button>
                    </div>
                </div>

                <ReusableDataTable
                    columns={columns}
                    rows={filteredData}
                    datatype='Client'
                    enableSelection={true}
                    selected={selected}
                    setSelected={setSelected}
                    route={'/allClients/profile'}
                    routeColumn='name'/>

                <RetroModal open={isNewClientCardOpen} onClose={handleCloseNewClientCard}  title="New client">
                    <NewClientCardPop
                        onClose={handleCloseNewClientCard}
                        setFetchallClients={setFetchAllClients}
                        fetchallClients={fetchAllClients}/>
                </RetroModal>
                
            </div>
        </div>
    );
};

export default AllClients;
