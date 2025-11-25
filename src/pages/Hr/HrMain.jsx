import React, { useState } from 'react';
import {
    Home,
    User,
    CalendarDays,
    DollarSign,
    Gift,
    FileText,
    Shield,
    ClipboardList,
    Settings,
    Menu,
    X
} from 'lucide-react';
import { Dashboard } from './Dashboard';
import Employees from './Employees';
import TimeOff from './TimeOff';
import PayrollPage from '../payroll/PayrollPage';
import Benefits from './Benefits';
import HrDocuments from './HrDocuments';
import Security from './Security';
import Audit from './Audit';
import SettingsPage from './SettingsPage';
import AdminProfile from '../adminProfile/AdminProfile';
import PermissionsManager from '../libraries/Permisions';

const HrMain = ({user}) => {
    const [activePage, setActivePage] = useState(localStorage.getItem('adminPage') || 'Dashboard');
    const [activeEmployee, setActiveEmployee] = useState({});
    const [menuOpen, setMenuOpen] = useState(false);

    const menuItems = [
        { icon: <Home size={16} />, name: 'Dashboard' },
        { icon: <User size={16} />, name: 'Employees' },
        { icon: <CalendarDays size={16} />, name: 'Time Off' },
        { icon: <DollarSign size={16} />, name: 'Payroll' },
        { icon: <Gift size={16} />, name: 'Benefits' },
        { icon: <FileText size={16} />, name: 'Documents' },
        { icon: <Shield size={16} />, name: 'Security' },
        { icon: <ClipboardList size={16} />, name: 'Audit' },
        { icon: <Settings size={16} />, name: 'Settings' },
    ];

    const renderPage = () => {
        switch (activePage) {
            case 'Dashboard': return <Dashboard setActivePage={setActivePage} />;
            case 'Employees': return <PermissionsManager setActivePage={setActivePage} setActiveEmployee={setActiveEmployee} user={user}/> ;
            case 'Employee Details': return <AdminProfile setActivePage={setActivePage} activeEmployee={activeEmployee}/>;
            case 'Time Off': return <TimeOff />;
            case 'Payroll': return <PayrollPage />;
            case 'Benefits': return <Benefits setActivePage={setActivePage} setActiveEmployee={setActiveEmployee}/>;
            case 'Documents': return <HrDocuments />;
            case 'Security': return <Security />;
            case 'Audit': return <Audit />;
            case 'Settings': return <SettingsPage />;
            default: return <Dashboard />;
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800">
            {/* Header */}
            <header className="w-full bg-white border-b shadow-sm sticky top-0 z-30">
                <div className="flex md:hidden items-center justify-between p-4 md:px-6">
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="p-2 border md:hidden">
                        {menuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>

                {/* Retro Tabs Navigation */}
                <div className="retro-tab-container hidden md:flex flex-wrap justify-start  gap-0 overflow-x-auto scrollbar-hide px-2 bg-white border-t">
                    {menuItems.map((item) => (
                        <button
                            key={item.name}
                            onClick={() => {
                                setActivePage(item.name);
                                localStorage.setItem('adminPage', item.name)
                                setMenuOpen(false);
                            }}
                            className={`flex items-center gap-2 px-2 py-1 font-medium whitespace-nowrap text-xs sm:text-sm ${
                                activePage === item.name ? 'retro-tab-active' : 'retro-tab-inactive'}`}>
                            {item.icon}
                            <span>{item.name}</span>
                        </button>
                    ))}
                </div>
            </header>

            {/* Mobile Dropdown */}
            {menuOpen && (
                <div className="flex flex-col bg-white border-b shadow-sm p-3 md:hidden z-20">
                    {menuItems.map((item) => (
                        <button
                            key={item.name}
                            onClick={() => {
                                setActivePage(item.name);
                                setMenuOpen(false);
                            }}
                            className={`flex items-center gap-2 px-4 py-2 font-medium text-sm ${
                                activePage === item.name
                                    ? 'retro-tab-active'
                                    : 'retro-tab-inactive'
                            }`}
                        >
                            {item.icon}
                            <span>{item.name}</span>
                        </button>
                    ))}
                </div>
            )}

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                {renderPage()}
            </main>
        </div>
    );
};

export default HrMain;
