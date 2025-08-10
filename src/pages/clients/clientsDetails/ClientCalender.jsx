import React, { useContext } from 'react'
import SchedulingCalender from '../../scheduling/scheduling';
import { useLocation } from 'react-router-dom';
import { ItemsContext } from '../../../api/FetchContextApi';

const clientVisits = [
  {
    id: 101,
    visitCode: 'CL001-DAY',
    date: '2025-06-23',
    time: '8:00 AM – 4:00 PM',
    type: 'Verified',
    totalMillage: '12.1',
    usedMillage: '10.0',
    visitDuration: '8h',
    caregiver: 'Gabriel Morgan',
    client: 'Sophia West',
    careType: 'Personal Care',
    clientAdmin: 'CA100',
    clientRegion: 'Region 10',
    clientClass: 'Class A',
    caregiverAdmin: 'CRA 100',
    caregiverRegion: 'Region GM',
    caregiverClass: 'Class Y',
    shiftType: { gap: '30min', color: 'Blue', code: 'DAY' }
  },
  {
    id: 102,
    visitCode: 'CL002-EVE',
    date: '2025-06-24',
    time: '4:30 PM – 10:30 PM',
    type: 'Completed',
    totalMillage: '10.5',
    usedMillage: '9.2',
    visitDuration: '6h',
    caregiver: 'Rachel Evans',
    client: 'Sophia West',
    careType: 'Companionship',
    clientAdmin: 'CA100',
    clientRegion: 'Region 10',
    clientClass: 'Class A',
    caregiverAdmin: 'CRA 101',
    caregiverRegion: 'Region RE',
    caregiverClass: 'Class W',
    shiftType: { gap: '30min', color: 'Green', code: 'EVE' }
  },
  {
    id: 103,
    visitCode: 'CL003-NOC',
    date: '2025-06-25',
    time: '11:00 PM – 7:00 AM',
    type: 'Scheduled',
    totalMillage: '13.0',
    usedMillage: '11.0',
    visitDuration: '8h',
    caregiver: 'Isaiah Lee',
    client: 'Sophia West',
    careType: 'Overnight Support',
    clientAdmin: 'CA100',
    clientRegion: 'Region 10',
    clientClass: 'Class A',
    caregiverAdmin: 'CRA 102',
    caregiverRegion: 'Region IL',
    caregiverClass: 'Class X',
    shiftType: { gap: '30min', color: 'Red', code: 'NOC' }
  },
  {
    id: 104,
    visitCode: 'CL004-DAY',
    date: '2025-06-26',
    time: '9:00 AM – 5:00 PM',
    type: 'Verified',
    totalMillage: '11.8',
    usedMillage: '10.5',
    visitDuration: '8h',
    caregiver: 'Chloe Turner',
    client: 'Sophia West',
    careType: 'Domestic Assistance',
    clientAdmin: 'CA100',
    clientRegion: 'Region 10',
    clientClass: 'Class A',
    caregiverAdmin: 'CRA 103',
    caregiverRegion: 'Region CT',
    caregiverClass: 'Class V',
    shiftType: { gap: '30min', color: 'Blue', code: 'DAY' }
  },
  {
    id: 105,
    visitCode: 'CL005-EVE',
    date: '2025-06-27',
    time: '4:00 PM – 10:00 PM',
    type: 'Inprogress',
    totalMillage: '9.9',
    usedMillage: '8.3',
    visitDuration: '6h',
    caregiver: 'Daniel Cooper',
    client: 'Sophia West',
    careType: 'Respite Care',
    clientAdmin: 'CA100',
    clientRegion: 'Region 10',
    clientClass: 'Class A',
    caregiverAdmin: 'CRA 104',
    caregiverRegion: 'Region DC',
    caregiverClass: 'Class U',
    shiftType: { gap: '30min', color: 'Green', code: 'EVE' }
  }
];

const caregiverVisits = [
  {
    id: 201,
    visitCode: 'CG001-DAY',
    date: '2025-06-23',
    time: '8:00 AM – 4:00 PM',
    type: 'Verified',
    totalMillage: '10.5',
    usedMillage: '9.2',
    visitDuration: '8h',
    caregiver: 'Natalie Brooks',
    client: 'Ethan James',
    careType: 'Personal Care',
    clientAdmin: 'CA200',
    clientRegion: 'Region 20',
    clientClass: 'Class B',
    caregiverAdmin: 'CRA 200',
    caregiverRegion: 'Region NB',
    caregiverClass: 'Class T',
    shiftType: { gap: '30min', color: 'Blue', code: 'DAY' }
  },
  {
    id: 202,
    visitCode: 'CG002-EVE',
    date: '2025-06-24',
    time: '4:30 PM – 10:30 PM',
    type: 'Scheduled',
    totalMillage: '8.4',
    usedMillage: '7.0',
    visitDuration: '6h',
    caregiver: 'Natalie Brooks',
    client: 'Ava Hernandez',
    careType: 'Companionship',
    clientAdmin: 'CA201',
    clientRegion: 'Region 21',
    clientClass: 'Class C',
    caregiverAdmin: 'CRA 200',
    caregiverRegion: 'Region NB',
    caregiverClass: 'Class T',
    shiftType: { gap: '30min', color: 'Green', code: 'EVE' }
  },
  {
    id: 203,
    visitCode: 'CG003-NOC',
    date: '2025-06-25',
    time: '11:00 PM – 7:00 AM',
    type: 'Completed',
    totalMillage: '13.2',
    usedMillage: '12.0',
    visitDuration: '8h',
    caregiver: 'Natalie Brooks',
    client: 'Noah Patel',
    careType: 'Medication Support',
    clientAdmin: 'CA202',
    clientRegion: 'Region 22',
    clientClass: 'Class D',
    caregiverAdmin: 'CRA 200',
    caregiverRegion: 'Region NB',
    caregiverClass: 'Class T',
    shiftType: { gap: '30min', color: 'Red', code: 'NOC' }
  },
  {
    id: 204,
    visitCode: 'CG004-DAY',
    date: '2025-06-26',
    time: '9:00 AM – 5:00 PM',
    type: 'Verified',
    totalMillage: '12.1',
    usedMillage: '10.8',
    visitDuration: '8h',
    caregiver: 'Natalie Brooks',
    client: 'Mia Chen',
    careType: 'Domestic Assistance',
    clientAdmin: 'CA203',
    clientRegion: 'Region 23',
    clientClass: 'Class E',
    caregiverAdmin: 'CRA 200',
    caregiverRegion: 'Region NB',
    caregiverClass: 'Class T',
    shiftType: { gap: '30min', color: 'Blue', code: 'DAY' }
  },
  {
    id: 205,
    visitCode: 'CG005-EVE',
    date: '2025-06-27',
    time: '4:00 PM – 10:00 PM',
    type: 'Inprogress',
    totalMillage: '9.0',
    usedMillage: '7.5',
    visitDuration: '6h',
    caregiver: 'Natalie Brooks',
    client: 'Liam Watson',
    careType: 'Respite Care',
    clientAdmin: 'CA204',
    clientRegion: 'Region 24',
    clientClass: 'Class F',
    caregiverAdmin: 'CRA 200',
    caregiverRegion: 'Region NB',
    caregiverClass: 'Class T',
    shiftType: { gap: '30min', color: 'Green', code: 'EVE' }
  }
];


const ClientCalender = () => {
  const {loading, allCaregivers, allClients, initialVisits, setInitialVisits, shiftTemplates} = useContext(ItemsContext);

  

  const location = useLocation();
  const pathSegments = location.pathname.split('/');
  const secondSegment = pathSegments[1]; 
  const fourthSegment  = pathSegments[3]; 
  const decodedName = decodeURIComponent(fourthSegment)
  const data = secondSegment === 'clients' ? clientVisits: caregiverVisits;
  const type = secondSegment === 'clients' ? 'clients': 'caregivers';
  return (
    <div className='max-h-[60vh]'>
      <SchedulingCalender type={type} data={data} name={decodedName} />
    </div>
    
  )
}

export default ClientCalender
