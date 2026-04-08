'use client';

import { useState, useCallback, useEffect, Suspense, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface RuleConfig {
  name: string;
  regex: {
    tags?: string[];
    keywords?: string[];
    levels?: string[];
    customPattern?: string;
  };
  semantic?: string;
}

interface UploadedFile {
  id: string;
  filename: string;
  originalName: string;
  size: number;
  vehicleId: string;
}

function BatchContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('sessionId') || '';

  const [rule, setRule] = useState<RuleConfig | null>(null);
  const [firstFile, setFirstFile] = useState<UploadedFile | null>(null);
  const [newFiles, setNewFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState({ total: 0, completed: 0 });
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (sessionId) {
      // Load existing rule
      fetch(`/api/upload?sessionId=${sessionId}`)
        .then(res => res.json())
        .then(data => {
          if (data.success && data.files.length > 0) {
            setFirstFile(data.files[0]);
          }
        })
        .catch(console.error);

      // Load rule
      fetch(`/api/rule?sessionId=${sessionId}`)
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            setRule(data.rule);
          }
        })
        .catch(console.error);
    }
  }, [sessionId]);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const droppedFiles = Array.from(e.dataTransfer.files).filter(
      f => f.name.endsWith('.log') || f.type === 'text/plain'
    );
    setNewFiles(prev => [...prev, ...droppedFiles]);
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      setNewFiles(prev => [...prev, ...selectedFiles]);
    }
  }, []);

  const triggerFileSelect = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const removeFile = useCallback((index: number) => {
    setNewFiles(prev => prev.filter((_, i) => i !== index));
  }, []);

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const uploadAndProcess = useCallback(async () => {
    if (newFiles.length === 0) return;

    setUploading(true);
    const formData = new FormData();
    newFiles.forEach(file => formData.append('files', file));
    formData.append('sessionId', sessionId);

    try {
      const uploadResponse = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const uploadData = await uploadResponse.json();
      if (!uploadData.success) {
        alert('上传失败: ' + uploadData.error);
        setUploading(false);
        return;
      }

      setUploading(false);
      setProcessing(true);

      // Start processing
      const processResponse = await fetch('/api/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, concurrency: 5 }),
      });

      const processData = await processResponse.json();
      if (processData.success) {
        setProgress({
          total: processData.totalProcessed,
          completed: processData.successful,
        });
        router.push(`/report?sessionId=${sessionId}`);
      } else {
        alert('处理失败: ' + processData.error);
      }
    } catch (error) {
      alert('处理失败');
    } finally {
      setProcessing(false);
    }
  }, [sessionId, newFiles, router]);

  const goBack = useCallback(() => {
    router.push(`/analyze?sessionId=${sessionId}`);
  }, [sessionId, router]);

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="max-w-4xl mx-auto py-8 px-4">
        {/* Workflow Steps */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center text-sm font-medium">✓</div>
            <span className="text-sm font-medium">上传单份日志</span>
          </div>
          <div className="w-8 h-px bg-border" />
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center text-sm font-medium">✓</div>
            <span className="text-sm font-medium">生成并验证规则</span>
          </div>
          <div className="w-8 h-px bg-border" />
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">3</div>
            <span className="text-sm font-medium">批量处理日志</span>
          </div>
        </div>

        {/* Rule Summary */}
        {rule && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-lg">已验证的规则</CardTitle>
              <CardDescription>将使用此规则处理所有日志</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-4">
                <div>
                  <span className="text-sm text-muted-foreground">规则名称:</span>
                  <span className="ml-2 font-medium">{rule.name}</span>
                </div>
                {rule.regex.customPattern ? (
                  <div>
                    <span className="text-sm text-muted-foreground">正则表达式:</span>
                    <code className="ml-2 px-2 py-1 bg-muted rounded text-xs">{rule.regex.customPattern}</code>
                  </div>
                ) : (
                  <>
                    <div>
                      <span className="text-sm text-muted-foreground">TAG:</span>
                      <div className="inline-flex gap-1 ml-2">
                        {rule.regex.tags?.map((tag, i) => (
                          <Badge key={i} variant="outline" className="text-xs">{tag}</Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">关键字:</span>
                      <div className="inline-flex gap-1 ml-2">
                        {rule.regex.keywords?.slice(0, 5).map((kw, i) => (
                          <Badge key={i} variant="secondary" className="text-xs">{kw}</Badge>
                        ))}
                        {(rule.regex.keywords?.length || 0) > 5 && (
                          <Badge variant="secondary" className="text-xs">+{(rule.regex.keywords?.length || 0) - 5}</Badge>
                        )}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* First file info */}
        {firstFile && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-lg">已上传的测试日志</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3 p-3 bg-green-500/10 border border-green-200 rounded-lg">
                <Badge variant="outline" className="text-green-600 border-green-200">已验证</Badge>
                <div>
                  <p className="font-medium">{firstFile.originalName}</p>
                  <p className="text-sm text-muted-foreground">车辆ID: {firstFile.vehicleId}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Upload more files */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">上传更多日志文件</CardTitle>
            <CardDescription>批量处理所有上传的日志</CardDescription>
          </CardHeader>
          <CardContent>
            <div
              className={cn(
                "border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer",
                dragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
              )}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <svg className="w-10 h-10 mx-auto text-muted-foreground mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              <p className="mb-1">拖拽日志文件到此处，或点击选择</p>
              <p className="text-sm text-muted-foreground">支持多选</p>

              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".log,text/plain"
                onChange={handleFileSelect}
                className="hidden"
              />
              <Button variant="outline" onClick={triggerFileSelect} className="mt-4">
                选择文件
              </Button>
            </div>

            {/* New files list */}
            {newFiles.length > 0 && (
              <div className="mt-4 space-y-2">
                {newFiles.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <div>
                        <p className="font-medium">{file.name}</p>
                        <p className="text-sm text-muted-foreground">{formatFileSize(file.size)}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => removeFile(index)} className="text-destructive hover:text-destructive">
                      移除
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Processing status */}
        {processing && (
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span>处理进度</span>
                  <span>{progress.completed} / {progress.total}</span>
                </div>
                <Progress value={progress.total > 0 ? (progress.completed / progress.total) * 100 : 0} />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Actions */}
        <div className="flex gap-4">
          <Button variant="outline" onClick={goBack} className="flex-1" disabled={processing}>
            返回调整规则
          </Button>
          <Button
            onClick={uploadAndProcess}
            disabled={newFiles.length === 0 || uploading || processing}
            className="flex-1"
          >
            {uploading ? '上传中...' : processing ? '处理中...' : `处理 ${newFiles.length + 1} 份日志`}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function BatchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-muted/30 flex items-center justify-center">加载中...</div>}>
      <BatchContent />
    </Suspense>
  );
}