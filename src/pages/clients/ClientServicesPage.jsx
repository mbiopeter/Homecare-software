import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, CheckCircle2, Hourglass, BarChart3, DollarSign } from "lucide-react";
import { ToastModal } from "../../components/ToastModal";

// Mock data
const INITIAL_CLIENT_SERVICES = [
    {
        id: 1,
        type: "Personal Care",
        totalHours: 20,
        usedHours: 12,
        upcomingHours: 4,
        price: 25,
    },
    {
        id: 2,
        type: "Nursing",
        totalHours: 15,
        usedHours: 8,
        upcomingHours: 2,
        price: 30,
    },
    {
        id: 3,
        type: "Housekeeping",
        totalHours: 10,
        usedHours: 3,
        upcomingHours: 4,
        price: 20,
    },
];

const CLIENT_TOTAL_HOURS = 60;

export default function ClientServicesPage() {
    const [clientServices, setClientServices] = useState(INITIAL_CLIENT_SERVICES);

    const totalHours = clientServices.reduce((sum, s) => sum + s.totalHours, 0);
    const usedHours = clientServices.reduce((sum, s) => sum + s.usedHours, 0);
    const upcomingHours = clientServices.reduce((sum, s) => sum + s.upcomingHours, 0);
    const remainingHours = CLIENT_TOTAL_HOURS - usedHours - upcomingHours;

    const [showPopup, setShowPopup] = useState(false);
    const [popupTitle, setPopupTitle] = useState('');
    const [popupMessage, setPopupMessage] = useState('');

    const handleHoursChange = (id, newHours) => {
        const updated = clientServices.map((s) =>
            s.id === id ? { ...s, totalHours: newHours } : s
        );

        const newTotal = updated.reduce((sum, s) => sum + s.totalHours, 0);
        if (newTotal <= CLIENT_TOTAL_HOURS) {
            setClientServices(updated);
        } else {
            setShowPopup(true);
            setPopupTitle("Hours overview!");
            setPopupMessage("Total assigned hours cannot exceed client total available hours");
        }
    };

    return (
        <>
            {showPopup && <ToastModal 
                title={popupTitle}
                message={popupMessage}
                onClose={() => setShowPopup(false)}
            />}
            <div className="p-6 space-y-6">
                <h1 className="text-2xl font-bold">Client Services Overview</h1>

                {/* Summary */}
                <div className="grid md:grid-cols-3 gap-6">
                    <div className="p-4 rounded-md shadow-sm bg-white flex items-center gap-3">
                        <BarChart3 className="text-blue-600" size={24} />
                        <div>
                            <p className="text-sm text-gray-500">Total Hours</p>
                            <p className="text-lg font-semibold">{CLIENT_TOTAL_HOURS} hrs</p>
                        </div>
                    </div>
                    <div className="p-4 rounded-md shadow-sm bg-white flex items-center gap-3">
                        <CheckCircle2 className="text-green-600" size={24} />
                        <div>
                            <p className="text-sm text-gray-500">Used Hours</p>
                            <p className="text-lg font-semibold">{usedHours} hrs</p>
                        </div>
                    </div>
                    <div className="p-4 rounded-md shadow-sm bg-white flex items-center gap-3">
                        <Clock className="text-gray-600" size={24} />
                        <div>
                            <p className="text-sm text-gray-500">Remaining Hours</p>
                            <p className="text-lg font-semibold">{remainingHours} hrs</p>
                        </div>
                    </div>
                </div>

                {/* Service List */}
                <div className="grid md:grid-cols-3 gap-6">
                    {clientServices.map((service) => {
                        const remaining = service.totalHours - service.usedHours - service.upcomingHours;

                        return (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                <div className="p-4 rounded-md shadow-sm bg-white hover:shadow-md transition-shadow">
                                    <h2 className="text-lg font-semibold mb-2">{service.type}</h2>

                                    <div className="space-y-2 text-sm text-gray-700">
                                        <div className="flex items-center gap-2">
                                            <DollarSign className="text-yellow-600" size={16} />
                                            <span>Price: ${service.price}/hr</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <CheckCircle2 className="text-green-600" size={16} />
                                            <span>Used Hours: {service.usedHours} hrs</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Hourglass className="text-blue-600" size={16} />
                                            <span>Upcoming (Yet to Attend): {service.upcomingHours} hrs</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Clock className="text-gray-600" size={16} />
                                            <span>Remaining Hours: {remaining} hrs</span>
                                        </div>
                                    </div>

                                    {/* Allocate hours with slider */}
                                    <div className="mt-4">
                                        <label className="block text-sm text-gray-500 mb-1">Allocate Total Hours</label>
                                        <input
                                            type="range"
                                            min={service.usedHours + 1}
                                            max={CLIENT_TOTAL_HOURS}
                                            value={service.totalHours}
                                            onChange={(e) =>
                                                handleHoursChange(service.id, parseInt(e.target.value) || 0)
                                            }
                                            className="
                                                w-full appearance-none h-2 rounded-full bg-gray-300

                                                [&::-webkit-slider-runnable-track]:h-2
                                                [&::-webkit-slider-runnable-track]:rounded-full
                                                [&::-webkit-slider-runnable-track]:bg-gray-300

                                                [&::-moz-range-track]:h-2
                                                [&::-moz-range-track]:rounded-full
                                                [&::-moz-range-track]:bg-blue-300

                                                [&::-webkit-slider-thumb]:appearance-none
                                                [&::-webkit-slider-thumb]:h-4
                                                [&::-webkit-slider-thumb]:w-4
                                                [&::-webkit-slider-thumb]:rounded-full
                                                [&::-webkit-slider-thumb]:bg-blue-600
                                                [&::-webkit-slider-thumb]:mt-[-4px]

                                                [&::-moz-range-thumb]:h-4
                                                [&::-moz-range-thumb]:w-4
                                                [&::-moz-range-thumb]:rounded-full
                                                [&::-moz-range-thumb]:bg-blue-600

                                                [&::-moz-range-progress]:bg-blue-600
                                                [&::-moz-range-progress]:h-2
                                                [&::-moz-range-progress]:rounded-full

                                                [&::-ms-fill-lower]:bg-blue-600
                                                [&::-ms-fill-upper]:bg-blue-300
                                            "
                                        />

                                        <p className="text-xs text-gray-600 mt-1">{service.totalHours} hrs allocated</p>
                                    </div>

                                    {/* Progress bar */}
                                    <div className="mt-4">
                                        <div className="w-full bg-gray-300 rounded-sm h-2">
                                            <div
                                                className="bg-blue-600 h-2 rounded-sm"
                                                style={{
                                                    width: `${(service.usedHours / service.totalHours) * 100}%`,
                                                }}
                                            ></div>
                                        </div>
                                        <p className="text-xs text-gray-500 mt-1">
                                            {service.usedHours} of {service.totalHours} hrs used
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </>
    );
}
