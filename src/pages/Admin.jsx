import React from 'react';
import { ShieldCheck, Mail, Globe, Server, Code, FileCode2 } from 'lucide-react';

const Admin = () => {
    return (
        <div className="container">
            <div className="flex flex-col gap-8 max-w-screen-xl mx-auto pb-10">
                <div className="text-center py-4">
                    <div className="inline-flex p-3 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 text-primary mb-4 shadow-sm">
                        <SettingsIcon size={32} />
                    </div>
                    <h2 className="text-3xl font-extrabold text-main mb-3">System Administration</h2>
                    <p className="text-text-muted max-w-2xl mx-auto text-base leading-relaxed">
                        Overview of system health, version metadata, and compliance protocols for the Aadhaar Demand Intelligence Platform.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="glass-card p-7 flex flex-col h-full">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2.5 bg-blue-50 rounded-xl text-primary">
                                <Server size={22} />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">Platform Metadata</h3>
                                <p className="text-xs text-text-muted">Technical specifications and build info</p>
                            </div>
                        </div>

                        <div className="flex flex-col gap-0 bg-white/40 rounded-2xl overflow-hidden border border-gray-100">
                            <InfoRow label="Version" value="v1.2.0 (Stable release)" />
                            <InfoRow label="Environment" value="Production / Edge Runtime" />
                            <InfoRow label="Last Build" value={new Date().toLocaleDateString()} />
                            <InfoRow label="Framework" value="React 19 + Vite + Tailwind (via CSS)" />
                        </div>
                    </div>

                    <div className="glass-card p-7 flex flex-col h-full relative overflow-hidden">
                        <div className="flex items-center gap-3 mb-6 relative z-10">
                            <div className="p-2.5 bg-green-50 rounded-xl text-success">
                                <ShieldCheck size={22} />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">Data Compliance</h3>
                                <p className="text-xs text-text-muted">Security and privacy protocols</p>
                            </div>
                        </div>

                        <div className="space-y-3 relative z-10">
                            <ComplianceItem title="Edge Processing">
                                All CSV parsing happens locally in the browser. No data is sent to external servers unless configured.
                            </ComplianceItem>
                            <ComplianceItem title="Zero PII Retention">
                                Personally Identifiable Information is never stored permanently. Session data is cleared on refresh.
                            </ComplianceItem>
                            <ComplianceItem title="UIDAI Standards">
                                Designed to adhere to Aadhaar data security guidelines (mock compliance).
                            </ComplianceItem>
                        </div>

                        <ShieldCheck size={160} className="absolute -bottom-8 -right-8 text-success opacity-5 pointer-events-none" />
                    </div>
                </div>

                <div className="glass p-7 text-center mt-2 rounded-3xl bg-gradient-to-b from-white to-gray-50/50">
                    <h3 className="font-bold text-base mb-6">Developer & Support Resources</h3>
                    <div className="flex flex-wrap justify-center gap-4">
                        <ResourceBtn icon={<Globe size={16} />} label="System Documentation" />
                        <ResourceBtn icon={<Code size={16} />} label="Git Repository" />
                        <ResourceBtn icon={<FileCode2 size={16} />} label="API Reference" />
                        <ResourceBtn icon={<Mail size={16} />} label="Contact Support" />
                    </div>
                </div>

                <div className="text-center mt-8 mb-2 text-xs text-text-muted opacity-50 font-mono">
                    <p>PROJECT ID: UIDAI-HKTN-2024-X99</p>
                    <p>SESSION ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
                </div>
            </div>
        </div>
    );
};

const SettingsIcon = ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1-1-1.74v-.47a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path><circle cx="12" cy="12" r="3"></circle></svg>
);

const InfoRow = ({ label, value }) => (
    <div className="flex justify-between items-center py-3 px-5 border-b border-gray-100 last:border-0 hover:bg-white/50 transition-colors">
        <span className="text-text-muted font-medium text-sm">{label}</span>
        <span className="font-bold text-main font-mono text-sm">{value}</span>
    </div>
);

const ComplianceItem = ({ title, children }) => (
    <div className="flex gap-3">
        <div className="min-w-[3px] h-auto rounded-full bg-success/30 my-1"></div>
        <div>
            <h4 className="font-bold text-main text-sm mb-0.5">{title}</h4>
            <p className="text-xs text-text-muted leading-relaxed">{children}</p>
        </div>
    </div>
);

const ResourceBtn = ({ icon, label }) => (
    <button className="btn btn-outline border-gray-200 text-text-muted hover:border-primary hover:text-primary hover:bg-blue-50/50 px-5 py-2 min-w-[180px] justify-center transition-all text-sm">
        {icon} {label}
    </button>
);

export default Admin;
