import React, { createContext, useContext, useState, useEffect } from 'react';

// What a report object will look like
interface Report {
    id: string;
    lat: number;
    lng: number;
    type: string;
    timestamp: number;
}

// Define the shape of our context
interface ReportsContextType {
    reports: Report[]; // List of all reports
    addReport: (report: Omit<Report, 'id'>) => void; // Function to add a new report, without the 'id' since user dk it
}

// Create the context with default values
const ReportsContext = createContext<ReportsContextType | undefined>(undefined);

export const ReportsProvider = ({ children }: { children: React.ReactNode }) => {
    const [reports, setReports] = useState<Report[]>([]); // generated as empty array, but will be loaded from localStorage on mount

    // For now I'll just load and save reports to localStorage, but this should be swapped out for an API/backend or something
    useEffect(() => {
        const storedReports = localStorage.getItem('reports');
        if (storedReports) setReports(JSON.parse(storedReports));
    }, []);

    useEffect(() => {
        localStorage.setItem('reports', JSON.stringify(reports));
    }, [reports]);

    const addReport = (report: Omit<Report, 'id'>) => {
        const newReport = { ...report, 
            id: Date.now().toString() + "_" + Math.random().toString(36).substr(2, 9) }; // Generate a simple unique ID
        setReports(prev => [...prev, newReport]);
    };

    return (
        <ReportsContext.Provider value={{ reports, addReport }}>
            {children}
        </ReportsContext.Provider>
    );
};

// Custom hook for easy access to the context
export const useReports = () => {
    const context = useContext(ReportsContext);
    if (!context) throw new Error('useReports must be used within a ReportsProvider');
    return context;
};