import React, { createContext, useContext, useState, useEffect } from "react";
import { generateNickname } from "../utils/identity";

interface Identity {
    nickname: string;
    reportCount: number;
}

interface IdentityContextType {
    identity: Identity | null;
    incrementReportCount: () => void;
}

const IdentityContext = createContext<IdentityContextType | null>(null);

export const IdentityProvider = ({ children }: { children: React.ReactNode }) => {
    const [identity, setIdentity] = useState<Identity | null>(null);

    useEffect(() => {
        // generate a nickname and load report count from localStorage every time system loads
        const saved = localStorage.getItem("user-identity");
        if (saved) {
            setIdentity(JSON.parse(saved));
        } else {
            const newIdentity = {
                nickname: generateNickname(),
                reportCount: 0
            };
            setIdentity(newIdentity);
            localStorage.setItem("user-identity", JSON.stringify(newIdentity));
        }
    }, []);

    const incrementReportCount = () => {
        if (!identity) return;
        const updatedIdentity = { ...identity, reportCount: identity.reportCount + 1 };
        setIdentity(updatedIdentity);
        localStorage.setItem("user-identity", JSON.stringify(updatedIdentity));
    };

    return (
        <IdentityContext.Provider value={{ identity, incrementReportCount }}>
            {children}
        </IdentityContext.Provider>
    );
}

export const useIdentity = () => {
    const context = useContext(IdentityContext);
    if (!context) throw new Error("useIdentity must be used within an IdentityProvider");
    return context;
}