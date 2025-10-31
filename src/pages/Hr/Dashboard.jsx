const Card = ({ title, value }) => (
    <div className="background-color border  p-4 text-start border-l-4">
        <h3 className="text-sm text-gray-500">{title}</h3>
        <p className="text-2xl font-semibold mt-1">{value}</p>
    </div>
)

export const Dashboard = ({setActivePage}) => (
    <div className="space-y-6">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <Card title="Employees" value="2" />
            <Card title="Open Time Off" value="1" />
            <Card title="Pending Payroll" value="2" />
            <Card title="Compliance Due" value="1" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="background-color p-4 border">
                <div className="flex justify-between items-center mb-3">
                    <h2 className="font-semibold">Recent Activity</h2>
                    <a href="#" onClick={() => setActivePage('Audit')} className="text-indigo-600 text-sm">View all</a>
                </div>
                <ul className="text-sm space-y-2 text-gray-700">
                    <li>Approved time off for EMP-2051-12 <span className="text-gray-400 text-xs block">2025-10-18 10:02</span></li>
                    <li>Updated compensation for EMP-2048-73 <span className="text-gray-400 text-xs block">2025-10-17 16:40</span></li>
                </ul>
            </div>

            <div className="background-color p-4 border">
                <div className="flex justify-between items-center mb-3">
                    <h2 className="font-semibold">Approvals</h2>
                    <a href="#" onClick={() => setActivePage('Time Off')} className="text-indigo-600 text-sm">Manage</a>
                </div>
                <div className="text-sm text-gray-700">
                    <p>PTO • 2025-11-22 → 2025-11-25 <a href="#"  onClick={() => setActivePage('Time Off')} className="text-indigo-600 text-xs ml-2">Open</a></p>
                </div>
            </div>
        </div>
    </div>
)