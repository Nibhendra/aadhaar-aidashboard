import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    Filler
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    Filler
);

export const commonOptions = {
    responsive: true,
    plugins: {
        legend: {
            position: 'top',
            labels: {
                font: {
                    family: "'Inter', sans-serif",
                    size: 12
                },
                usePointStyle: true,
                padding: 20
            }
        },
        tooltip: {
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            titleColor: '#1e293b',
            bodyColor: '#64748b',
            borderColor: 'rgba(0,0,0,0.05)',
            borderWidth: 1,
            padding: 12,
            cornerRadius: 12,
            titleFont: {
                family: "'Inter', sans-serif",
                size: 13,
                weight: 'bold'
            },
            bodyFont: {
                family: "'Inter', sans-serif",
                size: 13
            },
            displayColors: true,
            boxPadding: 4,
            usePointStyle: true,
            shadowOffsetX: 0,
            shadowOffsetY: 4,
            shadowBlur: 20,
            shadowColor: 'rgba(0,0,0,0.1)'
        }
    },
    scales: {
        x: {
            grid: {
                display: false,
                drawBorder: false
            },
            ticks: {
                font: {
                    family: "'Inter', sans-serif",
                },
                color: '#94a3b8'
            }
        },
        y: {
            grid: {
                color: 'rgba(0,0,0,0.03)',
                drawBorder: false,
                borderDash: [5, 5]
            },
            ticks: {
                font: {
                    family: "'Inter', sans-serif",
                },
                color: '#94a3b8',
                padding: 10
            }
        }
    }
};
