'use client';

import { useAssessment } from '@/lib/AssessmentContext';
import QuestionCard from '@/components/forms/QuestionCard';

const MBTI_QUESTIONS = [
    {
        id: 'mbti_EI',
        text: 'At a social event, do you usually:',
        options: [
            { label: 'Interact with many, including strangers (E)', value: 'E' },
            { label: 'Interact with a few people you already know (I)', value: 'I' },
        ],
    },
    {
        id: 'mbti_SN',
        text: 'Are you more drawn to:',
        options: [
            { label: 'Practical, concrete, and factual information (S)', value: 'S' },
            { label: 'Ideas, concepts, and future possibilities (N)', value: 'N' },
        ],
    },
    {
        id: 'mbti_TF',
        text: 'When making decisions, do you rely more on:',
        options: [
            { label: 'Logic, objective analysis, and reason (T)', value: 'T' },
            { label: 'Personal values, harmony, and empathy (F)', value: 'F' },
        ],
    },
    {
        id: 'mbti_JP',
        text: 'Do you prefer your daily life to be:',
        options: [
            { label: 'Structured, scheduled, and organized (J)', value: 'J' },
            { label: 'Flexible, adaptable, and spontaneous (P)', value: 'P' },
        ],
    }
];

export default function MBTITest() {
    const { state, setAnswer, setType, nextStep, prevStep } = useAssessment();
    const currentQIndex = state.currentStep;
    const currentQuestion = MBTI_QUESTIONS[currentQIndex];

    const handleNext = () => {
        if (currentQIndex < MBTI_QUESTIONS.length - 1) {
            nextStep();
        } else {
            setType('socioeconomic');
        }
    };

    const handlePrev = () => {
        if (currentQIndex > 0) {
            prevStep();
        } else {
            setType('riasec');
        }
    }

    if (!currentQuestion) return null;

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-white">Personality Type (MBTI)</h2>
                <p className="text-gray-400 mt-2">Part 3 of 5: Understanding how you perceive the world</p>

                <div className="w-full bg-[#1f1f1f] rounded-full h-2.5 mt-4">
                    <div
                        className="bg-[#e67e22] h-2.5 rounded-full transition-all duration-300"
                        style={{ width: `${((currentQIndex + 1) / MBTI_QUESTIONS.length) * 100}%` }}
                    ></div>
                </div>
                <p className="text-xs text-gray-500 mt-1 text-right">
                    Question {currentQIndex + 1} of {MBTI_QUESTIONS.length}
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
                    {currentQIndex === MBTI_QUESTIONS.length - 1 ? 'Next Section →' : 'Next Question →'}
                </button>
            </div>
        </div>
    );
}
