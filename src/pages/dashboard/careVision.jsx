import React from 'react'
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import DataTable from '../../components/Table';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';

const IconsLayout = () => {
    return (
        <div className="flex justify-center flex-row gap-[10px]">
            <AccountCircleIcon fontSize="small" className="text-gray-600" /> 
            <AccessTimeIcon fontSize="small" className="text-gray-600" /> 
            <CalendarMonthIcon fontSize="small" className="text-gray-600" />
        </div>
    )
}

const ActionLayout = () => {
    return (
        <div className="flex justify-center flex-row py-2">
            <VisibilityOffIcon fontSize="small" className="text-[#296FB4FF] cursor-pointer"/>
        </div>
    )
}
const CareVision = ({page}) => {

    const columns = [
        { Header: '', accessor: 'icons' },
        { Header: 'Date', accessor: 'date' },
        { Header: 'Time', accessor: 'time' },
        { Header: 'Status', accessor: 'status' },
        { Header: 'Caregiver', accessor: 'caregiver' },
        { Header: 'Service', accessor: 'service' },
        { Header: 'Description', accessor: 'description' },        
        { Header: 'Action', accessor: 'action' },
    ];

    const data = [
        { date: '2025-03-01', time: '08:30 AM', status: 'Assigned', caregiver: 'John Doe', service: 'Nursing', description: 'Routine checkup', icons: <IconsLayout />, action: <ActionLayout /> },
        { date: '2025-03-02', time: '09:15 AM', status: 'Unassigned', caregiver: 'Unassigned', service: 'Physical Therapy', description: 'Post-surgery recovery', icons: <IconsLayout />, action: <ActionLayout /> },
        { date: '2025-03-03', time: '10:45 AM', status: 'Assigned', caregiver: 'Mark Johnson', service: 'Counseling', description: 'Mental health support', icons: <IconsLayout />, action: <ActionLayout /> },
        { date: '2025-03-04', time: '01:00 PM', status: 'Unassigned', caregiver: 'Unassigned', service: 'Home Care', description: 'Daily assistance', icons: <IconsLayout />, action: <ActionLayout /> },
        { date: '2025-03-05', time: '02:30 PM', status: 'Assigned', caregiver: 'Bob Williams', service: 'Speech Therapy', description: 'Communication training', icons: <IconsLayout />, action: <ActionLayout /> },
        { date: '2025-03-06', time: '03:15 PM', status: 'Unassigned', caregiver: 'Unassigned', service: 'Palliative Care', description: 'End-of-life support', icons: <IconsLayout />, action: <ActionLayout /> },
        { date: '2025-03-07', time: '04:45 PM', status: 'Assigned', caregiver: 'Emma White', service: 'Nursing', description: 'Post-treatment care', icons: <IconsLayout />, action: <ActionLayout /> },
        { date: '2025-03-08', time: '05:30 PM', status: 'Unassigned', caregiver: 'Unassigned', service: 'Occupational Therapy', description: 'Skill recovery training', icons: <IconsLayout />, action: <ActionLayout /> },
        { date: '2025-03-09', time: '06:15 PM', status: 'Assigned', caregiver: 'Sophia Adams', service: 'Physiotherapy', description: 'Muscle rehabilitation', icons: <IconsLayout />, action: <ActionLayout /> },
        { date: '2025-03-10', time: '07:45 PM', status: 'Unassigned', caregiver: 'Unassigned', service: 'Respiratory Therapy', description: 'Breathing exercises', icons: <IconsLayout />, action: <ActionLayout /> },
        { date: '2025-03-11', time: '08:00 AM', status: 'Assigned', caregiver: 'Isabella Clark', service: 'Speech Therapy', description: 'Voice training', icons: <IconsLayout />, action: <ActionLayout /> },
        { date: '2025-03-12', time: '09:30 AM', status: 'Unassigned', caregiver: 'Unassigned', service: 'Home Care', description: 'Elderly assistance', icons: <IconsLayout />, action: <ActionLayout /> },
        { date: '2025-03-13', time: '10:00 AM', status: 'Assigned', caregiver: 'Charlotte Lewis', service: 'Palliative Care', description: 'Pain management', icons: <IconsLayout />, action: <ActionLayout /> },
        { date: '2025-03-14', time: '11:15 AM', status: 'Unassigned', caregiver: 'Unassigned', service: 'Counseling', description: 'Emotional support', icons: <IconsLayout />, action: <ActionLayout /> },
        { date: '2025-03-15', time: '12:45 PM', status: 'Assigned', caregiver: 'Amelia Thompson', service: 'Nursing', description: 'Wound dressing', icons: <IconsLayout />, action: <ActionLayout /> },
        { date: '2025-03-16', time: '01:30 PM', status: 'Unassigned', caregiver: 'Unassigned', service: 'Physical Therapy', description: 'Rehabilitation session', icons: <IconsLayout />, action: <ActionLayout /> },
        { date: '2025-03-17', time: '02:00 PM', status: 'Assigned', caregiver: 'Evelyn Hall', service: 'Occupational Therapy', description: 'Skill adaptation training', icons: <IconsLayout />, action: <ActionLayout /> },
        { date: '2025-03-18', time: '03:20 PM', status: 'Unassigned', caregiver: 'Unassigned', service: 'Speech Therapy', description: 'Pronunciation training', icons: <IconsLayout />, action: <ActionLayout /> },
        { date: '2025-03-19', time: '04:40 PM', status: 'Assigned', caregiver: 'Harper King', service: 'Palliative Care', description: 'Pain relief treatment', icons: <IconsLayout />, action: <ActionLayout /> },
        { date: '2025-03-20', time: '05:55 PM', status: 'Unassigned', caregiver: 'Unassigned', service: 'Counseling', description: 'Depression management', icons: <IconsLayout />, action: <ActionLayout /> },
    ];

    const handleAssignCaregiver = (row) => {
        alert(`asign caregiver to ${row.client}`);
        //logic to show a pop up to assign caregiver
    }

    return (
        <div className={`${page === 'caregivers' ? 'h-auto':'h-[65vh]' } h-[65vh] overflow-y-auto px-[30px] py-[10px]`}>
            <DataTable columns={columns} pageName={'Care Notes'} data={data} handleAssignCaregiver={handleAssignCaregiver}/>
        </div>
    )
}

export default CareVision
