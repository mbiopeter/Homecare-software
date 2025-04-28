import React, { useState } from 'react'
import DataTable from '../../components/Table';
import { ToastContainer, toast } from 'react-toastify';
import NewIncidentPopup from '../../pages/clients/clientsDetails/popUps/NewIncidentPopup';

const TextArea = ({text}) => {
    return(
        <textarea id="message" name="message" rows="2" className="w-full min-w-[200px] p-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700 leading-relaxed transition duration-200 ease-in-out" placeholder="Enter your message...">{text}</textarea>
    )
}

const Incidents = () => {
    const [isNewIncidentPopupOpen, setIsNewIncidentPopupOpen] = useState(false);
    const [data, setData] = useState([
        { id:1, incidentType: 'Fall', date: '2025-03-01', time: '14:30', caregiverReport: <TextArea text='Resident slipped in the bathroom.'/>, actionsTaken: <TextArea text='Assisted to bed, checked for injuries.'/>, followUpRequired: <TextArea text='Yes, doctor evaluation scheduled.'/>, witnessReports: <TextArea text='Another resident saw the fall.' /> },
        { id:2, incidentType: 'Injury', date: '2025-03-02', time: '10:15', caregiverReport: <TextArea text='Minor cut while using wheelchair.'/>, actionsTaken: <TextArea text='Cleaned wound, applied bandage.'/>, followUpRequired: <TextArea text='No'/>, witnessReports: <TextArea text='Staff member present.' /> },
        { id:3, incidentType: 'Health Decline', date: '2025-03-03', time: '08:45', caregiverReport: <TextArea text='Increased fatigue, difficulty breathing.'/>, actionsTaken: <TextArea text='Monitored vitals, notified physician.'/>, followUpRequired: <TextArea text='Yes, further medical assessment.'/>, witnessReports: <TextArea text='No witnesses.' /> },
        { id:4, incidentType: 'Fall', date: '2025-03-04', time: '17:20', caregiverReport: <TextArea text='Tripped on carpet edge.'/>, actionsTaken: <TextArea text='Helped up, no visible injuries.'/>, followUpRequired: <TextArea text='Monitor for pain.'/>, witnessReports: <TextArea text='Housekeeper saw the incident.' /> },
        { id:5, incidentType: 'Injury', date: '2025-03-05', time: '12:00', caregiverReport: <TextArea text='Bruised arm after bumping into door.'/>, actionsTaken: <TextArea text='Applied ice pack.'/>, followUpRequired: <TextArea text='No'/>, witnessReports: <TextArea text='Resident reported incident.' /> }
    ]);

    const columns = [
        { Header: 'Incident Type', accessor: 'incidentType' },
        { Header: 'Date', accessor: 'date' },
        { Header: 'Time', accessor: 'time' },
        { Header: 'Caregiver Report', accessor: 'caregiverReport' },
        { Header: 'Actions Taken', accessor: 'actionsTaken' },
        { Header: 'Follow-up Required?', accessor: 'followUpRequired' },
        { Header: 'Witness Reports', accessor: 'witnessReports' },
        { Header: 'Action', accessor: 'save' }
    ];

    const handleOpenNewIncidentPopup = () => {
        setIsNewIncidentPopupOpen(true);
    };

    const handleCloseNewIncidentPopup = () => {
        setIsNewIncidentPopupOpen(false);
    };

    const handleSaveNewIncident = (newIncidentData) => {
        // Add new incident to the list with a new ID
        const newIncident = {
            id: data.length + 1,
            ...newIncidentData,
            caregiverReport: <TextArea text={newIncidentData.caregiverReport} />,
            actionsTaken: <TextArea text={newIncidentData.actionsTaken} />,
            followUpRequired: <TextArea text={newIncidentData.followUpRequired} />,
            witnessReports: <TextArea text={newIncidentData.witnessReports} />
        };
        setData([...data, newIncident]);
        toast.success("New incident added successfully!");
        setIsNewIncidentPopupOpen(false);
    };

    const handleOnSave = (id) => {
        toast.success("Item saved successfully!")
    }
    
    const hadleOnDelete = (id) => {
        const updatedData = data.filter(item => item.id !== id);
        setData(updatedData);
        toast.success("Item deleted successfully!")
    }

    return (
        <div className="w-full flex items-center justify-center px-[40px] py-[60px]">
            <div className="flex w-full flex-col shadow-lg rounded-[3px] border-[1px] border-gray-300">
                <DataTable 
                    columns={columns} 
                    data={data} 
                    pageName={'INCIDENTS'} 
                    handleOnSave={handleOnSave} 
                    hadleOnDelete={hadleOnDelete}
                    handleNew={handleOpenNewIncidentPopup}
                />
                
                {/* New Incident Popup */}
                {isNewIncidentPopupOpen && (
                    <div className="fixed inset-0 flex items-center justify-center z-[9999]">
                        <div className="fixed inset-0 bg-transparent backdrop-blur-xsm backdrop-brightness-30" onClick={handleCloseNewIncidentPopup}></div>
                        <div className="relative bg-white rounded-lg shadow-lg w-[500px] max-h-[90vh] overflow-y-auto z-[10000]">
                            <NewIncidentPopup 
                                onClose={handleCloseNewIncidentPopup} 
                                onSave={handleSaveNewIncident} 
                            />
                        </div>
                    </div>
                )}
            </div>
            <ToastContainer />
        </div>
    )
}

export default Incidents