import React, { useState, useEffect, useContext } from 'react';
import SearchIcon from '@mui/icons-material/Search';
import { ReusableDataTable } from '../../components/datatable/Datatable';
import NewCaregiverPopup from './popUps/NewCaregiverPopup';
import PersonIcon from '@mui/icons-material/Person';
import ListIcon from '@mui/icons-material/List';
import InsertInvitationIcon from '@mui/icons-material/InsertInvitation';
import EmailIcon from '@mui/icons-material/Email';
import CircularProgress from '@mui/material/CircularProgress';
import { getGlobalCaregivers, VisitsContext } from '../../api/FetchContextApi';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { RetroModal } from '../../components/RetroModal';
import Loader from '../../components/Loader';
import UserCaregiverModal from '../../user/NewUserCaregiver';

const ActionLayout = () => (
    <div className="flex flex-row gap-[10px] py-2 items-center justify-center">
        <PersonIcon className="text-[#296FB4FF] cursor-pointer" fontSize="small" />
        <ListIcon className="text-[#296FB4FF] cursor-pointer" fontSize="small" />
        <InsertInvitationIcon className="text-[#296FB4FF] cursor-pointer" fontSize="small" />
        <EmailIcon className="text-[#296FB4FF] cursor-pointer" fontSize="small" />
        <DeleteOutlineOutlinedIcon className="text-[#296FB4FF] cursor-pointer" fontSize="small" />
    </div>
);

const CareGiver = () => {
    const { loading  } = useContext(VisitsContext);
    const [searchTerm, setSearchTerm] = useState('');
    const [open, setOpen] = useState(false);
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [selected, setSelected] = useState([]);


    const [allCaregivers,setAllCaregivers] = useState(getGlobalCaregivers());

    const caregiversWithActions = allCaregivers?.map(cg => ({
        ...cg,

    }));
    const [filteredData, setFilteredData] = useState(caregiversWithActions);

    useEffect(() => {
        const lower = searchTerm.toLowerCase();
        const filtered = caregiversWithActions?.filter(cg =>
        Object.values(cg).some(val =>
            typeof val === 'string' && val.toLowerCase().includes(lower)
        )
        );
        setFilteredData(filtered);
        console.log(JSON.stringify(allCaregivers, null, 2));
    }, [searchTerm, allCaregivers]);

    const handleOpenPopup = () => setOpen(true);
    const handleClosePopup = () => setIsPopupOpen(false);

    const handleSaveCaregiver = (newData, userId) => {
        const cg = newData.caregiver || {};
        console.log(userId);
        const newCaregiver = {
            caregiverId: userId,
            name: `${cg.firstName || ''} ${cg.middleName || ''} ${cg.lastName || ''}`.trim(),
            bio: cg.bio || null,
            countryName: cg.nationality || '',
            experience: cg.experience || null,
            skills: cg.skills || null,
            hourlyRateUSD: cg.hourlyRateUSD || null,
            portfolioUrl: cg.portfolioUrl || null,
            specialization: cg.specialization || null,
            workingHours: cg.workingHours || null,
            rating: cg.rating || null,
            reviewsCount: cg.reviewsCount || null,
            hiredDate: cg.hiredDate || null,
            isActive: cg.isActive || false,
            firstName: cg.firstName || '',
            middleName: cg.middleName || '',
            lastName: cg.lastName || '',
            nickName: cg.nickName || '',
            gender: cg.gender || '',
            dateOfBirth: cg.dateOfBirth || '',
            race: cg.race || '',
            nationality: cg.nationality || '',
            occupation: cg.occupation || '',
            maritalStatus: cg.maritalStatus || '',
            phone: cg.phone || '',
            email: cg.email || '',
            street: cg.street || '',
            city: cg.city || '',
            state: cg.state || '',
            zip: cg.zip || '',
        };

        setAllCaregivers(prev => [...prev, newCaregiver]);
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
        { key: "state", label: "Sate" },
    ];

    return (
        loading ?<div className='h-[90vh] w-full flex justify-center items-center'>
                <Loader type="blue"/>
            </div> :(
            <div className="w-full flex items-center justify-center p-2">
                <div className="flex w-full flex-col shadow-lg rounded-[3px] border-[1px] border-gray-300">
                    {/* Header */}
                    <div className="flex background-color border-t border-r border-l items-center justify-between px-6 py-1">
                        <span className="text-black text-[16px] font-semibold">All Caregivers</span>
                        <div className="flex items-center gap-4">
                            <div className="relative">
                            <input
                                type="text"
                                placeholder="Search caregivers..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10 text-[14px] pr-4 py-1 retro-input"/>
                            <SearchIcon className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500" />
                            </div>

                            <button
                            onClick={handleOpenPopup}
                            className="text-[14px] text-white font-semibold px-3 py-1 retro-btn">
                            + New Caregiver
                            </button>
                        </div>
                    </div>

                    <ReusableDataTable
                        columns={columns}
                        datatype='Caregiver'
                        rows={filteredData}
                        enableSelection={true}
                        selected={selected}
                        setSelected={setSelected}
                        route={'/caregiver'}
                        routeColumn='name'/>

                    {/* New Caregiver Popup */}
{/*                     {isPopupOpen && (
                    <RetroModal open={isPopupOpen} large={true} onClose={handleClosePopup} onSave={handleSaveCaregiver} title="Incidents">
                        <NewCaregiverPopup
                            onClose={handleClosePopup}
                            onSubmit={handleSaveCaregiver}
                        />
                    </RetroModal>
                    )} */}
                </div>
                <UserCaregiverModal
                    type="Caregiver"
                    open={open}
                    setOpen={setOpen}/>
            </div>
        )
    );
};

export default CareGiver;