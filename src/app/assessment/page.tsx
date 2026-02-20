'use client'

import { useAssessment } from '@/lib/AssessmentContext'
import AptitudeTest from '@/app/assessment/components/AptitudeTest'
import RIASECTest from '@/app/assessment/components/RIASECTest'
import MBTITest from '@/app/assessment/components/MBTITest'
import SocioEconomicTest from '@/app/assessment/components/SocioEconomicTest'
import ValueSystemTest from '@/app/assessment/components/ValueSystemTest'

export default function AssessmentPage() {
    const { state } = useAssessment()

    // Routing helper based on current assessment type
    const renderCurrentModule = () => {
        switch (state.type) {
            case 'aptitude':
                return <AptitudeTest />
            case 'riasec':
                return <RIASECTest />
            case 'mbti':
                return <MBTITest />
            case 'socioeconomic':
                return <SocioEconomicTest />
            case 'values':
                return <ValueSystemTest />
            default:
                return <div>Unknown Assessment Type</div>
        }
    }

    return (
        <div className="bg-[#111111] shadow rounded-lg max-w-4xl mx-auto overflow-hidden border border-[#222]">
            {/* Progress header could go here */}
            <div className="px-4 py-4 border-b border-[#222] bg-[#0a0a0a] flex space-x-4 overflow-x-auto">
                {['aptitude', 'riasec', 'mbti', 'socioeconomic', 'values'].map((type) => (
                    <div
                        key={type}
                        className={`text-sm font-medium uppercase tracking-wider shrink-0 ${state.type === type ? 'text-[#e67e22]' : 'text-gray-500'}`}
                    >
                        {type}
                    </div>
                ))}
            </div>

            <div className="p-6 sm:p-8">
                {renderCurrentModule()}
            </div>
        </div>
    )
}
