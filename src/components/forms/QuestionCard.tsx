'use client';

interface QuestionProps {
    id: string;
    text: string;
    options: { label: string; value: string | number }[];
    currentValue: any;
    onChange: (value: any) => void;
}

export default function QuestionCard({ id, text, options, currentValue, onChange }: QuestionProps) {
    return (
        <div className="mb-8">
            <h3 className="text-lg font-medium text-gray-100 mb-4">{text}</h3>
            <div className="space-y-3">
                {options.map((option, index) => (
                    <label
                        key={index}
                        className={`
              flex items-center p-4 border rounded-lg cursor-pointer transition-all duration-200
              ${currentValue === option.value
                                ? 'border-[#e67e22] bg-[#e67e22]/10 ring-1 ring-[#e67e22]'
                                : 'border-gray-700 hover:bg-[#1a1a1a] hover:border-gray-500'}
            `}
                    >
                        <input
                            type="radio"
                            name={id}
                            value={option.value}
                            checked={currentValue === option.value}
                            onChange={() => onChange(option.value)}
                            className="h-4 w-4 text-[#e67e22] border-gray-600 focus:ring-[#e67e22] bg-transparent"
                        />
                        <span className="ml-3 block text-sm font-medium text-gray-200">
                            {option.label}
                        </span>
                    </label>
                ))}
            </div>
        </div>
    );
}
