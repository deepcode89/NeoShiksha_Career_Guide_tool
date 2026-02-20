'use client'

import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { Database } from '@/types/database.types';

import { AssessmentType } from '@/types/assessment';

interface AssessmentState {
    currentStep: number;
    type: AssessmentType;
    answers: Record<string, any>;
    isCompleted: boolean;
}

interface AssessmentContextType {
    state: AssessmentState;
    setType: (type: AssessmentType) => void;
    nextStep: () => void;
    prevStep: () => void;
    setStep: (step: number) => void;
    setAnswer: (questionId: string, answer: any) => void;
    completeAssessment: () => void;
    resetAssessment: () => void;
}

const initialState: AssessmentState = {
    currentStep: 0,
    type: 'aptitude',
    answers: {},
    isCompleted: false,
};

const AssessmentContext = createContext<AssessmentContextType | undefined>(undefined);

export function AssessmentProvider({ children }: { children: ReactNode }) {
    const [state, setState] = useState<AssessmentState>(initialState);

    const setType = (type: AssessmentType) => {
        // Preserve answers when switching modules, only reset step
        setState((prev) => ({ ...prev, type, currentStep: 0 }));
    };

    const nextStep = () => {
        setState((prev) => ({ ...prev, currentStep: prev.currentStep + 1 }));
    };

    const prevStep = () => {
        setState((prev) => ({ ...prev, currentStep: Math.max(0, prev.currentStep - 1) }));
    };

    const setStep = (step: number) => {
        setState((prev) => ({ ...prev, currentStep: step }));
    };

    const setAnswer = (questionId: string, answer: any) => {
        setState((prev) => ({
            ...prev,
            answers: { ...prev.answers, [questionId]: answer },
        }));
    };

    const completeAssessment = () => {
        setState((prev) => ({ ...prev, isCompleted: true }));
    };

    const resetAssessment = () => {
        setState(initialState);
    };

    return (
        <AssessmentContext.Provider
            value={{
                state,
                setType,
                nextStep,
                prevStep,
                setStep,
                setAnswer,
                completeAssessment,
                resetAssessment,
            }}
        >
            {children}
        </AssessmentContext.Provider>
    );
}

export function useAssessment() {
    const context = useContext(AssessmentContext);
    if (context === undefined) {
        throw new Error('useAssessment must be used within an AssessmentProvider');
    }
    return context;
}
