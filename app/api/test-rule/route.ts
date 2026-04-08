import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { processLogFile } from '@/lib/rule-engine';
import { RuleConfig } from '@/lib/rule-engine';

const TMP_DIR = path.join(process.cwd(), 'tmp');

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sessionId, rule } = body as { sessionId: string; rule: RuleConfig };

    if (!sessionId || !rule) {
      return NextResponse.json({ success: false, error: 'sessionId and rule required' }, { status: 400 });
    }

    // Load metadata to get the first file
    const metadata = JSON.parse(await fs.readFile(path.join(TMP_DIR, sessionId, 'metadata.json'), 'utf-8'));
    const firstFile = metadata.files[0];

    if (!firstFile) {
      return NextResponse.json({ success: false, error: 'No file found' }, { status: 400 });
    }

    // Process just the first file for preview
    const result = await processLogFile(
      path.join(TMP_DIR, sessionId, 'logs', firstFile.filename),
      rule,
      firstFile.id,
      firstFile.filename,
      firstFile.vehicleId
    );

    // Return only matches (limit to 100 for preview)
    const matches = result.matches.slice(0, 100);

    return NextResponse.json({
      success: true,
      matches,
      totalMatches: result.matchedLines,
      totalLines: result.totalLines,
    });
  } catch (error) {
    console.error('Test rule error:', error);
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Test failed' },
      { status: 500 }
    );
  }
}