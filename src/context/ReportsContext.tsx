/* eslint-disable react-refresh/only-export-components -- context module exports provider + hook */
import React, { createContext, useContext, useEffect, useState } from 'react';
import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    limit,
    onSnapshot,
    orderBy,
    query,
    type QueryDocumentSnapshot,
} from 'firebase/firestore';
import { onAuthStateChanged, signInAnonymously } from 'firebase/auth';
import { getFirebaseAuth, getFirestoreDb, isFirebaseConfigured } from '../lib/firebase';
import type { NewReport, Report } from '../types/report';

const TWO_HOURS_MS = 2 * 60 * 60 * 1000;
const REPORTS_LIMIT = 200;

// Define the shape of our context
interface ReportsContextType {
    reports: Report[];
    addReport: (report: NewReport) => Promise<void>; 
    deleteReport: (reportId: string) => Promise<void>;
    currentUid: string | null;
    isLoading: boolean;
    isError: boolean;
    errorMessage: string | null;
}

// Create the context with default values
const ReportsContext = createContext<ReportsContextType | undefined>(undefined);

// Map the Firestore documents to the Report type
function mapDocsToReports(docs: QueryDocumentSnapshot[]): Report[] {
    const minTs = Date.now() - TWO_HOURS_MS;
    return docs
        .map((docSnap) => {
            const d = docSnap.data();
            return {
                id: docSnap.id,
                uid: d.uid,
                lat: d.lat,
                lng: d.lng,
                type: d.type,
                timestamp: d.timestamp,
                reportedBy: d.reportedBy,
            } as Report;
        })
        .filter(
            (r) =>
                typeof r.uid === 'string' &&
                typeof r.lat === 'number' &&
                typeof r.lng === 'number' &&
                typeof r.timestamp === 'number' &&
                r.timestamp > minTs
        );
}

export const ReportsProvider = ({ children }: { children: React.ReactNode }) => {
    const configured = isFirebaseConfigured();
    const [reports, setReports] = useState<Report[]>([]);
    const [currentUid, setCurrentUid] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(configured);
    const [isError, setIsError] = useState(!configured);
    const [errorMessage, setErrorMessage] = useState<string | null>(
        !configured ? 'Firebase is not configured. Add VITE_FIREBASE_* variables to .env' : null
    );

    useEffect(() => {
        if (!configured) {
            return;
        }

        let unsub: (() => void) | undefined;
        let unsubAuth: (() => void) | undefined;
        try { // fetch reports from Firestore
            const auth = getFirebaseAuth();
            unsubAuth = onAuthStateChanged(auth, (user) => {
                setCurrentUid(user?.uid ?? null);
            });
            // Ensure we have a uid even if the user never signs in manually
            if (!auth.currentUser) {
                void signInAnonymously(auth).catch((err) => {
                    console.error('[Auth] anonymous sign-in failed', err);
                });
            }

            const db = getFirestoreDb();
            // create a query to get the latest reports from Firestore, equivalent to SELECT * FROM reports ORDER BY timestamp DESC LIMIT 200
            const q = query(
                collection(db, 'reports'),
                orderBy('timestamp', 'desc'),
                limit(REPORTS_LIMIT)
            );
            // subscribe to the query and update the reports state when the data changes
            unsub = onSnapshot(
                q,
                (snapshot) => {
                    setIsLoading(false);
                    setIsError(false);
                    setErrorMessage(null);
                    setReports(mapDocsToReports(snapshot.docs));
                },
                (err) => {
                    console.error('[Reports]', err);
                    setIsLoading(false);
                    setIsError(true);
                    setErrorMessage(err.message);
                }
            );
        } catch (e) { // catch any errors that occur when fetching reports from Firestore
            const msg = e instanceof Error ? e.message : String(e);
            queueMicrotask(() => {
                setIsLoading(false);
                setIsError(true);
                setErrorMessage(msg);
            });
        }

        return () => {
            unsub?.(); // unsubscribe from the Firestore chungus listener when the component unmounts
            unsubAuth?.();
        };
    }, [configured]); // useEffect to fetch reports from Firestore, runs once on component mount aka when the configured state changes (like when the Firebase configuration is done)

    // remove reports older than 2 hours even when Firestore has no new writes
    useEffect(() => {
        const interval = setInterval(() => { // set an interval to remove reports older than 2 hours every minute
            const minTs = Date.now() - TWO_HOURS_MS;
            setReports((prev) => prev.filter((r) => r.timestamp > minTs));
        }, 60_000);
        return () => clearInterval(interval);
    }, []); 

    const addReport = async (report: NewReport) => {
        const auth = getFirebaseAuth();
        if (!auth.currentUser) {
            await signInAnonymously(auth);
        }
        const uid = auth.currentUser?.uid;
        if (!uid) {
            throw new Error('Not signed in');
        }
        const db = getFirestoreDb();
        await addDoc(collection(db, 'reports'), {
            uid,
            lat: report.lat,
            lng: report.lng,
            type: report.type,
            timestamp: report.timestamp,
            reportedBy: report.reportedBy,
        });
    };

    const deleteReport = async (reportId: string) => {
        const auth = getFirebaseAuth();
        if (!auth.currentUser) {
            await signInAnonymously(auth);
        }
        const db = getFirestoreDb();
        await deleteDoc(doc(db, 'reports', reportId));
    };

    return (
        <ReportsContext.Provider
            value={{ reports, addReport, deleteReport, currentUid, isLoading, isError, errorMessage }}
        >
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
