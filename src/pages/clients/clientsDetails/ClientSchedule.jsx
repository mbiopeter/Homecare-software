import React, { useState } from 'react';
import EditIcon from '@mui/icons-material/Edit';
import ErrorIcon from '@mui/icons-material/Error';
import CustomeTable from '../../../components/CustomeTable/CustomeTable';
import { useParams } from 'react-router-dom';

import CaregiverForm from './careGiverSchedulePops/CareGiverFormPop';
import ScheduleForm from './careGiverSchedulePops/ScheduleFormPop';

// Updated Modal component with a transparent, blurred background
const Modal = ({ isOpen, onClose, children, title }) => {
    if (!isOpen) return null;
    
    return (
        <div className="fixed inset-0 bg-transparent backdrop-blur-xsm backdrop-brightness-30 flex justify-center items-center z-50">
            <div className="bg-white rounded-lg shadow-xl max-h-[90vh] overflow-y-auto max-w-5xl">
                <div className="p-4 border-b border-gray-200 flex justify-between items-center">
                    <h3 className="font-semibold text-lg">{title}</h3>
                    <button onClick={onClose} className="text-gray-600 hover:text-gray-900">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>
                <div className="p-4">
                    {children}
                </div>
            </div>
        </div>
    );
};

const ClientSchedule = () => {
    const { clientName } = useParams();
    // States to control the modals
    const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
    const [isCaregiverModalOpen, setIsCaregiverModalOpen] = useState(false);

    const closeScheduleModal = () => setIsScheduleModalOpen(false);
    const closeCaregiverModal = () => setIsCaregiverModalOpen(false);

const scheduleColumn = [
    { name: 'Name', accessor: 'name' },
    { name: 'Start Date', accessor: 'startDate' },
    { name: 'End Date', accessor: 'endDate' }
];

const scheduleData = [
    { 
        name: "Peter", 
        startDate: "Feb 28, 2025", 
        endDate: "Feb 28, 2025" 
    },
    { 
        name: "Sarah", 
        startDate: "Mar 1, 2025", 
        endDate: "Mar 1, 2025" 
    },
    { 
        name: "John", 
        startDate: "Feb 25, 2025", 
        endDate: "Feb 25, 2025" 
    },
    { 
        name: "Emily", 
        startDate: "Feb 20, 2025", 
        endDate: "Feb 20, 2025" 
    },
    { 
        name: "Peter", 
        startDate: "Feb 18, 2025", 
        endDate: "Feb 18, 2025" 
    },
    { 
        name: "Sarah", 
        startDate: "Mar 3, 2025", 
        endDate: "Mar 3, 2025" 
    },
    { 
        name: "John", 
        startDate: "Mar 2, 2025", 
        endDate: "Mar 2, 2025" 
    },
    { 
        name: "Emily", 
        startDate: "Feb 22, 2025", 
        endDate: "Feb 22, 2025" 
    },
];

const caregivers = [
    { 
        caregiver: "Peter", 
        services: [
            { id: 1, name: "Medication Assistance" },
            { id: 2, name: "Companionship" },
            { id: 3, name: "Mobility Support" },
            { id: 4, name: "Errands & Shopping" },
            { id: 5, name: "Meal Preparation" }
        ] 
    },
    { 
        caregiver: "Sarah", 
        services: [
            { id: 6, name: "Physical Therapy" },
            { id: 7, name: "Transportation" }
        ] 
    },
    { 
        caregiver: "John", 
        services: [
            { id: 8, name: "Dementia Care" },
            { id: 9, name: "Respite Care" },
            { id: 10, name: "Personal Hygiene Assistance" },
            { id: 11, name: "Overnight Care" }
        ] 
    },
    { 
        caregiver: "Emily", 
        services: [
            { id: 12, name: "Live-in Support" },
            { id: 13, name: "Personal Hygiene Assistance" },
            { id: 14, name: "Mobility Support" },
            { id: 15, name: "Wound Care" },
            { id: 16, name: "Post-Surgery Care" },
            { id: 17, name: "Companionship" }
        ] 
    },
    { 
        caregiver: "Michael", 
        services: [
            { id: 18, name: "Housekeeping" },
            { id: 19, name: "Wound Care" },
            { id: 20, name: "Medication Assistance" }
        ] 
    },
    { 
        caregiver: "Anna", 
        services: [
            { id: 21, name: "Dementia Care" },
            { id: 22, name: "Overnight Care" },
            { id: 23, name: "Errands & Shopping" },
            { id: 24, name: "Transportation" },
            { id: 25, name: "Respite Care" },
            { id: 26, name: "Medication Assistance" },
            { id: 27, name: "Wellness Checks" },
            { id: 28, name: "Physical Therapy" }
        ] 
    },
];



    return (
        <div className="w-full flex flex-col bg-white">
            {/* Modal for new schedule */}
            <Modal 
                isOpen={isScheduleModalOpen} 
                onClose={closeScheduleModal} 
                title="New Schedule"
            >
                <ScheduleForm onClose={closeScheduleModal} />
            </Modal>

            {/* Modal for add caregiver */}
            <Modal 
                isOpen={isCaregiverModalOpen} 
                onClose={closeCaregiverModal} 
                title="Add Caregiver"
            >
                <CaregiverForm onClose={closeCaregiverModal} />
            </Modal>

            <div className="w- bg-amber py-4 px-8 flex flex-row justify-between">
                {/* Left Column */}
                <div className="w-[45%] shadow-lg rounded-[3px] border-[1px] border-gray-300 rounded-0 flex flex-col bg-white">
                    <div className="w-full bg-gray-100 p-3 flex items-center justify-between border-b border-gray-300 rounded-t-lg">
                    <span className="text-[14px] text-gray-800 font-semibold">Current Schedule</span>
                    {/* Changed from Link to button */}
                    <button 
                        onClick={() => setIsScheduleModalOpen(true)}
                        className="py-1 px-3 text-[12px] shadow-md text-white font-medium rounded bg-blue-600 hover:bg-blue-700 transition"
                    >
                        New Schedule
                    </button>
                    </div>

                    <div className="overflow-auto overflow-x-auto max-h-[250px]">
                        <CustomeTable columns={scheduleColumn} data={scheduleData} />
                    </div>
                </div>
                {/* right Column */}
                <div className="w-[50%] shadow-lg rounded-[3px] border-[1px] border-gray-300 rounded-0 flex flex-col bg-white">
                    <div className="w-full bg-gray-100 p-3 flex items-center justify-between border-b border-gray-300 rounded-t-lg">
                        <span className="text-[14px] text-gray-800 font-semibold">
                            <ErrorIcon className="rotate-180 mr-[5px] text-gray-500"  fontSize='medium' />
                            Self centered care
                        </span>
                        <button 
                            onClick={() => setIsCaregiverModalOpen(true)}
                            className="py-1 px-3 text-[12px] shadow-md text-white font-medium rounded bg-blue-600 hover:bg-blue-700 transition"
                        >
                            Add CareGiver
                        </button>
                    </div>

                    <div className="overflow-y-auto max-h-[250px]">
                        <table className="w-full border-collapse">
                            <thead className="bg-gray-200 text-gray-700 text-[12px] font-medium sticky top-0">
                            <tr>
                                <th className="py-4 px-3 text-left">CLIENT</th>
                                <th className="py-4 px-3 text-left">SERVICES</th>
                                <th className="py-4 px-3 text-left"></th>
                            </tr>
                            </thead>
                            <tbody className="text-gray-700 text-[12px]">
                            {caregivers.map((item, index) => (
                                <tr key={index} className="border-b border-gray-300 hover:bg-gray-100 transition">
                                    <td className="py-4 px-3">{item.caregiver}</td>
                                    <td className="py-4 px-3  flex flex-row gap-3 flex-wrap">
                                        {item.services.map((service) => (
                                            <button key={service.id} className='px-3 py-1 cursor-pointer text-[13px] font-[500] rounded-[4px] bg-gray-200 '>{service.name}</button>
                                        ))}
                                    </td>
                                    <td className="py-4 px-3"><EditIcon className='cursor-pointer' fontSize='small' /></td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
                
            <div className="w-full bg-white">
                <div className="w-full flex flex-row justify-between p-[20px] items-center">
                    <span className='text-[12px] font-[500] text-gray-500'>copywrite &copy; AxisCare Management Software. All rights reserved</span>
                    <span className='text-[12px] font-[500] text-gray-500'>AxisCare support  (800)528-6201 support@AxisCare.com</span>
                </div>
            </div>
        </div>
    )
}

export default ClientSchedule;
