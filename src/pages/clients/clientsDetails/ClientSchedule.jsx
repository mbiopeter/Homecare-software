import React, { useState } from 'react';
import EditIcon from '@mui/icons-material/Edit';
import ErrorIcon from '@mui/icons-material/Error';
import CustomeTable from '../../../components/CustomeTable/CustomeTable';
import { useParams } from 'react-router-dom';

import CaregiverForm from './careGiverSchedulePops/CareGiverFormPop';
import ScheduleForm from './careGiverSchedulePops/ScheduleFormPop';


import PersonIcon from '@mui/icons-material/Person';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import TodayIcon from '@mui/icons-material/Today';
import RepeatIcon from '@mui/icons-material/Repeat';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import FlagIcon from '@mui/icons-material/Flag';

import ClearIcon from '@mui/icons-material/Clear';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import HourglassBottomIcon from '@mui/icons-material/HourglassBottom';

import CloseIcon from '@mui/icons-material/Close';

// all caregivers and the service they provide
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

const ScheduleAuthorization = ({ allocated = 40, used = 18 }) => {
  const remaining = allocated - used;

  return (
    <div className="w-full p-4 rounded-md shadow-md border border-gray-200 bg-white">
      <h2 className="text-[16px] font-semibold text-gray-700 mb-4">Schedule Authorization</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
        <div className="flex items-center gap-2 p-2 border border-gray-300 rounded-md shadow-sm bg-blue-50">
          <AccessTimeIcon className="text-blue-600" />
          <div>
            <p className="text-gray-600 text-[12px] font-bold">Allocated Hours</p>
            <p className="text-blue-800 font-semibold text-lg">{allocated} hrs</p>
          </div>
        </div>

        <div className="flex items-center gap-2 p-2 border border-gray-300 rounded-md shadow-sm bg-green-50">
          <DoneAllIcon className="text-green-600" />
          <div>
            <p className="text-gray-600 text-[12px] font-bold">Used Hours</p>
            <p className="text-green-800 font-semibold text-lg">{used} hrs</p>
          </div>
        </div>

        <div className="flex items-center gap-2 p-2 border border-gray-300 rounded-md shadow-sm bg-yellow-50">
          <HourglassBottomIcon className="text-yellow-600" />
          <div>
            <p className="text-gray-600 text-[12px] font-bold">Remaining Hours</p>
            <p className="text-yellow-800 font-semibold text-lg">{remaining} hrs</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Updated Modal component with a transparent, blurred background
const Modal = ({ isOpen, onClose, title }) => {
  const [formState, setFormState] = useState({
    visitType: 'Hourly',
    service: '',
    caregiver: 'Ferrell, Will',
    startDate: '2022-08-02',
    endDate: '',
    noEndDate: true,
    startTime: '',
    endTime: '',
    doNotBill: false,
    doNotPay: false,
    mileage: '',
    inheritADLs: false,
    frequency: '',
    selectedDays: [],
  });
  const [caregiverForm, setCaregiverForm] = useState({
    name:'',
    services:[]
  })
  const handleCaregiverChange = (e) => {
    const selectedCaregiver = e.target.value;
    const caregiver = caregivers.find(c => c.caregiver === selectedCaregiver);
    setCaregiverForm({
      name: selectedCaregiver,
      services: []
    });
  };

  const handleServiceChange = (e) => {
    const selectedOptions = Array.from(e.target.selectedOptions).map(option => option.value);
    setCaregiverForm(prev => ({
      ...prev,
      services: selectedOptions
    }));
  };

  const selectedCaregiverObj = caregivers.find(c => c.caregiver === caregiverForm.name);
  const filteredServices = selectedCaregiverObj ? selectedCaregiverObj.services : [];

  const toggleDay = (day) => {
    setFormState((prev) => ({
      ...prev,
      selectedDays: prev.selectedDays.includes(day)
        ? prev.selectedDays.filter((d) => d !== day)
        : [...prev.selectedDays, day],
    }));
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormState((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = () => {
    console.log(formState);
    onClose();
  };

  return (
    <div className={`fixed inset-0 bg-[#ffffff09] z-[9999] bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      <div className={`h-full bg-white shadow-lg flex flex-col transition-all ease-linear duration-300 ${isOpen ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'} overflow-x-hidden`}>
        <div className="flex flex-col h-full">
          <div className="w-full flex items-center gap-2 p-2 bg-[#4D4D4DFF]">
            <ClearIcon className="text-white cursor-pointer" onClick={onClose} />
            <h6 className="text-white text-nowrap">{title}</h6>
          </div>

            {title === 'New Schedule' ?<div className="p-4 flex flex-col gap-4 overflow-y-auto">
              <div className='flex flex-col gap-1'>
                <label className="text-sm text-gray-700">Client</label>
                <input
                  type="text"
                  value="Cash, Johnny"
                  readOnly
                  className="p-2 rounded-md text-[14px] text-gray-700 outline-none cursor-not-allowed border border-gray-300"/>
              </div>
              <div className='flex flex-col gap-1'>
                <label className="text-sm text-gray-700">Select Days</label>
                <div className="flex flex-wrap gap-2">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                    <label key={day} className="flex text-[14px] text-gray-700 items-center gap-2">
                      <input type="checkbox" checked={formState.selectedDays.includes(day)} onChange={() => toggleDay(day)} />
                      {day}
                    </label>
                  ))}
                </div>
              </div>

              <div className='flex flex-col gap-1'>
                <label className="text-sm text-gray-700">Visit Type</label>
                <select name="visitType" value={formState.visitType} onChange={handleChange} className="p-2 text-[14px] text-gray-700 outline-blue-500 border border-gray-300 rounded-md">
                  <option value="Hourly">Hourly</option>
                  <option value="Live-in">Live-in</option>
                  <option value="24-Hour">24-Hour</option>
                </select>
              </div>
              
              <div className='flex flex-col gap-1'>
                <label className="text-sm text-gray-700">Start Date</label>
                <input
                  type="date"
                  name="startDate"
                  value={formState.startDate}
                  onChange={handleChange}
                  className="p-2 text-[14px] text-gray-700 outline-blue-500 border border-gray-300 rounded-md"/>
              </div>

              <div className='flex flex-col gap-1'>
                <label className="text-sm text-gray-700">Service</label>
                <select name="service" value={formState.service} onChange={handleChange} className="p-2 text-[14px] text-gray-700 outline-blue-500 border border-gray-300 rounded-md">
                  <option value="">Select Hourly Plan</option>
                  <option value="Standard Care">Standard Care</option>
                  <option value="Skilled Nursing">Skilled Nursing</option>
                  <option value="Companionship">Companionship</option>
                </select>
                </div>

              <div className='flex flex-col gap-1'>
                <label className="text-sm text-gray-700">End Date</label>
                <div>
                  <input
                    type="date"
                    name="endDate"
                    value={formState.endDate}
                    onChange={handleChange}
                    className="p-2 text-[14px] text-gray-700 outline-blue-500 border border-gray-300 rounded-md w-full"
                  />
                  <label className="text-sm flex items-center mt-2">
                    <input type="checkbox" name="noEndDate" checked={formState.noEndDate} onChange={handleChange} className="mr-2" />
                    No end date
                  </label>
                </div>
              </div>

              <div className='flex flex-col gap-1'>
                <label className="text-sm text-gray-700">Caregiver</label>
                <div className="flex items-center gap-2">
                  <select name="caregiver" value={formState.caregiver} onChange={handleChange} className="p-2 text-[14px] text-gray-700 outline-blue-500 border border-gray-300 rounded-md w-full">
                    <option>Ferrell, Will</option>
                    <option>Doe, Jane</option>
                    <option>Smith, John</option>
                  </select>
                  <button className="bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700">RECOMMEND</button>
                </div>
            </div>

            <div className='flex flex-col gap-1'>
              <label className="text-sm text-gray-700">Start Time</label>
              <input
                  type="time"
                  name="startTime"
                  value={formState.startTime}
                  onChange={handleChange}
                  className="p-2 text-[14px] text-gray-700 outline-blue-500 border border-gray-300 rounded-md"/>
            </div>

            <div className='flex flex-col gap-1'>
              <label className="text-sm text-gray-700">End Time</label>
              <input
                  type="time"
                  name="endTime"
                  value={formState.endTime}
                  onChange={handleChange}
                  className="p-2 text-[14px] text-gray-700 outline-blue-500 border border-gray-300 rounded-md"/>
            </div>

              <div className="flex gap-4 text-sm">
                <label className="flex items-center gap-2">
                  <input type="checkbox" name="doNotBill" checked={formState.doNotBill} onChange={handleChange} />
                  Do Not Bill
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" name="doNotPay" checked={formState.doNotPay} onChange={handleChange} />
                  Do Not Pay
                </label>
              </div>

              <div className='flex flex-col gap-1'>
                <label className="text-sm text-gray-700">Mileage</label>
                <input
                  type="text"
                  name="mileage"
                  placeholder="Mileage"
                  value={formState.mileage}
                  onChange={handleChange}
                  className="p-2 text-[14px] text-gray-700 outline-blue-500 border border-gray-300 rounded-md"/>
              </div>

              <label className="text-sm flex items-center">
                <input type="checkbox" name="inheritADLs" checked={formState.inheritADLs} onChange={handleChange} className="mr-2" />
                Inherit ADLs from client
              </label>

              <div className='flex flex-col gap-1'>
                <label className="text-sm text-gray-700">Frequency</label>
                <select name="frequency" value={formState.frequency} onChange={handleChange} className="p-2 text-[14px] text-gray-700 outline-blue-500 border border-gray-300 rounded-md">
                  <option value="">Weekly frequency, En...</option>
                  <option value="Daily">Daily</option>
                  <option value="Every Other Day">Every Other Day</option>
                  <option value="Weekly">Weekly</option>
                  <option value="Custom">Custom</option>
                </select>
              </div>

              <ScheduleAuthorization allocated={40} used={18} />

              <button onClick={handleSubmit} type="submit" className="p-2 bg-blue-600 cursor-pointer text-white text-sm rounded hover:bg-blue-700">
                Submit
              </button>
            </div>:<div className='p-4 flex flex-col gap-3'>

              <div className='flex flex-col gap-1'>
                <label className="text-sm text-gray-700">Client</label>
                <input
                  type="text"
                  value="Cash, Johnny"
                  readOnly
                  className="p-2 rounded-md text-[14px] text-gray-700 outline-none cursor-not-allowed border border-gray-300"/>
              </div>

              <div className='flex flex-col gap-1'>
                <label className="text-sm text-gray-700">Caregiver</label>
                <select 
                  className="p-2 text-[14px] text-gray-700 outline-blue-500 border border-gray-300 rounded-md"
                  value={caregiverForm.name}
                  onChange={handleCaregiverChange}>
                  <option value="">Select a caregiver</option>
                  {caregivers.map((item, index) => (
                    <option key={index} value={item.caregiver}>{item.caregiver}</option>
                  ))}
                </select>
              </div>

              <div className='flex flex-col gap-1'>
                <label className="text-sm text-gray-700">Caregiver</label>
                <select 
                  multiple 
                  className="p-2 text-[14px] text-gray-700 outline-blue-500 border border-gray-300 rounded-md"
                  value={caregiverForm.services}
                  onChange={handleServiceChange}>
                  {filteredServices.map(service => (
                    <option key={service.id} value={service.name}>{service.name}</option>
                  ))}
                </select>
              </div>

              <button onClick={handleSubmit} type="submit" className="p-2 bg-blue-600 cursor-pointer text-white text-sm rounded hover:bg-blue-700">
                  Submit
              </button>

            </div>}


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



    const[activeTab, setActiveTab] = useState('Schedule');

    const renderComponents = () => {
      return(
        activeTab === 'Schedule'? <Schedule  setIsScheduleModalOpen={setIsScheduleModalOpen} />:
        <SelfCentered setIsCaregiverModalOpen={setIsCaregiverModalOpen} />
      )
    }

    return (
        <div className="w-full flex flex-col bg-white">
            {/* Modal for new schedule */}
            <Modal 
                isOpen={isScheduleModalOpen} 
                onClose={closeScheduleModal} 
                title="New Schedule">
            </Modal>

            {/* Modal for add caregiver */}
            <Modal 
                isOpen={isCaregiverModalOpen} 
                onClose={closeCaregiverModal} 
                title="Add Caregiver">
            </Modal>

            {/**Page navigation */}
            <div className='flex flex-row items-center shadow-md rounded-sm border border-gray-200 py-3 px-5'>
              <div className='px-3 cursor-pointer'>
                <span onClick={() => setActiveTab('Schedule')} className={`text-[14px] text-gray-700 font-bold  ${activeTab === 'Schedule' && 'border-b-3  border-b-blue-500'}`}>Schedule</span>
              </div>
              <div  onClick={() => setActiveTab('Self Centered Care')} className={`text-[14px] text-gray-700 cursor-pointer font-bold  ${activeTab === 'Self Centered Care' && 'border-b-3  border-b-blue-500'}`}>
                <span className='text-[14px] text-gray-700 font-bold'>Self Centered Care</span>
              </div>
            </div>

            <div className="w-full h-[65vh] overflow-auto flex flex-col gap-2 bg-amber py-4 px-8 ">
                {renderComponents()}
            </div>

        </div>
    )
}

export default ClientSchedule;

const SelfCentered = ({ setIsCaregiverModalOpen }) => {
  //specifica client caregiver and their specific assigned services
  const [caregiverData, setCaregiverData] = useState([
    {
      caregiver: "Peter",
      services: [
        { id: 1, name: "Medication Assistance" },
        { id: 2, name: "Companionship" },
      ],
    },
    {
      caregiver: "Sarah",
      services: [
        { id: 3, name: "Physical Therapy" },
        { id: 4, name: "Transportation" },
      ],
    },
  ]);

  const [editIndex, setEditIndex] = useState(null);

  const handleEditToggle = (index) => {
    setEditIndex(editIndex === index ? null : index);
  };

  const handleServiceDelete = (caregiverIndex, serviceId) => {
    const updated = [...caregiverData];
    updated[caregiverIndex].services = updated[caregiverIndex].services.filter(
      (s) => s.id !== serviceId
    );
  
    // If no services left, remove the entire caregiver
    if (updated[caregiverIndex].services.length === 0) {
      updated.splice(caregiverIndex, 1);
      // If the removed index was the one being edited, clear edit mode
      if (editIndex === caregiverIndex) {
        setEditIndex(null);
      } else if (editIndex > caregiverIndex) {
        setEditIndex(editIndex - 1);
      }
    }
  
    setCaregiverData(updated);
  };

  return (
    <div className="w-full shadow-lg border border-gray-300 flex flex-col bg-white">
      <div className="w-full bg-gray-100 p-3 flex items-center justify-between border-b border-gray-300">
        <span className="text-[14px] text-gray-800 font-semibold">
          <ErrorIcon className="rotate-180 mr-[5px] text-gray-500" fontSize="medium" />
          Self centered care
        </span>
        <button
          onClick={() => setIsCaregiverModalOpen(true)}
          className="py-2 px-3 text-[14px] shadow-md text-white font-medium rounded bg-[#3e269b] transition">
          Add CareGiver
        </button>
      </div>

      <div className="overflow-y-auto w-full">
        <table className="w-full border-collapse">
          <thead className="bg-gray-200 text-gray-700 text-[12px] font-medium sticky top-0">
            <tr>
              <th className="py-4 px-3 text-left">CAREGIVER</th>
              <th className="py-4 px-3 text-left">SERVICES</th>
              <th className="py-4 px-3 text-left"></th>
            </tr>
          </thead>
          <tbody className="text-gray-700 text-[12px]">
            {caregiverData.map((item, index) => (
              <tr key={index} className="border-b border-gray-300 hover:bg-gray-100 transition">
                <td className="py-4 px-3">{item.caregiver}</td>
                <td className="py-4 px-3">
                  <div className="flex flex-row gap-2 flex-wrap">
                    {item.services.map((service) => (
                      <div key={service.id} className="relative group">
                        <button className="px-3 py-1 text-[13px] font-medium rounded-[4px] bg-gray-200">
                          {service.name}
                        </button>
                        {editIndex === index && (
                          <CloseIcon
                            fontSize="small"
                            onClick={() => handleServiceDelete(index, service.id)}
                            className="absolute -top-1 -right-1 text-red-500 cursor-pointer bg-white rounded-full p-[2px] border border-gray-300 shadow-sm"
                            style={{ fontSize: 16 }}/>
                        )}
                      </div>
                    ))}
                  </div>
                </td>
                <td className="py-4 px-3">
                  <EditIcon
                    className="cursor-pointer text-gray-600 hover:text-blue-600"
                    fontSize="small"
                    onClick={() => handleEditToggle(index)}/>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const Schedule = ({setIsScheduleModalOpen}) => {
  const scheduleData = [
    {
      visitType: 'Hourly',
      service: 'Standard Care',
      caregiver: 'Ferrell, Will',
      startDate: '2025-06-01',
      endDate: '2025-06-30',
      noEndDate: false,
      startTime: '08:00',
      endTime: '12:00',
      doNotBill: false,
      doNotPay: false,
      mileage: '10',
      inheritADLs: true,
      frequency: 'Weekly',
      selectedDays: ['Mon', 'Wed', 'Fri'],
    },
    {
      visitType: 'Live-in',
      service: 'Skilled Nursing',
      caregiver: 'Smith, John',
      startDate: '2025-06-05',
      endDate: '',
      noEndDate: true,
      startTime: '18:00',
      endTime: '08:00',
      doNotBill: true,
      doNotPay: false,
      mileage: '',
      inheritADLs: false,
      frequency: 'Daily',
      selectedDays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    },
    {
      visitType: '24-Hour',
      service: 'Companionship',
      caregiver: 'Doe, Jane',
      startDate: '2025-06-10',
      endDate: '2025-06-20',
      noEndDate: false,
      startTime: '00:00',
      endTime: '23:59',
      doNotBill: false,
      doNotPay: true,
      mileage: '5',
      inheritADLs: true,
      frequency: 'Custom',
      selectedDays: ['Tue', 'Thu'],
    },
  ];
  return(
    <div className="w-full shadow-lg rounded-[3px] h-auto border-[1px] border-gray-300 rounded-0 flex flex-col bg-white">
      <div className="w-full bg-gray-100 p-3 flex items-center justify-between border-b border-gray-300 rounded-t-lg">
          <span className="text-[14px] text-gray-800 font-semibold">
              <ErrorIcon className="rotate-180 mr-[5px] text-gray-500"  fontSize='medium' />
              Active Schedules
          </span>
          <button 
              onClick={() => setIsScheduleModalOpen(true)}
              className="py-2 cursor-pointer px-3 text-[14px] shadow-md text-white font-medium rounded bg-[#3e269b] transition">
              New Schedule
          </button>
      </div>

      <div className="grid p-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-[14px] text-gray-700">
        {scheduleData.map((item, index) => (
          <div
            key={index}
            className="rounded-md border border-gray-200 shadow-sm bg-white p-5 hover:shadow-md transition-shadow duration-200 flex flex-col gap-2">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-lg font-semibold text-blue-700 flex items-center gap-1">
                <PersonIcon fontSize="small" className="text-blue-500" />
                {item.caregiver}
              </h3>
              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                {item.visitType}
              </span>
            </div>

            <p className="flex items-center gap-2">
              <LocalHospitalIcon fontSize="small" className="text-indigo-500" />
              <span className="font-medium">Service:</span> {item.service}
            </p>

            <p className="flex items-center gap-2">
              <CalendarTodayIcon fontSize="small" className="text-blue-400" />
              <span className="font-medium">Start:</span> {item.startDate}
            </p>

            <p className="flex items-center gap-2">
              <CalendarTodayIcon fontSize="small" className="text-blue-400" />
              <span className="font-medium">End:</span> {item.noEndDate ? 'No End Date' : item.endDate}
            </p>

            <p className="flex items-center gap-2">
              <AccessTimeIcon fontSize="small" className="text-emerald-500" />
              <span className="font-medium">Time:</span> {item.startTime} – {item.endTime}
            </p>

            <p className="flex items-center gap-2">
              <TodayIcon fontSize="small" className="text-purple-500" />
              <span className="font-medium">Days:</span> {item.selectedDays.join(', ')}
            </p>

            <p className="flex items-center gap-2">
              <RepeatIcon fontSize="small" className="text-cyan-600" />
              <span className="font-medium">Frequency:</span> {item.frequency}
            </p>

            <p className="flex items-center gap-2">
              <DirectionsCarIcon fontSize="small" className="text-orange-500" />
              <span className="font-medium">Mileage:</span> {item.mileage || 'N/A'}
            </p>

            <p className="flex items-center gap-2">
              <FlagIcon fontSize="small" className="text-red-500" />
              <span className="font-medium">Flags:</span>{' '}
              {[
                item.doNotBill && 'Do Not Bill',
                item.doNotPay && 'Do Not Pay',
                item.inheritADLs && 'Inherit ADLs',
              ].filter(Boolean).join(', ') || 'None'}
            </p>
          </div>
        ))}
      </div>

  </div>
  )
}
