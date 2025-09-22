import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import ChatOutlinedIcon from '@mui/icons-material/ChatOutlined';
import CampaignOutlinedIcon from '@mui/icons-material/CampaignOutlined';
import HelpOutlineOutlinedIcon from '@mui/icons-material/HelpOutlineOutlined';
import Main from './charts/Main';
import AdminProfileDropdown from './AdminProfileDropdown';
import { userRolesAndPermissions } from '../Roles';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { MessageCircleMore } from 'lucide-react';
import { ChevronDown, ChevronRight  } from 'lucide-react';
import { EyeOff, Eye } from "lucide-react";
import { usePrivacyOverlay } from "./PrivacyOverlayProvider";
import NotificationsIcon from '@mui/icons-material/Notifications';

// === NAV LINKS (unchanged logic) ===
const navLinks = [
    {
        name: "Dashboard", link: "/", dropdown: [
            { name: "Home", link: "/" },
            { name: "Communication", link: "/communication" },
        ]
    },
    { name: "Scheduling", link: "/scheduling" },
    {
        name: "Clients", link: "/clients", dropdown: [
            { name: "All Clients", link: "/clients" },
            { name: "Referrals", link: "/clients/referrals" }
        ]
    },
    { name: "Caregivers", link: "/caregivers" },
    { name: "Calls", link: "/calls" },
    { name: "Alerts", link: "/alerts" },
    { name: "Payroll/Billing", link: "/PayrollBilling" },
    { name: "Help", link: "/help" },
    { name: "Settings", link: "/settings" },
].filter(Boolean);

// === COMPONENT START ===
const UpBar = ({ user }) => {

    const { hidden, toggle } = usePrivacyOverlay();

    const [activeNav, setActiveNav] = useState('AxisCare');
    const [openDropdown, setOpenDropdown] = useState(null);
    const [showCharts, setShowCharts] = useState(false);
    const [showAdminDropdown, setShowAdminDropdown] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [userInnitials, setUserInnitials] = useState('');
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();

    const handleNavClick = (item) => {
        if (item.dropdown) {
            setOpenDropdown(prev => prev === item.name ? null : item.name);
        } else {
            setOpenDropdown(null);
        }
        setActiveNav(item.name);
    };

    const handleSearch = (e) => {
        setSearchQuery(e.target.value);
        console.log('Searching for:', e.target.value);
    };

    const handleHelpClick = () => navigate('/help');
    const handleNotificationsClick = () => navigate('/alerts');
    const toggleAdminDropdown = () => setShowAdminDropdown(prev => !prev);
    const toggleMenu = () => setIsMenuOpen(prev => !prev);

    useEffect(() => {
        if (user?.fullName) {
            const initials = user.fullName
                .split(' ')
                .map(n => n[0].toUpperCase())
                .join('');
            setUserInnitials(initials);
        }
    }, [user]);

    const dropdownRef = useRef(null);
    const menuRef = useRef(null);

    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setOpenDropdown(null);
            }
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsMenuOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const darkBorder = 'border border-[#444] hover:border-[#888]';

    return (
        <>
            <Main isOpen={showCharts} onClose={() => setShowCharts(false)} />

            <div className="sticky top-0 z-50">
                <div className="flex justify-between items-center px-3 h-10 bg-[#121212] text-white border-b border-[#444] uppercase">
                    <div className="md:hidden">
                        <button onClick={toggleMenu} className="text-white hover:text-white" aria-label="Open menu">
                            <MenuIcon />
                        </button>
                    </div>
                    <div
                        ref={menuRef}
                        className={`fixed top-0 left-0 w-64 h-full bg-[#1a1a1a] text-white ${darkBorder} z-50 transform ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out md:hidden`}>
                        <div className="flex justify-between items-center p-4 border-b border-[#333]">
                            <span className="text-xs uppercase tracking-widest">Menu</span>
                            <button onClick={toggleMenu} className="text-white hover:text-white" aria-label="Close menu">
                                <CloseIcon />
                            </button>
                        </div>

                        <nav className="flex flex-col p-3 space-y-2">
                            {navLinks.map((item, index) => (
                                <div key={index} className="relative">
                                    <Link
                                        to={item.link}
                                        className={`block text-[13px] font-[600] py-2 px-2 bg-[#1f1f1f] ${darkBorder} hover:bg-[#333] hover:text-white`}
                                        onClick={() => {
                                            if (!item.dropdown) {
                                                setIsMenuOpen(false);
                                            }
                                            handleNavClick(item);
                                        }}>
                                        {item.name}
                                    </Link>

                                    {item.dropdown && (
                                        <button
                                            onClick={() => handleNavClick(item)}
                                            className="absolute right-2 top-2 text-[#FFF] hover:text-white"
                                            aria-label={`Toggle ${item.name} submenu`}>
                                            {openDropdown === item.name ? '▲' : '▼'}
                                        </button>
                                    )}

                                    {item.dropdown && openDropdown === item.name && (
                                        <div className="flex flex-col pl-4 mt-2 space-y-1">
                                            {item.dropdown.map((dropItem, dropIndex) => (
                                                <Link
                                                    to={dropItem.link}
                                                    key={dropIndex}
                                                    className="block px-3 py-1 text-[12px] bg-[#222] text-[#ccc] border-l-4 border-[#555] hover:bg-[#333] hover:text-white"
                                                    onClick={() => {
                                                        setActiveNav(item.name);
                                                        setOpenDropdown(null);
                                                        setIsMenuOpen(false);
                                                    }}
                                                >
                                                    {dropItem.name}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </nav>
                    </div>

                    <div className="hidden md:flex flex-row gap-3">
                        {navLinks.map((item, index) => (
                            <div key={index} className="relative">
                                <div
                                    className="cursor-pointer group"
                                    onClick={() => handleNavClick(item)}>
                                    <Link to={item.link}>
                                        <span
                                            className={`text-[11px] flex flex-row gap-1 items-center font-[700] px-2 py-1 ${darkBorder} transition-all duration-300 ${activeNav === item.name ? 'text-white border-[#888] bg-[#1f1f1f]' : 'text-[#FFF] border-[#444] bg-[#121212]'} group-hover:border-[#888] group-hover:text-white`}> 
                                            {item.dropdown && openDropdown === item.name ? <ChevronRight size={14}/> :item.dropdown && <ChevronDown size={14}/>}
                                            {item.name}
                                        </span>
                                    </Link>
                                    {item.name === activeNav && (
                                        <span className="absolute -bottom-[6px] left-0 h-[2px] bg-gradient-to-r from-[#888] to-transparent w-full" />
                                    )}
                                    {item.name !== activeNav && (
                                        <span className="absolute -bottom-[6px] left-0 h-[2px] bg-gradient-to-r from-[#444] to-transparent w-0 transition-all duration-300 group-hover:w-full" />
                                    )}
                                </div>

                                {item.dropdown && openDropdown === item.name && (
                                    <div
                                        ref={dropdownRef}
                                        className="absolute top-full left-0 mt-1 w-48 bg-[#1a1a1a] text-[#ccc] border border-[#444] z-10"
                                    >
                                        {item.dropdown.map((dropItem, dropIndex) => (
                                            <Link
                                                to={dropItem.link}
                                                key={dropIndex}
                                                className="block px-4 py-2 text-[12px] hover:bg-[#333] hover:text-white"
                                                onClick={() => {
                                                    setActiveNav(item.name);
                                                    setOpenDropdown(null);
                                                }}
                                            >
                                                {dropItem.name}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-row items-center gap-4 relative">
                        <div className="hidden md:flex items-center gap-2 px-3 py-[2px] bg-[#1f1f1f] text-[#ccc] border border-[#444]">
                            <SearchOutlinedIcon className="text-[#888] text-[14px]" />
                            <input
                                type="text"
                                placeholder="Jump to anyone"
                                value={searchQuery}
                                onChange={handleSearch}
                                className="w-[160px] bg-transparent text-[12px] outline-none placeholder-[#666]"
                            />
                        </div>
                        <div className="cursor-pointer" onClick={toggle}>
                            <Eye className="text-[#ccc] cursor-pointer hover:text-white" />
                        </div>
                        <div className="md:hidden">
                            <SearchOutlinedIcon className="text-[#ccc] cursor-pointer" />
                        </div>

                        <MessageCircleMore
                            className="text-[#ccc] cursor-pointer hover:text-white"
                            onClick={() => setShowCharts(!showCharts)}
                        />

                        <div className="relative">
                            <NotificationsIcon
                                className="text-[#ccc] cursor-pointer hover:text-white"
                                onClick={handleNotificationsClick}
                            />
                            <div className="absolute bottom-0 rounded-full right-0 w-3 h-3 bg-[#888] text-white text-[7px] flex items-center justify-center font-bold">
                                2
                            </div>
                        </div>

                        <HelpOutlineOutlinedIcon
                            className="text-[#ccc] cursor-pointer hover:text-white"
                            onClick={handleHelpClick}
                        />

                        <div
                            className="w-8 h-8 bg-[#1f1f1f] border border-[#444] text-[#ccc] flex items-center justify-center font-bold cursor-pointer hover:border-[#888] hover:text-white"
                            onClick={toggleAdminDropdown}
                            aria-label="Open profile menu"
                        >
                            {userInnitials}
                        </div>

                        {showAdminDropdown && (
                            <AdminProfileDropdown onClose={() => setShowAdminDropdown(false)} />
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default UpBar;
