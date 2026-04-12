// lib/types.ts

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

export interface StoredSkill extends AnalysisSkill {
  createdAt: string;
  updatedAt: string;
}

export interface SkillsStorage {
  skills: StoredSkill[];
}