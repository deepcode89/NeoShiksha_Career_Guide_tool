import { GoogleGenAI, Type, Schema } from '@google/genai';

// Initialize the SDK. It automatically picks up GEMINI_API_KEY from the environment.
const ai = new GoogleGenAI({});

const responseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
        summary: {
            type: Type.STRING,
            description: "A 2-3 sentence overarching summary of the student's profile based on all 3 assessments.",
        },
        aptitudeAnalysis: {
            type: Type.STRING,
            description: "Analysis of their logical, verbal and numerical skills.",
        },
        interestAnalysis: {
            type: Type.STRING,
            description: "Analysis of their RIASEC work environment preferences.",
        },
        personalityAnalysis: {
            type: Type.STRING,
            description: "Analysis of their MBTI personality traits.",
        },
        socioEconomicAnalysis: {
            type: Type.STRING,
            description: "Analysis of their socioeconomic factors, family budget constraints, and value systems (Work-Life balance vs Money/Fame).",
        },
        futureMarketAnalysis: {
            type: Type.STRING,
            description: "Detailed evaluation of whether the suggested career paths will survive AI/Automation in the next 10 years, factoring in market trends.",
        },
        topCareers: {
            type: Type.ARRAY,
            description: "Top 3 recommended career paths strictly tailored to their combined profile, value system, and financial constraints.",
            items: {
                type: Type.OBJECT,
                properties: {
                    title: { type: Type.STRING, description: "Job Title" },
                    reason: { type: Type.STRING, description: "Why this specifically fits their aptitude, interests, personality, and value system" },
                    matchScore: { type: Type.INTEGER, description: "Overall match score out of 100" },
                    automationRisk: { type: Type.STRING, description: "Risk level of this exact career being automated in 10-15 years (Low/Medium/High)" },
                    budgetFeasibility: { type: Type.STRING, description: "Is this career path (including required education) feasible given their family budget constraint? Explain briefly." }
                },
            }
        }
    },
    required: ["summary", "aptitudeAnalysis", "interestAnalysis", "personalityAnalysis", "socioEconomicAnalysis", "futureMarketAnalysis", "topCareers"],
};

export async function analyzeAssessmentData(answers: Record<string, any>) {
    const prompt = `
    You are an expert career counselor and psychometric analyst.
    Please analyze the following raw assessment data from a student.
    The data includes: 
    1. Aptitude scores
    2. RIASEC interest levels
    3. MBTI preferences
    4. Socio-Economic Factors (Family Budget)
    5. Value System (Work-Life Balance vs Money/Fame)
    
    Raw Data:
    ${JSON.stringify(answers, null, 2)}
    
    Provide a comprehensive analysis and 3 strictly tailored career recommendations. 
    Crucially, evaluate the "Future Market Demand Analysis" to determine if these careers will survive AI/Automation in the next 10 years, and ensure the careers are feasible within their "familyBudget".
  `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                temperature: 0.7,
            }
        });

        if (!response.text) {
            throw new Error("Empty response from Gemini API");
        }

        return JSON.parse(response.text);
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw error;
    }
}
