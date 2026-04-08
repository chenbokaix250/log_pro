// Android logcat format: MM-DD HH:MM:SS.mmm PID TID LEVEL TAG: Message
// Example: 04-08 10:23:45.123  1234  1234 E ActivityManager: ANR in com.example.app

export interface LogEntry {
  timestamp: string;
  pid: string;
  tid: string;
  level: 'V' | 'D' | 'I' | 'W' | 'E' | 'F';
  tag: string;
  message: string;
  raw: string;
}

export interface LogFileMeta {
  id: string;
  filename: string;
  originalName: string;
  size: number;
  lines: number;
  vehicleId: string;
  uploadedAt: Date;
  status: 'pending' | 'processing' | 'completed' | 'error';
}

const LOGCAT_PATTERN = /^(\d{2}-\d{2}\s\d{2}:\d{2}:\d{2}\.\d{3})\s+(\d+)\s+(\d+)\s([VDIWEF])\s(\S+):\s(.*)$/;

export function parseLogLine(line: string): LogEntry | null {
  const match = line.match(LOGCAT_PATTERN);
  if (!match) return null;

  return {
    timestamp: match[1],
    pid: match[2],
    tid: match[3],
    level: match[4] as LogEntry['level'],
    tag: match[5],
    message: match[6],
    raw: line,
  };
}

export function isValidLogcatLine(line: string): boolean {
  return LOGCAT_PATTERN.test(line.trim());
}

export function extractVehicleId(filename: string): string {
  // Extract vehicle ID from filename like "vehicle_V001.log"
  const match = filename.match(/vehicle_(V\d+)/i);
  if (match) return match[1];
  // Generate ID from filename if pattern doesn't match
  return filename.replace(/\.log$/i, '').replace(/[^a-zA-Z0-9]/g, '_');
}

export async function countLogFileLines(filePath: string): Promise<number> {
  const fs = await import('fs/promises');
  const content = await fs.readFile(filePath, 'utf-8');
  return content.split('\n').filter(line => line.trim() && !line.startsWith('//')).length;
}

export function getLogLevelPriority(level: LogEntry['level']): number {
  const priorities = { V: 0, D: 1, I: 2, W: 3, E: 4, F: 5 };
  return priorities[level];
}