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
    addReport: (report: Omit<Report, 'id'>) => void; // Function to add a new report, without the 'id' since it will be generated
}