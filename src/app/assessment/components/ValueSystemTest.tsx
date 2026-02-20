'use client';

import { useAssessment } from '@/lib/AssessmentContext';
import QuestionCard from '@/components/forms/QuestionCard';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const VALUES_QUESTIONS = [
    {
        id: 'work_life_balance',
        text: 'Which statement aligns most with your core career motivation?',
        options: [
            { label: 'I want to maximize my income and fame, even if it means working 60+ hours a week.', value: 1 },
            { label: 'I am willing to work hard and long hours early on to secure financial freedom later.', value: 2 },
            { label: 'I want a moderate balance; a comfortable income with decent time off.', value: 3 },
            { label: 'I prioritize my personal life and family; I want a strictly 9-to-5 job.', value: 4 },
            { label: 'My personal time is my highest priority. I want extreme flexibility (e.g., remote, part-time).', value: 5 },
        ],
    },
    {
        id: 'impact_vs_security',
        text: 'Would you rather have a high-impact, risky career (like entrepreneurship) or a highly secure, predictable career?',
        options: [
            { label: 'Very High Risk / High Reward', value: 'high_risk' },
            { label: 'Moderate Risk', value: 'moderate' },
            { label: 'High Security & Predictability', value: 'secure' }
        ]
    }
];

export default function ValueSystemTest() {
    const { state, setAnswer, setType, nextStep, prevStep } = useAssessment();
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const currentQIndex = state.currentStep;
    const currentQuestion = VALUES_QUESTIONS[currentQIndex];

    const handleNext = async () => {
        if (currentQIndex < VALUES_QUESTIONS.length - 1) {
            nextStep();
        } else {
            // THIS IS THE FINAL STEP — submit all answers
            setIsSubmitting(true);

            try {
                const response = await fetch('/api/analyze', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ answers: state.answers }),
                });

                if (!response.ok) throw new Error('Analysis failed');

                router.push('/dashboard');
                router.refresh();

            } catch (error) {
                console.error("Submission error:", error);
                alert("There was an error generating your report. Please try again.");
            } finally {
                setIsSubmitting(false);
            }
        }
    };

    const handlePrev = () => {
        if (currentQIndex > 0) {
            prevStep();
        } else {
            setType('socioeconomic');
        }
    }

    if (!currentQuestion) return null;

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-100">Value System</h2>
                <p className="text-gray-400 mt-2">Part 5 of 5: Discovering your core life priorities</p>

                <div className="w-full bg-[#1f1f1f] rounded-full h-2.5 mt-4">
                    <div
                        className="bg-[#e67e22] h-2.5 rounded-full transition-all duration-300"
                        style={{ width: `${((currentQIndex + 1) / VALUES_QUESTIONS.length) * 100}%` }}
                    ></div>
                </div>
                <p className="text-xs text-gray-500 mt-1 text-right">
                    Question {currentQIndex + 1} of {VALUES_QUESTIONS.length}
                </p>
            </div>

            <div className="bg-[#111111] p-6 rounded-lg border border-[#333]">
                <QuestionCard
                    id={currentQuestion.id}
                    text={currentQuestion.text}
                    options={currentQuestion.options}
                    currentValue={state.answers[currentQuestion.id]}
                    onChange={(val) => setAnswer(currentQuestion.id, val)}
                />
            </div>

            <div className="mt-8 flex justify-between">
                <button
                    onClick={handlePrev}
                    disabled={isSubmitting}
                    className="px-6 py-2.5 border border-[#444] text-gray-300 font-medium rounded-lg hover:bg-[#1a1a1a] hover:border-gray-500 hover:text-white active:bg-[#222] disabled:opacity-50 transition-all duration-200"
                >
                    ← Previous
                </button>
                <button
                    onClick={handleNext}
                    disabled={!state.answers[currentQuestion.id] || isSubmitting}
                    className="px-6 py-2.5 bg-[#e67e22] text-white font-medium rounded-lg hover:bg-[#d67118] active:bg-[#c0650f] hover:shadow-lg hover:shadow-[#e67e22]/20 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-none transition-all duration-200 flex items-center"
                >
                    {isSubmitting ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Generating AI Report...
                        </>
                    ) : (
                        currentQIndex === VALUES_QUESTIONS.length - 1 ? 'Finish & Analyze ✨' : 'Next Question →'
                    )}
                </button>
            </div>
        </div>
    );
}
