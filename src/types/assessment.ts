export type AssessmentType = 'aptitude' | 'riasec' | 'mbti' | 'socioeconomic' | 'values';

export interface SocioEconomicData {
    familyBudget: 'low' | 'medium' | 'high' | 'unrestricted';
}

export interface ValueSystemData {
    workLifeBalance: number; // 1-5 scale (1 = Money/Fame driven, 5 = Work-Life Balance driven)
}
