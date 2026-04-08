import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { generateMarkdownReport, ReportData } from '@/lib/report-generator';

const TMP_DIR = path.join(process.cwd(), 'tmp');

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sessionId } = body;

    if (!sessionId) {
      return NextResponse.json({ success: false, error: 'sessionId required' }, { status: 400 });
    }

    // Load results and rule
    const results = JSON.parse(await fs.readFile(path.join(TMP_DIR, sessionId, 'results.json'), 'utf-8'));
    const rule = JSON.parse(await fs.readFile(path.join(TMP_DIR, sessionId, 'rule.json'), 'utf-8'));

    const reportData: ReportData = {
      generatedAt: new Date().toLocaleString('zh-CN'),
      totalFiles: results.length,
      ruleName: rule.name,
      results,
    };

    const markdown = generateMarkdownReport(reportData);

    // Save report
    const reportPath = path.join(TMP_DIR, sessionId, 'report.md');
    await fs.writeFile(reportPath, markdown);

    return NextResponse.json({
      success: true,
      report: markdown,
      downloadPath: `/api/report?sessionId=${sessionId}`,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Report generation failed' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('sessionId');

    if (!sessionId) {
      return NextResponse.json({ success: false, error: 'sessionId required' }, { status: 400 });
    }

    const reportPath = path.join(TMP_DIR, sessionId, 'report.md');
    const report = await fs.readFile(reportPath, 'utf-8');

    return new NextResponse(report, {
      headers: {
        'Content-Type': 'text/markdown; charset=utf-8',
        'Content-Disposition': `attachment; filename="log-analysis-report-${sessionId}.md"`,
      },
    });
  } catch {
    return NextResponse.json({ success: false, error: 'Report not found' }, { status: 404 });
  }
}