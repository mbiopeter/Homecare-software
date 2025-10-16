import React, { useState } from 'react'
import Libraries from '../libraries/Libraries';
import PermissionsManager from '../libraries/Permisions';
const tabs = [
    { name: 'Directory & Access Manager' },
    { name: 'Libraries' },
];
const Settings = () => {
    const [activeTab, setAtiveTab] = useState(
        localStorage.getItem('SettingTab') || 'Directory & Access Manager'
    );
    return (
        <div className='w-full relative flex flex-col'>
            <div className='w-full sticky top-10 z-3 flex overflow-x-auto whitespace-nowrap retro-tab-container flex-row'>
                {tabs.map((tab, index) => (
                    <button 
                        key={index}
                        className={`px-3 py-1 font-medium  whitespace-nowrap text-sm ${tab.name === activeTab ? 'retro-tab-active' : 'retro-tab-inactive'}`}
                        onClick={() => {
                            setAtiveTab(tab.name);
                            localStorage.setItem('SettingTab',tab.name )
                        }}>
                        {tab.name}
                    </button>
                ))}
            </div>
            {/* Setting Body */}
            <div>
                {activeTab === 'Directory & Access Manager' ?<PermissionsManager /> :<Libraries />}
            </div>
        </div>
    )
}

export default Settings
