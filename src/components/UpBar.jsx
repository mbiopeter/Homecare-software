import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import ChatOutlinedIcon from '@mui/icons-material/ChatOutlined';
import CampaignOutlinedIcon from '@mui/icons-material/CampaignOutlined';
import HelpOutlineOutlinedIcon from '@mui/icons-material/HelpOutlineOutlined';
import Main from './charts/Main';
import AdminProfileDropdown from './AdminProfileDropdown';

const navLinks = [
    {name:"AxisCare",link:"/",},
    {name:"Marketing",link:"/marketing",},
    {name:"Scheduling",link:"/scheduling", dropdown: [
        {name: "Scheduling", link: "/scheduling"},
        {name: "Calendar", link: "/scheduling/calendar"},
        {name: "Tasks", link: "/scheduling/tasks"},
        {name: "Visits", link: "/scheduling/visits"}
    ]},
    {name:"Clients",link:"/clients", dropdown: [
        {name: "All Clients", link: "/clients"},
        {name: "Referrals", link: "/clients/referrals"}
    ]},
    {name:"Caregivers",link:"/caregivers",},
    {name:"Calls",link:"/calls",},
    {name:"Alerts",link:"/alerts",},
    {name:"Messaging",link:"/messaging",},
    {name:"Telephony",link:"/telephony",},
    {name:"Payroll/Billing",link:"/payroll",dropdown: [
        {name: "Payroll", link: "/payroll"},
        {name: "Billing", link: "/payroll"}
    ]},
    {name:"Claims",link:"/claims",},
    {name:"Help",link:"/help",},
];

const UpBar = ({user}) => {
    const [activeNav, setActiveNav] = useState('AxisCare');
    const [openDropdown, setOpenDropdown] = useState(null);
    const [showCharts, setShowCharts] = useState(false);
    const [showAdminDropdown, setShowAdminDropdown] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [userInnitials, setUserInnitials] = useState('');
    const navigate = useNavigate();

    const handleNavHover = (navName) => {
        if (['Scheduling', 'Clients', 'Payroll/Billing'].includes(navName)) {
            setOpenDropdown(navName);
        }
    };
    const handleNavLeave = () => {
        setOpenDropdown(null);
    };

    const handleSearch = (e) => {
        const query = e.target.value;
        setSearchQuery(query);
        // Implement search functionality here
        // For example, you might want to filter through clients, caregivers, etc.
        console.log('Searching for:', query);
    };

    const handleHelpClick = () => {
        // Navigate to help page or open help modal
        navigate('/help');
    };

    const handleNotificationsClick = () => {
        // Navigate to notifications or open notifications dropdown
        navigate('/alerts');
    };

    const toggleAdminDropdown = () => {
        setShowAdminDropdown(!showAdminDropdown);
    };

    function getInitials(fullName) {
        if (!fullName) return "";
        const parts = fullName.trim().split(" ");
        const initials = parts.map(name => name[0].toUpperCase()).join("");
        return initials;
    }
    useEffect(() =>{
        setUserInnitials(getInitials(user && user.fullName));
    },[])
    return (
        <>
            <Main isOpen={showCharts} onClose={() => setShowCharts(false)} />
            <div className="flex z-1000 justify-between sticky top-0 items-center px-[10px] py-[2px] bg-[#272727FF]">
                <div className="flex flex-row gap-[10px]">
                    {navLinks.map((item, index) => (
                        <div 
                            key={index} 
                            className="relative group"
                            onMouseEnter={() => handleNavHover(item.name)}
                            onMouseLeave={handleNavLeave}>
                            <Link to={item.link}>
                                <span 
                                    className="text-white text-[11px] font-[500]" 
                                    onClick={() => setActiveNav(item.name)}>
                                    {item.name}
                                </span>
                                {item.name != activeNav &&<span className="absolute -bottom-[5px] left-0 w-0 h-[2px] bg-white transition-all duration-300 group-hover:w-full"></span>}
                                {item.name === activeNav &&<span className="absolute -bottom-[5px] left-0  h-[2px] bg-white w-full"></span>}
                            </Link>
                            
                            {item.dropdown && openDropdown === item.name && (
                                <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded shadow-lg z-10">
                                    {item.dropdown.map((dropItem, dropIndex) => (
                                        <Link 
                                            to={dropItem.link} 
                                            key={dropIndex} 
                                            className="block px-4 py-2 text-sm text-gray-800 hover:bg-gray-100"
                                            onClick={() => {
                                                setActiveNav(item.name);
                                                setOpenDropdown(null);
                                            }}>
                                            {dropItem.name}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>    
                    ))}
                </div>
                <div className="flex flex-row items-center gap-4 relative">
                    <div className="flex items-center gap-2 px-3 bg-gray-300 rounded-full">
                        <SearchOutlinedIcon className="text-gray-800 text-[10px]" />
                        <input
                            type="text"
                            placeholder="Jump to anyone"
                            value={searchQuery}
                            onChange={handleSearch}
                            className="w-[90%] bg-transparent text-[13px] outline-none"
                        />
                    </div>  
                    <ChatOutlinedIcon 
                        className="text-white cursor-pointer" 
                        onClick={() => setShowCharts(!showCharts)} 
                    />
                    <div className="relative">
                        <CampaignOutlinedIcon 
                            className="text-white cursor-pointer" 
                            onClick={handleNotificationsClick}
                        />
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-red-500 text-white text-[9px] flex items-center justify-center font-bold rounded-full">
                            2
                        </div>
                    </div>
                    <HelpOutlineOutlinedIcon 
                        className="text-white cursor-pointer" 
                        onClick={handleHelpClick} 
                    />
                    <div 
                        className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center text-white font-medium cursor-pointer"
                        onClick={toggleAdminDropdown}>
                        {userInnitials && userInnitials}
                    </div>
                    {showAdminDropdown && (
                        <AdminProfileDropdown onClose={() => setShowAdminDropdown(false)} />
                    )}
                </div>
            </div>
        </>
    )
}
export default UpBar