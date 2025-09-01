import ArrowBackIosOutlinedIcon from '@mui/icons-material/ArrowBackIosOutlined';
import ArrowForwardIosOutlinedIcon from '@mui/icons-material/ArrowForwardIosOutlined';
export const DateFilter = ({ selectedDate, setSelectedDate }) => {
    const incrementDay = () => {
        setSelectedDate(prev => {
            const newDate = new Date(prev);
            newDate.setDate(newDate.getDate() + 1);
            return newDate;
        });
    };
    const decrementDay = () => {
        setSelectedDate(prev => {
            const newDate = new Date(prev);
            newDate.setDate(newDate.getDate() - 1);
            return newDate;
        });
    };
    const incrementMonth = () => {
        setSelectedDate(prev => {
            const newDate = new Date(prev);
            newDate.setMonth(newDate.getMonth() + 1);
            return newDate;
        });
    };
    const decrementMonth = () => {
        setSelectedDate(prev => {
            const newDate = new Date(prev);
            newDate.setMonth(newDate.getMonth() - 1);
            return newDate;
        });
    };
    const incrementYear = () => {
        setSelectedDate(prev => {
            const newDate = new Date(prev);
            newDate.setFullYear(newDate.getFullYear() + 1);
            return newDate;
        });
    };
    const decrementYear = () => {
        setSelectedDate(prev => {
            const newDate = new Date(prev);
            newDate.setFullYear(newDate.getFullYear() - 1);
            return newDate;
        });
    };
    const formatDay = () =>
        selectedDate.toLocaleString('en-US', { day: 'numeric', weekday: 'short' });
    const formatMonth = () =>
        selectedDate.toLocaleString('en-US', { month: 'long' });

    return (
        <div className='flex flex-row gap-5 items-center'>
            {/* Day */}
            <div className='flex flex-row gap-2 items-center'>
                <div className='py-1 px-2 shadow rounded-md border items-center flex justify-center border-gray-300 text-gray-700 cursor-pointer' onClick={decrementDay}>
                    <ArrowBackIosOutlinedIcon fontSize='extra-small' />
                </div>
                <span className='text-gray-700 text-[12px] md:text-[16px] text-nowrap'>{formatDay()}</span>
                <div className='py-1 px-2 shadow rounded-md border border-gray-300 flex items-center justify-center text-gray-500 cursor-pointer' onClick={incrementDay}>
                    <ArrowForwardIosOutlinedIcon fontSize='extra-small' />
                </div>
            </div>
    
            {/* Month */}
            <div className='flex flex-row gap-2 items-center'>
                <div className='py-1 px-2 shadow rounded-md border flex items-center justify-center border-gray-300 text-gray-700 cursor-pointer' onClick={decrementMonth}>
                    <ArrowBackIosOutlinedIcon fontSize='extra-small' />
                </div>
                <span className='text-gray-700 text-[12px] md:text-[16px] text-nowrap'>{formatMonth()}</span>
                <div className='py-1 px-2 shadow rounded-md border flex items-center justify-center border-gray-300 text-gray-700 cursor-pointer' onClick={incrementMonth}>
                    <ArrowForwardIosOutlinedIcon fontSize='extra-small' />
                </div>
            </div>
    
            {/* Year */}
            <div className='flex flex-row gap-2 items-center'>
                <div className='py-1 px-2 shadow rounded-md border flex items-center justify-center border-gray-300 text-gray-700 cursor-pointer' onClick={decrementYear}>
                    <ArrowBackIosOutlinedIcon fontSize='extra-small' />
                </div>
                <span className='text-gray-700 text-[12px] md:text-[16px] text-nowrap'>{selectedDate.getFullYear()}</span>
                <div className='py-1 px-2 shadow rounded-md border flex items-center justify-center border-gray-300 text-gray-700 cursor-pointer' onClick={incrementYear}>
                    <ArrowForwardIosOutlinedIcon fontSize='extra-small' />
                </div>
            </div>
        </div>
    );
};