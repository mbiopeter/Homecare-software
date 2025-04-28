import React, { useState } from 'react';
import InsertInvitationIcon from '@mui/icons-material/InsertInvitation';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import { TextField, Autocomplete } from '@mui/material';
import { Link } from 'react-router-dom';
import SettingsIcon from '@mui/icons-material/Settings';

const navLinks = [
    { name: "Open Visits", link: "/", count:12 },
    { name: "Care Vision", link: "/dashboard/careVision", count:0 },
    { name: "Schedule Outlook", link: "/dashboard/schedule", count:11 },
    { name: "Today's Calls", link: "/dashboard/calls", count:0 },
    { name: "Alerts", link: "/dashboard/alerts", count:12 },
    { name: "Birthdays", link: "/dashboard/birthdays", count:0 },
    { name: "Apply Online", link: "/dashboard/apply", count:0 },
];

const NavBar = () => {
    const [searchClient, setSearchClient] = useState('');
    const [searchCareGivers, setSearchCareGivers] = useState('');
    const [searchContacts, setSearchContacts] = useState('');

    const [activeBar, setActiveBar] = useState('Open Visits');

    const filterData = [
        { 
            name: 'Clients',
            options: ["All", "Active", "Inactive", "Pending"],
            value: searchClient,
            setState: setSearchClient,
        },
        { 
            name: 'Caregivers',
            options: ["All", "Active", "Inactive", "Pending"],
            value: searchCareGivers,
            setState: setSearchCareGivers,
        },
        { 
            name: 'Contacts',
            options: ["All", "Active", "Inactive", "Pending"],
            value: searchContacts,
            setState: setSearchContacts,
        },
    ];

    return (
        <div className="flex px-[10px] flex-col w-full bg-[#f6f6f6] border-b-2 border-b-[#a5a5a5] pb-[3px]">
            <div className="w-full flex justify-center py-[15px] flex-row gap-[20px]">
                {filterData.map((item, index) => (
                    <div key={index} className="flex flex-col gap-[5px] items-center">
                        <div className='flex flex-row gap-[5px] items-center'>
                            <InsertInvitationIcon fontSize='50' />
                            <span className="text-gray-500 text-[16px] font-[500]">{item.name}</span>
                        </div>        
                        <div className="flex items-center gap-2 px-2 bg-white rounded-full border-gray-600 border-[1px] relative w-[150px]">
                            <SearchOutlinedIcon className="text-gray-500" fontSize='40' />
                            <Autocomplete
                                freeSolo
                                options={item.options}
                                value={item.value}
                                onChange={(event, newValue) => item.setState(newValue || '')}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        variant="standard"
                                        placeholder="Filter"
                                        InputProps={{ ...params.InputProps, disableUnderline: true, style: { fontSize: '12px', padding: '0' } }}
                                        onChange={(e) => item.setState(e.target.value)}
                                        className="w-full text-[12px]"
                                    />
                                )}
                                className="w-full"
                            />
                        </div>  
                    </div>
                ))}
            </div>
            <div className="flex flex-row justify-between">
                <div className=" flex flex-row gap-[15px]">
                    {navLinks.map((item, index) => (
                        <Link to={item.link} key={index} className="relative group flex gap-[5px] flex-row items-center">
                            <span className="text-gray-700 text-[11px] font-[500]" onClick={() => setActiveBar(item.name)}>
                                {item.name}
                            </span>
                                {item.count > 0 && <div className="flex items-center justify-center px-[3px] h-[12px] w-[20px] text-white font-bold rounded-md bg-[#1436cc] text-[7px]">{item.count}</div>}
                            {activeBar != item.name &&<span className="absolute -bottom-[5px]  left-0 w-0 h-[3px] bg-blue-800 rounded-full transition-all duration-300 group-hover:w-full"></span>}
                            {activeBar === item.name &&<span className="absolute -bottom-[5px]  left-0 h-[3px] bg-blue-800 rounded-full w-full"></span>}
                        </Link> 
                        
                    ))}
                </div>
                <SettingsIcon fontSize='20' className='text-[#a8a8a8] cursor-pointer' />
            </div>
        </div>
    );
}

export default NavBar;