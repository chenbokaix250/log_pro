'use client';

import { useState, useEffect, useCallback, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

interface ProcessResult {
  fileId: string;
  filename: string;
  vehicleId: string;
  totalLines: number;
  matchedLines: number;
  categories: Record<string, number>;
  status: 'completed' | 'error';
  error?: string;
  processingTime: number;
}

function ReportContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('sessionId') || '';

  const [report, setReport] = useState<string>('');
  const [results, setResults] = useState<ProcessResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (sessionId) {
      fetch('/api/report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId }),
      })
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            setReport(data.report);
          }
        })
        .catch(console.error);

      fetch(`/api/process?sessionId=${sessionId}`)
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            setResults(data.results);
          }
        })
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [sessionId]);

  const downloadReport = useCallback(() => {
    const blob = new Blob([report], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `log-analysis-report-${sessionId}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }, [report, sessionId]);

  const completed = results.filter(r => r.status === 'completed').length;
  const errors = results.filter(r => r.status === 'error').length;

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="max-w-4xl mx-auto py-12 px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight">分析报告</h1>
          <Button onClick={downloadReport}>
            下载 Markdown
          </Button>
        </div>

        {loading ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              生成报告中...
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Summary */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-primary">{results.length}</p>
                    <p className="text-sm text-muted-foreground">总文件数</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-green-600">{completed}</p>
                    <p className="text-sm text-muted-foreground">成功处理</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-red-600">{errors}</p>
                    <p className="text-sm text-muted-foreground">处理错误</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Results table */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="text-lg">处理结果</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>车辆ID</TableHead>
                      <TableHead>文件名</TableHead>
                      <TableHead className="text-right">总行数</TableHead>
                      <TableHead className="text-right">匹配数</TableHead>
                      <TableHead className="text-right">耗时</TableHead>
                      <TableHead>状态</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {results.map((result) => (
                      <TableRow key={result.fileId}>
                        <TableCell className="font-medium">{result.vehicleId}</TableCell>
                        <TableCell className="text-muted-foreground">{result.filename}</TableCell>
                        <TableCell className="text-right">{result.totalLines}</TableCell>
                        <TableCell className="text-right font-semibold text-green-600">{result.matchedLines}</TableCell>
                        <TableCell className="text-right text-muted-foreground">{result.processingTime}ms</TableCell>
                        <TableCell>
                          {result.status === 'completed' ? (
                            <Badge variant="outline" className="text-green-600 border-green-200">完成</Badge>
                          ) : (
                            <Badge variant="outline" className="text-red-600 border-red-200">{result.error}</Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Markdown preview */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Markdown 报告预览</CardTitle>
              </CardHeader>
              <CardContent>
                <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto whitespace-pre-wrap font-mono">
                  {report}
                </pre>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}

export default function ReportPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-muted/30 flex items-center justify-center">加载中...</div>}>
      <ReportContent />
    </Suspense>
  );
}