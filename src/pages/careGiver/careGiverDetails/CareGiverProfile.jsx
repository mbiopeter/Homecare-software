import React, { useContext, useEffect, useState } from 'react';
import { Edit as EditIcon, Save as SaveIcon, Shield as ShieldIcon } from '@mui/icons-material';
import InfoIcon from '@mui/icons-material/Info';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import OutlinedInput from '@mui/material/OutlinedInput';
import { useParams } from 'react-router-dom';
import { ItemsContext } from '../../../api/FetchContextApi';

const CareGiverProfile = () => {
  const [active,setActive] = useState('Personal');
  const { clientId } = useParams();

  const { allCaregiverDetails} = useContext(ItemsContext);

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
      null
    )
  }
  return (
    <div className='flex flex-col w-full'>

      <div className='px-4 py-3 shadow border-b border-b-gray-200 flex flex-row gap-5'>
        <div className='relative' onClick={() => setActive('Personal')}>
            <span className='text-[16px] font-medium text-gray-700 cursor-pointer'>Personal Information</span>
            {active === 'Personal' &&<span className='-bottom-3 left-0 absolute w-full h-1 bg-blue-500'></span>}
        </div>
        <div className='relative' onClick={() => setActive('ClockInCare')}>
            <span className='text-[16px] font-medium text-gray-700 cursor-pointer'>ClockInCare Information</span>
            {active === 'ClockInCare' &&<span className='-bottom-3 left-0 absolute w-full h-1 bg-blue-500'></span>}
        </div>
      </div>

      <div className='p-4'>
        {renderComponent()}
      </div>

    </div>
  )
}

export default CareGiverProfile

const PersonalInformation = ({selectedCaregiver}) => {
  console.log('selectedCaregiver',JSON.stringify(selectedCaregiver, null, 2) )

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  
  const parseDOB = (dobString) => {
    if (!dobString) {
      return {
        age: "N/A",
        dobMonth: "N/A",
        dobDay: "N/A",
        dobYear: "N/A"
      };
    }

    const dob = new Date(dobString);
    if (isNaN(dob)) {
      console.error("Invalid DOB:", dobString);
      return {
        age: "N/A",
        dobMonth: "N/A",
        dobDay: "N/A",
        dobYear: "N/A"
      };
    }

    const now = new Date();

    let age = now.getFullYear() - dob.getFullYear();
    const hasHadBirthdayThisYear =
      now.getMonth() > dob.getMonth() ||
      (now.getMonth() === dob.getMonth() && now.getDate() >= dob.getDate());

    if (!hasHadBirthdayThisYear) {
      age--;
    }

    // Month name
    const monthNames = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];
    const dobMonth = monthNames[dob.getMonth()];
    const dobDay = dob.getDate();
    const dobYear = dob.getFullYear();

    return { age, dobMonth, dobDay, dobYear };
  }


  const [editing, setEditing] = useState(false);
  const [data, setData] = useState({});
  const [profileImage, setProfileImage] = useState(null);

  useEffect(() => {
    const { age, dobMonth, dobDay, dobYear } = parseDOB(selectedCaregiver?.dateOfBirth);

    setData({
      firstName: selectedCaregiver?.firstName || 'N/A',
      middleInitial: selectedCaregiver?.middleName || 'N/A',
      lastName: selectedCaregiver?.lastName || 'N/A',
      goesBy: '',
      gender: selectedCaregiver?.gender || 'N/A',
      dobMonth,
      dobDay,
      dobYear,
      age,
      ethnicity: selectedCaregiver?.race || 'N/A',
      licenseNumber: 'xxxxxxx',
      dlIssueMonth: '',
      dlIssueDay: '',
      dlIssueYear: ''
    });
  }, [selectedCaregiver]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData(prev => ({ ...prev, [name]: value }));
  };

  const toggleEdit = () => {
    if (editing) {
      console.log('Submit to backend:', data);
    }
    setEditing(!editing);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(URL.createObjectURL(file));
    }
  };
  return (
    <div className="w-full mx-auto p-6 h-[65vh] overflow-auto bg-white border border-gray-200 rounded-md shadow">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Personal Information</h2>
        <button onClick={toggleEdit} className="text-blue-600">
          {editing ? <SaveIcon fontSize='medium' className='cursor-pointer'/> : <EditIcon className='cursor-pointer' fontSize='medium'/>}
        </button>
      </div>

      <div className="flex gap-6">
        {/* Profile Image */}
        <div className="flex flex-col">
          <img src={profileImage || 'https://via.placeholder.com/100'}className="w-45 h-45 rounded-md border border-gray-200  shadow-md object-cover"/>
          {editing && (
            <input type="file" accept="image/*" onChange={handleImageUpload} className="mt-4 text-[14px] text-center"/>)}
        </div>

        <div className="flex-1 space-y-4 text-sm text-gray-800">

          {/* Row: First, Middle, Last, Goes By */}
          <div className="grid grid-cols-4 gap-4 items-center">
            <label>First Name</label>
            {editing
              ? <input name="firstName" value={data.firstName} onChange={handleChange} className="col-span-3 border border-gray-200 p-2 outline-blue-400 max-w-[500px] rounded" />
              : <div className="col-span-3">{data.firstName}</div>}

            <label>Middle Initial</label>
            {editing
              ? <input name="middleInitial" value={data.middleInitial} onChange={handleChange} className="col-span-3 border border-gray-200 p-2 outline-blue-400 max-w-[500px] rounded" />
              : <div className="col-span-3">{data.middleInitial || '-'}</div>}

            <label>Last Name</label>
            {editing
              ? <input name="lastName" value={data.lastName} onChange={handleChange} className="col-span-3 border border-gray-200 p-2 outline-blue-400 max-w-[500px] rounded" />
              : <div className="col-span-3">{data.lastName}</div>}

            <label>Goes By</label>
            {editing
              ? <input name="goesBy" value={data.goesBy} onChange={handleChange} className="col-span-3 border border-gray-200 p-2 outline-blue-400 max-w-[500px] rounded" />
              : <div className="col-span-3">{data.goesBy || '-'}</div>}
          </div>

          {/* Gender */}
          <div className="grid grid-cols-4 gap-4 items-center">
            <label>Gender</label>
            <div className="col-span-3 flex gap-4 items-center">
              {editing ? (
                <>
                  <label className="flex items-center gap-1">
                    <input type="radio" name="gender" value="Female" checked={data.gender === 'Female'} onChange={handleChange} />
                    Female
                  </label>
                  <label className="flex items-center gap-1">
                    <input type="radio" name="gender" value="Male" checked={data.gender === 'Male'} onChange={handleChange} />
                    Male
                  </label>
                </>
              ) : (
                <span>{data.gender}</span>
              )}
            </div>
          </div>

          {/* DOB */}
          <div className="grid grid-cols-4 gap-4 items-center">
            <label>Date of Birth</label>
            <div className="col-span-3 flex gap-2 items-center">
              {editing ? (
                <>
                  <select name="dobMonth" value={data.dobMonth} onChange={handleChange} className="border p-2 border-gray-300 outline-blue-400 rounded">
                    {months.map(m => <option key={m}>{m}</option>)}
                  </select>
                  <input name="dobDay" value={data.dobDay} onChange={handleChange} className="w-14 border p-2 border-gray-300 outline-blue-400 rounded" />
                  <input name="dobYear" value={data.dobYear} onChange={handleChange} className="w-20 border p-2 border-gray-300 outline-blue-400 rounded" />
                </>
              ) : (
                <span>{`${data.dobMonth} ${data.dobDay}, ${data.dobYear}`}</span>
              )}
            </div>
          </div>

          {/* Age */}
          <div className="grid grid-cols-4 gap-4 items-center">
            <label>Entered Age</label>
            {editing
              ? <input name="age" value={data.age} onChange={handleChange} className="col-span-3 border border-gray-200 p-2 outline-blue-400 max-w-[500px] rounded" />
              : <div className="col-span-3">{data.age}</div>}
          </div>

          {/* Ethnicity */}
          <div className="grid grid-cols-4 gap-4 items-center">
            <label>Ethnicity</label>
            {editing
              ? <input name="ethnicity" value={data.ethnicity} onChange={handleChange} className="col-span-3 border border-gray-200 p-2 outline-blue-400 max-w-[500px] rounded" />
              : <div className="col-span-3">{data.ethnicity || '-'}</div>}
          </div>

          {/* DL Number with Icon */}
          <div className="grid grid-cols-4 gap-4 items-center">
            <label>Driver License Number</label>
            <div className="col-span-3 flex items-center gap-2">
              {editing
                ? <input name="licenseNumber" value={data.licenseNumber} onChange={handleChange} className="border border-gray-200 p-2 outline-blue-400 w-[500px] rounded" />
                : <span>{data.licenseNumber}</span>}
              <ShieldIcon className="text-green-500" />
            </div>
          </div>

          {/* DL Issue Date */}
          <div className="grid grid-cols-4 gap-4 items-center">
            <label>DL Issue Date</label>
            <div className="col-span-3 flex gap-2 items-center">
              {editing ? (
                <>
                  <select name="dlIssueMonth" value={data.dlIssueMonth} onChange={handleChange} className="border border-gray-300 outline-blue-400 p-2  rounded">
                    <option value="">Month</option>
                    {months.map(m => <option key={m}>{m}</option>)}
                  </select>
                  <input name="dlIssueDay" value={data.dlIssueDay} onChange={handleChange} className="w-14 border p-2 border-gray-300 outline-blue-400 rounded" />
                  <input name="dlIssueYear" value={data.dlIssueYear} onChange={handleChange} className="w-20 border p-2 border-gray-300 outline-blue-400 rounded" />
                </>
              ) : (
                <span>
                  {data.dlIssueMonth && data.dlIssueDay && data.dlIssueYear
                    ? `${data.dlIssueMonth} ${data.dlIssueDay}, ${data.dlIssueYear}`
                    : '-'}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

};


const ClockInCareInformation = ({ selectedCaregiver }) => {
  const months = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];

  const caregiverOptions = ["Companion", "Homemaker", "Personal Care", "Skilled Nurse"];

  const defaultData = {
    status: "N/A",
    caregiverClass: ["Companion", "Homemaker"],
    applicationDate: { month: "January", day: "26", year: "2020" },
    interviewDate: { month: "February", day: "3", year: "2020" },
    hireDate: { month: "March", day: "7", year: "2020" },
    terminationDate: { month: "", day: "", year: "" },
    administrator: "Randy Scheduler",
    region: "N/A",
    referredBy: ""
  };

  const [editing, setEditing] = useState(false);
  const [data, setData] = useState(defaultData);

  // If caregiver info comes from backend, sync it
  useEffect(() => {
    if (selectedCaregiver) {
      setData((prev) => ({
        ...prev,
        status: selectedCaregiver.user.chatStatus || prev.status,
        region: selectedCaregiver.region || prev.region,
        referredBy: selectedCaregiver.user.referredBy || prev.referredBy
      }));
    }
  }, [selectedCaregiver]);

  const handleChange = (field, value) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

  const handleDateChange = (field, part, value) => {
    setData((prev) => ({
      ...prev,
      [field]: { ...prev[field], [part]: value }
    }));
  };

  const toggleEdit = () => {
    if (editing) {
      console.log("Submitting ClockInCareInformation:", data);
    }
    setEditing(!editing);
  };

  const renderDateFields = (field) => (
    <>
      <select
        value={data[field].month}
        onChange={(e) => handleDateChange(field, "month", e.target.value)}
        className="border border-gray-300 p-2 rounded outline-blue-400"
      >
        <option value="">Month</option>
        {months.map((m) => (
          <option key={m} value={m}>
            {m}
          </option>
        ))}
      </select>
      <input
        value={data[field].day}
        onChange={(e) => handleDateChange(field, "day", e.target.value)}
        className="w-14 border border-gray-300 p-2 rounded outline-blue-400"
      />
      <input
        value={data[field].year}
        onChange={(e) => handleDateChange(field, "year", e.target.value)}
        className="w-20 border border-gray-300 p-2 rounded outline-blue-400"
      />
    </>
  );

  const renderDateDisplay = (field) => {
    const { month, day, year } = data[field];
    return month && day && year ? `${month} ${day}, ${year}` : "-";
  };

  return (
    <div className="w-full mx-auto p-6 h-[65vh] overflow-auto bg-white border border-gray-200 rounded-md shadow">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-[16px] font-semibold text-gray-800">
          ClockInCare Information
        </h2>
        <button onClick={toggleEdit} className="text-blue-600">
          {editing ? (
            <SaveIcon fontSize="medium" className="cursor-pointer" />
          ) : (
            <EditIcon fontSize="medium" className="cursor-pointer" />
          )}
        </button>
      </div>

      <div className="space-y-4 text-sm text-gray-800">
        {/* Status */}
        <div className="grid grid-cols-4 gap-4 items-center">
          <label>Status</label>
          {editing ? (
            <input
              value={data.status}
              onChange={(e) => handleChange("status", e.target.value)}
              className="col-span-3 border border-gray-200 p-2 outline-blue-400 rounded max-w-[500px]"
            />
          ) : (
            <div className="col-span-3">{data.status}</div>
          )}
        </div>

        {/* Caregiver Class */}
        <div className="grid grid-cols-4 gap-4 items-center">
          <label>Caregiver Class</label>
          <div className="col-span-3 flex items-center gap-2">
            {editing ? (
              <Select
                multiple
                value={data.caregiverClass}
                onChange={(e) => handleChange("caregiverClass", e.target.value)}
                input={<OutlinedInput />}
                renderValue={(selected) => selected.join(", ")}
                className="min-w-[300px] text-[12px] border-gray-300 w-[500px]"
              >
                {caregiverOptions.map((name) => (
                  <MenuItem key={name} value={name}>
                    <Checkbox
                      checked={data.caregiverClass.indexOf(name) > -1}
                    />
                    <ListItemText primary={name} />
                  </MenuItem>
                ))}
              </Select>
            ) : (
              <span>{data.caregiverClass.join(", ")}</span>
            )}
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
              {editing ? renderDateFields(key) : <span>{renderDateDisplay(key)}</span>}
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
            {editing ? (
              <input
                value={data[key]}
                onChange={(e) => handleChange(key, e.target.value)}
                className="col-span-3 max-w-[500px] border border-gray-200 p-2 outline-blue-400 rounded"
              />
            ) : (
              <div className="col-span-3">{data[key] || "-"}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
