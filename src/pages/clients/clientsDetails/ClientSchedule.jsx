import React, { useContext, useEffect, useRef, useState } from 'react';
import EditIcon from '@mui/icons-material/Edit';
import ErrorIcon from '@mui/icons-material/Error';
import CustomeTable from '../../../components/CustomeTable/CustomeTable';
import { useLocation, useParams } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';

import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { getDay, isBefore, isAfter, format,addDays } from 'date-fns';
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
import { getGlobalCaregivers, getGlobalClients, getGlobalShifts, getGlobalVisitTypes } from '../../../api/FetchContextApi';
import axios from 'axios';

import { PhoneOutgoing } from 'lucide-react';
import { MessageCircleMore } from 'lucide-react';

import { RetroModal } from '../../../components/RetroModal';
import { ArrowDownTrayIcon, ArrowPathIcon, PlusIcon, CogIcon,UserIcon, XMarkIcon } from '@heroicons/react/24/outline';
import {
  User,
  X,
  UserCircle,
  Car,
  Clock,
  AlertCircle,
} from 'lucide-react';
import { ToastModal } from '../../../components/ToastModal';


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
    <div className="w-full p-2 rounded-md shadow-md border border-gray-200 bg-white">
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

//add a new schedule
export const BulkScheduleModal = ({ type, isOpen, onClose, title }) => {
  const visitTypes = getGlobalVisitTypes();
  const allCaregivers = getGlobalCaregivers();
  const allClients = getGlobalClients();
  const shiftTemplates = getGlobalShifts();

  const {clientId} = useParams();

  const [services, setServices] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [showPopupTitle, setShowPopupTiltle] = useState("");
  const [showPopupMessage, setShowPopupMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const allocatedHours = 1000;
  const usedHours = 18;

  const [remainingHours, setRemainingHours] = useState(
    allocatedHours - usedHours,
  );
  const [errors, setErrors] = useState({});

    const handleFetch = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          "https://api.clockincare.com/VService/Size1/list",
          {
              headers: {
                  Authorization: `Bearer ${localStorage.getItem("token")}`,
              },
          }
        );

        if (response?.data) {
          const formattedServices = response.data.map((item) => ({
              id: item.vserviceId, 
              type: item.type,
              price: item.price,
              overtime: item.overtime,
              hours: item.hours,
              createdDate: item.createdDate,
              lastModifiedDate: item.lastModifiedDate,
              createdBy: item.createdBy,
              lastModifiedBy: item.lastModifiedBy,
          }));
          setServices(formattedServices);
        }
      } catch (error) {
          console.error("Error fetching services:", error);
      } finally {
          setLoading(false);
      }
    };
    useEffect(() => {
        handleFetch();
    },[showPopup])

  const [formState, setFormState] = useState({
    client: type === 'clients' ? clientId :'',
    visitType: '',
    service: '',
    caregiver: type === 'caregivers' ? clientId : '',
    startDate: null,
    endDate: null,
    startTime: '',
    endTime: '',
    doNotBill: false,
    doNotPay: false,
    mileage: '',
    inheritADLs: false,
    frequency: '',
    selectedDayDates: [],
    shift: '',
    duration: 0,
    visitShiftTypeId: '',
  });

  const [showRecommendationModal, setShowRecommendationModal] = useState(false);
  const [recommendedCaregivers, setRecommendedCaregivers] = useState([]);

  const [dayTimes, setDayTimes] = useState({});
  const [tempDay, setTempDay] = useState(null);
  const [calendarOpenFor, setCalendarOpenFor] = useState(null);
  const popupRef = useRef(null);

  const dropdownRef = useRef(null);

  const dayMap = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setTempDay(null);
        setCalendarOpenFor(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setRemainingHours(allocatedHours - usedHours - formState.duration);
  }, [formState.duration]);

  useEffect(() => {
    const selectedShift = shiftTemplates?.find(
      (s) => s.code === formState.shift,
    );
    if (selectedShift) {
      setFormState((prev) => ({
        ...prev,
        startTime: selectedShift.start,
        endTime: selectedShift.end,
        visitShiftTypeId: selectedShift.visitShiftTypeId,
      }));

      const shiftDuration = calculateShiftDuration(
        selectedShift.start,
        selectedShift.end,
      );
      const totalDuration = Math.round(
        shiftDuration * formState.selectedDayDates.length,
      );
      setFormState((prev) => ({ ...prev, duration: totalDuration }));

      setDayTimes((prevTimes) => {
        const updatedTimes = { ...prevTimes };
        formState.selectedDayDates.forEach(({ day }) => {
          updatedTimes[day] = {
            startTime: selectedShift.start,
            endTime: selectedShift.end,
          };
        });
        return updatedTimes;
      });
    }
  }, [formState.shift, formState.selectedDayDates, shiftTemplates]);

  const calculateShiftDuration = (start, end) => {
    const [sh, sm] = (start ?? "0:0").split(':').map(Number);
    const [eh, em] = (end ?? "0:0").split(':').map(Number);
    let hours = eh + em / 60 - (sh + sm / 60);
    if (hours < 0) hours += 24;
    return hours;
  };

  const isDateSelectable = (date) => {
    if (!date || !tempDay) return false;
    const day = getDay(date);
    const matchesDay = dayMap[tempDay] === day;
    const afterStart = formState.startDate
      ? !isBefore(date, formState.startDate)
      : true;
    const beforeEnd = formState.endDate
      ? !isAfter(date, formState.endDate)
      : true;
    const isPreviouslySelected = formState.selectedDayDates.some(
      (d) => d.day === tempDay && d.date.toDateString() === date.toDateString(),
    );
    return matchesDay && afterStart && beforeEnd && !isPreviouslySelected;
  };

  const dayClassNames = (date) => {
    const isSelected = formState.selectedDayDates.some(
      (d) => d.date.toDateString() === date.toDateString(),
    );
    const isSelectable = isDateSelectable(date);
    if (isSelected) {
      return '!bg-[#E29608FF] rounded-md !text-white font-semibold';
    }

    if (isSelectable) {
      return '!text-[#0FA51B] !font-semibold';
    }

    return '';
  };

  const handleDayClick = (day) => {
    setTempDay(day);
    setCalendarOpenFor(day);
  };

  const handleDateChange = (day, date) => {
    setFormState((prev) => ({
      ...prev,
      selectedDayDates: [
        ...prev.selectedDayDates,
        { day, date },
      ].sort((a, b) => dayMap[a.day] - dayMap[b.day]),
    }));
    setTempDay(null);
    setCalendarOpenFor(null);
    setErrors((prev) => ({ ...prev, selectedDayDates: '' }));
  };

  const handleRemoveSelectedDate = (dateToRemove) => {
    setFormState((prev) => ({
      ...prev,
      selectedDayDates: prev.selectedDayDates.filter(
        (d) => d.date.getTime() !== dateToRemove.getTime(),
      ),
    }));
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormState((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleDateInput = (name, date) => {
    setFormState((prev) => ({ ...prev, [name]: date }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const tToMin = (t) => {
    const [h, m] = (t || '00:00').split(':').map(Number);
    return h * 60 + m;
  };
  const minToT = (mins) => {
    const m = ((mins % 1440) + 1440) % 1440;
    const h = String(Math.floor(m / 60)).padStart(2, '0');
    const mm = String(m % 60).padStart(2, '0');
    return `${h}:${mm}`;
  };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  const handleDayTimeChange = (day, field, value) => {
    const shift = shiftTemplates?.find((s) => s.code === formState.shift);
    if (!shift) return;

    const S = tToMin(shift.start);
    const rawE = tToMin(shift.end);
    const E = shift.spansNextDay ? rawE + 1440 : rawE;

    const mapToTimeline = (m) =>
      shift.spansNextDay && m < S ? m + 1440 : m;

    setDayTimes((prev) => {
      const currentStart = prev[day]?.startTime || shift.start;
      const currentEnd = prev[day]?.endTime || shift.end;

      let sv = mapToTimeline(tToMin(currentStart));
      let ev = mapToTimeline(tToMin(currentEnd));

      if (field === 'startTime') {
        sv = clamp(mapToTimeline(tToMin(value)), S, E);
        if (ev < sv) ev = sv;
      } else {
        ev = clamp(mapToTimeline(tToMin(value)), S, E);
        if (ev < sv) sv = ev;
      }

      return {
        ...prev,
        [day]: {
          startTime: minToT(sv),
          endTime: minToT(ev),
        },
      };
    });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formState.startDate) newErrors.startDate = 'Start date is required.';
    if (!formState.endDate) newErrors.endDate = 'End date is required.';
    if (!formState.shift) newErrors.shift = 'Shift type is required.';
    if (formState.selectedDayDates.length === 0) newErrors.selectedDayDates = 'Select at least one day and date.';
    if (!formState.visitType) newErrors.visitType = 'Visit type is required.';
    if (!formState.service) newErrors.service = 'Service is required.';
    if (!formState.mileage) newErrors.mileage = 'Mileage is required.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
      if (!validateForm()) {
          setShowPopup(true);
          setShowPopupTiltle('Validation Error!');
          setShowPopupMessage('Please fill in all required fields.');
          return;
      }

      setLoading(true);

      try {
          const requestBodies = formState.selectedDayDates.map(({ day, date }) => {
              const startDate = new Date(date);
              const startTime = dayTimes[day]?.startTime || '';
              const endTime = dayTimes[day]?.endTime || '';

              let endDate = new Date(date);

              if (formState.shift === 'NOC') {
                  endDate.setDate(endDate.getDate() + 1);
              }

              return {
                  reasonForModification: formState.reason || null,
                  service: formState.service || null,
                  visitDate: format(startDate, 'yyyy-MM-dd'), // New field for the unique visit date
                  startingTime: `${format(startDate, 'yyyy-MM-dd')}T${startTime}:00`,
                  endingTime: `${format(endDate, 'yyyy-MM-dd')}T${endTime}:00`,
                  clockInTime: null,
                  clockOutTime: null,
                  visitStatus: formState.caregiver === '' ? 'Unassigned' : 'Scheduled',
                  visitType: {
                      visitTypeId: formState.visitType || null,
                  },
                  visitNotes: null,
                  wasLate: false,
                  isNoShow: false,
                  mileage: formState.mileage || null,
                  extraExpensesUSD: null,
                  isBilled: false,
                  isPaid: false,
                  ratePerHour: null,
                  travelTimeInMinutes: null,
                  carePlan: null,
                  caregiver: formState.caregiver ? { caregiverId: formState.caregiver } : null,
                  client: { clientId: formState.client },
                  aDLs: [],
                  vitals: [],
                  visitScheduleHistorys: [],
                  visitAlerts: [],
                  clockInQuestions: [],
                  clockOutQuestions: [],
                  visitShiftType: {
                      visitShiftTypeId: formState.visitShiftTypeId || null,
                  },
                  doNotBill: formState.doNotBill,
                  doNotPay: formState.doNotPay,
              };
          });

          console.log('requestBodies', JSON.stringify(requestBodies, null, 4));
          const response = await axios.post(
              `https://api.clockincare.com/Custom/Visit/addAll`,
              requestBodies,
              {
                  headers: {
                      Authorization: `Bearer ${localStorage.getItem('token')}`,
                  },
              },
          );

          if (response) {
            setShowPopup(true);
            setShowPopupTiltle('Visit');
            setShowPopupMessage('Visit Successfully created!');
          }
      } catch (error) {
          setShowPopup(true);
          setShowPopupTiltle('Visit');
          setShowPopupMessage('Unable to create Visit at the monent!');
      } finally {
          setLoading(false);
      }
  };

  const handleRecommend = () => {
    // 1. Filter and sort caregivers
    const recommended = allCaregivers
      .filter((caregiver) => {
        return true; 
      })
      .map((caregiver) => ({
        ...caregiver,
        mileageCovered: Math.floor(Math.random() * 50),
        hoursAttended: Math.floor(Math.random() * 100),
      }))
      .sort((a, b) => b.hoursAttended - a.hoursAttended); // Sort from max to min hours

    setRecommendedCaregivers(recommended);
    setShowRecommendationModal(true);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowRecommendationModal(false);
      }
    };
    if (showRecommendationModal) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showRecommendationModal]); 

  return (
    <>
      {showPopup &&<ToastModal 
          title={showPopupTitle}
          message={showPopupMessage}
          onClose={() => setShowPopup(false)}
      />}
      <RetroModal open={isOpen} onClose={onClose} title={title} onSave={handleSubmit} loading={loading}>
          <div className="flex flex-col h-full">
              <div className="p-4 flex flex-col gap-4 overflow-y-auto">
                {/* Client */}
                <div className="flex flex-col gap-1">
                  <label className="text-sm text-gray-700 font-semibold">Client</label>
                  <select
                    name="client"
                    value={formState.client}
                    disabled={type === 'clients'}
                    onChange={handleChange}
                    className={`retro-input w-full  ${errors.caregiver && 'border-red-500'}`}>
                    <option>Select client</option>
                    {Array.isArray(allCaregivers) && allCaregivers.length > 0 &&
                      allClients.map((item, index) => (
                        <option value={item.clientId} key={index}>
                          {item.name}
                        </option>
                      ))}
                  </select>
                </div>

                {/* Shift Type */}
                <div className="flex flex-col gap-1">
                  <label className="text-sm text-gray-700 font-semibold">Shift type</label>
                  <select
                    name="shift"
                    value={formState.shift}
                    onChange={handleChange}
                    className={`retro-input ${errors.shift && 'border-red-500' }`}>
                    <option value="">Select</option>
                    {shiftTemplates?.map((item, index) => (
                      <option key={index} value={item.code}>
                        {item.code} ({item.start}-{item.end})
                      </option>
                    ))}
                  </select>
                  {errors.shift && <p className="text-red-500 text-xs">{errors.shift}</p>}
                </div>

                {/* Start Date */}
                <div className="flex flex-col gap-1">
                  <label className="text-sm text-gray-700 font-semibold">Start Date</label>
                  <DatePicker
                    selected={formState.startDate}
                    onChange={(date) => handleDateInput('startDate', date)}
                    placeholderText="Select start date"
                    className={`w-full retro-input ${errors.startDate && 'border-red-500'}`}
                  />
                  {errors.startDate && <p className="text-red-500 text-xs">{errors.startDate}</p>}
                </div>

                {/* End Date */}
                <div className="flex flex-col gap-1">
                  <label className="text-sm text-gray-700 font-semibold">End Date</label>
                  <DatePicker
                    selected={formState.endDate}
                    onChange={(date) => handleDateInput('endDate', date)}
                    placeholderText="Select end date"
                    className={`retro-input w-full ${errors.endDate && 'border-red-500'}`}
                  />
                  {errors.endDate && <p className="text-red-500 text-xs">{errors.endDate}</p>}
                </div>

                {/* Date Range Summary */}
                {formState.startDate && formState.endDate && (
                  <div className="text-sm text-gray-600">
                    Select period from <span className='font-semibold'>{format(formState.startDate, 'd MMM yyyy')} </span>to <span className='font-bold'>{format(formState.endDate, 'd MMM yyyy')}</span>
                  </div>
                )}

                {/* Select Days with Date Selection */}
                <div className="flex flex-col gap-1">
                  <label className="text-sm text-gray-700 font-bold">
                    Please select Days and Dates
                  </label>
                  <div className="flex flex-wrap gap-2 relative">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(
                      (day) => (
                        <div key={day}>
                          <label className="retro-input ">
                            <input
                              type="checkbox"
                              checked={formState.selectedDayDates.some(
                                (d) => d.day === day,
                              )}
                              readOnly
                              onClick={() => handleDayClick(day)}
                            />
                            {day}
                          </label>

                          {/* Calendar popup */}
                          {calendarOpenFor === day && (
                            <div
                              ref={popupRef}
                              className="absolute top-full left-0 mt-2 z-10 bg-white border border-gray-100 shadow-lg p-2 rounded-md">
                              <p className="text-xs text-center text-gray-500 mb-2 font-bold">Please select any available {day}</p>
                              <div className="mb-2 flex items-center justify-center gap-2 text-[11px] text-gray-600">
                                <div className="flex items-center gap-2">
                                  <span
                                    className="inline-flex h-5 w-5 items-center justify-center rounded-md text-white font-semibold"
                                    style={{ backgroundColor: "#E29608" }}
                                    aria-hidden="true"/>
                                  <span>Selected days</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span
                                    className="inline-flex h-5 w-8 items-center justify-center rounded-md border border-gray-300 font-semibold"
                                    style={{ color: "#0FA51B" }}
                                    aria-hidden="true">
                                    Date
                                  </span>
                                  <span>Available</span>
                                </div>
                              </div>
                              <DatePicker
                                selected={formState.startDate}
                                onChange={(date) => handleDateChange(day, date)}
                                filterDate={isDateSelectable}
                                placeholderText={`Select a ${day} date`}
                                dayClassName={dayClassNames}
                                inline
                              />
                            </div>
                          )}
                        </div>
                      ),
                    )}
                  </div>
                  {errors.selectedDayDates && <p className="text-red-500 text-xs">{errors.selectedDayDates}</p>}
                </div>

                {/* Display Selected Day-Date Containers */}
                {formState.selectedDayDates.length > 0 && (
                  <div className="flex flex-col gap-4 mt-4">
                    {formState.selectedDayDates.map(({ day, date }) => {
                      const shift = shiftTemplates?.find(
                        (s) => s.code === formState.shift,
                      );
                      return (
                        <div
                          key={date.getTime()}
                          className="p-4 border border-gray-300 shadow-sm">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm text-gray-700 font-semibold">
                              {day}, {date.toLocaleDateString()}
                            </span>
                            <button
                              onClick={() => handleRemoveSelectedDate(date)}
                              className="text-red-500 hover:text-red-700 focus:outline-none">
                              <ClearIcon style={{ fontSize: '1.25rem' }} />
                            </button>
                          </div>
                          <div className="flex flex-row items-center justify-between gap-2">
                            <div className="flex flex-col flex-1">
                              <label className="text-xs text-gray-500 font-semibold">
                                Start Time
                              </label>
                              <input
                                type="time"
                                value={dayTimes[day]?.startTime || ''}
                                onChange={(e) =>
                                  handleDayTimeChange(day, 'startTime', e.target.value)
                                }
                                min={!shift?.spansNextDay ? shift?.start : undefined}
                                max={!shift?.spansNextDay ? shift?.end : undefined}
                                className="retro-input "
                              />
                            </div>
                            <div className="flex flex-col flex-1">
                              <label className="text-xs text-gray-500 font-semibold">
                                End Time
                              </label>
                              <input
                                type="time"
                                value={dayTimes[day]?.endTime || ''}
                                onChange={(e) =>
                                  handleDayTimeChange(day, 'endTime', e.target.value)
                                }
                                min={
                                  !shift?.spansNextDay
                                    ? dayTimes[day]?.startTime || shift?.start
                                    : undefined
                                }
                                max={!shift?.spansNextDay ? shift?.end : undefined}
                                className="retro-input "
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Visit Type */}
                <div className="flex flex-col gap-1">
                  <label className="text-sm text-gray-700 font-semibold">Visit Type</label>
                  <select
                    name="visitType"
                    value={formState.visitType}
                    onChange={handleChange}
                    className={`retro-input  ${errors.visitType && 'border-red-500'}`}>
                    <option value='' selected>Select visit type</option>
                    {(visitTypes || []).map((item, index) => (
                      <option value={item.visitTypeId} key={index}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                  {errors.visitType && <p className="text-red-500 text-xs">{errors.visitType}</p>}
                </div>

                {/* Service */}
                <div className="flex flex-col gap-1">
                  <label className="text-sm text-gray-700 font-semibold">Service</label>
                  <select
                    name="service"
                    value={formState.service}
                    onChange={handleChange}
                    className={`retro-input  ${errors.service && 'border-red-500'}`}>
                    <option value="">Select a service</option>
                    {services.map((item, index) => (
                      <option key={index} value={item.id}>{item.type}</option>
                    ))}
                  </select>
                  {errors.service && <p className="text-red-500 text-xs">{errors.service}</p>}
                </div>

                {/* Caregiver */}
                <div className="flex flex-col gap-1">
                  <label className="text-sm text-gray-700 font-semibold">Caregiver</label>
                  <div className="relative flex items-center gap-2">
                    <select
                      name="caregiver"
                      value={formState.caregiver}
                      disabled={type === 'caregivers'}
                      onChange={handleChange}
                      className={`retro-input ${type === 'caregivers' ? 'w-full' :'w-3/4'}  ${errors.caregiver && 'border-red-500'}`}>
                      <option>Select caregiver</option>
                      {Array.isArray(allCaregivers) && allCaregivers.length > 0 &&
                        allCaregivers.map((item, index) => (
                          <option value={item.caregiverId} key={index}>
                            {item.name}
                          </option>
                        ))}
                    </select>
                    {type !== 'caregivers' && <button
                      onClick={handleRecommend}
                      className="bg-blue-600 text-[12px] text-white retro-btn">
                      RECOMMEND
                    </button>}
                    {showRecommendationModal && (
                      <div
                        ref={dropdownRef}
                        className="absolute z-30 top-full right-0 mt-2 w-80 table-background-color border border-slate-500  shadow-2xl overflow-y-auto max-h-72 backdrop-blur-sm">
                        {recommendedCaregivers.length > 0 ? (
                          <>
                            <div className="px-4 py-2 border-b table-background-color flex items-center justify-between">
                              <div className="flex items-center gap-2 text-slate-700 font-semibold">
                                <User className="w-4 h-4 text-blue-600" />
                                <span>Recommended Caregivers</span>
                              </div>
                              <button
                                onClick={() => setShowRecommendationModal(false)}
                                className="text-slate-500 hover:text-slate-700"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>

                            <div className="p-2 flex flex-col divide-y divide-slate-200">
                              {recommendedCaregivers.map((caregiver) => (
                                <div
                                  key={caregiver.caregiverId}
                                  onClick={() => {
                                    setFormState((prev) => ({
                                      ...prev,
                                      caregiver: caregiver.caregiverId,
                                    }));
                                    setShowRecommendationModal(false);
                                  }}
                                  className="flex justify-between items-center px-3 py-3 hover:bg-blue-50/70 cursor-pointer transition-all duration-150 rounded-lg"
                                >
                                  <div className="flex flex-col">
                                    <div className="flex items-center gap-1">
                                      <UserCircle className="w-4 h-4 text-blue-500" />
                                      <span className="font-medium text-sm text-slate-800">{caregiver.name}</span>
                                    </div>

                                    <div className="flex gap-4 mt-1 text-xs text-slate-500">
                                      <div className="flex items-center gap-1">
                                        <Car className="w-3 h-3 text-emerald-500" />
                                        <span>{caregiver.mileageCovered} mi</span>
                                      </div>
                                      <div className="flex items-center gap-1">
                                        <Clock className="w-3 h-3 text-orange-400" />
                                        <span>{caregiver.hoursAttended} hrs</span>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-3">
                                    <a href={`tel:${caregiver.phone}`} title="Call caregiver">
                                      <PhoneOutgoing className="w-4 h-4 text-green-500 hover:text-green-600 transition-transform hover:scale-110" />
                                    </a>
                                    <a href="#" title="Message caregiver">
                                      <MessageCircleMore className="w-4 h-4 text-blue-500 hover:text-blue-600 transition-transform hover:scale-110" />
                                    </a>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </>
                        ) : (
                          <div className="flex flex-col items-center justify-center py-6 text-slate-500">
                            <AlertCircle className="w-6 h-6 mb-2 text-amber-400" />
                            <p className="text-sm font-medium">No caregivers available</p>
                          </div>
                        )}
                      </div>
                    )}


                  </div>
                  {errors.caregiver && <p className="text-red-500 text-xs">{errors.caregiver}</p>}
                </div>

                {/* Mileage */}
                <div className="flex flex-col gap-1">
                  <label className="text-sm text-gray-700 font-semibold">Mileage</label>
                  <input
                    type="text"
                    name="mileage"
                    placeholder="Mileage"
                    value={formState.mileage}
                    onChange={handleChange}
                    className={`retro-input ${errors.mileage && 'border-red-500'}`}
                  />
                  {errors.mileage && <p className="text-red-500 text-xs">{errors.mileage}</p>}
                </div>

                {/* Do Not Bill / Do Not Pay */}
                <div className="flex flex-col gap-1">
                  <label className="text-sm text-gray-700 font-semibold">
                    Billing / Payment
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        name="doNotBill"
                        checked={formState.doNotBill}
                        onChange={handleChange}
                      />
                      Do Not Bill
                    </label>
                    <label className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        name="doNotPay"
                        checked={formState.doNotPay}
                        onChange={handleChange}
                      />
                      Do Not Pay
                    </label>
                  </div>
                </div>

                {/* Inherit ADLs */}
                <div className="flex flex-col gap-1">
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      name="inheritADLs"
                      checked={formState.inheritADLs}
                      onChange={handleChange}
                    />
                    Inherit ADLs
                  </label>
                </div>

                {/* Summary of Hours */}
                <div className="grid grid-cols-2 gap-2 p-2 shadow">
                  <span className="font-semibold text-sm">Used Hours:</span>
                  <span className="text-sm">{usedHours} hrs</span>
                  <span className="font-semibold text-sm">New Duration:</span>
                  <span className="text-sm">{formState.duration} hrs</span>
                  <span className="font-semibold text-sm">Remaining Hours:</span>
                  <span className="text-sm">{remainingHours} hrs</span>
                  <span className="font-semibold text-sm">Total Hours:</span>
                  <span className="text-sm">{allocatedHours} hrs</span>
                </div>
              </div>
          </div>
      </RetroModal>
    </>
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

          <ToastContainer />
            {/* Modal for new schedule */}
            <BulkScheduleModal 
                isOpen={isScheduleModalOpen} 
                onClose={closeScheduleModal} 
                title="New Schedule">
            </BulkScheduleModal>

            {/* Modal for add caregiver */}
            <BulkScheduleModal 
                isOpen={isCaregiverModalOpen} 
                onClose={closeCaregiverModal} 
                title="Add Caregiver">
            </BulkScheduleModal>

            {/**Page navigation */}
            <div className='w-full sticky top-0 z-3 flex overflow-x-auto whitespace-nowrap retro-tab-container flex-row bg-white'>
              <button 
                onClick={() => setActiveTab('Schedule')}
                className={`px-3 py-1 font-medium dark-blue-text whitespace-nowrap text-xs ${activeTab === 'Schedule' ? 'retro-tab-active' : 'retro-tab-inactive'}`}>
                Schedule
              </button>
              <button 
                onClick={() => setActiveTab('Self Centered')}
                className={`px-2 py-1 font-medium dark-blue-text whitespace-nowrap text-xs ${activeTab === 'Self Centered' ? 'retro-tab-active' : 'retro-tab-inactive'}`}>
                Self Centered
              </button>
            </div>

            <div className="w-full overflow-auto flex flex-col gap-2 bg-amber">
                {renderComponents()}
                
            </div>

        </div>
    )
}

export default ClientSchedule;

const SelfCentered = ({ setIsCaregiverModalOpen }) => {
    // specific client caregiver and their specific assigned services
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
        <div className="w-full border-2 border-black flex flex-col background-color">
            <div className="w-full table-background-color p-3 flex items-center justify-between border-b-2 border-black">
                <span className="flex items-center text-[12px] font-medium text-black uppercase">
                    <CogIcon className="h-4 w-4 mr-1 text-gray-500" />
                    Self Centered Care
                </span>
                <button
                    onClick={() => setIsCaregiverModalOpen(true)}
                    className="flex items-center retro-btn text-[12px] back-color text-white">
                    <PlusIcon className="h-4 w-4 mr-1" />
                    Add Caregiver
                </button>
            </div>

            <div className="overflow-y-auto w-full">
                <table className="min-w-full border-collapse">
                    <thead className="table-background-color text-black text-[12px] font-medium sticky top-0 border-b border-black">
                        <tr>
                            <th className="py-2 px-3 text-left uppercase">
                                <span className="flex items-center"><UserIcon className="h-4 w-4 mr-1" fontSize='small' />Caregiver</span>
                            </th>
                            <th className="py-2 px-3 text-left uppercase">
                                <span className="flex items-center"><LocalHospitalIcon className="h-4 w-4 mr-1" fontSize='small' />Services</span>
                            </th>
                            <th className="py-2 px-3 text-left uppercase"></th>
                        </tr>
                    </thead>
                    <tbody className="text-black text-[12px] divide-y divide-black">
                        {caregiverData.map((item, index) => (
                            <tr key={index} className="transition-colors">
                                <td className="py-2 px-3">{item.caregiver}</td>
                                <td className="py-2 px-3">
                                    <div className="flex flex-row gap-2 flex-wrap">
                                        {item.services.map((service) => (
                                            <div key={service.id} className="relative group">
                                                <button className="px-2 py-1 text-[12px] font-medium rounded-[4px] border border-gray-400">
                                                    {service.name}
                                                </button>
                                                {editIndex === index && (
                                                    <XMarkIcon
                                                        onClick={() => handleServiceDelete(index, service.id)}
                                                        className="absolute -top-2 -right-2 h-4 w-4 text-red-500 cursor-pointer bg-white rounded-full border border-gray-300 shadow-sm"
                                                    />
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </td>
                                <td className="py-2 px-3">
                                    <button onClick={() => handleEditToggle(index)} className="retro-btn p-1 text-[10px]">
                                        <EditIcon className="h-4 w-4 cursor-pointer text-gray-600 hover:text-blue-600" fontSize="small" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const Schedule = ({ setIsScheduleModalOpen }) => {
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

    const [filteredData, setFilteredData] = useState(scheduleData);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedType, setSelectedType] = useState('All');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    const allVisitTypes = ['All', ...new Set(scheduleData.map(item => item.visitType))];

    const resetFilters = () => {
        setSearchQuery('');
        setSelectedType('All');
        setStartDate('');
        setEndDate('');
    };

    useEffect(() => {
        let tempData = [...scheduleData];
        if (selectedType !== 'All') {
            tempData = tempData.filter(item => item.visitType === selectedType);
        }
        if (searchQuery) {
            const lowercasedQuery = searchQuery.toLowerCase();
            tempData = tempData.filter(item =>
                Object.values(item).some(value =>
                    typeof value === 'string' && value.toLowerCase().includes(lowercasedQuery)
                ) || item.selectedDays.some(day => day.toLowerCase().includes(lowercasedQuery))
            );
        }
        if (startDate) {
            tempData = tempData.filter(item => new Date(item.startDate) >= new Date(startDate));
        }
        if (endDate) {
            tempData = tempData.filter(item => {
                const itemEndDate = new Date(item.endDate);
                const endDateTime = new Date(endDate);
                endDateTime.setHours(23, 59, 59, 999);
                return itemEndDate <= endDateTime;
            });
        }
        setFilteredData(tempData);
    }, [selectedType, searchQuery, startDate, endDate]);

    return (
        <div className="flex flex-col items-center p-2">
            <div className="w-full">
                {/* Header with Filters */}
                <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between p-2 mb-6 border background-color">
                    <div className="flex flex-wrap gap-4 items-center mb-4 md:mb-0">
                        {/* Search Input */}
                        <div>
                            <label className="text-[12px] font-medium text-black block">Search</label>
                            <input
                                type="text"
                                placeholder="Search all..."
                                className="retro-input w-35 text-[12px]"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)} />
                        </div>
                        {/* Type Filter */}
                        <div>
                            <label className="text-[12px] font-medium text-black block">Visit Type</label>
                            <select
                                className="retro-input w-35 text-[12px]"
                                value={selectedType}
                                onChange={(e) => setSelectedType(e.target.value)}>
                                {allVisitTypes.map((type) => (<option value={type} key={type}>{type}</option>))}
                            </select>
                        </div>
                        {/* Date Filters */}
                        <div>
                            <label className="text-[12px] font-medium text-black block">From</label>
                            <input
                                type="date"
                                className="retro-input w-35 text-[12px]"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)} />
                        </div>
                        <div>
                            <label className="text-[12px] font-medium text-black block">To</label>
                            <input
                                type="date"
                                className="retro-input w-35 text-[12px]"
                                value={endDate}
                                onChange={(e) => setEndDate(e.target.value)} />
                        </div>
                    </div>
                    <div className="flex flex-row gap-4 items-center mt-4 md:mt-0">
                        <button className="flex items-center retro-btn text-[12px]" onClick={resetFilters}>
                            <ArrowPathIcon className="h-4 w-4 mr-1" />
                            Reset
                        </button>
                        <button onClick={() => setIsScheduleModalOpen(true)} className="flex items-center retro-btn text-[12px] back-color text-white">
                            <PlusIcon className="h-4 w-4 mr-1" />
                            New Schedule
                        </button>
                    </div>
                </div>

                {/* Main Table Section */}
                <div className="overflow-hidden">
                    <table className="min-w-full border divide-y divide-black table-fixed">
                        <thead className="table-background-color">
                            <tr>
                                <th scope="col" className="py-2 text-left text-[12px] px-2 text-black uppercase">
                                    <span className="flex items-center"><PersonIcon className="h-4 w-4 mr-1" fontSize='small'/>Caregiver</span>
                                </th>
                                <th scope="col" className="py-2 text-left text-[12px] px-2 text-black uppercase">
                                    <span className="flex items-center"><LocalHospitalIcon className="h-4 w-4 mr-1" fontSize='small'/>Service</span>
                                </th>
                                <th scope="col" className="py-2 text-left text-[12px] px-2 text-black uppercase">
                                    <span className="flex items-center"><CalendarTodayIcon className="h-4 w-4 mr-1" fontSize='small'/>Start / End Date</span>
                                </th>
                                <th scope="col" className="py-2 text-left text-[12px] px-2 text-black uppercase">
                                    <span className="flex items-center"><AccessTimeIcon className="h-4 w-4 mr-1" fontSize='small'/>Time</span>
                                </th>
                                <th scope="col" className="py-2 text-left text-[12px] px-2 text-black uppercase">
                                    <span className="flex items-center"><RepeatIcon className="h-4 w-4 mr-1" fontSize='small'/>Frequency</span>
                                </th>
                                <th scope="col" className="py-2 text-left text-[12px] px-2 text-black uppercase">
                                    <span className="flex items-center"><DirectionsCarIcon className="h-4 w-4 mr-1" fontSize='small'/>Mileage</span>
                                </th>
                                <th scope="col" className="py-2 text-left text-[12px] px-2 text-black uppercase">
                                    <span className="flex items-center"><FlagIcon className="h-4 w-4 mr-1" fontSize='small'/>Flags</span>
                                </th>
                            </tr>
                        </thead>
                        <tbody className="background-color divide-y divide-black">
                            {filteredData.length > 0 ? (
                                filteredData.map((item, index) => (
                                    <tr key={index} className="transition-colors">
                                        <td className="px-2 py-4 text-[12px] text-black">{item.caregiver}</td>
                                        <td className="px-2 py-4 text-sm text-black">{item.service}</td>
                                        <td className="px-2 py-4 text-[12px] text-black">
                                            {item.startDate} to {item.noEndDate ? 'No End Date' : item.endDate}
                                        </td>
                                        <td className="px-2 py-4 text-[12px] text-black">{item.startTime} - {item.endTime}</td>
                                        <td className="px-2 py-4 text-[12px] text-black">
                                            <span className="font-semibold">{item.frequency}:</span> {item.selectedDays.join(', ')}
                                        </td>
                                        <td className="px-2 py-4 text-[12px] text-black">{item.mileage || 'N/A'}</td>
                                        <td className="px-2 py-4 text-[12px] text-black">
                                            {[
                                                item.doNotBill && 'Do Not Bill',
                                                item.doNotPay && 'Do Not Pay',
                                                item.inheritADLs && 'Inherit ADLs',
                                            ].filter(Boolean).join(', ') || 'None'}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7" className="px-6 py-4 text-center text-gray-500">
                                        No schedules found matching the selected filters.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
