'use client';

import { useAssessment } from '@/lib/AssessmentContext';
import QuestionCard from '@/components/forms/QuestionCard';

const SOCIOECONOMIC_QUESTIONS = [
    {
        id: 'budget_constraint',
        text: 'What is your family\'s approximate budget constraint for your higher education?',
        options: [
            { label: 'Low (Heavy reliance on scholarships/loans)', value: 'low' },
            { label: 'Medium (Can afford state universities or partial private tuition)', value: 'medium' },
            { label: 'High (Can afford most private universities)', value: 'high' },
            { label: 'Unrestricted (Budget is not a primary concern)', value: 'unrestricted' },
        ],
    },
    {
        id: 'time_investment',
        text: 'How many years are you willing to invest in education before entering the workforce full-time?',
        options: [
            { label: '1-2 years (Certifications, Associate\'s Degree)', value: 'short' },
            { label: '3-4 years (Standard Bachelor\'s Degree)', value: 'medium' },
            { label: '5-8+ years (Master\'s, PhD, Medical/Law School)', value: 'long' }
        ]
    }
];

export default function SocioEconomicTest() {
    const { state, setAnswer, setType, nextStep, prevStep } = useAssessment();
    const currentQIndex = state.currentStep;
    const currentQuestion = SOCIOECONOMIC_QUESTIONS[currentQIndex];

    const handleNext = () => {
        if (currentQIndex < SOCIOECONOMIC_QUESTIONS.length - 1) {
            nextStep();
        } else {
            setType('values');
        }
    };

    const handlePrev = () => {
        if (currentQIndex > 0) {
            prevStep();
        } else {
            setType('mbti');
        }
    }

    if (!currentQuestion) return null;

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-100">Socio-Economic Factors</h2>
                <p className="text-gray-400 mt-2">Part 4 of 5: Understanding financial and time constraints</p>

                <div className="w-full bg-[#1f1f1f] rounded-full h-2.5 mt-4">
                    <div
                        className="bg-[#e67e22] h-2.5 rounded-full transition-all duration-300"
                        style={{ width: `${((currentQIndex + 1) / SOCIOECONOMIC_QUESTIONS.length) * 100}%` }}
                    ></div>
                </div>
                <p className="text-xs text-gray-500 mt-1 text-right">
                    Question {currentQIndex + 1} of {SOCIOECONOMIC_QUESTIONS.length}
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
                    className="px-6 py-2.5 border border-[#444] text-gray-300 font-medium rounded-lg hover:bg-[#1a1a1a] hover:border-gray-500 hover:text-white active:bg-[#222] transition-all duration-200"
                >
                    ← Previous
                </button>
                <button
                    onClick={handleNext}
                    disabled={!state.answers[currentQuestion.id]}
                    className="px-6 py-2.5 bg-[#e67e22] text-white font-medium rounded-lg hover:bg-[#d67118] active:bg-[#c0650f] hover:shadow-lg hover:shadow-[#e67e22]/20 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-none transition-all duration-200"
                >
                    {currentQIndex === SOCIOECONOMIC_QUESTIONS.length - 1 ? 'Next Section →' : 'Next Question →'}
                </button>
            </div>
        </div>
    );
}
