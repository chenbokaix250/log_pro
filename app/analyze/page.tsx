'use client';

import { useState, useCallback, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { PRESET_SKILLS, isSkillRecommended } from '@/lib/preset-skills';
import { AnalysisSkill, StoredSkill } from '@/lib/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';

interface RuleConfig {
  name: string;
  regex: {
    tags?: string[];
    keywords?: string[];
    levels?: string[];
    customPattern?: string; // 用户自定义正则表达式
  };
  semantic: string;
}

interface UploadedFile {
  id: string;
  filename: string;
  originalName: string;
  size: number;
  vehicleId: string;
  valid: boolean;
}

interface MatchResult {
  entry: {
    timestamp: string;
    tag: string;
    level: string;
    message: string;
    raw: string;
  };
  category: string;
}

// Skill form dialog component - defined outside to prevent unnecessary re-renders
function SkillFormDialog({ skill, onSave, onClose }: {
  skill: AnalysisSkill | null;
  onSave: (skill: AnalysisSkill) => void;
  onClose: () => void;
}) {
  const [name, setName] = useState(skill?.name || '');
  const [keywords, setKeywords] = useState(skill?.keywords?.join(', ') || '');
  const [regex, setRegex] = useState(skill?.regex || '');
  const [promptTemplate, setPromptTemplate] = useState(skill?.promptTemplate || '');
  const [outputFormat, setOutputFormat] = useState<'summary' | 'detail'>(skill?.outputFormat || 'detail');

  const handleSave = () => {
    if (!name.trim() || !promptTemplate.trim()) {
      alert('请填写技能名称和提示词模板');
      return;
    }
    onSave({
      id: skill?.id || '',
      name: name.trim(),
      type: 'custom',
      keywords: keywords ? keywords.split(',').map(k => k.trim()).filter(Boolean) : undefined,
      regex: regex.trim() || undefined,
      promptTemplate: promptTemplate.trim(),
      outputFormat,
      enabled: skill?.enabled ?? false,
    });
  };

  return (
    <>
      <DialogHeader>
        <DialogTitle>{skill ? '编辑自定义技能' : '新建自定义技能'}</DialogTitle>
      </DialogHeader>
      <div className="space-y-4 py-4">
        <div>
          <label className="text-sm font-medium mb-2 block">技能名称 *</label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="例如：性能分析"
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-2 block">关键字（逗号分隔）</label>
          <Input
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            placeholder="例如：performance, CPU, memory"
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-2 block">正则表达式</label>
          <Input
            value={regex}
            onChange={(e) => setRegex(e.target.value)}
            placeholder="可选：用于筛选日志的正则"
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-2 block">提示词模板 *</label>
          <Textarea
            value={promptTemplate}
            onChange={(e) => setPromptTemplate(e.target.value)}
            className="min-h-[120px]"
            placeholder="输入分析指令..."
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-2 block">输出格式</label>
          <div className="flex gap-2">
            <Button
              variant={outputFormat === 'summary' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setOutputFormat('summary')}
            >
              摘要
            </Button>
            <Button
              variant={outputFormat === 'detail' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setOutputFormat('detail')}
            >
              详细
            </Button>
          </div>
        </div>
      </div>
      <DialogFooter>
        <Button variant="outline" onClick={onClose}>取消</Button>
        <Button onClick={handleSave}>保存</Button>
      </DialogFooter>
    </>
  );
}

function AnalyzeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('sessionId') || '';

  const [file, setFile] = useState<UploadedFile | null>(null);
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [rule, setRule] = useState<RuleConfig | null>(null);
  const [previewMatches, setPreviewMatches] = useState<MatchResult[]>([]);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [customRegex, setCustomRegex] = useState('');
  const [regexError, setRegexError] = useState('');
  const [analysisSkills, setAnalysisSkills] = useState<AnalysisSkill[]>([]);
  const [customSkills, setCustomSkills] = useState<AnalysisSkill[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState<AnalysisSkill | null>(null);

  useEffect(() => {
    if (sessionId) {
      fetch(`/api/upload?sessionId=${sessionId}`)
        .then(res => res.json())
        .then(data => {
          if (data.success && data.files.length > 0) {
            setFile(data.files[0]);
          }
        })
        .catch(console.error);
    }
  }, [sessionId]);

  useEffect(() => {
    // 加载预设 Skills
    setAnalysisSkills(PRESET_SKILLS.map(s => ({ ...s, enabled: false })));

    // 加载持久化的自定义 Skills
    fetch('/api/skills')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.skills) {
          setCustomSkills(data.skills);
        }
      })
      .catch(console.error);
  }, []);

  const generateRule = useCallback(async () => {
    if (!description.trim()) {
      alert('请输入规则描述');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/generate-rule', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          description,
          firstFileId: file?.id,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setRule(data.rule);
      } else {
        alert('规则生成失败: ' + data.error);
      }
    } catch (error) {
      alert('规则生成失败');
    } finally {
      setLoading(false);
    }
  }, [sessionId, description, file]);

  const testRule = useCallback(async () => {
    if (!rule) return;

    setPreviewLoading(true);
    try {
      const response = await fetch('/api/test-rule', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, rule }),
      });

      const data = await response.json();
      if (data.success) {
        setPreviewMatches(data.matches || []);
      }
    } catch (error) {
      console.error('Test rule error:', error);
    } finally {
      setPreviewLoading(false);
    }
  }, [sessionId, rule]);

  // Auto-test rule when it changes
  useEffect(() => {
    if (rule) {
      testRule();
    }
  }, [rule, testRule]);

  const adjustRule = useCallback((field: string, value: string) => {
    setRule(prev => {
      if (!prev) return null;
      if (field === 'name') return { ...prev, name: value };
      return prev;
    });
  }, []);

  const addKeyword = useCallback(() => {
    const newKeyword = prompt('输入新关键字');
    if (newKeyword) {
      setRule(prev => {
        if (!prev) return null;
        return {
          ...prev,
          regex: {
            ...prev.regex,
            keywords: [...(prev.regex.keywords || []), newKeyword],
          },
        };
      });
    }
  }, []);

  const removeKeyword = useCallback((index: number) => {
    setRule(prev => {
      if (!prev) return null;
      return {
        ...prev,
        regex: {
          ...prev.regex,
          keywords: prev.regex.keywords?.filter((_, i) => i !== index),
        },
      };
    });
  }, []);

  const updateCustomRegex = useCallback((pattern: string) => {
    setCustomRegex(pattern);
    setRegexError('');

    // Validate regex
    if (pattern.trim()) {
      try {
        new RegExp(pattern);
      } catch (e) {
        setRegexError('正则表达式语法错误');
        return;
      }
    }

    // Update rule with custom pattern
    setRule(prev => {
      if (!prev) return null;
      return {
        ...prev,
        regex: {
          ...prev.regex,
          customPattern: pattern.trim() || undefined,
        },
      };
    });
  }, []);

  const applyCustomRegex = useCallback(() => {
    if (!customRegex.trim() || regexError) return;

    // Create a rule from custom regex if no rule exists
    if (!rule) {
      setRule({
        name: '自定义正则规则',
        regex: {
          customPattern: customRegex.trim(),
          levels: ['E', 'W'],
        },
        semantic: `匹配正则: ${customRegex}`,
      });
    }

    // Trigger test
    setPreviewLoading(true);
    fetch('/api/test-rule', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sessionId,
        rule: rule || {
          name: '自定义正则规则',
          regex: { customPattern: customRegex.trim() },
          semantic: `匹配正则: ${customRegex}`,
        }
      }),
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setPreviewMatches(data.matches || []);
        }
      })
      .catch(console.error)
      .finally(() => setPreviewLoading(false));
  }, [customRegex, regexError, rule, sessionId]);

  const toggleSkill = useCallback((skillId: string) => {
    setAnalysisSkills(prev =>
      prev.map(s => s.id === skillId ? { ...s, enabled: !s.enabled } : s)
    );
  }, []);

  const toggleCustomSkill = useCallback((skillId: string) => {
    setCustomSkills(prev =>
      prev.map(s => s.id === skillId ? { ...s, enabled: !s.enabled } : s)
    );
  }, []);

  const saveCustomSkill = useCallback(async (skillData: Partial<StoredSkill>) => {
    if (!skillData.name || !skillData.promptTemplate) {
      alert('请填写名称和提示词模板');
      return;
    }

    try {
      if (editingSkill) {
        // 编辑模式 - 调用 PUT API
        const response = await fetch('/api/skills', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: editingSkill.id, skill: { ...editingSkill, ...skillData } }),
        });
        const data = await response.json();
        if (data.success) {
          setCustomSkills(prev => prev.map(s =>
            s.id === editingSkill.id
              ? { ...s, ...skillData, updatedAt: new Date().toISOString() }
              : s
          ));
          setDialogOpen(false);
          setEditingSkill(null);
        } else {
          alert('保存失败: ' + data.error);
        }
      } else {
        // 新建模式 - 调用 POST API
        const response = await fetch('/api/skills', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(skillData),
        });
        const data = await response.json();
        if (data.success) {
          setCustomSkills(prev => [...prev, data.skill]);
          setDialogOpen(false);
          setEditingSkill(null);
        } else {
          alert('创建失败: ' + data.error);
        }
      }
    } catch (error) {
      console.error('Failed to save skill:', error);
      alert('操作失败');
    }
  }, [editingSkill]);

  const deleteCustomSkill = useCallback(async (skillId: string) => {
    try {
      const response = await fetch('/api/skills', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: skillId }),
      });
      const data = await response.json();
      if (data.success) {
        setCustomSkills(prev => prev.filter(s => s.id !== skillId));
      } else {
        alert('删除失败: ' + data.error);
      }
    } catch (error) {
      console.error('Failed to delete skill:', error);
      alert('删除失败');
    }
  }, []);

  const openEditDialog = useCallback((skill: AnalysisSkill) => {
    setEditingSkill(skill);
    setDialogOpen(true);
  }, []);

  const confirmAndBatch = useCallback(async () => {
    if (rule) {
      const allSkills = [...analysisSkills, ...customSkills];
      try {
        await fetch('/api/rule', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sessionId,
            rule: { ...rule, analysisSkills: allSkills }
          }),
        });
      } catch (error) {
        console.error('Failed to save rule:', error);
      }
    }
    router.push(`/batch?sessionId=${sessionId}`);
  }, [sessionId, rule, router, analysisSkills, customSkills]);

  const goBack = useCallback(() => {
    router.push('/');
  }, [router]);

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="max-w-5xl mx-auto py-8 px-4">
        {/* Workflow Steps */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center text-sm font-medium">✓</div>
            <span className="text-sm font-medium">上传单份日志</span>
          </div>
          <div className="w-8 h-px bg-border" />
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">2</div>
            <span className="text-sm font-medium">生成并验证规则</span>
          </div>
          <div className="w-8 h-px bg-border" />
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-sm font-medium">3</div>
            <span className="text-sm text-muted-foreground">批量处理日志</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Rule Generation */}
          <div className="space-y-6">
            {/* File Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">已上传日志</CardTitle>
              </CardHeader>
              <CardContent>
                {file && (
                  <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                    <svg className="w-5 h-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <div>
                      <p className="font-medium">{file.originalName}</p>
                      <p className="text-sm text-muted-foreground">车辆ID: {file.vehicleId}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Rule Generation */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">描述筛查需求</CardTitle>
                <CardDescription>用自然语言描述你想查找的问题类型</CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="min-h-[100px] mb-4"
                  placeholder="例如：查找所有ANR、亮灭屏、PMS、CPMS相关的错误和警告日志..."
                />
                <Button onClick={generateRule} disabled={loading || !description.trim()} className="w-full">
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      AI 正在分析日志，预计 20-30 秒...
                    </span>
                  ) : '生成筛查规则'}
                </Button>
              </CardContent>
            </Card>

            {/* Custom Regex Input */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">或输入正则表达式</CardTitle>
                <CardDescription>直接输入正则表达式进行精确匹配</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex gap-2">
                    <Input
                      value={customRegex}
                      onChange={(e) => updateCustomRegex(e.target.value)}
                      placeholder="例如: ANR|crash|Fatal|Exception"
                      className={regexError ? 'border-red-500' : ''}
                    />
                    <Button onClick={applyCustomRegex} disabled={!customRegex.trim() || !!regexError}>
                      搜索
                    </Button>
                  </div>
                  {regexError && (
                    <p className="text-sm text-red-500 mt-1">{regexError}</p>
                  )}
                </div>
                <div className="text-xs text-muted-foreground space-y-1">
                  <p><strong>示例:</strong></p>
                  <p>• <code className="bg-muted px-1 rounded">ANR|crash</code> - 匹配包含 ANR 或 crash</p>
                  <p>• <code className="bg-muted px-1 rounded">ActivityManager.*ANR</code> - ActivityManager 后跟 ANR</p>
                  <p>• <code className="bg-muted px-1 rounded">\b\d{4}\b</code> - 匹配4位数字</p>
                </div>
              </CardContent>
            </Card>

            {/* Rule Editor */}
            {rule && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Badge variant="secondary" className="bg-green-500/10 text-green-600 border-green-200">
                      规则已生成
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">规则名称</label>
                    <Input
                      value={rule.name}
                      onChange={(e) => adjustRule('name', e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">关注的 TAG</label>
                    <div className="flex flex-wrap gap-2">
                      {rule.regex.tags?.map((tag, i) => (
                        <Badge key={i} variant="outline" className="text-primary border-primary/30">{tag}</Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">关键字</label>
                    <div className="flex flex-wrap gap-2 items-center">
                      {rule.regex.keywords?.map((keyword, i) => (
                        <Badge key={i} variant="secondary" className="gap-1 pr-1">
                          {keyword}
                          <button
                            onClick={() => removeKeyword(i)}
                            className="ml-1 hover:bg-background rounded-full w-4 h-4 flex items-center justify-center text-xs"
                          >
                            ×
                          </button>
                        </Badge>
                      ))}
                      <Button variant="outline" size="sm" onClick={addKeyword}>
                        + 添加
                      </Button>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">日志级别</label>
                    <div className="flex flex-wrap gap-2">
                      {rule.regex.levels?.map((level, i) => (
                        <Badge
                          key={i}
                          variant="outline"
                          className={cn(
                            level === 'E' ? 'text-red-600 border-red-200' :
                            level === 'W' ? 'text-yellow-600 border-yellow-200' :
                            'border-border'
                          )}
                        >
                          {level}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button onClick={testRule} variant="outline" className="w-full">
                    重新测试规则
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Skill Selection */}
            {rule && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    分析技能选择
                  </CardTitle>
                  <CardDescription>选择要应用的分析技能，对匹配日志进行深度分析</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Preset Skills */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">预设技能</label>
                    <div className="space-y-2">
                      {analysisSkills.map((skill) => {
                        const isRecommended = rule && isSkillRecommended(
                          rule.regex.keywords || [],
                          skill.keywords || []
                        );
                        return (
                          <div
                            key={skill.id}
                            className={cn(
                              "flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-colors",
                              skill.enabled
                                ? "bg-primary/5 border-primary"
                                : "bg-muted/50 hover:bg-muted"
                            )}
                            onClick={() => toggleSkill(skill.id)}
                          >
                            <div className="flex items-center gap-3">
                              <div className={cn(
                                "w-4 h-4 rounded border flex items-center justify-center",
                                skill.enabled
                                  ? "bg-primary border-primary text-primary-foreground"
                                  : "border-input"
                              )}>
                                {skill.enabled && (
                                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                  </svg>
                                )}
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="font-medium">{skill.name}</span>
                                  {isRecommended && (
                                    <Badge variant="secondary" className="text-xs bg-yellow-100 text-yellow-800 border-yellow-300">
                                      推荐
                                    </Badge>
                                  )}
                                </div>
                                <p className="text-xs text-muted-foreground">
                                  {skill.outputFormat === 'summary' ? '摘要输出' : '详细输出'}
                                </p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Custom Skills */}
                  {customSkills.length > 0 && (
                    <div>
                      <label className="text-sm font-medium mb-2 block">自定义技能</label>
                      <div className="space-y-2">
                        {customSkills.map((skill) => (
                          <div
                            key={skill.id}
                            className={cn(
                              "flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-colors",
                              skill.enabled
                                ? "bg-primary/5 border-primary"
                                : "bg-muted/50 hover:bg-muted"
                            )}
                            onClick={() => toggleCustomSkill(skill.id)}
                          >
                            <div className="flex items-center gap-3">
                              <div className={cn(
                                "w-4 h-4 rounded border flex items-center justify-center",
                                skill.enabled
                                  ? "bg-primary border-primary text-primary-foreground"
                                  : "border-input"
                              )}>
                                {skill.enabled && (
                                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                  </svg>
                                )}
                              </div>
                              <div>
                                <span className="font-medium">{skill.name}</span>
                                <p className="text-xs text-muted-foreground">
                                  {skill.outputFormat === 'summary' ? '摘要输出' : '详细输出'}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-1">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  openEditDialog(skill);
                                }}
                              >
                                编辑
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  deleteCustomSkill(skill.id);
                                }}
                              >
                                删除
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      setEditingSkill(null);
                      setDialogOpen(true);
                    }}
                  >
                    + 新建自定义技能
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right: Preview */}
          <div className="space-y-6">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-lg flex items-center justify-between">
                  <span>匹配结果预览</span>
                  {previewMatches.length > 0 && (
                    <Badge variant="secondary">{previewMatches.length} 条匹配</Badge>
                  )}
                </CardTitle>
                <CardDescription>在已上传日志上测试规则效果</CardDescription>
              </CardHeader>
              <CardContent>
                {previewLoading ? (
                  <div className="text-center py-12 text-muted-foreground">测试中...</div>
                ) : previewMatches.length > 0 ? (
                  <div className="space-y-4">
                    <div className="max-h-[400px] overflow-y-auto space-y-2 bg-muted rounded-lg p-3">
                      {previewMatches.slice(0, 50).map((match, i) => (
                        <div key={i} className="text-xs font-mono p-2 bg-background rounded border">
                          <span className="text-muted-foreground">{match.entry.timestamp}</span>
                          <span className={cn(
                            "ml-2",
                            match.entry.level === 'E' ? 'text-red-500' :
                            match.entry.level === 'W' ? 'text-yellow-500' :
                            'text-foreground'
                          )}>
                            {match.entry.level}
                          </span>
                          <span className="ml-2 text-primary">{match.entry.tag}:</span>
                          <span className="ml-1">{match.entry.message.slice(0, 100)}</span>
                        </div>
                      ))}
                      {previewMatches.length > 50 && (
                        <div className="text-center text-xs text-muted-foreground py-2">
                          还有 {previewMatches.length - 50} 条...
                        </div>
                      )}
                    </div>

                    <div className="flex gap-3">
                      <Button variant="outline" onClick={goBack} className="flex-1">
                        重新上传日志
                      </Button>
                      <Button onClick={confirmAndBatch} className="flex-1">
                        确认规则，批量处理
                      </Button>
                    </div>
                  </div>
                ) : rule ? (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground mb-2">未找到匹配的日志</p>
                    <p className="text-sm text-muted-foreground">请调整规则后重新测试</p>
                  </div>
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    生成规则后将在此显示匹配结果
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Custom Skill Dialog */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="sm:max-w-lg">
            <SkillFormDialog
              skill={editingSkill}
              onSave={saveCustomSkill}
              onClose={() => {
                setDialogOpen(false);
                setEditingSkill(null);
              }}
            />
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

export default function AnalyzePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-muted/30 flex items-center justify-center">加载中...</div>}>
      <AnalyzeContent />
    </Suspense>
  );
}