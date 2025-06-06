import React, { useState } from 'react';
import DataTable from '../../components/Table';
import VisitPop from '../../components/dashboard/VisitPop';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';

const IconsLayout = () => {
    return (
        <div className="flex justify-center flex-row gap-[10px]">
            <AccountCircleIcon fontSize="small" className="text-gray-600" /> 
            <AccessTimeIcon fontSize="small" className="text-gray-600" /> 
            <CalendarMonthIcon fontSize="small" className="text-gray-600" />
        </div>
    )
}


const Home = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [visitData, setVisitData] = useState(null);

    const columns = [
        { Header: '', accessor: 'icons' },
        { Header: 'Visit Time', accessor: 'visitTime' },
        { Header: 'Status', accessor: 'status' },
        { Header: 'Client', accessor: 'client' },
        { Header: 'Client Class', accessor: 'clientClass' },
        { Header: 'Caregiver', accessor: 'caregiver' },
        { Header: 'Service', accessor: 'service' },
        { Header: 'Admin', accessor: 'admin' },
    ];

    const data = [
        { icons:<IconsLayout /> , date: '2025-02-26', visitTime: '5:45am - 11:15am', status: 'Unassigned', client: 'Stewart, Martha', clientClass: 'Medicaid and VA', caregiver: 'Unassigned', service: '$28.12/hour', admin: '[None Set]',  },
        {icons:<IconsLayout/> , date: '2025-02-26', visitTime: '7:00am - 10:00am', status: 'Unassigned', client: 'Pacino, Al', clientClass: '[None Set]', caregiver: 'Unassigned', service: '$16.76/hour', admin: '[None Set]' },
        {icons:<IconsLayout/> , date: '2025-02-27', visitTime: '8:00am - 12:00pm', status: 'Unassigned', client: 'Doe, Jane', clientClass: 'Medicaid', caregiver: 'Unassigned', service: '$18.00/hour', admin: '[None Set]' },
        {icons:<IconsLayout/> , date: '2025-02-27', visitTime: '9:30am - 1:30pm', status: 'Unassigned', client: 'Doe, John', clientClass: 'Private Pay', caregiver: 'Unassigned', service: '$20.50/hour', admin: 'Michael Brown' },
        {icons:<IconsLayout/> , date: '2025-02-28', visitTime: '10:00am - 2:00pm', status: 'Unassigned', client: 'White, Walter', clientClass: 'VA', caregiver: 'Unassigned', service: '$25.00/hour', admin: '[None Set]' },
        {icons:<IconsLayout/> , date: '2025-03-01', visitTime: '1:00pm - 5:00pm', status: 'Unassigned', client: 'Snow, Jon', clientClass: 'Medicaid', caregiver: 'Unassigned', service: '$22.30/hour', admin: 'Tyrion Lannister' },
        {icons:<IconsLayout/> , date: '2025-03-02', visitTime: '3:00pm - 6:00pm', status: 'Unassigned', client: 'Lannister, Cersei', clientClass: 'Private Pay', caregiver: 'Unassigned', service: '$30.00/hour', admin: '[None Set]' },
        {icons:<IconsLayout/> , date: '2025-03-03', visitTime: '4:00pm - 8:00pm', status: 'Unassigned', client: 'Potter, Harry', clientClass: 'McC', caregiver: 'Unassigned', service: '$19.75/hour', admin: 'Dumbledore, Albus' },
        {icons:<IconsLayout/> , date: '2025-03-04', visitTime: '7:00am - 12:00pm', status: 'Unassigned', client: 'Skywalker, Luke', clientClass: 'VA', caregiver: 'Unassigned', service: '$26.50/hour', admin: '[None Set]' },
        {icons:<IconsLayout/> , date: '2025-03-05', visitTime: '9:00am - 1:00pm', status: 'Unassigned', client: 'Solo, Han', clientClass: 'Private Pay', caregiver: 'Unassigned', service: '$24.00/hour', admin: 'Leia Organa' },
    ];

    const onVisitTimeClick = (row) => {
        setVisitData(row);
        setIsModalOpen(true);
    };
    const handleAssignCaregiver = (row) => {
        alert(`asign caregiver to ${row.client}`);
        //logic to show a pop up to assign caregiver
    }

    return (
        <>
            <VisitPop isModalOpen={isModalOpen} onClose={() => setIsModalOpen(false)} visitData={visitData} />
            <div className="h-[65vh] overflow-y-auto px-[30px] py-[10px]">
                <DataTable columns={columns} data={data} pageName={'open visits'} onVisitTimeClick={onVisitTimeClick} handleAssignCaregiver={handleAssignCaregiver}/>
            </div>
        </>
    );
};

export default Home;