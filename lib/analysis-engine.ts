// lib/analysis-engine.ts
import { LogEntry } from './log-parser';
import { callBailian } from './glm-client';
import { AnalysisSkill, AnalysisResult } from './types';

export async function runAnalysis(
  matchedLogs: LogEntry[],
  skills: AnalysisSkill[]
): Promise<AnalysisResult[]> {
  const results: AnalysisResult[] = [];

  for (const skill of skills.filter(s => s.enabled)) {
    const relevantLogs = filterLogsBySkill(matchedLogs, skill);
    if (relevantLogs.length === 0) continue;

    const maxChars = skill.outputFormat === 'detail' ? 3000 : 2000;
    const logContent = relevantLogs
      .map(l => l.raw)
      .join('\n')
      .slice(0, maxChars);

    try {
      const analysis = await callBailian({
        prompt: skill.promptTemplate + '\n\n日志内容:\n' + logContent,
        maxTokens: skill.outputFormat === 'detail' ? 800 : 400,
        temperature: 0
      });

      results.push({
        skillId: skill.id,
        skillName: skill.name,
        matchedLogCount: relevantLogs.length,
        analysisContent: analysis.content
      });
    } catch (error) {
      console.error(`Analysis skill ${skill.name} failed:`, error);
      results.push({
        skillId: skill.id,
        skillName: skill.name,
        matchedLogCount: relevantLogs.length,
        analysisContent: `分析失败: ${error instanceof Error ? error.message : '未知错误'}`
      });
    }
  }

  return results;
}

function filterLogsBySkill(logs: LogEntry[], skill: AnalysisSkill): LogEntry[] {
  if (!skill.keywords?.length && !skill.regex) {
    return logs;
  }

  return logs.filter(log => {
    if (skill.keywords?.length) {
      const hasKeyword = skill.keywords.some(kw =>
        log.raw.toLowerCase().includes(kw.toLowerCase())
      );
      if (hasKeyword) return true;
    }

    if (skill.regex) {
      try {
        const regex = new RegExp(skill.regex, 'i');
        return regex.test(log.raw);
      } catch {}
    }

    return false;
  });
}