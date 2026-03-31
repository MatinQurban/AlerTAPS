/* eslint-disable react-refresh/only-export-components -- context module exports provider + hook */
import React, { createContext, useContext, useState } from "react";
import { generateNickname } from "../utils/identity";

interface Identity {
    nickname: string;
    reportCount: number;
}

interface IdentityContextType {
    identity: Identity;
    incrementReportCount: () => void;
}

const IdentityContext = createContext<IdentityContextType | null>(null);

function readOrCreateIdentity(): Identity {
    const saved = localStorage.getItem("user-identity");
    if (saved) {
        try { // parse the saved identity from localStorage
            const parsed = JSON.parse(saved) as Identity;
            if (
                typeof parsed?.nickname === "string" &&
                typeof parsed?.reportCount === "number"
            ) {
                return parsed;
            }
        } catch {
            /* fall through */
        }
    }
    const newIdentity: Identity = { // if no identity is found, create a new one
        nickname: generateNickname(),
        reportCount: 0,
    };
    localStorage.setItem("user-identity", JSON.stringify(newIdentity));
    return newIdentity;
}

export const IdentityProvider = ({ children }: { children: React.ReactNode }) => {
    const [identity, setIdentity] = useState<Identity>(() => readOrCreateIdentity());

    const incrementReportCount = () => {
        setIdentity((prev) => {
            const updatedIdentity = { ...prev, reportCount: prev.reportCount + 1 };
            localStorage.setItem("user-identity", JSON.stringify(updatedIdentity));
            return updatedIdentity;
        });
    };

    return (
        <IdentityContext.Provider value={{ identity, incrementReportCount }}>
            {children}
        </IdentityContext.Provider>
    );
};

export const useIdentity = () => {
    const context = useContext(IdentityContext);
    if (!context) throw new Error("useIdentity must be used within an IdentityProvider");
    return context;
};
