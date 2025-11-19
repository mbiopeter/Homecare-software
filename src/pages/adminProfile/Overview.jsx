const InfoPair = ({ label, value }) => (
    <div className="grid grid-cols-2 ">
        <span className="text-gray-800 font-medium">{label}</span>
        <span className="text-gray-700 text-[16px] font-semibold">: {value}</span>
    </div>
);

const CardAtAGlance = ({ title, value, className = '' }) => (
    <div className={`shadow-sm  px-2 text-start ${className}`}>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="text-xl font-bold text-indigo-600 mb-1">{value}</p>
    </div>
);

const CardDetails = ({ title, children }) => (
    <div className="background-color border shadow-md ">
        <h2 className="text-[16px] text-white border-b p-2 font-bold back-color">{title}</h2>
        <div className="space-y-2 p-2">
            {children}
        </div>
    </div>
);

export const Overview = () => (
    <div className="bg-gray-50 border ml-2 p-2">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2 mb-2">
            <CardAtAGlance
                title="Tenure"
                value="4y 5m"
                className="border border-l-4 border-blue-500 bg-[rgba(59,130,246,0.2)]"/>

            <CardAtAGlance
                title="PTO Balance"
                value="14 days"
                className="border border-l-4 border-green-500 bg-[rgba(34,197,94,0.2)]"/>

            <CardAtAGlance
                title="Next Payday"
                value="2025-10-29"
                className="border border-l-4 border-yellow-500 bg-[rgba(234,179,8,0.2)]"/>

            <CardAtAGlance
                title="MFA"
                value="Enabled"
                className="border border-l-4 border-red-500 bg-[rgba(239,68,68,0.2)]"/>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            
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