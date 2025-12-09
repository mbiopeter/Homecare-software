import React, { useEffect, useRef } from 'react';
import Tooltip from "@mui/material/Tooltip";
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import TimerOffOutlinedIcon from '@mui/icons-material/TimerOffOutlined';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import DownloadIcon from '@mui/icons-material/Download'
import DirectionsCarOutlinedIcon from '@mui/icons-material/DirectionsCarOutlined';
import PushPinIcon from '@mui/icons-material/PushPin';
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';
import { useDrag, useDrop } from 'react-dnd';
import { useState } from 'react';
import { jsPDF } from "jspdf";
import { Search, Cancel } from '@mui/icons-material';
import { ToastContainer, toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import PushPinOutlinedIcon from '@mui/icons-material/PushPinOutlined';
import { DeleteCaregiverApi } from '../../api/DeleteUsersApi';
import axios from 'axios';
import { ToastModal } from '../../components/ToastModal';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import { ConfirmationModal } from '../../components/ConfirmationModal';
import { Eye, ChevronsLeftRightEllipsis, CalendarCheck2, Clock, CopyMinus, MapPin     } from 'lucide-react';

const ITEM_TYPE = 'VISIT';

//title, time, location
export const VisitCard = ({ visit, setVisits, calenderType, handleModifyCell, handleVerify, handleAssign, activeFilter,colors,defaultColors,defaultSettings }) => {

  const statusConfig = {
    Unassigned: {
      className: 'border',
      style: { backgroundColor: colors ? colors.unassigned :defaultColors.unassigned},
    },
    Verified: {
      className: 'border',
      style: { backgroundColor: colors ? colors.verified :defaultColors.verified },
    },
    Completed: {
      className: 'border',
      style: { backgroundColor: colors ? colors.completed :defaultColors.completed },
    },
    Scheduled: {
      className: 'border',
      style: { backgroundColor: colors ? colors.scheduled :defaultColors.scheduled },
    },
    Standalone: {
      className: 'border',
      style: { backgroundColor: colors ? colors.standalone :defaultColors.standalone, textColor:'white' },
    },
    Inprogress: {
      className: 'border',
      style: { backgroundColor: colors ? colors.inProgress :defaultColors.inProgress },
    },
    Missed: {
      className: 'border ',
      style: { backgroundColor: colors ? colors.missed :defaultColors.missed },
    },
    Requested: {
      className: 'border ',
      style: { backgroundColor: colors ? colors.requested :defaultColors.requested },
    },
    Requested: {
      className: 'border ',
      style: { backgroundColor: colors ? colors.cancelled :defaultColors.cancelled },
    },
  };

  const cfg = statusConfig[visit.status] || statusConfig.Unassigned;


  const [confirm, setConfirm] = useState(false);
  const [{ isDragging }, dragRef] = useDrag({
    type: ITEM_TYPE,
    item: visit,
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });
  const [hovered, setHovered] = useState(false);
  const[loading, setLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [showPopupTitle, setShowPopupTiltle] = useState('');
  const [showPopupMessage, setShowPopupMessage] = useState('');
  
  
  //delete function
  const accept = async () => {
    setLoading(true);
    try{
      const reponse = await DeleteCaregiverApi(visit.visitCode, 'Custom/Visit');
      if(reponse){
      setVisits(prev => prev.filter(v => v !== visit));
      setConfirm(false);
      setShowPopup(true) ;
      setShowPopupTiltle('Delete!');
      setShowPopupMessage('Visit successfully deleted from our server');
      }
    }catch(error){
      setConfirm(false);
      setShowPopup(true) ;
      setShowPopupTiltle('Delete!');
      setShowPopupMessage('Visit failed to delete');
    }finally{
        setLoading(false);
    }
  };

  const reject = () => {
    setConfirm(false);
  };


  const handleDownloadPDF = () => {
    //console.log('visit card data', JSON.stringify(visit, null, 4));
    const doc = new jsPDF();
    doc.setFontSize(12);
    doc.text("Visit Details", 10, 10);
    doc.setFontSize(10);
    doc.text(`Time: ${visit.time}`, 10, 20);
    doc.text(`Total Millage: ${visit.totalMillage}`, 10, 30);
    if (visit.visitCode) doc.text(`Code: ${visit.visitCode}`, 10, 40);
    if (visit.careType) doc.text(`Care Type: ${visit.careType}`, 10, 50);
    doc.text(`Participant: ${calenderType === 'Caregivers' ? visit.client : visit.caregiver}`, 10, 60);
    if (visit.usedMillage) doc.text(`Mileage: ${visit.usedMillage} ml`, 10, 70);
    doc.save(`Visit_${visit.visitCode || visit.time}.pdf`);
  };

  const convertTimeRangeTo24Hour = (rangeStr) => {
    const parts = rangeStr.split('–').map(part => part.trim());
    if (parts.length !== 2) return rangeStr;
  
    const [start, end] = parts;
    return `${to24Hour(start)} – ${to24Hour(end)}`;
  };
  
  const to24Hour = (time12h) => {
    const [time, modifier] = time12h.split(' ');
    let [hours, minutes] = time.split(':').map(Number);
  
    if (modifier === 'PM' && hours !== 12) hours += 12;
    if (modifier === 'AM' && hours === 12) hours = 0;
  
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  };

  const[showConfirmModal, setShowConfirmModal] = useState(false);
  const[confirmationHeader, setConfirmationHeader] = useState('');
  const[confirmationMessage, setConfirmationMessage] = useState('');
  const[confirmationType, setConfirmationType] = useState('');

  const handleClockOut = async () => {
    try{
      const visit_Id = visit?.visitCode;
      const requestBody = {
        visitId:visit_Id
      }
      if(!visit_Id){
        console.log('Visit id not found')
      }
      const response = await axios.post(
        `https://api.clockincare.com/Custom/Visit/clockOut`,
        requestBody,
        {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
        }
      );
      if(response){
        setShowPopup(true);
        setShowPopupMessage('Visit clocked out succesfully!')
        setShowPopupTiltle('clock out')
      }

    }catch(error){
      setShowPopup(true);
      setShowPopupMessage('Unable to clocked out the visit at the moment, Please try again latter or contact the admin')
      setShowPopupTiltle('clock out')
      console.log('error verify the visit', error);
    }
  }

  const handleClockIn = async () => {
    try{
      const visit_Id = visit?.visitCode;
      const requestBody = {
        visitId:visit_Id
      }
      if(!visit_Id){
        console.log('Visit id not found')
      }
      const response = await axios.post(
        `https://api.clockincare.com/Custom/Visit/clockIn`,
        requestBody,
        {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
        }
      );
      if(response){
        setShowPopup(true);
        setShowPopupMessage('Visit clocked in succesfully!')
        setShowPopupTiltle('clock In')
      }

    }catch(error){
      setShowPopup(true);
      setShowPopupMessage('Unable to clocked in the visit at the moment, Please try again latter or contact the admin')
      setShowPopupTiltle('clock In')
      console.log('error verify the visit', error);
    }
  }

  const getDisplayTime = (visit, use24Hour = false) => {
    const format = (datetime) => {
      if (!datetime) return "N/A";
      const date = new Date(datetime);
      return date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: !use24Hour,
      });
    };

    const start = format(visit.clockInTime);
    const end = visit.clockOutTime ? format(visit.clockOutTime) : "";

    if (visit.clockInTime) {
      return end ? `${start} - ${end}` : `${start} -`;
    }
    return `${visit.visitDuration || visit.time || "N/A"}`;
  };

  const getDurationInHours = (startTime, endTime) => {
      if (!startTime || !endTime) return "0.0 hrs";

      const start = new Date(startTime);
      const end = new Date(endTime);

      const diffMs = end - start;
      if (isNaN(diffMs) || diffMs <= 0) return "0.0 hrs";

      const hoursDecimal = diffMs / (1000 * 60 * 60);
      return `${hoursDecimal.toFixed(1)} hrs`; 
  };


  return (
    <>
      <style>{`
        @keyframes dots {
          0%, 20% {
            color: rgba(255,255,255,0);
            text-shadow:
              .25em 0 0 rgba(255,255,255,0),
              .5em 0 0 rgba(255,255,255,0);
          }
          40% {
            color: #FFF;
            text-shadow:
              .25em 0 0 rgba(255,255,255,0),
              .5em 0 0 rgba(255,255,255,0);
          }
          60% {
            text-shadow:
              .25em 0 0 #FFF,
              .5em 0 0 rgba(255,255,255,0);
          }
          80%, 100% {
            text-shadow:
              .25em 0 0 #FFF,
              .5em 0 0 #FFF;
          }
        }
        .loading-dots::after {
          content: '.';
          animation: dots 1.5s steps(5, end) infinite;
          font-size: 2em;
        }
      `}</style>
      {showPopup &&<ToastModal 
          title={showPopupTitle}
          message={showPopupMessage}
          onClose={() => setShowPopup(false)}
      />}
      {showConfirmModal &&<ConfirmationModal 
        title={confirmationHeader}
        message={confirmationMessage}
        onClose={() => setShowConfirmModal(false)}
        onSave={ () =>{confirmationType === 'clock_out' ? handleClockOut(): confirmationType === 'clock_in' ? handleClockIn(): confirmationType === 'delete' ? accept() :'';
          setShowConfirmModal(false);
        }}
        setShowConfirmModal={setShowConfirmModal}
      />}
      <div
        ref={ defaultSettings.enableDrag && ['Requested', 'Scheduled', 'Standalone', 'Unassigned'].includes(visit.status) ? dragRef : null}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => {
          setHovered(false);
          setConfirm(false);
        }}
        className={`${defaultSettings?.enableDrag &&  ['Requested', 'Scheduled', 'Standalone', 'Unassigned'].includes(visit.status) ? 'cursor-move': 'cursor-default'} border relative text-xs transition-opacity ${cfg?.className}`}
        style={defaultSettings.enableDrag ?{ opacity: isDragging ? 0.5 : 1, ...cfg?.style,  color: colors.textColor, } :
        {...cfg?.style,  color: colors.textColor}}>

          {/* Top Millage Section */}
          {visit.usedMillage && visit.totalMillage && activeFilter.some(f => f.title === 'Millage') && (
            <div className="w-full text-white font-bold flex items-center gap-1 px-2 py-1 text-[10px] border-b border-b-gray-400">
              <DirectionsCarOutlinedIcon style={{ fontSize: 12 }} />
              {visit.usedMillage} / {visit.totalMillage} ml
            </div>
          )}


          {/* Main Info Section */}
          <div className="px-2 py-1 space-y-[2px]">
            {/**onshift */}
            {visit.title && (
              <div className="w-full text-white gap-1 pl-4 font-bold flex items-center text-[10px]">
                {visit.title}
              </div>
            )}             
            <div className="text-[9px] font-semibold flex items-center gap-1">
              <span className='text-white font-bold flex flex-row items-center gap-1'>
                <CalendarCheck2  className='text-white w-3 h-3' /> {defaultSettings.use24Hour ? convertTimeRangeTo24Hour(visit.time) : visit.time}({getDurationInHours(visit.startingTime, visit.endingTime)})
                
                {visit.status === 'Inprogress' && (
                  <span className="loading-dots rounded-full ml-1 text-white font-bold"></span>
                )}
              </span>
            </div>
            {visit.title && (
              <div className="w-full text-white gap-1 font-bold flex items-center text-[10px]">
                <MapPin size={12}  />
                {visit.location}
              </div>
            )}    
            { (!['Requested','Missed', 'Scheduled', 'Standalone', 'Unassigned'].includes(visit.status)  && (visit.title === null)) &&<span className='text-white font-bold text-[9px] flex items-center gap-1'>
              <Clock  className='text-white w-3 h-3' />  {getDisplayTime(visit, defaultSettings.use24Hour)}{visit.clockOutTime &&`(${getDurationInHours(visit.clockInTime, visit.clockOutTime)})`}</span>}

            {visit.careType && activeFilter.some(f => f.title === 'Care Note status') && (
              <div className="text-[11px] text-white font-bold ">Care Type: {visit.careType}</div>
            )}

            {activeFilter.some(f => f.title === 'Clients') && calenderType === "Caregivers" &&  ( 
              <div className="text-[11px] text-white font-bold ">
                Client:{visit.client} • Shift: {visit.shiftType?.code}
              </div>
            )}

            {activeFilter.some(f => f.title === 'Caregiver') && calenderType === "Clients" && visit.status !== 'Unassigned' && visit.status !== 'Standalone' && visit.status !== 'Requested' && visit.caregiver &&(
              <div className="text-[11px] text-white font-bold ">
                Caregiver:{visit.caregiver}
              </div>
            )}

            {/* Full Client Details */}
            {calenderType === "Caregivers" && (
              <>
                {activeFilter.some(f => f.title === 'Clients Admin')&&<div className="text-[10px] text-white font-bold ">Client Admin: {visit?.clientAdmin?.admin?.userName}</div>}
                {activeFilter.some(f => f.title === 'Clients Region') &&<div className="text-[10px] text-white font-bold ">Client Region: {visit.clientRegion}</div>}
                {activeFilter.some(f => f.title === 'Clients Clases') &&<div className="text-[10px] text-white font-bold ">Client Class: {visit.clientClass}</div>}
              </>
            )}

            {/* Full Caregiver Details */}
            {calenderType === "Clients" && visit.status !== 'Unassigned' && (
              <>
                {activeFilter.some(f => f.title === 'Caregiver Admin') &&<div className="text-[10px] text-white font-bold ">Caregiver Admin: {visit?.caregiverAdmin?.admin?.userName}</div>}
                {activeFilter.some(f => f.title === 'Caregiver Region') &&<div className="text-[10px] text-white font-bold ">Caregiver Region: {visit.caregiverRegion}</div>}
                {activeFilter.some(f => f.title === 'Caregiver Clases') &&<div className="text-[10px] text-white font-bold ">Caregiver Class: {visit.caregiverClass}</div>}
              </>
            )}
          </div>

          {/* Bottom Millage */}
          {visit.visitMileage && activeFilter.some(f => f.title === 'Millage') && (
            <div className="w-full flex items-center gap-1 px-2 py-1 text-[10px] text-white font-bold  border-t border-t-gray-400">
              <DirectionsCarOutlinedIcon style={{ fontSize: 12 }} />
              {visit?.visitMileage?.distance} miles
            </div>
          )}

          {/* Hover Actions */}

          {hovered && (
            <div className="absolute z-1 left-0 -bottom-8 px-2 py-1 flex items-center gap-1 bg-white border border-gray-200 rounded-md shadow cursor-default">
              
              {/* Close */}
              <Tooltip title="Close" arrow>
                <div onClick={() => setHovered(false)} className="cursor-pointer">
                  <CloseOutlinedIcon className="p-[6px] text-gray-500" />
                </div>
              </Tooltip>

              {/* Edit */}
              {visit.status !== 'Completed' && visit.status !== 'Verified' && visit.status !== 'Inprogress' && visit.status !== 'Missed' &&(
                <Tooltip title="Edit visit" arrow>
                  <div onClick={() => handleModifyCell(visit)} className="hover:bg-gray-200 rounded-sm cursor-pointer">
                    <EditIcon className="p-[5px] text-gray-500" />
                  </div>
                </Tooltip>
              )}

              {/* Download */}
              <Tooltip title="Download PDF" arrow>
                <div onClick={handleDownloadPDF} className="hover:bg-gray-200 rounded-sm cursor-pointer">
                  <DownloadIcon className="p-1 text-green-500" />
                </div>
              </Tooltip>

              {/* Verify */}
              {visit.status === 'Completed' && (
                <Tooltip title="Verify Visit" arrow>
                  <div onClick={() => handleVerify(visit,'verify')} className="hover:bg-gray-200 rounded-sm cursor-pointer">
                    <VerifiedUserIcon className="p-1 text-blue-700" />
                  </div>
                </Tooltip>
              )}
              {visit.status === 'Requested' && (
                <Tooltip title="View Caregivers" arrow>
                  <div onClick={() => handleAssign(visit)} className="hover:bg-gray-200 rounded-sm cursor-pointer">
                    <ChevronsLeftRightEllipsis className="p-1 text-blue-700" />
                  </div>
                </Tooltip>
              )}
              {visit.status === 'Inprogress' && (
              <Tooltip title="Clock Out" arrow>
                  <div onClick={() => {
                      setShowConfirmModal(true);
                      setConfirmationHeader('Clock Out');
                      setConfirmationMessage('Click Ok to clock out of the visit or cancel to cancel the request');
                      setConfirmationType('clock_out');
                    }} className="hover:bg-gray-200 rounded-sm cursor-pointer">
                    <TimerOffOutlinedIcon className="p-1 text-blue-700" />
                  </div>
                  </Tooltip>
              )}
                <Tooltip title="View Details" arrow>
                  <div onClick={() => handleVerify(visit,'view')} className="hover:bg-gray-200 rounded-sm cursor-pointer">
                    <Eye className="p-1 text-gray-700" />
                  </div>
                </Tooltip>
              {visit.status === 'Scheduled'&& new Date() >= new Date(`${visit.date}T${visit.shiftType.start}`) && (
                <Tooltip title="Clock In" arrow>
                  <div onClick={() => {
                      setShowConfirmModal(true);
                      setConfirmationHeader('Clock In');
                      setConfirmationMessage('Click Ok to clock in of the visit or cancel to cancel the request');
                      setConfirmationType('clock_in');
                    }} className="hover:bg-gray-200 rounded-sm cursor-pointer">
                    <AccessTimeOutlinedIcon className="p-1 text-blue-700" />
                  </div>
                </Tooltip>
              )}

              {/* Delete */}
              {visit.status !== 'Completed' && visit.status !== 'Verified' && visit.status !== 'Inprogress' && (
                <div className="relative">
                  <Tooltip title="Delete visit" arrow>
                    <div onClick={() =>{ 
                        setShowConfirmModal(true);
                        setConfirmationHeader('Delete');
                        setConfirmationMessage('Click Ok to delete the visit or cancel to cancel the request');
                        setConfirmationType('delete');
                      }} className="hover:bg-gray-200 rounded-sm cursor-pointer">
                      <DeleteIcon className="p-1 text-red-400" />
                    </div>
                  </Tooltip>

                  {/* Confirmation */}
                  {confirm && (
                    <div className="absolute z-20 -bottom-19 right-0 bg-white border border-gray-300 rounded shadow-md p-2 w-48">
                      <p className="text-sm mb-2 text-gray-700">Delete this visit?</p>
                      <div className="flex justify-between">
                        <button
                          onClick={accept}
                          className="bg-red-500 text-white text-xs px-2 py-1 rounded hover:bg-red-600">
                          {loading ? 'Deleting...' : 'Confirm'}
                        </button>
                        <button
                          onClick={reject}
                          className="bg-gray-200 text-gray-800 text-xs px-2 py-1 rounded hover:bg-gray-300">
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
      </div>
    </>
  );
};

export const DateCell = ({
  caregiver,
  client,
  dateStr,
  shift,
  visits,
  setVisits,
  onDropVisit,
  calenderType,
  handleModifyCell,
  handleVerify,
  handleAssign,
  activeFilter,
  colors,
  defaultColors,
  defaultSettings,
  caregiverId,
  clientId
}) => {

  const[loading,setLoading] = useState(false);
  const handleSave = async (requestBody,visitId ) => {
      setLoading(true);
      console.log('saving...');
      try{
          const response = await axios.patch(
              `https://api.clockincare.com/Custom/Visit/${visitId}`,
              requestBody,
              {
                  headers: {
                      Authorization: `Bearer ${localStorage.getItem("token")}`,
                  },
              }
          );
          //console.log('reponse', response);
          return response;
      }catch (error) {
        console.log(error);
        toast.error(
            error.response?.data?.message || "An error occurred",
            { position: "top-left" }
        );
      }finally{
          setLoading(false);
      }
  };


  const [, dropRef] = useDrop({accept: ITEM_TYPE,drop: (item) => {
      const target = caregiver ?? client;
      onDropVisit(item.visitCode, target, dateStr); 
      const currentVisitData = visits.find(v => v.visitCode === item.visitCode);
    if (!currentVisitData) {
      console.error(`Visit with id ${item.visitCode} not found`);
      return;
    }

    const startTimePart = currentVisitData.startingTime.split(" ")[1].split(".")[0];
    const endTimePart = currentVisitData.endingTime.split(" ")[1].split(".")[0];

    const startingTime = `${dateStr}T${startTimePart}`;
    const endingTime = `${dateStr}T${endTimePart}`;

    const requestBody = {
      reasonForModification: currentVisitData.reasonForModification || null,
      service: currentVisitData.service || null,
      visitId: currentVisitData.visitCode || null,
      startingTime,
      endingTime,
      clockInTime: currentVisitData.clockInTime || null,
      clockOutTime: currentVisitData.clockOutTime || null,
      visitStatus: currentVisitData.status || "Scheduled",
      visitType: currentVisitData.visitType || "REGULAR",
      visitNotes: null,
      wasLate: currentVisitData.wasLate ?? false,
      isNoShow: currentVisitData.isNoShow ?? false,
      mileage: currentVisitData.totalMillage ?? null,
      extraExpensesUSD: currentVisitData.extraExpensesUSD ?? null,
      isBilled: currentVisitData.isBilled ?? false,
      isPaid: currentVisitData.isPaid ?? false,
      ratePerHour: currentVisitData.ratePerHour ?? null,
      travelTimeInMinutes: currentVisitData.travelTimeInMinutes ?? null,
      carePlan: currentVisitData.carePlan ?? null,
      caregiver: currentVisitData.caregiver   ? { caregiverId: currentVisitData.caregiverId } : null,
      client: { clientId: clientId || currentVisitData.clientId || null },
      aDLs: [],
      vitals: [],
      visitScheduleHistorys: [],
      visitAlerts: [],
      clockInQuestions: [],
      clockOutQuestions: [],
      visitShiftType: {
        visitShiftTypeId: currentVisitData.shiftType?.visitShiftTypeId || null
      }
    };

    handleSave(requestBody, currentVisitData.visitCode);

    },
  });

  // Filter visits for the current cell (date + shift)
  const cellVisits = visits.filter((v) => {
    const isCaregiverMatch = caregiver && v.caregiver === caregiver && v.caregiver !== 'Unassigned';
    const isClientMatch = !caregiver && client && v.client === client;
    return (isCaregiverMatch || isClientMatch) && v.date === dateStr && v.shiftType?.code === shift;
  });

  return (
    <div
      ref={dropRef}
      className="min-h-[60px]  border-gray-300 px-2 py-1  flex flex-col gap-1">
      {cellVisits.map((visit, index) => (
        <VisitCard
          key={index}
          visit={visit}
          setVisits={setVisits}
          calenderType={calenderType}
          handleModifyCell={handleModifyCell}
          handleVerify={handleVerify}
          handleAssign={handleAssign}
          activeFilter={activeFilter}
          colors={colors}
          defaultColors={defaultColors}
          defaultSettings={defaultSettings}
        />
      ))}
    </div>
  );
};




export const Filters = ({
  title,
  desc,
  visitDates,
  setVisits,
  type,
  initialVisits
}) => {
  const keyMap = {
      Status: "status",
      "Care Note status": "careType",

      ...(type !== "clients" && {
          Clients: "client",
          "Clients Clases": "clientClass",
          "Clients Admin": "clientAdmin",
          "Clients Region": "clientRegion"
      }),

      ...(type !== "caregivers" && {
          Caregiver: "caregiver",
          "Caregiver Admin": "caregiverAdmin",
          "Caregiver Region": "caregiverRegion",
          "Caregiver Clases": "caregiverClass",
          Millage: "usedMillage"
      })
  };

  const filterKey = keyMap[title];

  // -------------------------------
  // NORMALIZE FILTER OPTION VALUES
  // -------------------------------
  const normalizeFilterOption = (value, key) => {
    if (!value) return null;

    // Admin objects
    if (key === "clientAdmin" || key === "caregiverAdmin") {
      const a = value.admin;
      if (!a) return null;
      return `${a.firstName || ""} ${a.lastName || ""}`.trim();
    }

    // Region objects
    if (key === "clientRegion" || key === "caregiverRegion") {
      return value.regionName || value.name || null;
    }

    // Classes (arrays or objects)
    if (key === "clientClass" || key === "caregiverClass") {
      if (typeof value === "string") return value;
      if (Array.isArray(value)) return value.join(", ");
      return value.name || JSON.stringify(value);
    }

    // Default – primitive strings/numbers
    if (typeof value === "object") {
      return JSON.stringify(value);
    }

    return value;
  };

  // -------------------------------
  // BUILD OPTIONS SAFELY
  // -------------------------------
  const rawOptions = filterKey
    ? (initialVisits || [])
        .map((v) => normalizeFilterOption(v[filterKey], filterKey))
        .filter(Boolean)
    : [];

  const filterOptions = Array.from(new Set(rawOptions));

  // -------------------------------
  // PIN STATE
  // -------------------------------
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const savedPinned = localStorage.getItem(`filterPinned_${title}`);
    if (savedPinned === "true") setPinned(true);
  }, [title]);

  const togglePin = () => {
    const newPinned = !pinned;
    setPinned(newPinned);
    localStorage.setItem(`filterPinned_${title}`, newPinned);
  };

  // -------------------------------
  // FILTER LOGIC
  // -------------------------------
  const handleSelectChange = (e) => {
    const value = e.target.value;

    if (value === "") {
      setVisits(initialVisits);
      return;
    }

    setVisits(
      (initialVisits || []).filter((v) => {
        const normalized = normalizeFilterOption(v[filterKey], filterKey);
        return normalized === value;
      })
    );
  };

  return (
    <div
      className={`relative flex flex-col pr-6 border p-1 ${
        pinned ? "bg-[#240CFF2D] border" : "border"
      }`}
    >
      <span className="text-[10px] font-semibold dark-blue-text capitalize text-nowrap">
        {title}
      </span>

      <span className="text-[11px] text-gray-700 text-nowrap">
        {title === "Visit Date" ? (
          visitDates
        ) : filterOptions.length === 0 ? (
          desc
        ) : (
          <select
            className="w-full text-[11px] p-[1px] outline-none border border-gray-300"
            onChange={handleSelectChange}
            defaultValue=""
          >
            <option value="">{desc}</option>
            {filterOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        )}
      </span>

      {/* PIN BUTTON */}
      <div
        onClick={togglePin}
        className={`absolute cursor-pointer z-2 h-5 w-5 flex items-center justify-center border -right-2 -top-2 rounded-full dark-blue-text ${
          pinned ? "bg-[#240CFF2D] border-blue-300" : "bg-white border-gray-300"
        }`}
      >
        {pinned ? (
          <PushPinIcon fontSize="small" className="p-[3px]" />
        ) : (
          <PushPinOutlinedIcon fontSize="small" className="p-[3px]" />
        )}
      </div>
    </div>
  );
};

const SearchableSelect = ({ options, setVisits, visits,initialVisits, filterKey }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedOption, setSelectedOption] = useState("");
  const [showOptions, setShowOptions] = useState(false);
  const [originalVisits, setOriginalVisits] = useState([]);
  const containerRef = useRef(null);

  // Store the original visits only once when the component mounts
  useEffect(() => {
    setOriginalVisits(visits);
  }, [visits]);

  // Filter options for the dropdown
/*   const filteredOptions = ["All", ...(options || [])].filter((option) => {
    return option?.toLowerCase().includes(searchTerm.toLowerCase());
  }); */
  const filteredOptions = ["All", ...(options || [])].filter((option) => {
    return String(option).toLowerCase().includes(searchTerm.toLowerCase());
  });
  // Handle selection from dropdown
  const handleSelect = (option) => {
    setSelectedOption(option);
    setSearchTerm(option);
    setShowOptions(false);
  
    if (option === "All") {
      setVisits(initialVisits);
    } else if (filterKey && originalVisits && setVisits) {
      const filteredVisits = originalVisits.filter(
        (visit) =>
          visit[filterKey]?.toLowerCase() === option.toLowerCase()
      );
      setVisits(filteredVisits);
    }
  };

  // Reset visits if the user clears the search term
  useEffect(() => {
    if (searchTerm === "" && originalVisits.length > 0) {
      setSelectedOption("");
      setVisits(originalVisits);
    }
  }, [searchTerm]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setShowOptions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="w-auto relative">
      <input
        type="text"
        className="border border-gray-100 text-[11px] placeholder-gray-700 text-gray-700 outline-none w-15"
        placeholder="All"
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value);
          setShowOptions(true);
        }}
        onClick={() => setShowOptions(true)}/>
      {showOptions && (
        <ul className="absolute z-10 w-25 bg-white border border-gray-300 mt-1 max-h-40 overflow-y-auto rounded shadow">
          {filteredOptions.length > 0 ? (
            filteredOptions.map((option) => (
              <li
                key={option}
                onClick={() => handleSelect(option)}
                className="p-1 text-[11px] hover:bg-gray-100 cursor-pointer">
                {option}
              </li>
            ))
          ) : (
            <li className="p-2 text-gray-500 text-[10px]">No results found</li>
          )}
        </ul>
      )}
    </div>
  );
};

export const SearchInputFilter = ({handleSearchFilter}) => {
  const [query, setQuery] = useState('');

  return (
    <div className="flex items-center gap-2 px-2 py-[2px] border border-gray-400 rounded-full shadow-sm w-50 bg-white">
      <Search className="text-gray-500" fontSize="small" />
      <input
        type="text"
        value={query}
        onChange={(e) => {
          const term = e.target.value;
          setQuery(term);
          handleSearchFilter(term);
        }}
        placeholder="Search..."
        className="flex-grow text-[12px] text-gray-800 placeholder-gray-400 focus:outline-none w-30"
      />
      {query && (
        <Cancel
          className="text-red-400 cursor-pointer hover:text-red-500"
          fontSize="small"
          onClick={() => {
            setQuery('');
            handleSearchFilter(''); 
          }}
        />
      )}
    </div>
  );
};