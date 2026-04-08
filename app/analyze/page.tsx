'use client';

import { useState, useCallback, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface RuleConfig {
  name: string;
  regex: {
    tags?: string[];
    keywords?: string[];
    levels?: string[];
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

function AnalyzeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('sessionId') || '';

  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [rule, setRule] = useState<RuleConfig | null>(null);
  const [processing, setProcessing] = useState(false);
  const [processProgress, setProcessProgress] = useState({ total: 0, completed: 0 });

  useEffect(() => {
    if (sessionId) {
      fetch(`/api/upload?sessionId=${sessionId}`)
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            setFiles(data.files);
          }
        })
        .catch(console.error);
    }
  }, [sessionId]);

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
          firstFileId: files[0]?.id,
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
  }, [sessionId, description, files]);

  const processAllLogs = useCallback(async () => {
    if (!rule) return;

    setProcessing(true);
    setProcessProgress({ total: files.length, completed: 0 });

    try {
      const response = await fetch('/api/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, concurrency: 5 }),
      });

      const data = await response.json();
      if (data.success) {
        setProcessProgress({ total: data.totalProcessed, completed: data.successful });
        router.push(`/report?sessionId=${sessionId}`);
      } else {
        alert('处理失败: ' + data.error);
      }
    } catch (error) {
      alert('处理失败');
    } finally {
      setProcessing(false);
    }
  }, [sessionId, rule, files, router]);

  const adjustRule = useCallback((field: string, value: string) => {
    if (!rule) return;
    setRule(prev => {
      if (!prev) return null;
      if (field === 'name') return { ...prev, name: value };
      return prev;
    });
  }, [rule]);

  const addKeyword = useCallback(() => {
    if (!rule) return;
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
  }, [rule]);

  const removeKeyword = useCallback((index: number) => {
    if (!rule) return;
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
  }, [rule]);

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="max-w-4xl mx-auto py-12 px-4">
        <h1 className="text-3xl font-bold tracking-tight mb-2">规则配置与审核</h1>
        <p className="text-muted-foreground mb-8">Session: <code className="text-xs bg-muted px-2 py-1 rounded">{sessionId}</code></p>

        {/* Files summary */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">已上传 {files.length} 个日志文件</CardTitle>
            <CardDescription>
              第一份文件将用于规则测试: {files[0]?.originalName || '未选择'}
            </CardDescription>
          </CardHeader>
        </Card>

        {/* Rule generation */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">描述你的筛查需求</CardTitle>
            <CardDescription>用自然语言描述，例如: "找出所有ANR和亮灭屏相关的错误日志"</CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="min-h-[100px] mb-4"
              placeholder="查找 ANR、亮灭屏、PMS、CPMS 相关的错误和警告日志..."
            />
            <Button onClick={generateRule} disabled={loading || !description.trim()}>
              {loading ? '生成中...' : '生成筛查规则'}
            </Button>
          </CardContent>
        </Card>

        {/* Generated rule review */}
        {rule && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Badge variant="secondary" className="bg-green-500/10 text-green-600 border-green-200">
                  规则已生成
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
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

              <div>
                <label className="text-sm font-medium mb-2 block">语义描述</label>
                <p className="text-sm text-muted-foreground bg-muted p-3 rounded-lg">{rule.semantic}</p>
              </div>

              <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                <p className="text-sm">
                  <strong>规则解释:</strong> 将匹配 TAG 包含 {rule.regex.tags?.join(' 或 ')} 的日志，
                  或消息中包含 {rule.regex.keywords?.join(' 或 ')} 的日志，
                  限定级别为 {rule.regex.levels?.join('、')}。
                </p>
              </div>

              <Button
                onClick={processAllLogs}
                disabled={processing}
                className="w-full"
                size="lg"
              >
                {processing ? `处理中... (${processProgress.completed}/${processProgress.total})` : '确认规则，开始处理全部日志'}
              </Button>
            </CardContent>
          </Card>
        )}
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