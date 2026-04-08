'use client';

import { useState, useEffect, useCallback, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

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
      // Generate report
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

      // Load results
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

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">分析报告</h1>
          <button
            onClick={downloadReport}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            下载 Markdown
          </button>
        </div>

        {loading ? (
          <div className="text-center py-8">
            <p className="text-gray-500">生成报告中...</p>
          </div>
        ) : (
          <>
            {/* Summary */}
            <div className="bg-white rounded-lg shadow p-4 mb-6">
              <h3 className="font-semibold mb-3">处理结果概览</h3>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-3 bg-blue-50 rounded">
                  <p className="text-2xl font-bold text-blue-600">{results.length}</p>
                  <p className="text-sm text-gray-600">总文件数</p>
                </div>
                <div className="p-3 bg-green-50 rounded">
                  <p className="text-2xl font-bold text-green-600">
                    {results.filter(r => r.status === 'completed').length}
                  </p>
                  <p className="text-sm text-gray-600">成功处理</p>
                </div>
                <div className="p-3 bg-red-50 rounded">
                  <p className="text-2xl font-bold text-red-600">
                    {results.filter(r => r.status === 'error').length}
                  </p>
                  <p className="text-sm text-gray-600">处理错误</p>
                </div>
              </div>
            </div>

            {/* Results table */}
            <div className="bg-white rounded-lg shadow overflow-hidden mb-6">
              <table className="min-w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold">车辆ID</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">文件名</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">总行数</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">匹配数</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">耗时</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">状态</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((result) => (
                    <tr key={result.fileId} className="border-t hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium">{result.vehicleId}</td>
                      <td className="px-4 py-3 text-sm">{result.filename}</td>
                      <td className="px-4 py-3 text-sm">{result.totalLines}</td>
                      <td className="px-4 py-3 text-sm font-semibold text-green-600">
                        {result.matchedLines}
                      </td>
                      <td className="px-4 py-3 text-sm">{result.processingTime}ms</td>
                      <td className="px-4 py-3">
                        {result.status === 'completed' ? (
                          <span className="text-green-500">完成</span>
                        ) : (
                          <span className="text-red-500">{result.error}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Markdown preview */}
            <div className="bg-white rounded-lg shadow p-4">
              <h3 className="font-semibold mb-3">Markdown 报告预览</h3>
              <pre className="bg-gray-50 p-4 rounded text-sm overflow-x-auto whitespace-pre-wrap font-mono">
                {report}
              </pre>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function ReportPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 flex items-center justify-center">加载中...</div>}>
      <ReportContent />
    </Suspense>
  );
}