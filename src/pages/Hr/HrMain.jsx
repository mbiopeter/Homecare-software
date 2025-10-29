import React, { useState } from 'react'
import {Home,User,CalendarDays,DollarSign,Gift,FileText,Shield,ClipboardList,Settings, Menu,X} from 'lucide-react'
import { Dashboard } from './Dashboard'
import Employees from './Employees'
import TimeOff from './TimeOff'

const HrMain = () => {
    const [menuOpen, setMenuOpen] = useState(false)
    const [activePage, setActivePage] = useState('Dashboard')

    const menuItems = [
        { icon: <Home size={18} />, name: 'Dashboard' },
        { icon: <User size={18} />, name: 'Employees' },
        { icon: <CalendarDays size={18} />, name: 'Time Off' },
        { icon: <DollarSign size={18} />, name: 'Payroll' },
        { icon: <Gift size={18} />, name: 'Benefits' },
        { icon: <FileText size={18} />, name: 'Documents' },
        { icon: <Shield size={18} />, name: 'Security' },
        { icon: <ClipboardList size={18} />, name: 'Audit' },
        { icon: <Settings size={18} />, name: 'Settings' },
    ]

    const renderPage = () => {
        switch (activePage) {
            case 'Dashboard': return <Dashboard />
            case 'Employees': return <Employees />
            case 'Time Off': return <TimeOff />
            case 'Payroll': return <Payroll />
            case 'Benefits': return <Benefits />
            case 'Documents': return <Documents />
            case 'Security': return <Security />
            case 'Audit': return <Audit />
            case 'Settings': return <SettingsPage />
            default: return <Dashboard />
        }
    }

    return (
        <div className="min-h-screen flex bg-gray-50 text-gray-800 h-[70vh]">

            {/* Sidebar */}
            <aside className={`fixed md:static top-0 left-0 h-full w-64 bg-white border-r shadow-sm flex flex-col justify-start gap-5 transition-transform duration-300 z-20 ${menuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
                <div>
                    <h2 className="text-xs font-semibold text-gray-700 px-4 py-3 uppercase">Main</h2>
                    <ul className="text-sm">
                        {menuItems.map((item) => (
                            <li
                                key={item.name}
                                onClick={() => {
                                    setActivePage(item.name)
                                    setMenuOpen(false)
                                }}
                                className={`px-4 py-2 flex items-center space-x-2 cursor-pointer  ${activePage === item.name ? 'bg-indigo-300 text-indigo-600 font-medium' : 'hover:bg-gray-100'}`}>
                                {item.icon}
                                <span>{item.name}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Quick Actions */}
                <div className="p-4 background-color">
                    <h3 className="text-sm font-semibold mb-2 text-gray-600">Quick Actions</h3>
                    <div className="flex flex-col space-y-2">
                        <button className="retro-btn">Add Employee</button>
                        <button className="retro-btn">Bulk Import</button>
                        <button className="retro-btn">Export PDF</button>
                        <button className="retro-btn">My Profile</button>
                    </div>
                </div>
            </aside>

            {/* Overlay for mobile */}
            {menuOpen && <div className="fixed inset-0 bg-transparent bg-opacity-30 z-10 md:hidden" onClick={() => setMenuOpen(false)}></div>}

            {/* Main content */}
            <div className="flex-1 flex flex-col md:ml-0 ml-0">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b bg-white md:hidden">
                    <h1 className="font-semibold text-lg">{activePage}</h1>
                    <button onClick={() => setMenuOpen(!menuOpen)} className="p-2  border text-sm">
                        {menuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>

                {/* Content */}
                <main className="flex-1 p-4 md:p-6">
                    {renderPage()}
                </main>
            </div>
        </div>
    )
}

/* ====== COMPONENTS ====== */
const Payroll = () => <EmptyPage title="Payroll" />
const Benefits = () => <EmptyPage title="Benefits" />
const Documents = () => <EmptyPage title="Documents" />
const Security = () => <EmptyPage title="Security" />
const Audit = () => <EmptyPage title="Audit" />
const SettingsPage = () => <EmptyPage title="Settings" />

/* ===== Shared Components ===== */
const EmptyPage = ({ title }) => (
    <div className="flex items-center justify-center h-full">
        <h1 className="text-3xl font-semibold text-gray-500">{title} Page</h1>
    </div>
)

export default HrMain
