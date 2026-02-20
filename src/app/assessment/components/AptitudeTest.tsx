'use client';

import { useAssessment } from '@/lib/AssessmentContext';
import QuestionCard from '@/components/forms/QuestionCard';

const APTITUDE_QUESTIONS = [
    {
        id: 'apt_1',
        text: 'If a machine can produce 50 widgets in 5 minutes, how many widgets can it produce in an hour?',
        options: [
            { label: '300', value: '300' },
            { label: '500', value: '500' },
            { label: '600', value: '600' }, // Correct
            { label: '150', value: '150' },
        ],
    },
    {
        id: 'apt_2',
        text: 'Which word does NOT belong with the others?',
        options: [
            { label: 'Apple', value: 'apple' },
            { label: 'Banana', value: 'banana' },
            { label: 'Carrot', value: 'carrot' }, // Correct
            { label: 'Grape', value: 'grape' },
        ],
    },
    {
        id: 'apt_3',
        text: 'What is the missing number in the sequence: 2, 6, 12, 20, 30, ?',
        options: [
            { label: '38', value: '38' },
            { label: '40', value: '40' },
            { label: '42', value: '42' }, // Correct (differences: 4, 6, 8, 10, 12)
            { label: '44', value: '44' },
        ],
    }
];

export default function AptitudeTest() {
    const { state, setAnswer, setType, nextStep } = useAssessment();
    const currentQIndex = state.currentStep;
    const currentQuestion = APTITUDE_QUESTIONS[currentQIndex];

    const handleNext = () => {
        if (currentQIndex < APTITUDE_QUESTIONS.length - 1) {
            nextStep();
        } else {
            setType('riasec');
        }
    };

    if (!currentQuestion) return null;

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-white">Aptitude Assessment</h2>
                <p className="text-gray-400 mt-2">Part 1 of 5: Logical and Numerical Reasoning</p>

                <div className="w-full bg-[#1f1f1f] rounded-full h-2.5 mt-4">
                    <div
                        className="bg-[#e67e22] h-2.5 rounded-full transition-all duration-300"
                        style={{ width: `${((currentQIndex + 1) / APTITUDE_QUESTIONS.length) * 100}%` }}
                    ></div>
                </div>
                <p className="text-xs text-gray-500 mt-1 text-right">
                    Question {currentQIndex + 1} of {APTITUDE_QUESTIONS.length}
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

            <div className="mt-8 flex justify-end">
                <button
                    onClick={handleNext}
                    disabled={!state.answers[currentQuestion.id]}
                    className="px-6 py-2.5 bg-[#e67e22] text-white font-medium rounded-lg hover:bg-[#d67118] active:bg-[#c0650f] hover:shadow-lg hover:shadow-[#e67e22]/20 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-none transition-all duration-200"
                >
                    {currentQIndex === APTITUDE_QUESTIONS.length - 1 ? 'Next Section →' : 'Next Question →'}
                </button>
            </div>
        </div>
    );
}
