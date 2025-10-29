import React, { useState } from 'react';
import { Bar, Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    LineElement,
    PointElement,
    Tooltip,
    Legend
} from 'chart.js';
import PayrollPage from './PayrollPage';
import PayRoll from './PayRoll';
import ServicesPage from '../service/ServicesPage';
// Register the necessary components for Chart.js
ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Tooltip, Legend);


const PayrollBilling = () => {
    const[active, setActive] = useState('Dashboard');
    const renderComponent = () => {
        return(
            active === 'Dashboard' ? <Dashboard />:
            /* active === 'PayRoll' ? <PayrollPage />: */
            active === 'Billing' ? <PayRoll />:
            active === 'Services' ? <ServicesPage />:
            null
        )
    }
    return (
        <div>
            <div className='w-full sticky top-10 z-3 flex mb-1 overflow-x-auto whitespace-nowrap retro-tab-container flex-row'>
                <div className='relative cursor-pointer' onClick={() => setActive('Dashboard')}>
                    <span className={`px-3 py-1 font-medium  whitespace-nowrap text-xs ${active === 'Dashboard' ? 'retro-tab-active' : 'retro-tab-inactive'}`}>Dashboard</span>
                </div>
{/*                 <div className='relative cursor-pointer' onClick={() => setActive('PayRoll')}>
                    <span className={`px-3 py-1 font-medium  whitespace-nowrap text-xs ${active === 'PayRoll' ? 'retro-tab-active' : 'retro-tab-inactive'}`}>PayRoll</span>
                </div> */}
                <div className='relative cursor-pointer' onClick={() => setActive('Billing')}>
                    <span className={`px-3 py-1 font-medium  whitespace-nowrap text-xs ${active === 'Billing' ? 'retro-tab-active' : 'retro-tab-inactive'}`}>Billing</span>
                </div>
                <div className='relative cursor-pointer' onClick={() => setActive('Services')}>
                    <span className={`px-3 py-1 font-medium  whitespace-nowrap text-xs ${active === 'Services' ? 'retro-tab-active' : 'retro-tab-inactive'}`}>Services</span>
                </div>
            </div>

            <div className=''>
                {renderComponent()}
            </div>
            
        </div>
    )
}

export default PayrollBilling


const Dashboard = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    // Chart 1: Revenue and Hours Billed (Bar + Line)
    const revenueAndHoursData = {
        labels: months,
        datasets: [
            {
            type: 'bar',
            label: 'Revenue ($)',
            data: [100000, 110000, 105000, 115000, 120000, 200000, 400000, 600000, 580000, 590000, 300000, 0],
            backgroundColor: '#87CEFA',
            yAxisID: 'y',
            },
            {
            type: 'line',
            label: 'Hours Billed',
            data: [5000, 5200, 5100, 5300, 5400, 8000, 12000, 18000, 17500, 17000, 10000, 0],
            borderColor: '#333',
            yAxisID: 'y1',
            },
        ],
    };
    // Chart 2: Gross Profit and Margin (%)
    const profitAndMarginData = {
        labels: months,
        datasets: [
            {
            type: 'line',
            label: 'Gross Profit ($)',
            data: [0, 0, 0, 200000, 400000, 300000, 500000, 600000, 600000, 610000, 620000, 630000],
            borderColor: '#4682B4',
            yAxisID: 'y',
            },
            {
            type: 'line',
            label: 'Gross Margin (%)',
            data: [0, 0, 0, 30, 40, 38, 42, 45, 45, 46, 47, 48],
            borderColor: '#A9A9A9',
            borderDash: [5, 5],
            yAxisID: 'y1',
            },
        ],
    };
    // Chart 3: Revenue Change %
    const revenueChangeData = {
        labels: months,
        datasets: [
            {
            label: 'Revenue Change (%)',
            data: [0, 10, -5, 9, 4, 67, 100, 50, -3, 1, -49, -100],
            backgroundColor: [0, 10, -5, 9, 4, 67, 100, 50, -3, 1, -49, -100].map(val =>
                val >= 0 ? '#90EE90' : '#FF6961'
            ),
            },
        ],
    };
    // Chart 4: Profit Change %
    const profitChangeData = {
        labels: months,
        datasets: [
            {
            label: 'Profit Change (%)',
            data: [-100, 0, 0, 100, 100, -25, 66, 20, 0, 1, 2, -3],
            backgroundColor: [-100, 0, 0, 100, 100, -25, 66, 20, 0, 1, 2, -3].map(val =>
                val >= 0 ? '#90EE90' : '#FF6961'
            ),
            },
        ],
    };
    // Shared chart options for dual-axis charts
    const dualAxisOptions = {
        responsive: true,
        interaction: {
            mode: 'index',
            intersect: false,
        },
        scales: {
            y: {
            position: 'left',
            title: { display: true, text: 'Amount ($)' },
            },
            y1: {
            position: 'right',
            grid: { drawOnChartArea: false },
            title: { display: true, text: 'Hours / %' },
            },
        },
    };

    const dashData = [
        {
            revenue: '13,99,200',
            hours: '2,532'
        },
        {
            revenue: '10,45,700',
            hours: '1,890'
        },
        {
            revenue: '15,20,300',
            hours: '2,740'
        },
        {
            revenue: '12,33,100',
            hours: '2,120'
        }
    ];

    return (
        <div className='px-6 py-2 flex flex-col gap-2'>
            <div className='grid grid-cols-1 mt-2 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-2'>
                {dashData.map((item, index) => (
                    <div className='p-2 background-color  border flex justify-between '>
                        <div className='flex flex-col gap-1'>
                            <span className='flex text-[13px]'>Gross Revenue</span>
                            <span className='flex text-[18px] font-bold'>$ {item.revenue}</span>
                        </div>
                        <div className='flex flex-col gap-1'>
                            <span className='flex text-[13px]'>Hours Billed</span>
                            <span className='flex text-[15px] font-bold'>{item.hours}</span>
                        </div>
                    </div>
                ))}
            </div>
            <div className="grid grid-col-1 md:grid-cols-2 gap-6 ">
                {/* Chart 1: Revenue & Hours */}
                <div className=" p-4 background-color  border ">
                    <h2 className="text-[14px] font-semibold mb-2 text-gray-700">Revenue & Hours Billed Over Time</h2>
                    <Bar data={revenueAndHoursData} options={dualAxisOptions} />
                </div>
        
                {/* Chart 2: Gross Profit & Margin */}
                <div className=" p-4 background-color border ">
                    <h2 className="text-[14px] font-semibold mb-2 text-gray-700">Gross Profit & Margin Over Time</h2>
                    <Line data={profitAndMarginData} options={dualAxisOptions} />
                </div>
        
                {/* Chart 3: Revenue Change % */}
                <div className=" p-4 background-color border ">
                    <h2 className="text-[14px] font-semibold mb-2 text-gray-700">Revenue Change from Previous Month</h2>
                    <Bar data={revenueChangeData} options={{ responsive: true }} />
                </div>
        
                {/* Chart 4: Profit Change % */}
                <div className=" p-4 background-color  border ">
                    <h2 className="text-[14px] font-semibold mb-2 text-gray-700">Profit Change from Previous Month</h2>
                    <Bar data={profitChangeData} options={{ responsive: true }} />
                </div>
            </div>
        </div>
    );
};



