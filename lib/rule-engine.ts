import { LogEntry } from './log-parser';
import { AnalysisSkill, AnalysisResult } from './types';

export interface RuleConfig {
  name: string;
  regex: {
    tags?: string[];      // TAG patterns (regex)
    keywords?: string[];  // Keywords in message
    levels?: string[];    // Log levels: V, D, I, W, E, F
    customPattern?: string; // User-defined custom regex pattern
  };
  semantic?: string;      // Natural language description for AI analysis
  analysisSkills?: AnalysisSkill[];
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
  analysisResults?: AnalysisResult[];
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
        // For custom pattern, categorize based on what matched, not TAG
        // This ensures user's regex intent is preserved
        let category = 'CustomMatch';

        // Only use TAG-based categorization if user's pattern explicitly matches TAG patterns
        const tagBasedCategories = ['ANR', 'DisplayPowerController', 'PowerManagerService', 'PMS', 'CPMS'];
        for (const cat of tagBasedCategories) {
          if (customRegex.source.includes(cat) || customRegex.test(cat)) {
            category = cat;
            break;
          }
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

  // Determine category based on matched content
  let category = 'Other';

  // Check which keyword or tag matched to determine category
  const allMatched = [...matchedTags, ...matchedKeywords].join(' ').toLowerCase();

  if (allMatched.includes('anr') || matchedTags.some(t => t.includes('ActivityManager'))) {
    category = 'ANR';
  } else if (allMatched.includes('displaypowercontroller') || allMatched.includes('display')) {
    category = 'DisplayPowerController';
  } else if (allMatched.includes('powermanagerservice') || allMatched.includes('power')) {
    category = 'PowerManagerService';
  } else if (allMatched.includes('pms')) {
    category = 'PMS';
  } else if (allMatched.includes('cpms')) {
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