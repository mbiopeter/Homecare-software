import { Light as SyntaxHighlighter } from 'react-syntax-highlighter';
import { github } from 'react-syntax-highlighter/dist/esm/styles/hljs';

import ThermostatIcon from '@mui/icons-material/Thermostat';
import FavoriteIcon from '@mui/icons-material/Favorite';
import AirIcon from '@mui/icons-material/Air';
import MonitorHeartIcon from '@mui/icons-material/MonitorHeart';
import OpacityIcon from '@mui/icons-material/Opacity';
import SentimentSatisfiedAltIcon from '@mui/icons-material/SentimentSatisfiedAlt';

import ElderlyIcon from '@mui/icons-material/Elderly';
import ShowerIcon from '@mui/icons-material/Shower';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import HotelIcon from '@mui/icons-material/Hotel';
import WcIcon from '@mui/icons-material/Wc';
import TransferWithinAStationIcon from '@mui/icons-material/TransferWithinAStation';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

import MedicationIcon from '@mui/icons-material/Medication';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PersonIcon from '@mui/icons-material/Person';
import InfoIcon from '@mui/icons-material/Info';

import NotesIcon from '@mui/icons-material/Notes';

import SwapHorizIcon from '@mui/icons-material/SwapHoriz';

import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import LocationOnIcon from '@mui/icons-material/LocationOn';

export const PocVitals = ({ vitals }) => {
    const items = [
        { label: 'Temperature', value: vitals.temperature, icon: <ThermostatIcon style={{ color: '#3b82f6' }} /> },
        { label: 'Heart Rate', value: vitals.heartRate, icon: <FavoriteIcon style={{ color: '#ef4444' }} /> },
        { label: 'Respiratory Rate', value: vitals.respiratoryRate, icon: <AirIcon style={{ color: '#10b981' }} /> },
        { label: 'Blood Pressure', value: vitals.bloodPressure, icon: <MonitorHeartIcon style={{ color: '#8b5cf6' }} /> },
        { label: 'Oxygen Saturation', value: vitals.oxygenSaturation, icon: <OpacityIcon style={{ color: '#14b8a6' }} /> },
        { label: 'Pain Scale', value: vitals.painScale, icon: <SentimentSatisfiedAltIcon style={{ color: '#facc15' }} /> },
    ];

    return (
        <div className="w-full mx-auto ">
            <div className="grid grid-cols-3 gap-4">
            {items.map((item) => (
                <div
                key={item.label}
                className="flex items-center p-4  rounded-xl shadow-md border border-gray-200 hover:shadow-md transition">
                    <div className="mr-4 text-2xl">{item.icon}</div>
                    <div>
                        <div className="text-sm text-gray-500">{item.label}</div>
                        <div className="text-lg font-semibold text-gray-800">{item.value}</div>
                    </div>
                </div>
            ))}
            </div>
        </div>
    );
};

export const PocADLs = ({ adls }) => {
    const items = [
        { label: 'Mobility', value: adls.mobility, icon: <ElderlyIcon style={{ color: '#3b82f6' }} /> },
        { label: 'Bathing', value: adls.bathing, icon: <ShowerIcon style={{ color: '#10b981' }} /> },
        { label: 'Feeding', value: adls.feeding, icon: <RestaurantIcon style={{ color: '#f97316' }} /> },
        { label: 'Dressing', value: adls.dressing, icon: <HotelIcon style={{ color: '#8b5cf6' }} /> },
        { label: 'Toileting', value: adls.toileting, icon: <WcIcon style={{ color: '#14b8a6' }} /> },
        { label: 'Transferring', value: adls.transferring, icon: <TransferWithinAStationIcon style={{ color: '#ef4444' }} /> },
    ];

    return (
        <div className="w-full mx-auto">
            <div className="grid grid-cols-3 gap-4">
                {items.map((item) => {
                    const status = Boolean(item.value);
                    return (
                        <div key={item.label} className="flex items-center justify-between p-4 rounded-xl shadow-md border border-gray-200 hover:shadow-md transition">
                            <div className="flex items-center">
                                <div className="mr-4 text-2xl">{item.icon}</div>
                                <div>
                                    <div className="text-sm text-gray-500">{item.label}</div>
                                    <div className="text-lg font-semibold text-gray-800">
                                        {status ? 'Yes' : 'No'}
                                    </div>
                                </div>
                            </div>
                            <div className="ml-4">
                                {status ? (
                                    <CheckCircleIcon style={{ color: '#22c55e' }} />
                                ) : (
                                    <CancelIcon style={{ color: '#ef4444' }} />
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export const PocMedications = ({ medications = [] }) => {
    return (
        <div className="w-full mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {medications.map((med, index) => (
                    <div key={index} className="flex flex-col p-4 rounded-xl shadow-md border border-gray-200 hover:shadow-md transition space-y-2">
                        <div className="flex items-center text-lg font-semibold text-gray-800">
                            <MedicationIcon style={{ color: '#3b82f6' }} className="mr-2" />
                            {med.name}
                        </div>
                        <div className="text-sm text-gray-500 flex items-center">
                            <InfoIcon className="mr-1" fontSize="small" />
                            {med.type} – {med.reason}
                        </div>
                        <div className="text-sm text-gray-600">
                            <span className="font-medium">Dose:</span> {med.dose}
                        </div>
                        <div className="text-sm text-gray-600">
                            <span className="font-medium">Route:</span> {med.route}
                        </div>
                        <div className="flex justify-between text-sm text-gray-600">
                            <div className="flex items-center">
                                <AccessTimeIcon className="mr-1" fontSize="small" />
                                {med.timeGiven}
                            </div>
                            <div className="flex items-center">
                                <PersonIcon className="mr-1" fontSize="small" />
                                {med.givenBy}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export const PocObservations = ({ observation = '' }) => {
    return (
        <div className="w-full mx-auto">
            <div className="p-4 rounded-xl shadow-md border border-gray-200 hover:shadow-md transition bg-white">
                <div className="flex items-center mb-2">
                    <NotesIcon style={{ color: '#6366f1' }} className="mr-2" />
                    <span className="text-lg font-semibold text-gray-800">Observation</span>
                </div>
                <div className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">
                    {observation || 'No observations recorded.'}
                </div>
            </div>
        </div>
    );
};

export const PocHandOff = ({ handoffNotes = '' }) => {
    return (
        <div className="w-full mx-auto">
            <div className="p-4 rounded-xl shadow-md border border-gray-200 hover:shadow-md transition bg-white">
            <div className="flex items-center mb-2">
                <SwapHorizIcon style={{ color: '#f59e0b' }} className="mr-2" />
                <span className="text-lg font-semibold text-gray-800">Handoff Notes</span>
            </div>
            <div className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">
                {handoffNotes || 'No handoff notes available.'}
            </div>
            </div>
        </div>
    );
};

export const PocIncidents = ({ incidents = [] }) => {
    if (incidents.length === 0) {
        return (
            <div className="w-full mx-auto p-4 rounded-xl shadow-md border border-gray-200 bg-white text-center text-gray-500">
                No incidents reported.
            </div>
        );
    }

    return (
        <div className="w-full mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {incidents.map((incident, index) => (
                    <div key={index} className="p-4 rounded-xl shadow-md border border-gray-200 hover:shadow-md transition bg-white">
                        <div className="flex items-center mb-2 text-lg font-semibold text-red-600">
                            <ReportProblemIcon className="mr-2" />
                            Incident
                        </div>
                        <div className="text-sm text-gray-800 mb-2">{incident.description}</div>
                        <div className="flex text-sm text-gray-600 space-x-4">
                            <div className="flex items-center">
                                <AccessTimeIcon className="mr-1" fontSize="small" />
                                {incident.time}
                            </div>
                            <div className="flex items-center">
                                <PersonIcon className="mr-1" fontSize="small" />
                                {incident.staffNotified}
                            </div>
                            <div className="flex items-center">
                                <LocationOnIcon className="mr-1" fontSize="small" />
                                {incident.location}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};