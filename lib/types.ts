// lib/types.ts
import { LogEntry } from './log-parser';

export interface AnalysisSkill {
  id: string;
  name: string;
  type: 'preset' | 'custom';
  keywords?: string[];
  regex?: string;
  promptTemplate: string;
  outputFormat: 'summary' | 'detail';
  enabled: boolean;
}

export interface AnalysisResult {
  skillId: string;
  skillName: string;
  matchedLogCount: number;
  analysisContent: string;
}

export interface SkillConfig {
  presetSkills: AnalysisSkill[];
  customSkills: AnalysisSkill[];
}