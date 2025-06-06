import React, { useState } from 'react';
import ClearIcon from '@mui/icons-material/Clear';
import BillingPage from '../../payroll/BillingPage';



const BillingForm = ({ showBilling, setShowBilling }) => {
  const [billingData, setBillingData] = useState({
    billingStatus: '',
    patientPayment: '',
    paymentNotes: '',
    paymentPostedDate: '',
    preAuthApproval: '',
    paymentProfile: '',
    billingProfile: '',
    billingPickList: '',
    employmentRelated: 'No',
    autoAccidentRelated: 'No',
    otherAccidentRelated: 'No',
    onsetDate: '',
    lastVisitDate: '',
    initialVisitDate: '',
  });

  const handleChange = (key, value) => {
    setBillingData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSave = () => {
    console.log('Saved Billing Data:', billingData);
  };

  return (
    <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showBilling ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all duration-300 ${showBilling ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'}`}>
        
        {/* Header */}
        <div className='sticky top-0 right-0 flex items-center justify-between p-2 bg-gray-700'>
          <ClearIcon className='text-white cursor-pointer' onClick={() => setShowBilling(false)} />
          <h2 className='text-white text-[16px] font-semibold'>Billing Information</h2>
        </div>

        {/* Billing Fields */}
        <div className='p-4 space-y-6'>
          <fieldset className='space-y-3 border border-gray-300 p-4 rounded-md'>
            <legend className='font-semibold text-gray-700 px-2 text-[14px]'>Billing Details</legend>

            {[
              { key: 'billingStatus', label: 'Billing Status' },
              { key: 'patientPayment', label: 'Patient Payment' },
              { key: 'paymentNotes', label: 'Payment Notes' },
              { key: 'paymentPostedDate', label: 'Payment Posted Date', type: 'date' },
              { key: 'preAuthApproval', label: 'Pre-Authorization #'},
              { key: 'paymentProfile', label: 'Payment Profile' },
              { key: 'billingProfile', label: 'Billing Profile' },
              { key: 'billingPickList', label: 'Billing Pick List' }
            ].map(({ key, label, type }) => (
              <div key={key} className='flex flex-col gap-1'>
                <label className='text-[14px] text-gray-700'>{label}</label>
                <input
                  type={type || 'text'}
                  value={billingData[key]}
                  onChange={(e) => handleChange(key, e.target.value)}
                  className='w-full border px-3 py-2 rounded text-sm text-gray-700 border-gray-300 outline-blue-700'/>
              </div>
            ))}
          </fieldset>

          <fieldset className='space-y-3 border border-gray-300 p-4 rounded-md'>
            <legend className='font-semibold text-gray-700 px-2 text-[14px]'>Condition Related</legend>
            {[
              { key: 'employmentRelated', label: 'Employment Related' },
              { key: 'autoAccidentRelated', label: 'Auto Accident Related' },
              { key: 'otherAccidentRelated', label: 'Other Accident Related' }
            ].map(({ key, label }) => (
              <div key={key} className='flex flex-col gap-1'>
                <label className='text-[14px] text-gray-700'>{label}</label>
                <select
                  value={billingData[key]}
                  onChange={(e) => handleChange(key, e.target.value)}
                  className='w-full border px-3 py-2 rounded text-sm text-gray-700 border-gray-300 outline-blue-700'>
                  <option value="No">No</option>
                  <option value="Yes">Yes</option>
                </select>
              </div>
            ))}
          </fieldset>

          <fieldset className='space-y-3 border border-gray-300 p-4 rounded-md'>
            <legend className='font-semibold text-gray-700 px-2 text-[14px]'>Visit Dates</legend>
            {[
              { key: 'onsetDate', label: 'Onset Date' },
              { key: 'lastVisitDate', label: 'Last Related Visit Date' },
              { key: 'initialVisitDate', label: 'Initial Visit Date' }
            ].map(({ key, label }) => (
              <div key={key} className='flex flex-col gap-2'>
                <label className='text-[14px] text-gray-700'>{label}</label>
                <input
                  type='date'
                  value={billingData[key]}
                  onChange={(e) => handleChange(key, e.target.value)}
                  className='w-full border px-3 py-2 rounded text-sm text-gray-700 border-gray-300 outline-blue-700'/>
              </div>
            ))}
          </fieldset>
        </div>

        {/* Footer Buttons */}
        <div className='w-full p-4 flex items-center justify-end'>
          <button onClick={() => setShowBilling(false)} className='mr-2 px-4 py-2 text-sm text-gray-700 bg-gray-200 rounded hover:bg-gray-300'>Cancel</button>
          <button onClick={handleSave} className='px-4 py-2 text-sm text-white bg-blue-600 rounded hover:bg-blue-700'>Save</button>
        </div>
      </div>
    </div>
  );
};


const ClientBillingSection = () => {

  const [showBilling, setShowBilling] = useState(false);

  return (
    <div className='h-[70vh] overflow-auto'>
      <BillingPage />
    </div>
    
  );
};

export default ClientBillingSection;
