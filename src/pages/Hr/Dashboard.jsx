import { User, Clock4,CircleDollarSign,ShieldCheck  } from 'lucide-react';

const Card = ({ title, value,icon: Icon  }) => (
    <div className="background-color flex flex-row justify-between items-center border  p-4 text-start border-l-4">
        <div>
            <h3 className="text-sm text-black">{title}</h3>
            <p className="text-2xl font-semibold mt-1">{value}</p>            
        </div>
        <Icon className="w-10 h-10 text-blue-500" />
    </div>
)

export const Dashboard = ({setActivePage}) => (
    <div className="p-2">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-2 mb-2">
            <Card title="Employees" value="2" icon={User}/>
            <Card title="Open Time Off" value="1" icon={Clock4}/>
            <Card title="Pending Payroll" value="2" icon={CircleDollarSign}/>
            <Card title="Compliance Due" value="1" icon={ShieldCheck}/>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <div className="table-background-color border">
                <div className="flex justify-between items-center p-2 mb-3 back-color">
                    <h2 className="font-semibold text-white">Recent Activity</h2>
                    <a href="#" onClick={() => setActivePage('Audit')} className="text-white text-sm">View all</a>
                </div>
                <ul className="text-sm space-y-2 text-gray-900 p-2 ">
                    <li>Approved time off for EMP-2051-12 <span className="text-gray-400 text-xs block">2025-10-18 10:02</span></li>
                    <li>Updated compensation for EMP-2048-73 <span className="text-gray-400 text-xs block">2025-10-17 16:40</span></li>
                </ul>
            </div>

            <div className="table-background-color border">
                <div className="flex justify-between items-center p-2 back-color mb-3">
                    <h2 className="font-semibold text-white">Approvals</h2>
                    <a href="#" onClick={() => setActivePage('Time Off')} className="text-white text-sm">Manage</a>
                </div>
                <div className="text-sm text-gray-900 p-2">
                    <p>PTO • 2025-11-22 → 2025-11-25 <a href="#"  onClick={() => setActivePage('Time Off')} className="text-xs ml-2">Open</a></p>
                </div>
            </div>
        </div>
    </div>
)