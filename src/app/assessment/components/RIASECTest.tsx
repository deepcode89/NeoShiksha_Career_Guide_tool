'use client';

import { useAssessment } from '@/lib/AssessmentContext';
import QuestionCard from '@/components/forms/QuestionCard';

const RIASEC_QUESTIONS = [
    {
        id: 'ria_R',
        text: 'How much do you enjoy working with your hands, building, or fixing things?',
        options: [
            { label: 'Strongly Dislike', value: 1 },
            { label: 'Dislike', value: 2 },
            { label: 'Neutral', value: 3 },
            { label: 'Enjoy', value: 4 },
            { label: 'Strongly Enjoy', value: 5 },
        ],
    },
    {
        id: 'ria_I',
        text: 'How much do you enjoy analyzing data, solving complex problems, and doing research?',
        options: [
            { label: 'Strongly Dislike', value: 1 },
            { label: 'Dislike', value: 2 },
            { label: 'Neutral', value: 3 },
            { label: 'Enjoy', value: 4 },
            { label: 'Strongly Enjoy', value: 5 },
        ],
    },
    {
        id: 'ria_A',
        text: 'How much do you enjoy creating art, writing, music, or expressing yourself creatively?',
        options: [
            { label: 'Strongly Dislike', value: 1 },
            { label: 'Dislike', value: 2 },
            { label: 'Neutral', value: 3 },
            { label: 'Enjoy', value: 4 },
            { label: 'Strongly Enjoy', value: 5 },
        ],
    }
];

export default function RIASECTest() {
    const { state, setAnswer, setType, nextStep, prevStep } = useAssessment();
    const currentQIndex = state.currentStep;
    const currentQuestion = RIASEC_QUESTIONS[currentQIndex];

    const handleNext = () => {
        if (currentQIndex < RIASEC_QUESTIONS.length - 1) {
            nextStep();
        } else {
            setType('mbti');
        }
    };

    const handlePrev = () => {
        if (currentQIndex > 0) {
            prevStep();
        } else {
            setType('aptitude');
        }
    }

    if (!currentQuestion) return null;

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-white">Interest Assessment (RIASEC)</h2>
                <p className="text-gray-400 mt-2">Part 2 of 5: Discovering your work environment preferences</p>

                <div className="w-full bg-[#1f1f1f] rounded-full h-2.5 mt-4">
                    <div
                        className="bg-[#e67e22] h-2.5 rounded-full transition-all duration-300"
                        style={{ width: `${((currentQIndex + 1) / RIASEC_QUESTIONS.length) * 100}%` }}
                    ></div>
                </div>
                <p className="text-xs text-gray-500 mt-1 text-right">
                    Question {currentQIndex + 1} of {RIASEC_QUESTIONS.length}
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
                    {currentQIndex === RIASEC_QUESTIONS.length - 1 ? 'Next Section →' : 'Next Question →'}
                </button>
            </div>
        </div>
    );
}
