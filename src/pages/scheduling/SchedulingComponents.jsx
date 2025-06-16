
import React, { useRef } from 'react';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import DownloadIcon from '@mui/icons-material/Download'
import DirectionsCarOutlinedIcon from '@mui/icons-material/DirectionsCarOutlined';
import PushPinIcon from '@mui/icons-material/PushPin';
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';
import { useDrag, useDrop } from 'react-dnd';
import { useState } from 'react';
import { jsPDF } from "jspdf";

import PushPinOutlinedIcon from '@mui/icons-material/PushPinOutlined';

const ITEM_TYPE = 'VISIT';

const statusColor = {
  Unassigned: 'bg-red-300  border border-red-400',
  Verified: 'bg-green-200 border border-green-300',
  Completed: 'bg-green-400 border border-gree-500',
  Scheduled: 'bg-blue-200 border border-blue-300',
  Standalone: 'bg-blue-400 border border-blue-500',
  Inprogress: 'bg-blue-300 border border-blue-400',
  Missed: 'bg-yellow-500 border border-yellow-600',
};


export const VisitCard = ({ visit, setVisits, calenderType, handleModifyCell, activeFilter }) => {
  const [confirm, setConfirm] = useState(false);
  const [{ isDragging }, dragRef] = useDrag({
    type: ITEM_TYPE,
    item: visit,
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });
  const [hovered, setHovered] = useState(false);

  const accept = () => {
    setVisits(prev => prev.filter(v => v !== visit));
    setConfirm(false);
  };

  const reject = () => {
    setConfirm(false);
  };

  const handleDownloadPDF = () => {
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

  return (
<div
  ref={dragRef}
  onMouseEnter={() => setHovered(true)}
  onMouseLeave={() => {
    setHovered(false);
    setConfirm(false);
  }}
  className={`relative rounded-[2px] text-xs cursor-move transition-opacity ${statusColor[visit.type] || statusColor.default}`}
  style={{ opacity: isDragging ? 0.5 : 1 }}>
    {/* Top Millage Section */}
    {visit.usedMillage && visit.totalMillage && activeFilter["Millage"] && (
      <div className="w-full flex items-center gap-1 px-2 py-1 text-[10px] border-b border-b-gray-400">
        <DirectionsCarOutlinedIcon style={{ fontSize: 12 }} />
        {visit.usedMillage} / {visit.totalMillage} ml
      </div>
    )}

    {/* Main Info Section */}
    <div className="px-2 py-1 space-y-[2px]">
      <div className="text-[9px] font-semibold">
        {visit.time} ({visit.visitDuration})
      </div>

      {visit.careType && activeFilter["Care Note status"] && (
        <div className="text-[11px]">Care Type: {visit.careType}</div>
      )}

      {activeFilter["Clients"] && calenderType === "Caregivers" && ( 
        <div className="text-[11px] font-medium">
          {visit.client}
        </div>
      )}

      {activeFilter["Caregiver"] && calenderType === "Clients" &&(
        <div className="text-[11px] font-medium">
          {visit.caregiver}
        </div>
      )}

      {/* Full Client Details */}
      {calenderType === "Caregivers" && (
        <>
          {activeFilter["Clients Admin"] &&<div className="text-[10px]">Client Admin: {visit.clientAdmin}</div>}
          {activeFilter["Clients Region"] &&<div className="text-[10px]">Client Region: {visit.clientRegion}</div>}
          {activeFilter["Clients Clases"] &&<div className="text-[10px]">Client Class: {visit.clientClass}</div>}
        </>
      )}

      {/* Full Caregiver Details */}
      {calenderType === "Clients" && (
        <>
          {activeFilter["Caregiver Admin"] &&<div className="text-[10px]">Caregiver Admin: {visit.caregiverAdmin}</div>}
          {activeFilter["Caregiver Region"] &&<div className="text-[10px]">Caregiver Region: {visit.caregiverRegion}</div>}
          {activeFilter["Caregiver Clases"] &&<div className="text-[10px]">Caregiver Class: {visit.caregiverClass}</div>}
        </>
      )}
    </div>

    {/* Bottom Millage */}
    {visit.usedMillage && activeFilter["Millage"] && (
      <div className="w-full flex items-center gap-1 px-2 py-1 text-[10px] border-t border-t-gray-400">
        <DirectionsCarOutlinedIcon style={{ fontSize: 12 }} />
        {visit.usedMillage}
      </div>
    )}

    {/* Hover Actions */}
    {hovered && (
      <div className="absolute z-10 left-0 -bottom-8 px-2 py-1 flex items-center gap-1 bg-white border border-gray-200 rounded-md shadow cursor-default">
        <div onClick={() => setHovered(false)} className="cursor-pointer">
          <CloseOutlinedIcon className="p-[6px] text-gray-500" />
        </div>

        <div onClick={() => handleModifyCell(visit)} className="hover:bg-gray-200 rounded-sm cursor-pointer">
          <EditIcon className="p-[5px] text-gray-500" />
        </div>

        <div onClick={handleDownloadPDF} className="hover:bg-gray-200 rounded-sm cursor-pointer">
          <DownloadIcon className="p-1 text-green-500" />
        </div>

        <div className="relative">
          <div onClick={() => setConfirm(true)} className="hover:bg-gray-200 rounded-sm cursor-pointer">
            <DeleteIcon className="p-1 text-red-400" />
          </div>

          {/* Confirmation */}
          {confirm && (
            <div className="absolute z-20 -bottom-19 right-0 bg-white border border-gray-300 rounded shadow-md p-2 w-48">
              <p className="text-sm mb-2 text-gray-700">Delete this visit?</p>
              <div className="flex justify-between">
                <button
                  onClick={accept}
                  className="bg-red-500 text-white text-xs px-2 py-1 rounded hover:bg-red-600"
                >
                  Confirm
                </button>
                <button
                  onClick={reject}
                  className="bg-gray-200 text-gray-800 text-xs px-2 py-1 rounded hover:bg-gray-300"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    )}
</div>
  );
};

export const DateCell = ({ caregiver, client, dateStr, visits,setVisits, onDropVisit,calenderType, handleModifyCell, activeFilter }) => {
  const [, dropRef] = useDrop({
    accept: ITEM_TYPE,
    drop: (item) => {
      const target = caregiver || client;
      onDropVisit(item.id, target, dateStr);
    },
  });

  const target = caregiver || client;

  const cellVisits = visits.filter(
    (v) =>
      (caregiver ? v.caregiver === caregiver : v.client === client) &&
      v.date === dateStr
  );

  return (
    <div ref={dropRef} className="min-h-[60px] border-l pb-5 min-w-40 p-1 flex flex-col gap-1">
      {cellVisits.map((visit) => (
        <VisitCard key={visit.id} visit={visit} setVisits={setVisits} calenderType={calenderType} handleModifyCell={handleModifyCell}  activeFilter={activeFilter}/>
      ))}
    </div>
  );
};

export const Filters = ({title,desc,active, handleFilterChange}) => {
  return(
    <div className={`relative flex flex-col pr-6 border rounded-sm p-1 shadow ${active ? 'bg-[#240CFF2D] border-blue-300': 'border-gray-300'}`}>
      <span className='text-[10px] font-semibold text-blue-700 capitalize text-nowrap'>{title}</span>
      <span className='text-[11px] text-gray-700  text-nowrap'>{desc}</span>
      <div onClick={(e) => handleFilterChange(title)} className={`absolute cursor-pointer z-2 h-5 w-5 flex items-center  justify-center border -right-2 -top-2 rounded-full text-blue-700 ${active ? 'bg-[#240CFF2D] border-blue-300': 'bg-white border-gray-300'}`}>
        {active ? <PushPinIcon fontSize='small' className='p-[3px]'/>:
        <PushPinOutlinedIcon fontSize='small' className='p-[3px]'/>}
      </div>
    </div>
  )
}

