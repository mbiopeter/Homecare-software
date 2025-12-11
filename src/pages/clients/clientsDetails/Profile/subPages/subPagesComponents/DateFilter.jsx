import ArrowBackIosOutlinedIcon from '@mui/icons-material/ArrowBackIosOutlined';
import ArrowForwardIosOutlinedIcon from '@mui/icons-material/ArrowForwardIosOutlined';

export const DateFilter = ({ selectedDate, setSelectedDate }) => {

    const incrementDay = () => {
        setSelectedDate(prev => {
            const d = new Date(prev);
            d.setDate(d.getDate() + 1);
            return d;
        });
    };

    const decrementDay = () => {
        setSelectedDate(prev => {
            const d = new Date(prev);
            d.setDate(d.getDate() - 1);
            return d;
        });
    };

    const onInputDateChange = (e) => {
        const newDate = new Date(e.target.value);
        if (!isNaN(newDate)) setSelectedDate(newDate);
    };

    const formattedInputDate = selectedDate.toISOString().split("T")[0];

    return (
        <div className=" flex items-center gap-2 px-2  rounded-sm">

            <button
                onClick={decrementDay}
                className="retro-btn text-xs">
                Previous day
            </button>

            <button
                onClick={incrementDay}
                className="retro-btn text-xs">
                Next day
            </button>

            <span className="ml-3 text-sm font-semibold text-[#1a2a3a]">
                Jump to
            </span>

            {/* Date Input (Matches screenshot box style) */}
            <input
                type="date"
                value={formattedInputDate}
                onChange={onInputDateChange}
                className="retro-input text-xs"
            />
        </div>
    );
};
