import React from 'react';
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

const Birthdays = () => {

    const columns = [
        { Header: '', accessor: 'icons' },
        { Header: 'Name', accessor: 'name' },
        { Header: 'Birth Date', accessor: 'date' },
        { Header: 'Age (Years)', accessor: 'age' },       
        { Header: 'Action', accessor: 'action' },
    ];
    const data = [
        { icons: <IconsLayout />, name: 'Alice Johnson', date: '1995-03-12', age: 29, action: <ActionLayout /> },
        { icons: <IconsLayout />, name: 'Bob Smith', date: '1988-07-25', age: 36, action: <ActionLayout /> },
        { icons: <IconsLayout />, name: 'Charlie Brown', date: '1990-11-05', age: 34, action: <ActionLayout /> },
        { icons: <IconsLayout />, name: 'Diana Prince', date: '1993-04-18', age: 31, action: <ActionLayout /> },
        { icons: <IconsLayout />, name: 'Ethan Hunt', date: '1985-09-10', age: 39, action: <ActionLayout /> },
        { icons: <IconsLayout />, name: 'Fiona Carter', date: '2000-02-28', age: 24, action: <ActionLayout /> },
        { icons: <IconsLayout />, name: 'George Evans', date: '1998-06-30', age: 26, action: <ActionLayout /> },
        { icons: <IconsLayout />, name: 'Hannah Green', date: '1991-12-14', age: 33, action: <ActionLayout /> },
        { icons: <IconsLayout />, name: 'Isaac Newton', date: '1975-01-04', age: 50, action: <ActionLayout /> },
        { icons: <IconsLayout />, name: 'Jasmine Lee', date: '1996-08-22', age: 28, action: <ActionLayout /> },
        { icons: <IconsLayout />, name: 'Kevin Adams', date: '1994-05-16', age: 30, action: <ActionLayout /> },
        { icons: <IconsLayout />, name: 'Laura Scott', date: '1992-10-03', age: 32, action: <ActionLayout /> },
        { icons: <IconsLayout />, name: 'Michael Baker', date: '1983-03-29', age: 41, action: <ActionLayout /> },
        { icons: <IconsLayout />, name: 'Natalie Perez', date: '1999-07-19', age: 25, action: <ActionLayout /> },
        { icons: <IconsLayout />, name: 'Oscar Freeman', date: '2001-11-08', age: 23, action: <ActionLayout /> },
        { icons: <IconsLayout />, name: 'Paul Richardson', date: '1980-04-25', age: 44, action: <ActionLayout /> },
        { icons: <IconsLayout />, name: 'Quincy Taylor', date: '1997-09-15', age: 27, action: <ActionLayout /> },
        { icons: <IconsLayout />, name: 'Rachel Wilson', date: '1989-02-10', age: 35, action: <ActionLayout /> },
        { icons: <IconsLayout />, name: 'Samuel Harris', date: '1982-06-05', age: 42, action: <ActionLayout /> },
        { icons: <IconsLayout />, name: 'Tina Anderson', date: '2003-12-25', age: 21, action: <ActionLayout /> },
    ];

    return (
        <div className="h-[65vh] overflow-y-auto px-[30px] py-[10px]">
            <DataTable columns={columns} pageName={'Birthdays'} data={data} />
        </div>
    )
}

export default Birthdays
