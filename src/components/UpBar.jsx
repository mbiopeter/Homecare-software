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

const navLinks = [
    {
        name: "Dashboard", link: "/", dropdown: [
            { name: "Home", link: "/" },
            { name: "Communication", link: "/communication" },
        ]
    },
    /* userRolesAndPermissions?.marketing && { name: "Marketing", link: "/marketing" }, */
    userRolesAndPermissions?.clientsSchedule && { name: "Scheduling", link: "/scheduling" },
    userRolesAndPermissions?.clients && {
        name: "Clients", link: "/clients", dropdown: [
            { name: "All Clients", link: "/clients" },
            { name: "Referrals", link: "/clients/referrals" }
        ]
    },
    userRolesAndPermissions?.caregivers && { name: "Caregivers", link: "/caregivers" },
    { name: "Calls", link: "/calls" },
    userRolesAndPermissions?.alerts && { name: "Alerts", link: "/alerts" },
    /*     { name: "Messaging", link: "/messaging" },
        { name: "Telephony", link: "/telephony" }, */
    userRolesAndPermissions?.payrollBilling && { name: "Payroll/Billing", link: "/PayrollBilling" },
    /* { name: "Claims", link: "/claims" }, */
    { name: "Help", link: "/help" },
].filter(Boolean);

const UpBar = ({ user }) => {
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

    return (
        <>
            <Main isOpen={showCharts} onClose={() => setShowCharts(false)} />
            <div className="flex z-1000 justify-between sticky top-0 items-center px-[10px] h-10.5 bg-[#272727FF]">
                {/* Hamburger menu for mobile */}
                <div className="md:hidden">
                    <button onClick={toggleMenu} className="text-white">
                        <MenuIcon />
                    </button>
                </div>

                {/* Mobile Menu */}
                <div ref={menuRef} className={`fixed top-0 left-0 w-64 h-full bg-[#272727FF] z-50 transform ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out md:hidden`}>
                    <div className="flex justify-end p-4">
                        <button onClick={toggleMenu} className="text-white">
                            <CloseIcon />
                        </button>
                    </div>
                    <nav className="flex flex-col p-4 space-y-2">
                        {navLinks.map((item, index) => (
                            <div key={index} className="relative">
                                <Link
                                    to={item.link}
                                    className="block text-white text-[16px] font-[500] py-2 hover:bg-gray-700 rounded"
                                    onClick={() => {
                                        if (!item.dropdown) {
                                            setIsMenuOpen(false);
                                        }
                                        handleNavClick(item);
                                    }}
                                >
                                    {item.name}
                                </Link>
                                {item.dropdown && (
                                    <button
                                        onClick={() => handleNavClick(item)}
                                        className="absolute right-0 top-2 text-white"
                                    >
                                        {openDropdown === item.name ? '▲' : '▼'}
                                    </button>
                                )}
                                {item.dropdown && openDropdown === item.name && (
                                    <div className="flex flex-col pl-4 mt-2 space-y-1">
                                        {item.dropdown.map((dropItem, dropIndex) => (
                                            <Link
                                                to={dropItem.link}
                                                key={dropIndex}
                                                className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-600 rounded"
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

                {/* Desktop Navigation */}
                <div className="hidden md:flex flex-row gap-[10px]">
                    {navLinks.map((item, index) => (
                        <div key={index} className="relative">
                            <div
                                className="cursor-pointer group"
                                onClick={() => handleNavClick(item)}
                            >
                                <Link to={item.link}>
                                    <span className="text-white text-[11px] font-[500]">
                                        {item.name}
                                    </span>
                                </Link>
                                {item.name === activeNav && (
                                    <span className="absolute -bottom-[5px] left-0 h-[2px] bg-white w-full"></span>
                                )}
                                {item.name !== activeNav && (
                                    <span className="absolute -bottom-[5px] left-0 h-[2px] bg-white w-0 transition-all duration-300 group-hover:w-full"></span>
                                )}
                            </div>
                            {item.dropdown && openDropdown === item.name && (
                                <div ref={dropdownRef} className="absolute top-full left-0 mt-1 w-48 bg-white rounded shadow-lg z-10">
                                    {item.dropdown.map((dropItem, dropIndex) => (
                                        <Link
                                            to={dropItem.link}
                                            key={dropIndex}
                                            className="block px-4 py-2 text-sm text-gray-800 hover:bg-gray-100"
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

                {/* Right side icons and search bar */}
                <div className="flex flex-row items-center gap-4 relative">
                    {/* Search bar on desktop, search icon on mobile */}
                    <div className="hidden md:flex items-center gap-2 px-3 bg-gray-300 rounded-full">
                        <SearchOutlinedIcon className="text-gray-800 text-[10px]" />
                        <input
                            type="text"
                            placeholder="Jump to anyone"
                            value={searchQuery}
                            onChange={handleSearch}
                            className="w-[90%] bg-transparent text-[13px] outline-none"
                        />
                    </div>
                    <div className="md:hidden">
                        <SearchOutlinedIcon className="text-white cursor-pointer" />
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
                        onClick={toggleAdminDropdown}
                    >
                        {userInnitials}
                    </div>
                    {showAdminDropdown && (
                        <AdminProfileDropdown onClose={() => setShowAdminDropdown(false)} />
                    )}
                </div>
            </div>
        </>
    );
};

export default UpBar;