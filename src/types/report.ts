export interface Report {
    id: string;
    uid: string;
    lat: number;
    lng: number;
    type: string;
    timestamp: number;
    reportedBy: string;
}

export type NewReport = Omit<Report, 'id' | 'uid'>;
