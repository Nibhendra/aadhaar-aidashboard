import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, BarChart3, Zap, Map, ArrowRight, CheckCircle2 } from 'lucide-react';

const Home = () => {
    return (
        <div className="container">
            <div className="flex flex-col gap-10 pb-10">
                {/* Hero Section */}
                <section className="text-center flex flex-col items-center pt-4">
                    <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-400/20 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

                    <div className="glass px-4 py-1.5 mb-5 rounded-full animate-fade flex items-center gap-2 border-primary/20 bg-white/40">
                        <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
                        <span className="text-xs font-bold text-primary uppercase tracking-widest">Live Intelligence System</span>
                    </div>

                    <h1 className="text-4xl md:text-6xl font-extrabold mb-5 leading-[1.1] animate-fade max-w-4xl">
                        Predict Demand. <br />
                        <span className="text-gradient">Optimize Resources.</span>
                    </h1>

                    <p className="text-lg text-text-muted mb-6 max-w-2xl mx-auto leading-relaxed">
                        Leverage AI-driven insights to anticipate enrolment surges, plan center distribution, and ensure efficient service delivery for every citizen.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3 animate-fade">
                        <Link to="/dashboard" className="btn btn-primary px-7 py-2.5 text-base group shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50">
                            Launch Dashboard
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link to="/insights" className="btn glass px-7 py-2.5 text-base hover:bg-white/50 text-text-main">
                            View Insights
                        </Link>
                    </div>
                </section>

                {/* Stats Banner */}
                <section className="max-w-5xl mx-auto w-full">
                    <div className="glass p-5 rounded-3xl animate-fade relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-white/40 via-transparent to-white/40 pointer-events-none"></div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-4 relative z-10">
                            <StatItem value="1.3B+" label="Aadhaars Generated" />
                            <div className="hidden md:block w-px bg-gradient-to-b from-transparent via-gray-300 to-transparent absolute left-1/4 h-full top-0"></div>

                            <StatItem value="99.9%" label="System Uptime" />
                            <div className="hidden md:block w-px bg-gradient-to-b from-transparent via-gray-300 to-transparent absolute left-2/4 h-full top-0"></div>

                            <StatItem value="35K+" label="Enrolment Centers" />
                            <div className="hidden md:block w-px bg-gradient-to-b from-transparent via-gray-300 to-transparent absolute left-3/4 h-full top-0"></div>

                            <StatItem value="24/7" label="Real-time Analytics" />
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="max-w-6xl mx-auto w-full">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl md:text-4xl font-bold mb-3">Intelligence at Scale</h2>
                        <p className="text-text-muted text-base max-w-2xl mx-auto">
                            Monitor enrolment surges across states and districts instantly.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <FeatureCard
                            icon={<BarChart3 />}
                            title="Real-time Trends"
                            desc="Monitor enrolment surges across states and districts instantly."
                            color="var(--primary)"
                            tags={['Live Sync', 'Multi-region']}
                        />
                        <FeatureCard
                            icon={<Zap />}
                            title="AI Prediction"
                            desc="Forecast demand up to 30 days in advance with 92% accuracy."
                            color="var(--secondary)"
                            tags={['ML Models', 'Auto-Scaling']}
                        />
                        <FeatureCard
                            icon={<Map />}
                            title="Geospatial Planning"
                            desc="Optimize center locations using demographic heatmaps."
                            color="var(--accent)"
                            tags={['Heatmaps', 'Route Opt.']}
                        />
                        <FeatureCard
                            icon={<Shield />}
                            title="Enterprise Security"
                            desc="Bank-grade encryption with privacy-first architecture."
                            color="var(--success)"
                            tags={['GovCloud', 'AES-256']}
                        />
                    </div>
                </section>
            </div>
        </div>
    );
};

const StatItem = ({ value, label }) => (
    <div className="text-center flex flex-col items-center justify-center h-full">
        <div className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-blue-700 to-blue-500 mb-1.5">{value}</div>
        <div className="text-xs text-text-muted font-bold uppercase tracking-widest">{label}</div>
    </div>
);

const FeatureCard = ({ icon, title, desc, color, tags }) => (
    <div className="glass-card p-5 flex flex-col items-start hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-br from-white/10 to-transparent rounded-bl-full -mr-6 -mt-6 transition-all group-hover:scale-150 group-hover:bg-white/20"></div>

        <div className="mb-4 p-3 rounded-xl shadow-sm" style={{ backgroundColor: `${color}10`, color: color }}>
            {React.cloneElement(icon, { size: 26 })}
        </div>

        <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">{title}</h3>
        <p className="text-text-muted leading-relaxed mb-3 text-sm">{desc}</p>

        <div className="flex gap-2 mt-auto">
            {tags.map(tag => (
                <span key={tag} className="px-2.5 py-0.5 bg-gray-100/50 rounded-full text-xs font-semibold text-text-muted flex items-center gap-1">
                    <CheckCircle2 size={11} className="text-success" /> {tag}
                </span>
            ))}
        </div>
    </div>
);

export default Home;
