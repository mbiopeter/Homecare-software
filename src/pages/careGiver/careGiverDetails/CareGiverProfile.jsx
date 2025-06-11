import React, { useState } from 'react'

const CareGiverProfile = () => {
  const [active,setActive] = useState('Personal');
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

    </div>
  )
}

export default CareGiverProfile
