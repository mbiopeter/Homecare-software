import React, { useState, useEffect } from 'react';
import DataTable from '../../components/Table';
import BarChartComponent from '../../components/graphs/BarChart';
import LineChartComponent from '../../components/graphs/LineChart';
import { useLocation } from 'react-router-dom';

const Reports = () => {
    const [columns, setColumns] = useState([]);
    const [data, setData] = useState([]);
    const [title, setTitle] = useState('');
    const [monthlyReporstCompleted, setMonthlyReporstCompleted] = useState({});
    const [monthlyAdmissionsData, setMonthlyAdmissionsData] = useState({});

    const location = useLocation();
    const pathSegments = location.pathname.split('/');
    const reportCategory = pathSegments.length > 3 ? pathSegments[3] :null;

    // Report data configurations
    const reportDetails = [
        {
            name: 'monthly',
            title:'monthly report',
            reportsCompleted:{
                labels: ['January', 'February', 'March', 'April'],
                datasetLabel: 'Monthly Reports Completed',
                data: [30, 45, 25, 50]
            },
            patientAdminsions:{
                labels: [
                    'January', 'February', 'March', 'April', 'May', 'June', 'July',
                    'August', 'September', 'October', 'November', 'December'
                ],
                datasetLabel: 'Monthly Patient Admissions',
                data: [120, 115, 130, 125, 140, 135, 150, 160, 155, 170, 165, 180]
            },
            col: [
                { Header: 'Report ID', accessor: 'reportId' },
                { Header: 'Patient Name', accessor: 'patientName' },
                { Header: 'Visit Date', accessor: 'visitDate' },
                { Header: 'Visit Type', accessor: 'visitType' },
                { Header: 'Diagnosis Code', accessor: 'diagnosisCode' },
                { Header: 'Date', accessor: 'date' }
            ],
            dat: [
                { reportId: 'RPT001', patientName: 'John Doe', visitDate: '2025-03-01', visitType: 'Routine Checkup', diagnosisCode: 'Z00.00', date: '2025-03-01' },
                { reportId: 'RPT002', patientName: 'Jane Doe', visitDate: '2025-03-02', visitType: 'Follow-up', diagnosisCode: 'R50.9', date: '2025-03-02' },
                { reportId: 'RPT003', patientName: 'Robert Brown', visitDate: '2025-03-03', visitType: 'Emergency', diagnosisCode: 'S50.9', date: '2025-03-03' },
                { reportId: 'RPT004', patientName: 'Emily White', visitDate: '2025-03-04', visitType: 'Annual Checkup', diagnosisCode: 'Z00.00', date: '2025-03-04' },
                { reportId: 'RPT005', patientName: 'Michael Green', visitDate: '2025-03-05', visitType: 'Consultation', diagnosisCode: 'J10.1', date: '2025-03-05' },
                { reportId: 'RPT006', patientName: 'Sarah Black', visitDate: '2025-03-06', visitType: 'Routine Checkup', diagnosisCode: 'Z00.00', date: '2025-03-06' },
                { reportId: 'RPT007', patientName: 'David Lee', visitDate: '2025-03-07', visitType: 'Follow-up', diagnosisCode: 'I10', date: '2025-03-07' },
                { reportId: 'RPT008', patientName: 'Laura Kim', visitDate: '2025-03-08', visitType: 'Emergency', diagnosisCode: 'E11.9', date: '2025-03-08' },
                { reportId: 'RPT009', patientName: 'James White', visitDate: '2025-03-09', visitType: 'Annual Checkup', diagnosisCode: 'Z00.00', date: '2025-03-09' },
                { reportId: 'RPT010', patientName: 'Patricia Jones', visitDate: '2025-03-10', visitType: 'Consultation', diagnosisCode: 'M54.5', date: '2025-03-10' }
            ]
        },
        {
            name: 'payroll',
            title:'payroll report',
            reportsCompleted:{
                labels: ['January', 'February', 'March', 'April'],
                datasetLabel: 'Monthly Reports Completed',
                data: [32, 42, 16, 68]
            },
            patientAdminsions:{
                labels: [
                    'January', 'February', 'March', 'April', 'May', 'June', 'July',
                    'August', 'September', 'October', 'November', 'December'
                ],
                datasetLabel: 'Monthly Patient Admissions',
                data: [60, 73, 81, 115, 134, 122, 110, 145, 166, 189, 133, 176]
            },
            col: [
                { Header: 'Report ID', accessor: 'reportId' },
                { Header: 'Employee Name', accessor: 'employeeName' },
                { Header: 'Hours Worked', accessor: 'hoursWorked' },
                { Header: 'Hourly Rate', accessor: 'hourlyRate' },
                { Header: 'Total Pay', accessor: 'totalPay' },
                { Header: 'Date', accessor: 'date' }
            ],
            dat: [
                { reportId: 'RPT006', employeeName: 'Dr. Smith', hoursWorked: 160, hourlyRate: 100, totalPay: 16000, date: '2025-03-06' },
                { reportId: 'RPT007', employeeName: 'Dr. Williams', hoursWorked: 150, hourlyRate: 95, totalPay: 14250, date: '2025-03-07' },
                { reportId: 'RPT008', employeeName: 'Dr. Adams', hoursWorked: 170, hourlyRate: 105, totalPay: 17850, date: '2025-03-08' },
                { reportId: 'RPT009', employeeName: 'Dr. Johnson', hoursWorked: 160, hourlyRate: 110, totalPay: 17600, date: '2025-03-09' },
                { reportId: 'RPT010', employeeName: 'Dr. Lee', hoursWorked: 155, hourlyRate: 98, totalPay: 15190, date: '2025-03-10' },
                { reportId: 'RPT011', employeeName: 'Dr. Brown', hoursWorked: 165, hourlyRate: 102, totalPay: 16830, date: '2025-03-11' },
                { reportId: 'RPT012', employeeName: 'Dr. Davis', hoursWorked: 160, hourlyRate: 99, totalPay: 15840, date: '2025-03-12' },
                { reportId: 'RPT013', employeeName: 'Dr. Wilson', hoursWorked: 150, hourlyRate: 96, totalPay: 14400, date: '2025-03-13' },
                { reportId: 'RPT014', employeeName: 'Dr. Moore', hoursWorked: 175, hourlyRate: 107, totalPay: 18725, date: '2025-03-14' },
                { reportId: 'RPT015', employeeName: 'Dr. Taylor', hoursWorked: 160, hourlyRate: 100, totalPay: 16000, date: '2025-03-15' }
            ]
        },
        {
            name: 'missed',
            title:'missed visits report',
            reportsCompleted:{
                labels: ['January', 'February', 'March', 'April'],
                datasetLabel: 'Monthly Reports Completed',
                data: [15, 24, 14, 25]
            },
            patientAdminsions:{
                labels: [
                    'January', 'February', 'March', 'April', 'May', 'June', 'July',
                    'August', 'September', 'October', 'November', 'December'
                ],
                datasetLabel: 'Monthly Patient Admissions',
                data: [232, 234, 534, 132, 234, 344, 123, 422, 132, 123, 234, 345]
            },
            col: [
                { Header: 'Report ID', accessor: 'reportId' },
                { Header: 'Patient Name', accessor: 'patientName' },
                { Header: 'Scheduled Date', accessor: 'scheduledDate' },
                { Header: 'Missed Reason', accessor: 'missedReason' },
                { Header: 'Rescheduled Date', accessor: 'rescheduledDate' },
                { Header: 'Date', accessor: 'date' }
            ],
            dat: [
                { reportId: 'RPT011', patientName: 'Linda Gray', scheduledDate: '2025-03-01', missedReason: 'No-show', rescheduledDate: '2025-03-10', date: '2025-03-01' },
                { reportId: 'RPT012', patientName: 'Samuel White', scheduledDate: '2025-03-02', missedReason: 'Cancellation', rescheduledDate: '2025-03-12', date: '2025-03-02' },
                { reportId: 'RPT013', patientName: 'Olivia Blue', scheduledDate: '2025-03-03', missedReason: 'Emergency', rescheduledDate: '2025-03-15', date: '2025-03-03' },
                { reportId: 'RPT014', patientName: 'Matthew Black', scheduledDate: '2025-03-04', missedReason: 'Travel', rescheduledDate: '2025-03-18', date: '2025-03-04' },
                { reportId: 'RPT015', patientName: 'Sophia Green', scheduledDate: '2025-03-05', missedReason: 'Health Issues', rescheduledDate: '2025-03-20', date: '2025-03-05' },
                { reportId: 'RPT016', patientName: 'Liam Red', scheduledDate: '2025-03-06', missedReason: 'No-show', rescheduledDate: '2025-03-22', date: '2025-03-06' },
                { reportId: 'RPT017', patientName: 'Emma Yellow', scheduledDate: '2025-03-07', missedReason: 'Cancellation', rescheduledDate: '2025-03-25', date: '2025-03-07' },
                { reportId: 'RPT018', patientName: 'Noah Purple', scheduledDate: '2025-03-08', missedReason: 'Health Issues', rescheduledDate: '2025-03-28', date: '2025-03-08' },
                { reportId: 'RPT019', patientName: 'Ava Pink', scheduledDate: '2025-03-09', missedReason: 'No-show', rescheduledDate: '2025-04-01', date: '2025-03-09' },
                { reportId: 'RPT020', patientName: 'Mason Gray', scheduledDate: '2025-03-10', missedReason: 'Unforeseen Circumstances', rescheduledDate: '2025-04-05', date: '2025-03-10' }
            ]
        },
        {
            name: 'patient',
            title:'patient satisfaction report',
            reportsCompleted:{
                labels: ['January', 'February', 'March', 'April'],
                datasetLabel: 'Monthly Reports Completed',
                data: [32, 56, 13, 23]
            },
            patientAdminsions:{
                labels: [
                    'January', 'February', 'March', 'April', 'May', 'June', 'July',
                    'August', 'September', 'October', 'November', 'December'
                ],
                datasetLabel: 'Monthly Patient Admissions',
                data: [532, 233, 231, 532, 234, 133, 423, 532, 239, 170, 435, 180]
            },
            col: [
                { Header: 'Patient ID', accessor: 'patientId' },
                { Header: 'Patient Name', accessor: 'patientName' },
                { Header: 'Age', accessor: 'age' },
                { Header: 'Gender', accessor: 'gender' },
                { Header: 'Contact', accessor: 'contact' },
                { Header: 'Date', accessor: 'date' }
            ],
            dat: [
                { patientId: 'P001', patientName: 'John Doe', age: 30, gender: 'Male', contact: '123-456-7890', date: '2025-03-01' },
                { patientId: 'P002', patientName: 'Jane Doe', age: 28, gender: 'Female', contact: '234-567-8901', date: '2025-03-02' },
                { patientId: 'P003', patientName: 'Robert Brown', age: 45, gender: 'Male', contact: '345-678-9012', date: '2025-03-03' },
                { patientId: 'P004', patientName: 'Emily White', age: 38, gender: 'Female', contact: '456-789-0123', date: '2025-03-04' },
                { patientId: 'P005', patientName: 'Michael Green', age: 50, gender: 'Male', contact: '567-890-1234', date: '2025-03-05' },
                { patientId: 'P006', patientName: 'Sarah Black', age: 60, gender: 'Female', contact: '678-901-2345', date: '2025-03-06' },
                { patientId: 'P007', patientName: 'David Lee', age: 35, gender: 'Male', contact: '789-012-3456', date: '2025-03-07' },
                { patientId: 'P008', patientName: 'Laura Kim', age: 25, gender: 'Female', contact: '890-123-4567', date: '2025-03-08' },
                { patientId: 'P009', patientName: 'James White', age: 40, gender: 'Male', contact: '901-234-5678', date: '2025-03-09' },
                { patientId: 'P010', patientName: 'Patricia Jones', age: 55, gender: 'Female', contact: '012-345-6789', date: '2025-03-10' }
            ]
        }
    ];


    useEffect(() => {
        const report = reportDetails.find(item => item.name === reportCategory);
        if (report) {
            setColumns(report.col);
            setData(report.dat);
            setTitle(report.title);
            setMonthlyReporstCompleted(report.reportsCompleted);
            setMonthlyAdmissionsData(report.patientAdminsions);
        }
    }, [reportCategory]);

    return (
        <div className="h-[70vh] px-[20px] flex flex-row gap-[20px]">
            <div className="w-[60%] h-full overflow-auto my-[30px] shadow-sm border-[1px] border-[#ddd] rounded-[10px]">
                {data.length > 0 && <DataTable columns={columns} data={data} pageName={title} />}
            </div>
            <div className="w-[37%] flex flex-col gap-[10px] h-full overflow-auto my-[30px]">
                <div className="h-1/2 p-[10px] overflow-auto shadow-sm border-[1px] border-[#ddd] rounded-[10px]">
                    <BarChartComponent
                        labels={monthlyReporstCompleted.labels}
                        datasetLabel={monthlyReporstCompleted.datasetLabel}
                        data={monthlyReporstCompleted.data}
                    />
                </div>
                <div className="h-1/2 p-[10px] overflow-auto shadow-sm border-[1px] border-[#ddd] rounded-[10px]">
                    <LineChartComponent
                        labels={monthlyAdmissionsData.labels}
                        datasetLabel={monthlyAdmissionsData.datasetLabel}
                        data={monthlyAdmissionsData.data}
                    />
                </div>
            </div>
        </div>
    );
};

export default Reports;
