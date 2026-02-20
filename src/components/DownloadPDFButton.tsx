'use client';

import { useState } from 'react';

interface DownloadButtonProps {
    assessmentId: string;
}

export default function DownloadPDFButton({ assessmentId }: DownloadButtonProps) {
    const [isDownloading, setIsDownloading] = useState(false);

    const handleDownload = async () => {
        setIsDownloading(true);
        try {
            // Fetch PDF binary — we handle this ourselves so Next.js router
            // never touches the binary stream
            const response = await fetch(`/api/export?id=${assessmentId}`);

            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }

            // Convert the response to a Blob
            const blob = await response.blob();

            // Create a temporary object URL and trigger a real OS-level download
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'Neo_Shiksha_Career_Report.pdf';
            document.body.appendChild(a);
            a.click();

            // Clean up
            setTimeout(() => {
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
            }, 100);
        } catch (error) {
            console.error('Download failed:', error);
            alert('Failed to download PDF. Please try again.');
        } finally {
            setIsDownloading(false);
        }
    };

    return (
        <button
            onClick={handleDownload}
            disabled={isDownloading}
            className="inline-flex items-center px-3 py-1 border border-[#444] shadow-sm text-sm leading-4 font-medium rounded-md text-gray-300 bg-[#1a1a1a] hover:bg-[#222] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#e67e22] disabled:opacity-60 disabled:cursor-wait transition-colors"
        >
            {isDownloading ? (
                <>
                    <svg className="animate-spin -ml-0.5 mr-2 h-4 w-4 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Downloading...
                </>
            ) : (
                <>
                    <svg className="-ml-0.5 mr-2 h-4 w-4 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Export PDF
                </>
            )}
        </button>
    );
}
