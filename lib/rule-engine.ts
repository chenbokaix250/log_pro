import { LogEntry } from './log-parser';

export interface RuleConfig {
  name: string;
  regex: {
    tags?: string[];      // TAG patterns (regex)
    keywords?: string[];  // Keywords in message
    levels?: string[];    // Log levels: V, D, I, W, E, F
    customPattern?: string; // User-defined custom regex pattern
  };
  semantic?: string;      // Natural language description for AI analysis
}

export interface MatchResult {
  entry: LogEntry;
  matchedBy: 'regex' | 'semantic';
  matchedTags: string[];
  matchedKeywords: string[];
  category: string;
}

export interface FileProcessResult {
  fileId: string;
  filename: string;
  vehicleId: string;
  totalLines: number;
  matchedLines: number;
  matches: MatchResult[];
  categories: Record<string, number>;
  status: 'completed' | 'error';
  error?: string;
  processingTime: number;
}

// Build regex pattern from rule config
export function buildRegexPattern(rule: RuleConfig): RegExp {
  const parts: string[] = [];

  // Tag patterns
  if (rule.regex.tags && rule.regex.tags.length > 0) {
    const tagPattern = rule.regex.tags.join('|');
    parts.push(`(${tagPattern})`);
  }

  // Keywords
  if (rule.regex.keywords && rule.regex.keywords.length > 0) {
    const keywordPattern = rule.regex.keywords.join('|');
    parts.push(`(${keywordPattern})`);
  }

  if (parts.length === 0) return /.*/;

  return new RegExp(parts.join('|'), 'i');
}

// Check if log entry matches rule
export function matchEntry(entry: LogEntry, rule: RuleConfig): MatchResult | null {
  // Check level filter
  if (rule.regex.levels && rule.regex.levels.length > 0) {
    if (!rule.regex.levels.includes(entry.level)) return null;
  }

  const matchedTags: string[] = [];
  const matchedKeywords: string[] = [];

  // Check custom pattern first (highest priority)
  if (rule.regex.customPattern) {
    try {
      const customRegex = new RegExp(rule.regex.customPattern, 'i');
      if (customRegex.test(entry.raw)) {
        // Determine category based on tag or content
        let category = 'CustomMatch';
        if (entry.tag.includes('ActivityManager') || entry.message.includes('ANR')) {
          category = 'ANR';
        } else if (entry.tag.includes('DisplayPowerController')) {
          category = 'DisplayPowerController';
        } else if (entry.tag.includes('PowerManagerService')) {
          category = 'PowerManagerService';
        } else if (entry.tag.includes('PMS')) {
          category = 'PMS';
        } else if (entry.tag.includes('CPMS')) {
          category = 'CPMS';
        }

        return {
          entry,
          matchedBy: 'regex',
          matchedTags: [entry.tag],
          matchedKeywords: [rule.regex.customPattern],
          category,
        };
      }
    } catch {
      // Invalid regex, skip
    }
  }

  // Check tag patterns
  if (rule.regex.tags) {
    for (const tagPattern of rule.regex.tags) {
      const tagRegex = new RegExp(tagPattern, 'i');
      if (tagRegex.test(entry.tag)) {
        matchedTags.push(entry.tag);
      }
    }
  }

  // Check keywords
  if (rule.regex.keywords) {
    for (const keyword of rule.regex.keywords) {
      if (entry.message.toLowerCase().includes(keyword.toLowerCase())) {
        matchedKeywords.push(keyword);
      }
    }
  }

  // Must match at least one tag or keyword
  if (matchedTags.length === 0 && matchedKeywords.length === 0) {
    return null;
  }

  // Determine category based on tag
  let category = 'Other';
  if (entry.tag.includes('ActivityManager') || entry.message.includes('ANR')) {
    category = 'ANR';
  } else if (entry.tag.includes('DisplayPowerController')) {
    category = 'DisplayPowerController';
  } else if (entry.tag.includes('PowerManagerService')) {
    category = 'PowerManagerService';
  } else if (entry.tag.includes('PMS')) {
    category = 'PMS';
  } else if (entry.tag.includes('CPMS')) {
    category = 'CPMS';
  }

  return {
    entry,
    matchedBy: 'regex',
    matchedTags,
    matchedKeywords,
    category,
  };
}

// Process a single log file with the rule
export async function processLogFile(
  filePath: string,
  rule: RuleConfig,
  fileId: string,
  filename: string,
  vehicleId: string
): Promise<FileProcessResult> {
  const startTime = Date.now();
  const fsPromises = await import('fs/promises');
  const fs = await import('fs');
  const readline = await import('readline');
  const { parseLogLine, extractVehicleId } = await import('./log-parser');

  const matches: MatchResult[] = [];
  const categories: Record<string, number> = {};
  let totalLines = 0;

  try {
    const fileStream = fs.default.createReadStream(filePath);
    const rl = readline.createInterface({
      input: fileStream,
      crlfDelay: Infinity,
    });

    for await (const line of rl) {
      if (!line.trim() || line.startsWith('//')) continue;

      totalLines++;
      const entry = parseLogLine(line);
      if (!entry) continue;

      const match = matchEntry(entry, rule);
      if (match) {
        matches.push(match);
        categories[match.category] = (categories[match.category] || 0) + 1;
      }
    }

    return {
      fileId,
      filename,
      vehicleId: vehicleId || extractVehicleId(filename),
      totalLines,
      matchedLines: matches.length,
      matches,
      categories,
      status: 'completed',
      processingTime: Date.now() - startTime,
    };
  } catch (error) {
    return {
      fileId,
      filename,
      vehicleId: vehicleId || extractVehicleId(filename),
      totalLines,
      matchedLines: 0,
      matches: [],
      categories: {},
      status: 'error',
      error: error instanceof Error ? error.message : 'Unknown error',
      processingTime: Date.now() - startTime,
    };
  }
}