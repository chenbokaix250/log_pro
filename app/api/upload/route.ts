import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import fs from 'fs/promises';
import path from 'path';
import { isValidLogcatLine, extractVehicleId } from '@/lib/log-parser';

const TMP_DIR = path.join(process.cwd(), 'tmp');

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const files = formData.getAll('files') as File[];
    const sessionId = formData.get('sessionId') as string || uuidv4();

    // Create session directory
    const sessionDir = path.join(TMP_DIR, sessionId, 'logs');
    await fs.mkdir(sessionDir, { recursive: true });

    const uploadedFiles: {
      id: string;
      filename: string;
      originalName: string;
      size: number;
      vehicleId: string;
      valid: boolean;
    }[] = [];

    for (const file of files) {
      const fileId = uuidv4();
      const buffer = Buffer.from(await file.arrayBuffer());
      const filename = `${fileId}_${file.name}`;
      const filePath = path.join(sessionDir, filename);

      // Save file
      await fs.writeFile(filePath, buffer);

      // Validate logcat format
      const content = buffer.toString('utf-8');
      const lines = content.split('\n').filter(l => l.trim() && !l.startsWith('//'));
      const validLines = lines.filter(l => isValidLogcatLine(l));
      const valid = validLines.length > lines.length * 0.5; // At least 50% valid

      uploadedFiles.push({
        id: fileId,
        filename,
        originalName: file.name,
        size: file.size,
        vehicleId: extractVehicleId(file.name),
        valid,
      });
    }

    // Save session metadata
    const metadata = {
      sessionId,
      createdAt: new Date().toISOString(),
      files: uploadedFiles,
    };
    await fs.writeFile(
      path.join(TMP_DIR, sessionId, 'metadata.json'),
      JSON.stringify(metadata)
    );

    return NextResponse.json({
      success: true,
      sessionId,
      files: uploadedFiles,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Upload failed' },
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

    const metadataPath = path.join(TMP_DIR, sessionId, 'metadata.json');
    const metadata = JSON.parse(await fs.readFile(metadataPath, 'utf-8'));

    return NextResponse.json({ success: true, ...metadata });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Session not found' },
      { status: 404 }
    );
  }
}