import React, { useContext, useEffect, useState } from 'react';
import { Edit as EditIcon, Save as SaveIcon, Shield as ShieldIcon } from '@mui/icons-material';
import InfoIcon from '@mui/icons-material/Info';
import { useParams } from 'react-router-dom';

import MobileLogin from '../../clients/MobileLogin';
import { getGlobalCaregiverDetails, VisitsContext } from '../../../api/FetchContextApi';
import { RetroModal } from '../../../components/RetroModal';
import { ToastModal } from '../../../components/ToastModal';
import axios from 'axios';
import Loader from '../../../components/Loader';

const CareGiverProfile = () => {
  const [active,setActive] = useState('Personal');
  const { clientId } = useParams();

  const { fetchCaregiversDetails, loading } = useContext(VisitsContext);

    useEffect(() => {
        fetchCaregiversDetails();
    },[clientId])

  const allCaregiverDetails = getGlobalCaregiverDetails();

  const [selectedCaregiver, setSelectedCaregiver] = useState({});

  useEffect(() => {
      const Caregiver = allCaregiverDetails?.find(
          (c) => String(c.caregiverId) === String(clientId)
      );
      setSelectedCaregiver(Caregiver || {});
  }, [clientId, allCaregiverDetails]);

  const renderComponent =() => {
    return(
      active === 'Personal' ? <PersonalInformation selectedCaregiver={selectedCaregiver} />:
      active === 'ClockInCare' ? <ClockInCareInformation selectedCaregiver={selectedCaregiver} />:
      active === 'Account' ? <MobileLogin selectedCaregiver={selectedCaregiver} />:
      null
    )
  }
  return (
    loading ? 
      <div className='w-full h-[70vh] flex items-center justify-center'>
        <Loader/>
      </div>:
      <div className='flex flex-col w-full'>

        <div className='w-full sticky top-0 z-3 flex overflow-x-auto whitespace-nowrap retro-tab-container flex-row'>
          <div className='relative' onClick={() => setActive('Personal')}>
              <span className={`px-3 py-1 font-medium cursor-pointer dark-blue-text whitespace-nowrap text-xs ${ active === 'Personal' ? 'retro-tab-active text-white' : 'retro-tab-inactive'}`}>Personal Information</span>
          </div>
          <div className='relative' onClick={() => setActive('ClockInCare')}>
              <span className={`px-3 py-1 font-medium cursor-pointer dark-blue-text whitespace-nowrap text-xs ${ active === 'ClockInCare' ? 'retro-tab-active text-white' : 'retro-tab-inactive'}`}>ClockInCare Information</span>
          </div>
          <div className='relative' onClick={() => setActive('Account')}>
              <span className={`px-3 py-1 font-medium cursor-pointer dark-blue-text whitespace-nowrap text-xs ${ active === 'Account' ? 'retro-tab-active text-white' : 'retro-tab-inactive'}`}>Account Information</span>
          </div>
        </div>

        <div className='p-2'>
          {renderComponent()}
        </div>

      </div>
  )
}

export default CareGiverProfile


const PersonalInformation = ({ selectedCaregiver }) => {
  const {clientId} = useParams();
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ]

  const parseDOB = (dobString) => {
    if (!dobString) {
      return { age: "N/A", dobMonth: "N/A", dobDay: "N/A", dobYear: "N/A" }
    }

    const dob = new Date(dobString)
    if (isNaN(dob)) {
      console.error("Invalid DOB:", dobString)
      return { age: "N/A", dobMonth: "N/A", dobDay: "N/A", dobYear: "N/A" }
    }

    const now = new Date()
    let age = now.getFullYear() - dob.getFullYear()
    const hasHadBirthdayThisYear =
      now.getMonth() > dob.getMonth() ||
      (now.getMonth() === dob.getMonth() && now.getDate() >= dob.getDate())
    if (!hasHadBirthdayThisYear) age--

    const dobMonth = months[dob.getMonth()]
    const dobDay = dob.getDate()
    const dobYear = dob.getFullYear()

    return { age, dobMonth, dobDay, dobYear }
  }

  const [editing, setEditing] = useState(false)
  const [data, setData] = useState({})
  const [profileImage, setProfileImage] = useState(null)

  useEffect(() => {
    const { age, dobMonth, dobDay, dobYear } = parseDOB(selectedCaregiver?.dateOfBirth)

    setData({
      firstName: selectedCaregiver?.firstName || "N/A",
      middleInitial: selectedCaregiver?.middleName || "N/A",
      lastName: selectedCaregiver?.lastName || "N/A",
      goesBy: selectedCaregiver?.userName || "N/A",
      gender: selectedCaregiver?.gender || "N/A",
      dob:selectedCaregiver?.dateOfBirth,
      dobMonth,
      dobDay,
      dobYear,
      age,
      ethnicity: selectedCaregiver?.race || "N/A",
      licenseNumber: "xxxxxxx",
      dlIssueMonth: "",
      dlIssueDay: "",
      dlIssueYear: ""
    })
  }, [selectedCaregiver])

  const handleChange = (e) => {
    const { name, value } = e.target
    setData(prev => ({ ...prev, [name]: value }))
  }

  const toggleEdit = () => {
    setEditing(!editing)
  }

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) setProfileImage(URL.createObjectURL(file))
  }

  const cleanObject = (obj) => {
    if (!obj || typeof obj !== 'object') return obj;

    return Object.entries(obj).reduce((acc, [key, value]) => {
      if (Array.isArray(value)) {
        const cleanedArray = value
          .map(item => (typeof item === 'object' ? cleanObject(item) : item))
          .filter(item => item !== null && item !== undefined && item !== '' && item !== 'N/A');

        if (cleanedArray.length) acc[key] = cleanedArray;
      } else if (typeof value === 'object') {
        const cleanedValue = cleanObject(value);
        if (cleanedValue && Object.keys(cleanedValue).length) acc[key] = cleanedValue;
      } else if (value !== null && value !== undefined && value !== '' && value !== 'N/A') {
        acc[key] = value;
      }

      return acc;
    }, {});
  };

  const generateRequestBody = (data) => {
    const reqBody = {
      firstName: data.firstName,
      middleName: data.middleInitial,
      lastName: data.lastName,
      userName: data.goesBy,
      dateOfBirth: data.dob,
      gender: data.gender,
      caregiver: {
        race: data.ethnicity
      }
    };

    return cleanObject(reqBody);
  };

  const[loading, setLoading] = useState(false);
  const[showPopUp, setShowPopUp] = useState(false);
  const[popUpTitle, setPopUpTitle] = useState('');
  const[popUpMessage, setPopUpMessage] = useState('');

  const handleSaveEdits = async(e) => {
      setLoading(true);
      try{
          const reqBody = generateRequestBody(data);
          console.log('requestBody:',JSON.stringify(reqBody, null, 4));

          const response = await axios.patch(`https://api.clockincare.com/Caregiver/${clientId}`,reqBody, {
              headers: {
                  Authorization: `Bearer ${localStorage.getItem('token')}`
              }
          });
          if(response){
              setShowPopUp(true);
              setPopUpTitle('Caregiver Form');
              setPopUpMessage('Caregiver information updated successfully!');
          }
      }catch(error){
          console.log('error updating caregiver',error);
          setShowPopUp(true);
          setPopUpTitle('Caregiver Form');
          setPopUpMessage('Unable to update client information!');
      }finally{
          setLoading(false);
      }
      
  };

  return (
    <>
      {showPopUp &&<ToastModal
          title={popUpTitle}
          message={popUpMessage}
          onClose={() => setShowPopUp(false)}
      />}
      <div className="w-full mx-auto h-[65vh] overflow-auto border relative">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between p-2 mb-2 border-b background-color">
          <h2 className="text-lg font-semibold text-gray-800">Personal Information</h2>
          <button onClick={toggleEdit} className="retro-btn text-sm">
            EDIT
          </button>
        </div>

        <div className="flex gap-6 p-2">
          <div className="flex-1 space-y-4 text-sm text-gray-800">
            {/* First, Middle, Last, Goes By */}
            <div className="grid grid-cols-4 gap-4 items-center">
              <label>First Name</label>
              <div className="col-span-3">{data.firstName}</div>

              <label>Middle Initial</label>
              <div className="col-span-3">{data.middleInitial || "-"}</div>

              <label>Last Name</label>
              <div className="col-span-3">{data.lastName}</div>

              <label>Goes By</label>
              <div className="col-span-3">{data.goesBy || "-"}</div>
            </div>

            {/* Gender */}
            <div className="grid grid-cols-4 gap-4 items-center">
              <label>Gender</label>
              <div className="col-span-3">{data.gender}</div>
            </div>

            {/* DOB */}
            <div className="grid grid-cols-4 gap-4 items-center">
              <label>Date of Birth</label>
              <div className="col-span-3">
                {`${data.dobMonth} ${data.dobDay}, ${data.dobYear}`}
              </div>
            </div>

            {/* Age */}
            <div className="grid grid-cols-4 gap-4 items-center">
              <label>Entered Age</label>
              <div className="col-span-3">{data.age}</div>
            </div>

            {/* Ethnicity */}
            <div className="grid grid-cols-4 gap-4 items-center">
              <label>Ethnicity</label>
              <div className="col-span-3">{data.ethnicity || "-"}</div>
            </div>

            {/* DL Number */}
            <div className="grid grid-cols-4 gap-4 items-center">
              <label>Driver License Number</label>
              <div className="col-span-3 flex items-center gap-2">
                <span>{data.licenseNumber}</span>
                <ShieldIcon className="text-green-500" />
              </div>
            </div>

            {/* DL Issue Date */}
            <div className="grid grid-cols-4 gap-4 items-center">
              <label>DL Issue Date</label>
              <div className="col-span-3">
                {data.dlIssueMonth && data.dlIssueDay && data.dlIssueYear
                  ? `${data.dlIssueMonth} ${data.dlIssueDay}, ${data.dlIssueYear}`
                  : "-"}
              </div>
            </div>
          </div>
        </div>

        {editing && (
          <RetroModal
            open={editing}
            overlay={true}
            title="Edit Personal Information"
            onClose={toggleEdit}
            loading={loading}
            onSave={() => {
              handleSaveEdits();
              toggleEdit();
              /* toggleEdit() */
            }}>
            <div className="space-y-4">
              {/* First, Middle, Last, Goes By */}
              <div className="grid grid-cols-1 gap-4 items-center">
                <label>First Name</label>
                <input name="firstName" value={data.firstName} onChange={handleChange} className="retro-input" />

                <label>Middle Initial</label>
                <input name="middleInitial" value={data.middleInitial} onChange={handleChange} className="retro-input" />

                <label>Last Name</label>
                <input name="lastName" value={data.lastName} onChange={handleChange} className="retro-input" />

                <label>Goes By</label>
                <input name="goesBy" value={data.goesBy} onChange={handleChange} className="retro-input" />
              </div>

              {/* Gender */}
              <div className="grid grid-cols-4 gap-4 items-center">
                <label>Gender</label>
                <div className="col-span-3 flex gap-4 items-center">
                  <label className="flex items-center gap-1">
                    <input type="radio" name="gender" value="Female" checked={data.gender === "Female"} onChange={handleChange} className="retro-input" /> Female
                  </label>
                  <label className="flex items-center gap-1">
                    <input type="radio" name="gender" value="Male" checked={data.gender === "Male"} onChange={handleChange} className="retro-input" /> Male
                  </label>
                </div>
              </div>

              {/* DOB */}
              <div className="grid grid-cols-4 gap-4 items-center">
                <label>Date of Birth</label>
                <div className="col-span-3 flex gap-2 items-center">
                  <select name="dobMonth" value={data.dobMonth} onChange={handleChange} className="retro-input">
                    {months.map(m => <option key={m}>{m}</option>)}
                  </select>
                  <input name="dobDay" value={data.dobDay} onChange={handleChange} className="retro-input" />
                  <input name="dobYear" value={data.dobYear} onChange={handleChange} className="retro-input w-22" />
                </div>
              </div>

              {/* Age */}
              <div className="grid grid-cols-4 gap-4 items-center">
                <label>Entered Age</label>
                <input name="age" value={data.age} onChange={handleChange} className="retro-input col-span-3" />
              </div>

              {/* Ethnicity */}
              <div className="grid grid-cols-4 gap-4 items-center">
                <label>Ethnicity</label>
                <input name="ethnicity" value={data.ethnicity} onChange={handleChange} className="retro-input col-span-3" />
              </div>

              {/* DL Number */}
              <div className="grid grid-cols-4 gap-4 items-center">
                <label>Driver License Number</label>
                <input name="licenseNumber" value={data.licenseNumber} onChange={handleChange} className="retro-input col-span-3" />
              </div>

              {/* DL Issue Date */}
              <div className="grid grid-cols-4 gap-4 items-center">
                <label>DL Issue Date</label>
                <div className="col-span-3 flex gap-2 items-center">
                  <select name="dlIssueMonth" value={data.dlIssueMonth} onChange={handleChange} className="retro-input">
                    <option value="">Month</option>
                    {months.map(m => <option key={m}>{m}</option>)}
                  </select>
                  <input name="dlIssueDay" value={data.dlIssueDay} onChange={handleChange} className="w-14 retro-input" />
                  <input name="dlIssueYear" value={data.dlIssueYear} onChange={handleChange} className="w-20 retro-input" />
                </div>
              </div>
            </div>
          </RetroModal>
        )}
      </div>
    </>
  )
}



const ClockInCareInformation = ({ selectedCaregiver }) => {
  const {clientId} = useParams();
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ]

  const caregiverOptions = ["Companion", "Homemaker", "Personal Care", "Skilled Nurse"]

  const defaultData = {
    status: "N/A",
    caregiverClass: "Companion",
    applicationDate: { month: "January", day: "26", year: "2020" },
    interviewDate: { month: "February", day: "3", year: "2020" },
    hireDate: { month: "March", day: "7", year: "2020" },
    terminationDate: { month: "", day: "", year: "" },
    administrator: "Randy Scheduler",
    region: "N/A",
    referredBy: ""
  }

  const [editing, setEditing] = useState(false)
  const [data, setData] = useState(defaultData)

  useEffect(() => {
    if (selectedCaregiver) {
      setData(prev => ({
        ...prev,
        status: selectedCaregiver?.user?.chatStatus || prev?.status,
        region: selectedCaregiver.region || prev.region,
        referredBy: selectedCaregiver.user.referredBy || prev.referredBy
      }))
    }
  }, [selectedCaregiver])

  const handleChange = (field, value) => {
    setData(prev => ({ ...prev, [field]: value }))
  }

  const handleDateChange = (field, part, value) => {
    setData(prev => ({
      ...prev,
      [field]: { ...prev[field], [part]: value }
    }))
  }

  const toggleEdit = () => {
    setEditing(!editing)
  }

  const cleanObject = (obj) => {
    if (!obj || typeof obj !== 'object') return obj;
    return Object.entries(obj).reduce((acc, [key, value]) => {
      if (Array.isArray(value)) {
        const cleanedArray = value
          .map(item => (typeof item === 'object' ? cleanObject(item) : item))
          .filter(item => item !== null && item !== undefined && item !== '' && item !== 'N/A');
        if (cleanedArray.length) acc[key] = cleanedArray;
      } else if (typeof value === 'object') {
        const cleanedValue = cleanObject(value);
        if (cleanedValue && Object.keys(cleanedValue).length) acc[key] = cleanedValue;
      } else if (value !== null && value !== undefined && value !== '' && value !== 'N/A') {
        acc[key] = value;
      }
      return acc;
    }, {});
  };

  const generateRequestBody = (data) => {
    const reqBody = {
      firstName: data.firstName,
      caregiver: {
        race: data.ethnicity,
        hiredDate:data.hireDate,
        class:data.caregiverClass,
        applicationDate:data.createdAt,
      }
    };

    return cleanObject(reqBody);
  };

  const[loading, setLoading] = useState(false);
  const[showPopUp, setShowPopUp] = useState(false);
  const[popUpTitle, setPopUpTitle] = useState('');
  const[popUpMessage, setPopUpMessage] = useState('');

  const handleSaveEdits = async(e) => {
      setLoading(true);
      try{
          const reqBody = generateRequestBody(data);
          console.log('requestBody:',JSON.stringify(reqBody, null, 4));

          const response = await axios.patch(`https://api.clockincare.com/Caregiver/${clientId}`,reqBody, {
              headers: {
                  Authorization: `Bearer ${localStorage.getItem('token')}`
              }
          });
          if(response){
              setShowPopUp(true);
              setPopUpTitle('Caregiver Form');
              setPopUpMessage('Caregiver information updated successfully!');
          }
      }catch(error){
          console.log('error updating caregiver',error);
          setShowPopUp(true);
          setPopUpTitle('Caregiver Form');
          setPopUpMessage('Unable to update client information!');
      }finally{
          setLoading(false);
      }
      
  };

  const renderDateFields = (field) => (
    <>
      <select
        value={data[field].month}
        onChange={e => handleDateChange(field, "month", e.target.value)}
        className="retro-input">
        <option value="">Month</option>
        {months.map(m => (
          <option key={m} value={m}>{m}</option>
        ))}
      </select>
      <input
        value={data[field].day}
        onChange={e => handleDateChange(field, "day", e.target.value)}
        className="w-14 retro-input"/>
      <input
        value={data[field].year}
        onChange={e => handleDateChange(field, "year", e.target.value)}
        className="w-20 retro-input"/>
    </>
  )

  const renderDateDisplay = (field) => {
    const { month, day, year } = data[field]
    return month && day && year ? `${month} ${day}, ${year}` : "-"
  }

  return (
    <>
      {showPopUp &&<ToastModal
          title={popUpTitle}
          message={popUpMessage}
          onClose={() => setShowPopUp(false)}
      />}
      <div className="w-full mx-auto border h-[65vh] overflow-auto relative">
        <div className="flex justify-between items-center p-2 border-b background-color">
          <h2 className="text-[16px] font-semibold text-gray-800">
            ClockInCare Information
          </h2>
          <button onClick={toggleEdit} className="retro-btn text-sm">
            EDIT
          </button>
        </div>

        <div className="space-y-4 p-2 text-sm text-gray-800">
          {/* Status */}
          <div className="grid grid-cols-4 gap-4 items-center">
            <label>Status</label>
            <div className="col-span-3">{data?.status}</div>
          </div>

          {/* Caregiver Class */}
          <div className="grid grid-cols-4 gap-4 items-center">
            <label>Caregiver Class</label>
            <div className="col-span-3 flex items-center gap-2">
              <span>{data?.caregiverClass}</span>
            </div>
          </div>

          {/* Dates */}
          {[
            { label: "Application Date", key: "applicationDate", info: true },
            { label: "Interview Date", key: "interviewDate" },
            { label: "Hire Date", key: "hireDate", info: true },
            { label: "Termination Date", key: "terminationDate", info: true }
          ].map(({ label, key, info }) => (
            <div key={key} className="grid grid-cols-4 gap-4 items-center">
              <label className="flex items-center gap-1">
                {label} {info && <InfoIcon fontSize="small" className="text-blue-500" />}
              </label>
              <div className="col-span-3 flex gap-2 items-center">
                <span>{renderDateDisplay(key)}</span>
              </div>
            </div>
          ))}

          {/* Other Fields */}
          {[
            { label: "Administrator", key: "administrator" },
            { label: "Region", key: "region" },
            { label: "Referred By", key: "referredBy" }
          ].map(({ label, key }) => (
            <div key={key} className="grid grid-cols-4 gap-4 items-center">
              <label>{label}</label>
              <div className="col-span-3">{data[key] || "-"}</div>
            </div>
          ))}
        </div>

        {editing && (
          <RetroModal
            open={editing}
            onClose={toggleEdit}
            title="Edit ClockInCare Information"
            loading={loading}
            onSave={() => {
              handleSaveEdits();
            }}
            overlay={true}>
            <div className="space-y-4">
              {/* Status */}
              <div className="grid grid-cols-4 gap-4 items-center">
                <label>Status</label>
                <input
                  value={data.status}
                  onChange={e => handleChange("status", e.target.value)}
                  className="col-span-3 retro-input"/>
              </div>

              {/* Caregiver Class - single select */}
              <div className="grid grid-cols-4 gap-4 items-center">
                <label>Caregiver Class</label>
                <select
                  value={data.caregiverClass}
                  onChange={e => handleChange("caregiverClass", e.target.value)}
                  className="col-span-3 retro-input">
                  {caregiverOptions.map(name => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Dates */}
              {[
                { label: "Application Date", key: "applicationDate", info: true },
                { label: "Interview Date", key: "interviewDate" },
                { label: "Hire Date", key: "hireDate", info: true },
                { label: "Termination Date", key: "terminationDate", info: true }
              ].map(({ label, key, info }) => (
                <div key={key} className="grid grid-cols-4 gap-4 items-center">
                  <label className="flex items-center gap-1">
                    {label} {info && <InfoIcon fontSize="small" className="text-blue-500" />}
                  </label>
                  <div className="col-span-3 flex gap-2 items-center">
                    {renderDateFields(key)}
                  </div>
                </div>
              ))}

              {/* Other Fields */}
              {[
                { label: "Administrator", key: "administrator" },
                { label: "Region", key: "region" },
                { label: "Referred By", key: "referredBy" }
              ].map(({ label, key }) => (
                <div key={key} className="grid grid-cols-4 gap-4 items-center">
                  <label>{label}</label>
                  <input
                    value={data[key]}
                    onChange={e => handleChange(key, e.target.value)}
                    className="col-span-3 max-w-[500px] retro-input"
                  />
                </div>
              ))}
            </div>
          </RetroModal>
        )}
      </div>
    </>
  )
}
