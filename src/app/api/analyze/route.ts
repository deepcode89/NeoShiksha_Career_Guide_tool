import { NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { analyzeAssessmentData } from '@/lib/gemini';

export async function POST(req: Request) {
    try {
        const { answers } = await req.json();

        if (!answers) {
            return NextResponse.json({ error: 'Missing assessment data' }, { status: 400 });
        }

        const cookieStore = await cookies();
        const supabase = createServerClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
            {
                cookies: {
                    getAll() {
                        return cookieStore.getAll();
                    },
                },
            }
        );

        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        // 1. Call Gemini API for Analysis
        let analysisResult;
        try {
            analysisResult = await analyzeAssessmentData(answers);
        } catch (aiError) {
            console.error("AI Analysis failed:", aiError);
            return NextResponse.json({ error: 'Failed to generate AI insights' }, { status: 500 });
        }

        // 2. Save everything to Supabase
        const { data: insertData, error: dbError } = await supabase
            .from('assessments')
            .insert({
                user_id: user.id,
                type: 'full_profile',
                raw_data: answers,
                ai_analysis: analysisResult,
            })
            .select()
            .single();

        if (dbError) {
            console.error("Database insertion failed:", dbError);
            return NextResponse.json({ error: 'Failed to save results' }, { status: 500 });
        }

        return NextResponse.json({ success: true, assessmentId: insertData.id }, { status: 200 });

    } catch (error) {
        console.error("API Route Error (analyze):", error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
