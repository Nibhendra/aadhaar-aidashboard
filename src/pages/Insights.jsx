import React, { useMemo } from 'react';
import { Lightbulb, TrendingUp, Users, Target, FileText, Download, Share2 } from 'lucide-react';

const Insights = ({ data = [] }) => {

    // Process data to derive insights
    const insights = useMemo(() => {
        if (!data || data.length === 0) return null;

        // 1. Peak Demand Analysis
        const dateMap = {};
        data.forEach(r => {
            try {
                const d = new Date(r.date);
                if (isNaN(d.getTime())) return;
                const dateKey = d.toISOString().split('T')[0];

                const count = (parseInt(r.age_0_5) || 0) + (parseInt(r.age_5_17) || 0) + (parseInt(r.age_18_greater) || 0);
                if (!dateMap[dateKey]) dateMap[dateKey] = 0;
                dateMap[dateKey] += count;
            } catch (e) { }
        });

        let peakDate = '';
        let peakValue = 0;
        Object.entries(dateMap).forEach(([date, val]) => {
            if (val > peakValue) {
                peakValue = val;
                peakDate = date;
            }
        });

        const peakDayName = peakDate ? new Date(peakDate).toLocaleDateString('en-US', { weekday: 'long' }) : 'Unknown';

        // 2. Demographic Gaps
        let age_0_5 = 0, age_5_17 = 0, age_18_plus = 0;
        data.forEach(r => {
            age_0_5 += (parseInt(r.age_0_5) || 0);
            age_5_17 += (parseInt(r.age_5_17) || 0);
            age_18_plus += (parseInt(r.age_18_greater) || 0);
        });

        const lowestDemographic =
            (age_0_5 < age_5_17 && age_0_5 < age_18_plus) ? '0-5 Years' :
                (age_5_17 < age_0_5 && age_5_17 < age_18_plus) ? '5-17 Years' : '18+ Years';

        // 3. High Traffic Zones
        const stateMap = {};
        data.forEach(r => {
            const count = (parseInt(r.age_0_5) || 0) + (parseInt(r.age_5_17) || 0) + (parseInt(r.age_18_greater) || 0);
            stateMap[r.state] = (stateMap[r.state] || 0) + count;
        });

        const sortedStates = Object.entries(stateMap).sort((a, b) => b[1] - a[1]);
        const topState = sortedStates.length > 0 ? sortedStates[0][0] : 'Unknown';
        const topStateVal = sortedStates.length > 0 ? sortedStates[0][1] : 0;

        return {
            peakDay: peakDayName,
            peakValue,
            lowestDemographic,
            topState,
            topStateVal
        };
    }, [data]);

    return (
        <div className="container">
            <div className="flex flex-col gap-6 pb-10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-gray-200/50 pb-4">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <div className="p-2 bg-purple-50 rounded-lg text-primary"><Lightbulb size={18} /></div>
                            <h2 className="text-2xl font-extrabold text-main">Strategic Insights</h2>
                        </div>
                        <p className="text-text-muted text-base">AI-driven intelligence based on your latest data.</p>
                    </div>
                    {data.length > 0 && (
                        <div className="flex gap-3">
                            <button className="btn glass px-4 text-sm font-semibold">
                                <Share2 size={15} /> Share
                            </button>
                            <div className="glass px-4 py-1.5 text-sm font-semibold text-primary rounded-full flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-success animate-pulse"></span>
                                Live Analysis
                            </div>
                        </div>
                    )}
                </div>

                {!insights ? (
                    <div className="glass p-12 text-center flex flex-col items-center max-w-3xl mx-auto rounded-3xl">
                        <div className="bg-yellow-50 p-5 rounded-full mb-5 text-secondary shadow-sm">
                            <Lightbulb size={40} />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Awaiting Data Stream</h3>
                        <p className="text-text-muted max-w-md mx-auto mb-6 text-base leading-relaxed">
                            Our intelligence engine requires enrolment data to generate localized insights.
                            Please upload a dataset in the Dashboard.
                        </p>
                        <div className="p-3 bg-blue-50/50 rounded-xl text-sm text-primary font-medium">
                            Tip: You can use the "Load Demo Data" feature in the Dashboard.
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <InsightCard
                            icon={<TrendingUp />}
                            color="var(--primary)"
                            title="Peak Demand Identification"
                            subtitle="Operational Efficiency"
                            content={`Analysis detects consistently high demand (peak: ${insights.peakValue.toLocaleString()}) occurring on ${insights.peakDay}s.`}
                            recommendation={`Increase staffing levels by 20% during ${insights.peakDay}s to reduce wait times and manage the ${insights.peakValue.toLocaleString()} daily volume.`}
                        />
                        <InsightCard
                            icon={<Users />}
                            color="var(--success)"
                            title="Demographic Gaps"
                            subtitle="Outreach Opportunity"
                            content={`Significant enrolment opportunity detected in the ${insights.lowestDemographic} age group compared to others.`}
                            recommendation={`Deploy targeted camps for ${insights.lowestDemographic} citizens to bridge the enrolment gap in under-served areas.`}
                        />
                        <InsightCard
                            icon={<Target />}
                            color="var(--accent)"
                            title="Center Optimization"
                            subtitle="Resource Allocation"
                            content={`${insights.topState} is currently generating the highest volume (${insights.topStateVal.toLocaleString()} requests), stressing local capacity.`}
                            recommendation={`Establish temporary pop-up camps in key districts of ${insights.topState} to balance the load.`}
                        />

                        <div className="glass-card p-6 flex flex-col justify-center relative overflow-hidden text-white shadow-lg"
                            style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)' }}>

                            <div className="absolute top-0 right-0 p-8 opacity-10 transform translate-x-1/4 -translate-y-1/4">
                                <FileText size={160} />
                            </div>

                            <div className="relative z-10">
                                <div className="bg-white/20 p-2.5 rounded-xl w-max mb-4 backdrop-blur-md">
                                    <FileText size={22} className="text-white" />
                                </div>
                                <h3 className="text-xl font-bold mb-2">Executive Report</h3>
                                <p className="opacity-90 mb-5 text-base leading-relaxed max-w-md">
                                    Generate a comprehensive text report for regional directors, including stats and actionable steps.
                                </p>
                                <button
                                    onClick={() => {
                                        if (!insights) return;
                                        const reportText = `AADHAAR DEMAND INTELLIGENCE SYSTEM\nEXECUTIVE REPORT\nDate: ${new Date().toLocaleDateString()}\n\nSUMMARY STATISTICS\n------------------\nPeak Demand Day: ${insights.peakDay} (Volume: ${insights.peakValue.toLocaleString()})\nHighest Traffic State: ${insights.topState} (${insights.topStateVal.toLocaleString()} requests)\nTarget Demographic: ${insights.lowestDemographic}\n\nSTRATEGIC RECOMMENDATIONS\n-------------------------\n1. Operational: Increase staffing on ${insights.peakDay}s to manage peak load.\n2. Outreach: Launch campaigns targeting ${insights.lowestDemographic}.\n3. Allocation: Deploy mobile units to ${insights.topState} immediately.\n\nGenerated by AadhaarIntel AI`;

                                        const blob = new Blob([reportText], { type: 'text/plain' });
                                        const link = document.createElement('a');
                                        link.href = URL.createObjectURL(blob);
                                        link.download = 'Executive_Report.txt';
                                        link.click();
                                    }}
                                    className="btn bg-white text-primary hover:bg-gray-100 py-2.5 px-5 w-full justify-between group shadow-xl active:scale-95 transition-transform"
                                >
                                    <span className="font-bold text-sm">Download Executive Report</span>
                                    <Download size={18} className="group-hover:translate-y-1 transition-transform" />
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

const InsightCard = ({ icon, title, subtitle, content, recommendation, color }) => (
    <div className="glass-card p-6 flex flex-col hover:border-primary/50 transition-all duration-300 group hover:-translate-y-1">
        <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-xl transition-all group-hover:scale-110 shadow-sm" style={{ backgroundColor: `${color}15`, color: color }}>
                {React.cloneElement(icon, { size: 24 })}
            </div>
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-gray-100 text-text-muted">{subtitle}</span>
        </div>

        <h3 className="font-bold text-lg mb-2 text-text-main">{title}</h3>
        <p className="text-text-main/80 leading-6 mb-4 text-sm border-b border-gray-100 pb-4">
            {content}
        </p>

        <div className="mt-auto">
            <h4 className="text-xs font-bold text-text-muted uppercase mb-1.5 flex items-center gap-1">
                <Lightbulb size={11} className="text-secondary" /> Recommendation
            </h4>
            <p className="text-xs font-medium text-primary-dark bg-blue-50/50 p-2.5 rounded-lg border border-blue-100">
                {recommendation}
            </p>
        </div>
    </div>
);

export default Insights;
