"use client"
import React, { createContext, useContext } from 'react';
import { useSurvey as useSurveyHook } from '../hooks/useSurvey';

const SurveyContext = createContext<ReturnType<typeof useSurveyHook> | null>(null);

export const SurveyProvider = ({ children }: { children: React.ReactNode }) => {
    const survey = useSurveyHook();
    return <SurveyContext.Provider value={survey}>{children}</SurveyContext.Provider>;
};


export const useSurvey = () => {
    const context = useContext(SurveyContext);
    if (!context) {
        throw new Error('useSurvey debe usarse dentro de un SurveyProvider');
    }
    return context;
};