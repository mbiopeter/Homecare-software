import React, { useState } from 'react';
import DataTable from '../../components/Table';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import VisitPop from '../../components/dashboard/VisitPop';
import { useNavigate } from 'react-router-dom';

const IconsLayout = () => {
    return (
        <div className="flex justify-center flex-row gap-[10px]">
            <AccountCircleIcon fontSize="small" className="text-gray-600" /> 
            <AccessTimeIcon fontSize="small" className="text-gray-600" /> 
            <CalendarMonthIcon fontSize="small" className="text-gray-600" />
        </div>
    );
};

const Apply = () => {
        const [showVisits, setShowVisits] = useState(false);
        const [visitData, setVisitData] = useState(null);

    const columns = [
        { Header: '', accessor: 'icons' },
        { Header: 'Application Date', accessor: 'visitTime' },
        { Header: 'Status', accessor: 'status' },
        { Header: 'Applicant', accessor: 'client' },
        { Header: 'Experience Level', accessor: 'clientClass' },
        { Header: 'Position', accessor: 'caregiver' },
        { Header: 'Requested Salary', accessor: 'service' },
        { Header: 'Recruiter', accessor: 'admin' },
    ];

    const data = [
        { icons:<IconsLayout />, date: '2025-02-26', visitTime: '5:45am - 11:15am', status: 'Pending', client: 'Stewart, Martha', clientClass: '3-5 Years', caregiver: 'Home Health Aide', service: '$28.12/hour', admin: 'David Smith' },
        { icons:<IconsLayout />, date: '2025-02-26', visitTime: '7:00am - 10:00am', status: 'Denied', client: 'Pacino, Al', clientClass: '[None Set]', caregiver: 'Personal Care Assistant', service: '$16.76/hour', admin: '[None Set]' },
        { icons:<IconsLayout />, date: '2025-02-27', visitTime: '8:00am - 12:00pm', status: 'Pending', client: 'Doe, Jane', clientClass: '1-2 Years', caregiver: 'Certified Nursing Assistant', service: '$18.00/hour', admin: 'Sarah Connor' },
        { icons:<IconsLayout />, date: '2025-02-27', visitTime: '9:30am - 1:30pm', status: 'Interview Scheduled', client: 'Doe, John', clientClass: '5+ Years', caregiver: 'Registered Nurse', service: '$20.50/hour', admin: 'Michael Brown' },
        { icons:<IconsLayout />, date: '2025-02-28', visitTime: '10:00am - 2:00pm', status: 'Approved', client: 'White, Walter', clientClass: '2-3 Years', caregiver: 'Personal Care Assistant', service: '$25.00/hour', admin: 'Anna Taylor' },
        { icons:<IconsLayout />, date: '2025-03-01', visitTime: '1:00pm - 5:00pm', status: 'Denied', client: 'Snow, Jon', clientClass: '0-1 Year', caregiver: 'Home Health Aide', service: '$22.30/hour', admin: 'Tyrion Lannister' },
        { icons:<IconsLayout />, date: '2025-03-02', visitTime: '3:00pm - 6:00pm', status: 'Pending', client: 'Lannister, Cersei', clientClass: '10+ Years', caregiver: 'Registered Nurse', service: '$30.00/hour', admin: '[None Set]' },
        { icons:<IconsLayout />, date: '2025-03-03', visitTime: '4:00pm - 8:00pm', status: 'Interview Scheduled', client: 'Potter, Harry', clientClass: '1-2 Years', caregiver: 'Licensed Practical Nurse', service: '$19.75/hour', admin: 'Dumbledore, Albus' },
        { icons:<IconsLayout />, date: '2025-03-04', visitTime: '7:00am - 12:00pm', status: 'Approved', client: 'Skywalker, Luke', clientClass: '3-5 Years', caregiver: 'Certified Nursing Assistant', service: '$26.50/hour', admin: 'Clark Kent' },
        { icons:<IconsLayout />, date: '2025-03-05', visitTime: '9:00am - 1:00pm', status: 'Pending', client: 'Solo, Han', clientClass: '2-3 Years', caregiver: 'Home Health Aide', service: '$24.00/hour', admin: 'Leia Organa' },
    ];

    const onVisitTimeClick = (row) => {
        setVisitData(row);
        setShowVisits(true);
    };

    const handleAssignCaregiver = (row) => {
        alert(`Review application for ${row.client}`);
        console.log(row);
        //logic to show a pop up to review application
    }

    const navigate = useNavigate();

    const handleOpenNewClientCard = () => {
        navigate('/apply-online');
    }

    
    return (
        <>
        <VisitPop isOpen={showVisits} visitData={visitData} onClose={() => setShowVisits(false)} />
        <div className="h-[65vh] overflow-y-auto px-[30px] py-[10px]">
            <DataTable columns={columns} data={data} pageName={'Apply Online'} onVisitTimeClick={onVisitTimeClick} handleAssignCaregiver={handleAssignCaregiver} handleNew={handleOpenNewClientCard} />
        </div>
        </>
    );
};

export default Apply;