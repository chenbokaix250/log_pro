// lib/preset-skills.ts
import { AnalysisSkill } from './types';

export const PRESET_SKILLS: AnalysisSkill[] = [
  {
    id: 'anr-analysis',
    name: 'ANR 分析',
    type: 'preset',
    keywords: ['ANR', 'ActivityManager'],
    promptTemplate: `分析以下ANR相关日志，要求：
1. 推断主线程阻塞的根本原因
2. 定位关键阻塞位置（文件名/方法名）
3. 给出排查建议
输出格式：
**根因推断**: ...
**关键位置**: ...
**建议排查**: ...`,
    outputFormat: 'detail',
    enabled: false
  },
  {
    id: 'crash-analysis',
    name: 'Crash 分析',
    type: 'preset',
    keywords: ['FATAL', 'Exception', 'crash'],
    promptTemplate: `分析以下崩溃日志，要求：
1. 识别异常类型和触发进程
2. 提取关键堆栈信息
3. 给出修复建议
输出格式：
**异常类型**: ...
**触发位置**: ...
**修复建议**: ...`,
    outputFormat: 'detail',
    enabled: false
  },
  {
    id: 'error-classify',
    name: '通用错误归类',
    type: 'preset',
    keywords: [],
    promptTemplate: `对以下错误警告日志进行智能归类，要求：
1. 按模块/功能分组
2. 标注优先级（高/中/低）
3. 统计每组数量
输出格式：
**模块分布**:
- 模块A: N条 (优先级) — 简要描述
- 模块B: M条 (优先级) — 简要描述`,
    outputFormat: 'summary',
    enabled: false
  }
];

export function isSkillRecommended(
  ruleKeywords: string[],
  skillKeywords: string[]
): boolean {
  if (!skillKeywords.length) return false;
  return skillKeywords.some(sk =>
    ruleKeywords.some(rk => rk.toLowerCase().includes(sk.toLowerCase()))
  );
}