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
import { ItemsContext } from '../../../api/FetchContextApi';
import axios from 'axios';

import PhoneIcon from '@mui/icons-material/Phone';
import MessageIcon from '@mui/icons-material/Message';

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

//add a new schedule
const Modal = ({ isOpen, onClose, title }) => {
  const { visitTypes, allCaregivers, shiftTemplates } = useContext(ItemsContext);
  const location = useLocation();
  const pathSegments = location.pathname.split('/');
  const entityNameFromUrl = decodeURIComponent(pathSegments[3]);
  const entityIdFromUrl = decodeURIComponent(pathSegments[4]);

  const allocatedHours = 1000;
  const usedHours = 18;

  const [remainingHours, setRemainingHours] = useState(
    allocatedHours - usedHours,
  );
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const [formState, setFormState] = useState({
    client: entityNameFromUrl,
    visitType: '',
    service: '',
    caregiver: '',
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
    const [sh, sm] = start.split(':').map(Number);
    const [eh, em] = end.split(':').map(Number);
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
          toast.error('Please fill in all required fields.', { position: 'top-left' });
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
                  clockInTime: `${format(startDate, 'yyyy-MM-dd')}T${startTime}:00`,
                  clockOutTime: `${format(endDate, 'yyyy-MM-dd')}T${endTime}:00`,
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
                  client: { clientId: entityIdFromUrl || null },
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
              toast.success('Visit Schedules successfully opened!', {
                  position: 'top-left',
              });
          }
      } catch (error) {
          console.error('Error:', error.response?.data?.message || error.message);
          toast.error('Unable to open one or more visits', {
              position: 'top-left',
          });
      } finally {
          setLoading(false);
      }
  };

  const handleRecommend = () => {
    // 1. Filter and sort caregivers
    const recommended = allCaregivers
      .filter((caregiver) => {
        // Add your filtering logic here based on your business rules
        // e.g., availability, services, etc.
        return true; // For now, we'll just return all caregivers
      })
      .map((caregiver) => ({
        ...caregiver,
        // Assume these properties exist or are calculated
        mileageCovered: Math.floor(Math.random() * 50), // Placeholder for mileage
        hoursAttended: Math.floor(Math.random() * 100), // Placeholder for hours
        contact: {
          phone: '123-456-7890', // Placeholder
          email: 'caregiver@example.com', // Placeholder
        },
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
    <div
      className={`fixed inset-0 bg-[#ffffff09] z-[9999] bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${
        isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div
        className={`h-full bg-white shadow-lg flex flex-col transition-all ease-linear duration-300 ${
          isOpen ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'
        } overflow-x-hidden`}
      >
        <div className="flex flex-col h-full">
          <div className="w-full flex items-center gap-2 p-2 bg-[#4D4D4DFF]">
            <ClearIcon className="text-white cursor-pointer" onClick={onClose} />
            <h6 className="text-white text-nowrap">{title}</h6>
          </div>

          {title === 'New Schedule' ? (
            <div className="p-4 flex flex-col gap-4 overflow-y-auto">
              {/* Client */}
              <div className="flex flex-col gap-1">
                <label className="text-sm text-gray-700 font-semibold">Client</label>
                <input
                  type="text"
                  name="client"
                  value={formState.client}
                  readOnly
                  className="p-2 rounded-md text-[14px] text-gray-700 outline-none cursor-not-allowed border border-gray-300"
                />
              </div>

              {/* Shift Type */}
              <div className="flex flex-col gap-1">
                <label className="text-sm text-gray-700 font-semibold">Shift type</label>
                <select
                  name="shift"
                  value={formState.shift}
                  onChange={handleChange}
                  className={`p-2 text-[14px] text-gray-700 outline-blue-500 border rounded-md w-full ${errors.shift ? 'border-red-500' : 'border-gray-300'}`}
                >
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
                  className={`p-2 text-[14px] text-gray-700 outline-blue-500 border rounded-md w-full ${errors.startDate ? 'border-red-500' : 'border-gray-300'}`}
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
                  className={`p-2 text-[14px] text-gray-700 outline-blue-500 border rounded-md w-full ${errors.endDate ? 'border-red-500' : 'border-gray-300'}`}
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
                        <label className="flex items-center gap-1 text-[14px] text-gray-700 cursor-pointer p-2 border border-gray-300 rounded-md transition-colors hover:bg-gray-100">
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
                        className="p-4 border border-gray-300 rounded-md shadow-sm">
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
                              className="p-2 text-[14px] text-gray-700 outline-blue-500 border border-gray-300 rounded-md w-full"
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
                              className="p-2 text-[14px] text-gray-700 outline-blue-500 border border-gray-300 rounded-md w-full"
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
                  className={`p-2 text-[14px] text-gray-700 outline-blue-500 border rounded-md ${errors.visitType ? 'border-red-500' : 'border-gray-300'}`}
                >
                  <option value='' selected></option>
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
                  className={`p-2 text-[14px] text-gray-700 outline-blue-500 border rounded-md ${errors.service ? 'border-red-500' : 'border-gray-300'}`}
                >
                  <option value="">Select a service</option>
                  <option value="personal_care">
                    3-5 HR: Personal Care Assistance – $22.00/hr
                  </option>
                  <option value="companionship">
                    3-5 HR: Companionship & Social Support – $20.00/hr
                  </option>
                  <option value="dementia_care">
                    3-5 HR: Dementia/Alzheimer’s Care – $25.00/hr
                  </option>
                  <option value="overnight_care">
                    8-12 HR: Overnight Supervision – $28.00/hr
                  </option>
                  <option value="respite_care">
                    4-6 HR: Respite Care for Family Caregivers – $23.00/hr
                  </option>
                  <option value="mobility_assistance">
                    2-4 HR: Mobility & Transfer Assistance – $21.00/hr
                  </option>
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
                    onChange={handleChange}
                    className={`p-2 text-[14px] text-gray-700 outline-blue-500 border rounded-md w-full ${errors.caregiver ? 'border-red-500' : 'border-gray-300'}`}>
                    <option>Select caregiver</option>
                    {Array.isArray(allCaregivers) && allCaregivers.length > 0 &&
                      allCaregivers.map((item, index) => (
                        <option value={item.caregiverId} key={index}>
                          {item.name}
                        </option>
                      ))}
                  </select>
                  <button
                    onClick={handleRecommend}
                    className="bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700">
                    RECOMMEND
                  </button>
                  {showRecommendationModal && (
                    <div ref={dropdownRef} className="absolute top-full left-0 z-[100] max-h-60 overflow-y-auto w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg overflow-hidden">
                      <div className="p-2 flex flex-col gap-2 max-h-64 overflow-y-auto">
                        {recommendedCaregivers.length > 0 ? (
                          recommendedCaregivers.map((caregiver) => (
                            <div
                              key={caregiver.caregiverId}
                              onClick={() => {
                                setFormState((prev) => ({
                                  ...prev,
                                  caregiver: caregiver.caregiverId,
                                }));
                                setShowRecommendationModal(false);
                              }}
                              className="flex items-center justify-between p-2 border border-gray-200 rounded-md cursor-pointer hover:bg-gray-100 transition-colors">
                              <div className="flex flex-col">
                                <span className="font-semibold text-sm">{caregiver.name}</span>
                                <span className="text-xs text-gray-500">
                                  Mileage: {caregiver.mileageCovered} miles
                                </span>
                                <span className="text-xs text-gray-500">
                                  Hours Attended: {caregiver.hoursAttended} hrs
                                </span>
                              </div>
                              <div className="flex items-center gap-2">
                                <a href={`tel:${caregiver.contact.phone}`}>
                                  <PhoneIcon style={{ fontSize: '1.25rem' }} className="text-green-500 hover:text-green-600" />
                                </a>
                                <a href={`mailto:${caregiver.contact.email}`}>
                                  <MessageIcon style={{ fontSize: '1.25rem' }} className="text-blue-500 hover:text-blue-600" />
                                </a>
                              </div>
                            </div>
                          ))
                        ) : (
                          <p className="text-gray-500 text-center text-sm p-4">
                            No caregivers available based on the criteria.
                          </p>
                        )}
                      </div>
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
                  className={`p-2 text-[14px] text-gray-700 outline-blue-500 border rounded-md ${errors.mileage ? 'border-red-500' : 'border-gray-300'}`}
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
              <div className="grid grid-cols-2 gap-2 p-2 bg-gray-100 rounded-md">
                <span className="font-semibold text-sm">Used Hours:</span>
                <span className="text-sm">{usedHours} hrs</span>
                <span className="font-semibold text-sm">New Duration:</span>
                <span className="text-sm">{formState.duration} hrs</span>
                <span className="font-semibold text-sm">Remaining Hours:</span>
                <span className="text-sm">{remainingHours} hrs</span>
                <span className="font-semibold text-sm">Total Hours:</span>
                <span className="text-sm">{allocatedHours} hrs</span>
              </div>

              <button
                onClick={handleSubmit}
                disabled={remainingHours < 0}
                className={`p-2 text-white text-sm rounded ${
                  remainingHours < 0
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700'
                }`}
              >
                {loading ? 'Submitting...' : 'Submit'}
              </button>
            </div>
          ) : (
            <div className="p-4 flex flex-col gap-3">
              {/* Client */}
              <div className="flex flex-col gap-1">
                <label className="text-sm text-gray-700">Client</label>
                <input
                  type="text"
                  value="Cash, Johnny"
                  readOnly
                  className="p-2 rounded-md text-[14px] text-gray-700 outline-none cursor-not-allowed border border-gray-300"
                />
              </div>

              {/* Caregiver */}
              <div className="flex flex-col gap-1">
                <label className="text-sm text-gray-700">Caregiver</label>
                <select
                  className="p-2 text-[14px] text-gray-700 outline-blue-500 border border-gray-300 rounded-md"
                >
                  <option value="">Select a caregiver</option>
                </select>
              </div>

              {/* Caregiver Services */}
              <div className="flex flex-col gap-1">
                <label className="text-sm text-gray-700">Caregiver Services</label>
                <select
                  multiple
                  className="p-2 text-[14px] text-gray-700 outline-blue-500 border border-gray-300 rounded-md"
                >
                </select>
              </div>

              <button
                onClick={handleSubmit}
                type="submit"
                className="p-2 bg-blue-600 cursor-pointer text-white text-sm rounded hover:bg-blue-700"
              >
                Submit
              </button>
            </div>
          )}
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
          <ToastContainer />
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
