import { useState } from 'react';
import { useIdentity } from '../context/IdentityContext';

interface ReportFormProps {
    isOpen: boolean;
    onClose: () => void;
    lat: number | null;
    lng: number | null;
    onSubmit: (data: any) => void;
}

const ReportForm = ({ isOpen, onClose, lat, lng, onSubmit }: ReportFormProps) => {
    const [type, setType] = useState('White Truck');
    const { identity, incrementReportCount } = useIdentity();


    if(!isOpen) return null;

    return (
    <div className="fixed inset-0 z-[1000] flex items-end justify-center bg-black/40">
        {/* Click background to close */}
        <div className="absolute inset-0" onClick={onClose} />
        
        {/* The Actual Form Panel */}
        <div className="relative w-full max-w-md bg-slate-800 rounded-t-3xl p-6 shadow-2xl animate-in slide-in-from-bottom duration-300">
        <div className="w-12 h-1.5 bg-slate-600 rounded-full mx-auto mb-6" />
        
        <h2 className="text-xl font-bold text-white mb-2">🚨 Report Sighting</h2>
        <p className="text-slate-400 text-sm mb-6">
            Location: {lat?.toFixed(4)}, {lng?.toFixed(4)}
        </p>

        {/* User Identity and Report Count */}
        <div className="mb-6 p-4 bg-slate-700 rounded-lg inline-block">
            <p className="text-sm text-slate-300">Reporting as: <span className="font-semibold text-amber-500">{identity?.nickname || "Anonymous Slug"}</span></p>
            <p className="text-sm text-slate-300">Total Reports Made: <span className="font-semibold text-amber-500">{identity?.reportCount || 0}</span></p>
        </div>

        {/* Report Type Selection and Submit Button */}
        <div className="space-y-4">
            <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">Vehicle Type</label>
            <select 
                value={type} 
                onChange={(e) => setType(e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 text-white rounded-xl p-3 outline-none focus:border-amber-500"
>
                <option>White Truck</option>
                <option>Motorcycle</option>
                <option>Officer on Foot</option>
                <option>Other</option>
            </select>
            </div>

            <button 
            onClick={() => {
                onSubmit({ lat, lng, type, timestamp: Date.now(), reportedBy: identity?.nickname ?? "Anonymous Slug" });
                incrementReportCount();
                onClose();
                }}
            className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold py-4 rounded-xl transition-colors"
            >
            Submit Report
            </button>
        </div>
        </div>
    </div>
    );
};

export default ReportForm;