import React, { useState, useMemo } from 'react';
import FileUpload from '../components/FileUpload';
import { Line, Bar, Pie } from 'react-chartjs-2';
import '../utils/chartConfig';
import { commonOptions } from '../utils/chartConfig';
import { Filter, Users, Calendar, MapPin, Download, Database, RefreshCw, Trash2, ArrowUpRight } from 'lucide-react';

const Dashboard = ({ enrolmentData, setEnrolmentData }) => {
    const [selectedState, setSelectedState] = useState('All');

    const loadDemoData = () => {
        const demoData = [];
        const states = ['Maharashtra', 'Uttar Pradesh', 'Karnataka', 'Delhi', 'Tamil Nadu'];
        const baseDate = new Date('2025-01-01');

        for (let i = 0; i < 30; i++) {
            const currentDate = new Date(baseDate);
            currentDate.setDate(baseDate.getDate() + i);
            const dateStr = currentDate.toISOString().split('T')[0];

            states.forEach(state => {
                demoData.push({
                    date: dateStr,
                    state: state,
                    district: 'Demo District',
                    age_0_5: Math.floor(Math.random() * 50) + 10,
                    age_5_17: Math.floor(Math.random() * 80) + 20,
                    age_18_greater: Math.floor(Math.random() * 100) + 30,
                });
            });
        }
        setEnrolmentData(demoData);
    };

    const handleDataLoaded = (data) => {
        if (data.length > 0) {
            const row = data[0];
            const originalKeys = Object.keys(row);
            const normalizedKeys = originalKeys.map(k => k.trim().toLowerCase());

            // Heuristic Mapping: Find the best matching column for each target key
            const keyMap = {};

            // Standard columns
            keyMap['state'] = normalizedKeys.find(k => k === 'state') ? 'state' : null;
            keyMap['date'] = normalizedKeys.find(k => k === 'date') ? 'date' : null;
            keyMap['district'] = normalizedKeys.find(k => k === 'district') ? 'district' : null;

            // Fuzzy match for age groups (handles 'age_0_5', 'demo_age_0_5', 'bio_age_0_5', etc.)
            keyMap['age_0_5'] = originalKeys.find(k => k.includes('0_5') || k.includes('0-5'));
            keyMap['age_5_17'] = originalKeys.find(k => k.includes('5_17') || k.includes('5-17'));
            keyMap['age_18_greater'] = originalKeys.find(k => k.includes('18') || k.includes('greater') || k.includes('plus'));

            if (keyMap['age_0_5'] || keyMap['age_5_17']) {
                const processed = data.map(r => {
                    const newRow = {};
                    // Copy standard fields
                    newRow.state = r[keyMap['state'] || 'state'] || r.state;
                    newRow.date = r[keyMap['date'] || 'date'] || r.date;
                    newRow.district = r[keyMap['district'] || 'district'] || r.district;

                    // Copy mapped age fields
                    newRow.age_0_5 = r[keyMap['age_0_5']] || 0;
                    newRow.age_5_17 = r[keyMap['age_5_17']] || 0;
                    newRow.age_18_greater = r[keyMap['age_18_greater']] || 0;

                    return newRow;
                });
                setEnrolmentData(processed);
            } else {
                alert(`Could not detect metric columns. Please check your CSV format.`);
            }
        }
    };

    const filteredData = useMemo(() => {
        if (!enrolmentData.length) return [];
        return selectedState === 'All' ? enrolmentData : enrolmentData.filter(r => r.state === selectedState);
    }, [enrolmentData, selectedState]);

    const totalStats = useMemo(() => {
        if (!filteredData.length) return { total: 0, states: 0, avgDaily: 0 };
        const total = filteredData.reduce((acc, r) => acc + (parseInt(r.age_0_5) || 0) + (parseInt(r.age_5_17) || 0) + (parseInt(r.age_18_greater) || 0), 0);
        const uniqueDates = new Set(filteredData.map(r => r.date)).size || 1;
        return {
            total,
            states: new Set(filteredData.map(r => r.state)).size,
            avgDaily: Math.round(total / uniqueDates)
        };
    }, [filteredData]);

    const chartData = useMemo(() => {
        if (!filteredData.length) return null;

        const dateMap = {};
        filteredData.forEach(r => {
            const t = (parseInt(r.age_0_5) || 0) + (parseInt(r.age_5_17) || 0) + (parseInt(r.age_18_greater) || 0);
            dateMap[r.date] = (dateMap[r.date] || 0) + t;
        });
        const dates = Object.keys(dateMap).sort();

        let ageGroups = [0, 0, 0];
        filteredData.forEach(r => {
            ageGroups[0] += (parseInt(r.age_0_5) || 0);
            ageGroups[1] += (parseInt(r.age_5_17) || 0);
            ageGroups[2] += (parseInt(r.age_18_greater) || 0);
        });

        const regionMap = {};
        filteredData.forEach(r => {
            const key = selectedState === 'All' ? r.state : r.district || 'Unknown';
            const t = (parseInt(r.age_0_5) || 0) + (parseInt(r.age_5_17) || 0) + (parseInt(r.age_18_greater) || 0);
            regionMap[key] = (regionMap[key] || 0) + t;
        });
        const sortedRegions = Object.entries(regionMap).sort((a, b) => b[1] - a[1]).slice(0, 10);

        return {
            trend: {
                labels: dates,
                datasets: [{
                    label: 'Total Enrolments',
                    data: dates.map(d => dateMap[d]),
                    borderColor: '#2563eb',
                    backgroundColor: 'rgba(37, 99, 235, 0.15)',
                    fill: true,
                    tension: 0.4,
                    pointRadius: 2,
                    pointHoverRadius: 6
                }]
            },
            age: {
                labels: ['0-5 Years', '5-17 Years', '18+ Years'],
                datasets: [{
                    data: ageGroups,
                    backgroundColor: ['#ec4899', '#f59e0b', '#10b981'],
                    borderWidth: 0,
                }]
            },
            regions: {
                labels: sortedRegions.map(k => k[0]),
                datasets: [{
                    label: selectedState === 'All' ? 'Enrolments by State' : 'Enrolments by District',
                    data: sortedRegions.map(k => k[1]),
                    backgroundColor: 'rgba(37, 99, 235, 0.8)',
                    borderRadius: 6,
                }]
            }
        };
    }, [filteredData, selectedState]);

    const uniqueStates = useMemo(() => {
        const s = new Set(enrolmentData.map(r => r.state).filter(Boolean));
        return ['All', ...Array.from(s).sort()];
    }, [enrolmentData]);


    return (
        <div className="container">
            <div className="flex flex-col gap-6 pb-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-gray-200/50 pb-6">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <div className="p-2 bg-primary/10 rounded-lg text-primary"><Database size={20} /></div>
                            <h2 className="text-3xl font-extrabold text-main">Analytics Dashboard</h2>
                        </div>
                        <p className="text-text-muted text-lg">Real-time demand intelligence & resource monitoring.</p>
                    </div>

                    {enrolmentData.length > 0 && (
                        <div className="glass px-5 py-3 flex items-center gap-3 rounded-2xl shadow-sm">
                            <Filter size={20} className="text-primary" />
                            <span className="text-sm font-semibold text-text-muted uppercase tracking-wide">Region:</span>
                            <select
                                value={selectedState}
                                onChange={(e) => setSelectedState(e.target.value)}
                                className="bg-transparent border-none font-extrabold text-primary outline-none cursor-pointer text-base min-w-[150px]"
                            >
                                {uniqueStates.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                        </div>
                    )}
                </div>

                {/* Empty State / Upload */}
                {enrolmentData.length === 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mt-4">
                        <FileUpload onDataLoaded={handleDataLoaded} />

                        <div className="glass p-8 flex flex-col justify-center h-full rounded-3xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400/10 rounded-full blur-[80px]"></div>

                            <div className="mb-6 bg-gradient-to-br from-yellow-100 to-orange-100 p-4 rounded-2xl w-max text-secondary shadow-inner">
                                <Database size={32} />
                            </div>
                            <h3 className="text-2xl font-bold mb-3">No Data? No Problem.</h3>
                            <p className="text-text-muted mb-6 leading-relaxed text-base">
                                Experience the power of our demand intelligence system instantly.
                                Load our synthetic dataset to visualize nationwide trends, prediction models, and resource planning.
                            </p>
                            <button onClick={loadDemoData} className="btn btn-outline self-start border-2 hover:bg-primary hover:border-primary hover:text-white transition-all text-base px-6 py-2">
                                <RefreshCw size={20} /> Load Demo Data
                            </button>
                        </div>
                    </div>
                )}

                {/* Main Dashboard Content */}
                {enrolmentData.length > 0 && chartData && (
                    <>
                        {/* KPI Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <StatCard
                                icon={<Users />}
                                label="Total Enrolments"
                                value={totalStats.total.toLocaleString()}
                                trend="+12% growth"
                                color="var(--primary)"
                            />
                            <StatCard
                                icon={<MapPin />}
                                label={selectedState === 'All' ? 'Active States' : 'Districts'}
                                value={totalStats.states}
                                trend="Full coverage"
                                color="var(--accent)"
                            />
                            <StatCard
                                icon={<Calendar />}
                                label="Daily Average"
                                value={totalStats.avgDaily.toLocaleString()}
                                trend="Stable flow"
                                color="var(--success)"
                            />
                        </div>

                        {/* Charts Grid */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {/* Trend Chart */}
                            <div className="glass-card p-6 lg:col-span-2 flex flex-col shadow-sm">
                                <div className="flex justify-between items-center mb-8">
                                    <div>
                                        <h3 className="font-bold text-xl flex items-center gap-3">
                                            <div className="p-2 rounded-lg bg-blue-50 text-primary"><ArrowUpRight size={20} /></div>
                                            Demand Trend
                                        </h3>
                                        <p className="text-sm text-text-muted mt-1 ml-11">Daily enrolment volume over time</p>
                                    </div>
                                    <button
                                        onClick={() => {
                                            if (!chartData || !chartData.trend) return;
                                            const headers = ['Date', 'Enrolments'];
                                            const rows = chartData.trend.labels.map((date, i) => [date, chartData.trend.datasets[0].data[i]]);
                                            const csvContent = [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
                                            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
                                            const link = document.createElement('a');
                                            link.href = URL.createObjectURL(blob);
                                            link.download = 'demand_trend_data.csv';
                                            link.click();
                                        }}
                                        className="btn btn-ghost p-2 hover:bg-gray-100 rounded-full text-text-muted transition-colors"
                                        title="Download Data as CSV"
                                    >
                                        <Download size={20} />
                                    </button>
                                </div>
                                <div className="flex-grow min-h-[350px]">
                                    <Line data={chartData.trend} options={{ ...commonOptions, maintainAspectRatio: false }} />
                                </div>
                            </div>

                            {/* Age Distribution */}
                            <div className="glass-card p-6 flex flex-col shadow-sm">
                                <div className="mb-6">
                                    <h3 className="font-bold text-xl flex items-center gap-3">
                                        <div className="p-2 rounded-lg bg-pink-50 text-accent"><Users size={20} /></div>
                                        Age Demographics
                                    </h3>
                                    <p className="text-sm text-text-muted mt-1 ml-11">Distribution by age group</p>
                                </div>
                                <div className="relative flex-grow flex justify-center items-center min-h-[250px]">
                                    <Pie data={chartData.age} options={{ ...commonOptions, layout: { padding: 10 } }} />
                                </div>
                            </div>

                            {/* Regional Bar Chart */}
                            <div className="glass-card p-6 lg:col-span-3 shadow-sm">
                                <div className="mb-8">
                                    <h3 className="font-bold text-xl flex items-center gap-3">
                                        <div className="p-2 rounded-lg bg-amber-50 text-secondary"><MapPin size={20} /></div>
                                        {selectedState === 'All' ? 'Top States by Demand' : 'District Breakdown'}
                                    </h3>
                                    <p className="text-sm text-text-muted mt-1 ml-11">Highest volume regions sorted by total enrolments</p>
                                </div>
                                <div className="h-[350px]">
                                    <Bar data={chartData.regions} options={{ ...commonOptions, maintainAspectRatio: false }} />
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-between items-center mt-8 pt-8 border-t border-gray-200">
                            <span className="text-sm text-text-muted">Last updated: Just now</span>
                            <button
                                onClick={async () => {
                                    if (window.confirm('Clear current dataset?')) {
                                        try {
                                            if (typeof setEnrolmentData === 'function') {
                                                await setEnrolmentData([]);
                                                // alert("Dashboard reset successfully.");
                                            } else {
                                                // Fallback for demo mode
                                                window.location.reload();
                                            }
                                        } catch (e) {
                                            console.error("Reset failed", e);
                                            alert("Error resetting dashboard: " + e.message);
                                        }
                                    }
                                }}
                                className="btn text-danger hover:bg-red-50 px-6"
                            >
                                <Trash2 size={18} /> Reset Dashboard
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

const StatCard = ({ icon, label, value, trend, color }) => (
    <div className="glass-card p-8 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
        <div style={{ position: 'absolute', top: -10, right: -10, opacity: 0.05, transform: 'scale(2.5)', color: color }}>
            {React.cloneElement(icon, { size: 100 })}
        </div>

        <div className="flex items-center justify-between mb-6 relative z-10">
            <div className="p-3 rounded-2xl transition-all shadow-sm" style={{ backgroundColor: `${color}15`, color: color }}>
                {React.cloneElement(icon, { size: 28 })}
            </div>
            {trend && <span className="text-xs font-bold bg-white/60 px-3 py-1.5 rounded-full text-text-muted border border-white/50">{trend}</span>}
        </div>

        <div className="relative z-10">
            <div className="text-4xl font-extrabold mb-2 text-text-main tracking-tight">{value}</div>
            <div className="text-sm font-semibold text-text-muted uppercase tracking-wide opacity-80">{label}</div>
        </div>
    </div>
);

export default Dashboard;
