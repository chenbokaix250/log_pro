import { NextRequest, NextResponse } from 'next/server';
import { generateRuleFromDescription } from '@/lib/glm-client';
import fs from 'fs/promises';
import path from 'path';

interface FileMeta {
  id: string;
  filename: string;
  originalName: string;
}

interface Metadata {
  files: FileMeta[];
}

const TMP_DIR = path.join(process.cwd(), 'tmp');

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sessionId, description, firstFileId } = body;

    if (!sessionId || !description) {
      return NextResponse.json(
        { success: false, error: 'sessionId and description required' },
        { status: 400 }
      );
    }

    // Read first log file as sample
    const metadataPath = path.join(TMP_DIR, sessionId, 'metadata.json');
    const metadata: Metadata = JSON.parse(await fs.readFile(metadataPath, 'utf-8'));
    const firstFile = metadata.files.find((f: FileMeta) => f.id === firstFileId) || metadata.files[0];

    if (!firstFile) {
      return NextResponse.json({ success: false, error: 'No log file found' }, { status: 400 });
    }

    const logPath = path.join(TMP_DIR, sessionId, 'logs', firstFile.filename);
    const content = await fs.readFile(logPath, 'utf-8');
    const lines = content.split('\n').filter(l => l.trim() && !l.startsWith('//'));
    const sampleLogs = lines.slice(0, 500).join('\n'); // First 500 lines as sample

    // Generate rule using GLM-5
    const rule = await generateRuleFromDescription(description, sampleLogs);

    // Save rule to session
    const rulePath = path.join(TMP_DIR, sessionId, 'rule.json');
    await fs.writeFile(rulePath, JSON.stringify(rule));

    return NextResponse.json({
      success: true,
      rule,
    });
  } catch (error) {
    console.error('Generate rule error:', error);
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Rule generation failed' },
      { status: 500 }
    );
  }
}