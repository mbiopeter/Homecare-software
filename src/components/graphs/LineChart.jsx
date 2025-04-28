import React from 'react';
import { Chart } from 'primereact/chart';

const LineChartComponent = ({ labels, datasetLabel, data }) => {
    const chartData = {
        labels: labels,
        datasets: [
            {
                label: datasetLabel,
                data: data,
                fill: false,
                borderColor: '#42A5F5',
                tension: 0.4
            }
        ]
    };

    const chartOptions = {
        scales: {
            x: {
                ticks: {
                    font: {
                        size: 10
                    }
                }
            },
            y: {
                beginAtZero: true,
                ticks: {
                    font: {
                        size: 10
                    }
                }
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
        <div className="card pb-4">
            <Chart type="line" data={chartData} options={chartOptions} />
        </div>
    );
};

export default LineChartComponent;
