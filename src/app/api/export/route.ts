import { NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { generatePDFReport } from '@/lib/pdf';

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const id = searchParams.get('id');

        if (!id) {
            return NextResponse.json({ error: 'Missing assessment ID' }, { status: 400 });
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

        // Fetch the specific assessment
        const { data: assessment, error } = await supabase
            .from('assessments')
            .select('*')
            .eq('id', id)
            .eq('user_id', user.id)
            .single();

        if (error || !assessment) {
            return NextResponse.json({ error: 'Assessment not found' }, { status: 404 });
        }

        // Generate PDF Buffer
        const pdfBuffer = await generatePDFReport(assessment);

        // Return as downloadable file with proper headers
        const uint8 = new Uint8Array(pdfBuffer);
        return new Response(uint8, {
            status: 200,
            headers: {
                'Content-Type': 'application/pdf',
                'Content-Length': String(uint8.byteLength),
                'Content-Disposition': 'attachment; filename="Neo_Shiksha_Career_Report.pdf"',
            },
        });

    } catch (error) {
        console.error("API Route Error (export):", error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
