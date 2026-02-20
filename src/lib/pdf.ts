import PDFDocument from 'pdfkit';

export async function generatePDFReport(assessmentData: any): Promise<Buffer> {
    return new Promise((resolve, reject) => {
        try {
            // Use layout: 'Portrait' and avoid loading external font files
            // by explicitly using Helvetica which is a built-in PDF standard font
            const doc = new PDFDocument({
                margin: 50,
                bufferPages: true,
                font: 'Helvetica',
            });
            const buffers: Uint8Array[] = [];

            doc.on('data', (chunk: Uint8Array) => buffers.push(chunk));
            doc.on('end', () => {
                const pdfData = Buffer.concat(buffers);
                resolve(pdfData);
            });
            doc.on('error', reject);

            // ── Header ──────────────────────────────────────────────
            doc.font('Helvetica-Bold')
                .fontSize(26)
                .fillColor('#e67e22')
                .text('Neo Shiksha Career Guide', { align: 'center' });
            doc.moveDown(0.3);
            doc.font('Helvetica')
                .fontSize(13)
                .fillColor('#6b7280')
                .text('Comprehensive Psychometric Analysis', { align: 'center' });
            doc.moveDown(0.3);
            doc.fontSize(10)
                .fillColor('#9ca3af')
                .text(`Generated on ${new Date(assessmentData.created_at || Date.now()).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`, { align: 'center' });

            // Divider
            doc.moveDown(1);
            doc.moveTo(50, doc.y).lineTo(doc.page.width - 50, doc.y).strokeColor('#d1d5db').lineWidth(0.5).stroke();
            doc.moveDown(1);

            // Extract ai_analysis safely
            const ai = assessmentData.ai_analysis;
            if (!ai) {
                doc.font('Helvetica').fontSize(12).fillColor('#374151').text('Analysis data is not available for this assessment.');
                doc.end();
                return;
            }

            // ── Helper: Section heading ─────────────────────────────
            const sectionHeading = (number: string, title: string) => {
                doc.font('Helvetica-Bold').fontSize(16).fillColor('#e67e22').text(`${number}. ${title}`);
                doc.moveDown(0.4);
            };

            const bodyText = (text: string | undefined | null) => {
                doc.font('Helvetica').fontSize(11).fillColor('#374151').text(text || 'Data not available.', { align: 'justify', lineGap: 2 });
                doc.moveDown(1.2);
            };

            // ── Executive Summary ───────────────────────────────────
            doc.font('Helvetica-Bold').fontSize(18).fillColor('#111827').text('Executive Summary');
            doc.moveDown(0.4);
            bodyText(ai.summary);

            // ── Section 1 ───────────────────────────────────────────
            sectionHeading('1', 'Cognitive Aptitude');
            bodyText(ai.aptitudeAnalysis);

            // ── Section 2 ───────────────────────────────────────────
            sectionHeading('2', 'Work Environment Interests (RIASEC)');
            bodyText(ai.interestAnalysis);

            // ── Section 3 ───────────────────────────────────────────
            sectionHeading('3', 'Personality Profile (MBTI)');
            bodyText(ai.personalityAnalysis);

            // ── Section 4 ───────────────────────────────────────────
            sectionHeading('4', 'Socio-Economic & Value Profile');
            bodyText(ai.socioEconomicAnalysis);

            // ── Section 5 ───────────────────────────────────────────
            sectionHeading('5', 'Future Market Demand Analysis');
            bodyText(ai.futureMarketAnalysis);

            // ── Career Paths (new page) ─────────────────────────────
            doc.addPage();
            doc.font('Helvetica-Bold').fontSize(20).fillColor('#111827').text('Recommended Career Paths');
            doc.moveDown(1);

            if (ai.topCareers && Array.isArray(ai.topCareers)) {
                ai.topCareers.forEach((career: any, index: number) => {
                    // Check if we need a new page
                    if (doc.y > doc.page.height - 180) {
                        doc.addPage();
                    }

                    doc.font('Helvetica-Bold').fontSize(14).fillColor('#e67e22')
                        .text(`${index + 1}. ${career.title} — ${career.matchScore}% Match`);
                    doc.moveDown(0.4);

                    doc.font('Helvetica-Bold').fontSize(10).fillColor('#1f2937').text('Why it fits:');
                    doc.font('Helvetica').fontSize(10).fillColor('#374151').text(career.reason || 'Not specified', { align: 'justify', lineGap: 1 });
                    doc.moveDown(0.3);

                    doc.font('Helvetica-Bold').fontSize(10).fillColor('#1f2937').text('Automation Risk (10-15 Years):');
                    doc.font('Helvetica').fontSize(10).fillColor('#dc2626').text(career.automationRisk || 'Not specified', { align: 'justify', lineGap: 1 });
                    doc.moveDown(0.3);

                    doc.font('Helvetica-Bold').fontSize(10).fillColor('#1f2937').text('Budget Feasibility:');
                    doc.font('Helvetica').fontSize(10).fillColor('#16a34a').text(career.budgetFeasibility || 'Not specified', { align: 'justify', lineGap: 1 });
                    doc.moveDown(1.2);
                });
            }

            doc.end();
        } catch (error) {
            reject(error);
        }
    });
}
