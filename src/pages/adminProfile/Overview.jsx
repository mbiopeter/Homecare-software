const InfoPair = ({ label, value }) => (
    <div className="flex justify-between py-1">
        <span className="text-gray-700 font-medium">{label}</span>
        <span className="text-gray-800 text-[16px] font-semibold">{value}</span>
    </div>
);

const CardAtAGlance = ({ title, value, className = '' }) => (
    <div className={`bg-white shadow-sm  p-4 text-start ${className}`}>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="text-xl font-bold text-indigo-600 mb-1">{value}</p>
    </div>
);

const CardDetails = ({ title, children }) => (
    <div className="background-color border shadow-md ">
        <h2 className="text-[16px] border-b p-2 font-bold text-gray-800">{title}</h2>
        <div className="space-y-2 p-6">
            {children}
        </div>
    </div>
);

export const Overview = () => (
    <div className="bg-gray-50 p-6 rounded-2xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <CardAtAGlance title="Tenure" value="4y 5m" className="border border-l-4 border-blue-500" />
            <CardAtAGlance title="PTO Balance" value="14 days" className="border border-l-4 border-green-500" />
            <CardAtAGlance title="Next Payday" value="2025-10-29" className="border border-l-4 border-yellow-500" />
            <CardAtAGlance title="MFA" value="Enabled" className="border border-l-4 border-red-500" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <CardDetails title="Personal">
                <InfoPair label="Full Name" value="Jordan K. Mboya" />
                <InfoPair label="Preferred Name" value="Jordan" />
                <InfoPair label="DOB" value="1994-09-20" />
                <InfoPair label="Gender" value="Male" />
            </CardDetails>

            <CardDetails title="Employment">
                <InfoPair label="Department" value="Product Engineering" />
                <InfoPair label="Title" value="Senior Frontend Engineer" />
                <InfoPair label="Start Date" value="2021-05-17" />
                <InfoPair label="Work Mode" value="Hybrid" />
            </CardDetails>
        </div>
    </div>
);