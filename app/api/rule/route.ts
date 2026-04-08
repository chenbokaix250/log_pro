import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const TMP_DIR = path.join(process.cwd(), 'tmp');

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('sessionId');

    if (!sessionId) {
      return NextResponse.json({ success: false, error: 'sessionId required' }, { status: 400 });
    }

    const rulePath = path.join(TMP_DIR, sessionId, 'rule.json');
    const rule = JSON.parse(await fs.readFile(rulePath, 'utf-8'));

    return NextResponse.json({ success: true, rule });
  } catch {
    return NextResponse.json({ success: false, error: 'Rule not found' }, { status: 404 });
  }
}