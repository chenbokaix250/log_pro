'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface UploadedFile {
  id: string;
  filename: string;
  originalName: string;
  size: number;
  vehicleId: string;
  valid: boolean;
}

export default function Home() {
  const router = useRouter();
  const [files, setFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [sessionId, setSessionId] = useState<string>('');
  const [dragActive, setDragActive] = useState(false);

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
    setFiles(prev => [...prev, ...droppedFiles]);
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      setFiles(prev => [...prev, ...selectedFiles]);
    }
  }, []);

  const removeFile = useCallback((index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  }, []);

  const uploadFiles = useCallback(async () => {
    if (files.length === 0) return;

    setUploading(true);
    const formData = new FormData();
    files.forEach(file => formData.append('files', file));

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      if (data.success) {
        setSessionId(data.sessionId);
        setUploadedFiles(data.files);
      } else {
        alert('上传失败: ' + data.error);
      }
    } catch (error) {
      alert('上传失败: ' + (error instanceof Error ? error.message : '未知错误'));
    } finally {
      setUploading(false);
    }
  }, [files]);

  const goToAnalyze = useCallback(() => {
    if (sessionId) {
      router.push(`/analyze?sessionId=${sessionId}`);
    }
  }, [sessionId, router]);

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="max-w-4xl mx-auto py-12 px-4">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold tracking-tight mb-3">Android 日志分析工具</h1>
          <p className="text-muted-foreground text-lg">
            上传多份日志文件，智能生成筛查规则，批量分析生成报告
          </p>
        </div>

        {/* Upload area */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div
              className={cn(
                "border-2 border-dashed rounded-lg p-10 text-center transition-colors cursor-pointer",
                dragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
              )}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <div className="mb-4">
                <svg className="w-14 h-14 mx-auto text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              <p className="text-base mb-1">拖拽日志文件到此处，或点击选择</p>
              <p className="text-sm text-muted-foreground mb-4">支持 .log 格式，可多选</p>

              <input
                type="file"
                multiple
                accept=".log,text/plain"
                onChange={handleFileSelect}
                className="hidden"
                id="file-input"
              />
              <label htmlFor="file-input">
                <Button variant="outline" className="cursor-pointer">
                  选择文件
                </Button>
              </label>
            </div>
          </CardContent>
        </Card>

        {/* Selected files list */}
        {files.length > 0 && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-lg">已选择 {files.length} 个文件</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {files.map((file, index) => (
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
              <Button
                onClick={uploadFiles}
                disabled={uploading}
                className="w-full mt-4"
                size="lg"
              >
                {uploading ? '上传中...' : '开始上传'}
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Uploaded files result */}
        {uploadedFiles.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Badge variant="secondary" className="bg-green-500/10 text-green-600 border-green-200">
                  上传成功
                </Badge>
                {uploadedFiles.length} 个文件
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-2 font-medium">车辆ID</th>
                      <th className="text-left py-3 px-2 font-medium">文件名</th>
                      <th className="text-left py-3 px-2 font-medium">大小</th>
                      <th className="text-left py-3 px-2 font-medium">格式</th>
                    </tr>
                  </thead>
                  <tbody>
                    {uploadedFiles.map((file) => (
                      <tr key={file.id} className="border-b last:border-0">
                        <td className="py-3 px-2 font-medium">{file.vehicleId}</td>
                        <td className="py-3 px-2 text-muted-foreground">{file.originalName}</td>
                        <td className="py-3 px-2 text-muted-foreground">{formatFileSize(file.size)}</td>
                        <td className="py-3 px-2">
                          {file.valid ? (
                            <Badge variant="outline" className="text-green-600 border-green-200">有效</Badge>
                          ) : (
                            <Badge variant="outline" className="text-yellow-600 border-yellow-200">格式异常</Badge>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Button onClick={goToAnalyze} className="w-full mt-6" size="lg">
                进入规则配置
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}