import { NextRequest, NextResponse } from 'next/server';
import pLimit from 'p-limit';
import fs from 'fs/promises';
import path from 'path';
import { processLogFile } from '@/lib/rule-engine';
import { RuleConfig } from '@/lib/rule-engine';
import { runAnalysis } from '@/lib/analysis-engine';

// Increase API route timeout for batch processing with AI analysis
export const maxDuration = 300; // 5 minutes

const TMP_DIR = path.join(process.cwd(), 'tmp');
const FILE_CONCURRENCY_LIMIT = 2;  // Reduced for API timeout safety
const SKILL_CONCURRENCY_LIMIT = 1; // Process skills sequentially to avoid timeout

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sessionId, concurrency = FILE_CONCURRENCY_LIMIT } = body;

    if (!sessionId) {
      return NextResponse.json({ success: false, error: 'sessionId required' }, { status: 400 });
    }

    // Load metadata and rule
    const metadata = JSON.parse(await fs.readFile(path.join(TMP_DIR, sessionId, 'metadata.json'), 'utf-8'));
    const rule: RuleConfig = JSON.parse(await fs.readFile(path.join(TMP_DIR, sessionId, 'rule.json'), 'utf-8'));

    // Extract enabled analysis skills
    const analysisSkills = rule.analysisSkills?.filter(s => s.enabled) || [];

    const files = metadata.files;
    const limit = pLimit(concurrency);

    // Process files in parallel with concurrency limit
    const processPromises = files.map((file: { id: string; filename: string; vehicleId: string }) =>
      limit(async () => {
        const result = await processLogFile(
          path.join(TMP_DIR, sessionId, 'logs', file.filename),
          rule,
          file.id,
          file.filename,
          file.vehicleId
        );

        // Execute analysis if there are enabled skills and matches found
        if (analysisSkills.length > 0 && result.matches.length > 0) {
          const logs = result.matches.map(m => m.entry);
          result.analysisResults = await runAnalysis(logs, analysisSkills);
        }

        return result;
      })
    );

    const results = await Promise.all(processPromises);

    // Save results
    await fs.writeFile(
      path.join(TMP_DIR, sessionId, 'results.json'),
      JSON.stringify(results)
    );

    return NextResponse.json({
      success: true,
      results,
      totalProcessed: results.length,
      successful: results.filter(r => r.status === 'completed').length,
      errors: results.filter(r => r.status === 'error').length,
    });
  } catch (error) {
    console.error('Process error:', error);
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Processing failed' },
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

    const resultsPath = path.join(TMP_DIR, sessionId, 'results.json');
    const results = JSON.parse(await fs.readFile(resultsPath, 'utf-8'));

    return NextResponse.json({ success: true, results });
  } catch {
    return NextResponse.json({ success: false, error: 'Results not found' }, { status: 404 });
  }
}