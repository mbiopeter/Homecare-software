import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import DataTable from '../../components/Table';
import { Button as MuiButton } from "@mui/material";
import { FileDownload } from "@mui/icons-material";
const TextArea = ({text}) => {
    return(
        <textarea id="message" name="message" rows="2" className="w-full min-w-[200px] p-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700 leading-relaxed transition duration-200 ease-in-out" placeholder="Enter your message...">{text}</textarea>
    )
}



const Button = ({ text, onClick }) => {
    return (
        <MuiButton 
            onClick={onClick} 
            variant="contained" 
            color="primary" 
            startIcon={<FileDownload />}
        >
            {text}
        </MuiButton>
    );
};

const NotesList = () => {

const columns = [
    { Header: 'Chronological List of All Notes', accessor: 'notes' },
    { Header: 'Tagging System', accessor: 'tags' },
    { Header: 'Export Notes Option', accessor: 'exportOption' },
    { Header: 'Caregiver Signature on Notes', accessor: 'caregiverSignature' },
    { Header: 'Action', accessor: 'save' }
];

const rows = [
    { 
        id: 1, 
        date: '2025-04-01',
        notes: <TextArea text='Patient had a restless night, required extra comfort measures.'/>, 
        tags: <TextArea text='#Restlessness #NightCare' />, 
        exportOption: <Button text='Export' />, 
        caregiverSignature: <TextArea text='Signed by: Nurse Amy' />
    },
    { 
        id: 2, 
        date: '2025-04-02',
        notes: <TextArea text='Resident refused medication, required encouragement.'/>, 
        tags: <TextArea text=' #MedicationRefusal #Encouragement' />, 
        exportOption: <Button text='Export' />, 
        caregiverSignature: <TextArea text='Signed by: Caregiver John' />
    },
    { 
        id: 3, 
        date: '2025-04-03',
        notes: <TextArea text='Patient participated in group therapy and seemed engaged.'/>, 
        tags: <TextArea text=' #GroupTherapy #PositiveResponse' />, 
        exportOption: <Button text='Export' />, 
        caregiverSignature: <TextArea text='Signed by: Therapist Lisa' />
    },
    { 
        id: 4, 
        date: '2025-04-04',
        notes: <TextArea text='Minor fall, no visible injuries, monitored closely.'/>, 
        tags: <TextArea text=' #MinorFall #Monitoring' />, 
        exportOption: <Button text='Export' />, 
        caregiverSignature: <TextArea text='Signed by: Nurse Ryan' />
    },
    { 
        id: 5, 
        date: '2025-04-05',
        notes: <TextArea text='Resident enjoyed an afternoon walk in the garden.'/>, 
        tags: <TextArea text=' #OutdoorWalk #Wellbeing' />, 
        exportOption: <Button text='Export' />, 
        caregiverSignature: <TextArea text='Signed by: Caregiver Emily' />
    }
];


const [data, setData] =  useState(rows)

const handleOnSave = (id) => {
        toast.success("Item saved successfully!")
    }
    
    const hadleOnDelete = (id) => {
        const updatedData = data.filter(item => item.id !== id);
        setData(updatedData);
        toast.success("Item deleted successfully!")
    }

    return (
        <div className={`overflow-auto h-[70vh] w-full mt-5 overflow-y-auto  px-[30px] py-[10px] shadow-2xl border-[1px] border-[#ddd] rounded-[10px]`}>
            <ToastContainer />
            <DataTable columns={columns} data={data} pageName={'NOTES LIST'} handleOnSave={handleOnSave} hadleOnDelete={hadleOnDelete}/>        
        </div>
    )
}

export default NotesList
