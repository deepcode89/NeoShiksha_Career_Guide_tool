import Link from "next/link";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import DownloadPDFButton from "@/components/DownloadPDFButton";

function formatDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

export default async function DashboardPage() {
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

    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) return null;

    // Fetch user's assessment history ordered by newest first
    const { data: assessmentHistory } = await supabase
        .from('assessments')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

    return (
        <div className="space-y-6">
            <div className="bg-[#111111] px-4 py-5 border-b border-[#222] sm:px-6 rounded-lg shadow-sm flex justify-between items-center flex-wrap gap-4">
                <div>
                    <h3 className="text-lg leading-6 font-medium text-white">
                        Welcome back, {user.email}
                    </h3>
                    <p className="mt-1 text-sm text-gray-400">
                        Track your progress and access your career reports here.
                    </p>
                </div>
                <form action="/auth/signout" method="post">
                    <button type="submit" className="text-sm font-medium text-red-400 hover:text-red-300">
                        Sign out
                    </button>
                </form>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                {/* Quick Actions Card */}
                <div className="bg-[#111111] overflow-hidden shadow rounded-lg border border-[#222] h-fit">
                    <div className="px-4 py-6 sm:p-6 text-center text-[#e67e22] bg-[#0a0a0a] border-b border-[#222]">
                        <h4 className="font-semibold mb-2">Ready to discover?</h4>
                        <p className="text-sm text-gray-400 mb-6">Take our comprehensive psychometric assessment to get personalized career insights.</p>
                        <Link
                            href="/assessment"
                            className="inline-flex items-center justify-center w-full px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-[#e67e22] hover:bg-[#cf711f]"
                        >
                            Start New Assessment
                        </Link>
                    </div>
                </div>

                {/* History / Insights List */}
                <div className="bg-[#111111] overflow-hidden shadow rounded-lg lg:col-span-2 border border-[#222]">
                    <div className="px-4 py-5 sm:p-6">
                        <h4 className="text-lg font-medium text-white mb-4">Historical Reports</h4>

                        {!assessmentHistory || assessmentHistory.length === 0 ? (
                            <div className="text-center py-10 bg-[#0a0a0a] rounded border border-dashed border-[#333]">
                                <p className="text-sm text-gray-500">You haven&apos;t taken any assessments yet.</p>
                            </div>
                        ) : (
                            <div className="space-y-6 divide-y divide-[#222]">
                                {assessmentHistory.map((entry) => {
                                    const ai = entry.ai_analysis as any;
                                    return (
                                        <div key={entry.id} className="pt-6 first:pt-0">
                                            <div className="flex justify-between items-start mb-4">
                                                <div>
                                                    <h5 className="font-semibold text-white">Career Profile Analysis</h5>
                                                    <p className="text-sm text-gray-500">Completed on {formatDate(entry.created_at)}</p>
                                                </div>
                                                <DownloadPDFButton assessmentId={entry.id} />
                                            </div>

                                            {ai && (
                                                <div className="bg-[#0a0a0a] rounded-lg p-4 border border-[#222]">
                                                    <p className="text-sm text-gray-300 mb-4">{ai.summary}</p>
                                                    <div className="text-sm font-medium text-white mb-2">Top Recommendations:</div>
                                                    <ul className="list-disc pl-5 space-y-1">
                                                        {ai.topCareers?.map((career: any, idx: number) => (
                                                            <li key={idx} className="text-sm text-gray-400">
                                                                <span className="font-medium text-[#e67e22]">{career.title}</span> - {career.matchScore}% Match
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}
                                        </div>
                                    )
                                })}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
