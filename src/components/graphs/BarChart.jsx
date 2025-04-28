import React from 'react';
import { Chart } from 'primereact/chart';

const BarChartComponent = ({ labels, datasetLabel, data }) => {
    const chartData = {
        labels: labels,
        datasets: [
            {
                label: datasetLabel,
                data: data,
                backgroundColor: [
                    'rgba(255, 159, 64, 0.2)',
                    'rgba(75, 192, 192, 0.2)',
                    'rgba(54, 162, 235, 0.2)',
                    'rgba(153, 102, 255, 0.2)'
                ],
                borderColor: [
                    'rgb(255, 159, 64)',
                    'rgb(75, 192, 192)',
                    'rgb(54, 162, 235)',
                    'rgb(153, 102, 255)'
                ],
                borderWidth: 1
            }
        ]
    };
    const chartOptions = {
        scales: {
            y: {
                beginAtZero: true
            }
        },
        plugins: {
            legend: {
                labels: {
                    font: {
                        size: 10
                    }
                }
            }
        }
    };
    return (
        <div className="card text-[10px]">
            <Chart type="bar" data={chartData} options={chartOptions} />
        </div>
    );
};

export default BarChartComponent;
