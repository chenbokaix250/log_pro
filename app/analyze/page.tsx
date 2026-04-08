'use client';

import { useState, useCallback, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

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

interface MatchResult {
  entry: {
    timestamp: string;
    tag: string;
    level: string;
    message: string;
    raw: string;
  };
  matchedBy: string;
  matchedTags: string[];
  matchedKeywords: string[];
  category: string;
}

function AnalyzeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('sessionId') || '';

  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [rule, setRule] = useState<RuleConfig | null>(null);
  const [previewMatches, setPreviewMatches] = useState<MatchResult[]>([]);
  const [processing, setProcessing] = useState(false);
  const [processProgress, setProcessProgress] = useState({ total: 0, completed: 0 });

  // Load session files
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
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">规则配置与审核</h1>
        <p className="text-gray-600 mb-6">Session: {sessionId}</p>

        {/* Files summary */}
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <h3 className="font-semibold mb-2">已上传 {files.length} 个日志文件</h3>
          <p className="text-sm text-gray-500">
            第一份文件将用于规则测试: {files[0]?.originalName || '未选择'}
          </p>
        </div>

        {/* Rule generation */}
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <h3 className="font-semibold mb-3">描述你的筛查需求</h3>
          <p className="text-sm text-gray-500 mb-4">
            用自然语言描述，例如: "找出所有ANR和亮灭屏相关的错误日志"
          </p>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-3 border rounded-lg resize-none focus:ring-2 focus:ring-blue-500"
            rows={3}
            placeholder="查找 ANR、亮灭屏、PMS、CPMS 相关的错误和警告日志..."
          />
          <button
            onClick={generateRule}
            disabled={loading || !description.trim()}
            className="mt-4 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 transition-colors"
          >
            {loading ? '生成中...' : '生成筛查规则'}
          </button>
        </div>

        {/* Generated rule review */}
        {rule && (
          <div className="bg-white rounded-lg shadow p-4 mb-6">
            <h3 className="font-semibold mb-3 text-green-600">✅ 规则已生成</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">规则名称</label>
                <input
                  type="text"
                  value={rule.name}
                  onChange={(e) => adjustRule('name', e.target.value)}
                  className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">关注的 TAG</label>
                <div className="flex flex-wrap gap-2">
                  {rule.regex.tags?.map((tag, i) => (
                    <span key={i} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">关键字</label>
                <div className="flex flex-wrap gap-2 items-center">
                  {rule.regex.keywords?.map((keyword, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm flex items-center gap-1"
                    >
                      {keyword}
                      <button
                        onClick={() => removeKeyword(i)}
                        className="text-red-500 hover:text-red-700"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                  <button
                    onClick={addKeyword}
                    className="px-3 py-1 border border-green-500 text-green-500 rounded-full text-sm hover:bg-green-50"
                  >
                    + 添加
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">日志级别</label>
                <div className="flex flex-wrap gap-2">
                  {rule.regex.levels?.map((level, i) => (
                    <span
                      key={i}
                      className={`px-3 py-1 rounded-full text-sm ${
                        level === 'E' ? 'bg-red-100 text-red-800' :
                        level === 'W' ? 'bg-orange-100 text-orange-800' :
                        'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {level}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">语义描述</label>
                <p className="p-2 bg-gray-50 rounded text-sm">{rule.semantic}</p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>规则解释:</strong> 将匹配 TAG 包含 {rule.regex.tags?.join(' 或 ')} 的日志，
                或消息中包含 {rule.regex.keywords?.join(' 或 ')} 的日志，
                限定级别为 {rule.regex.levels?.join('、')}。
              </p>
            </div>

            <button
              onClick={processAllLogs}
              disabled={processing}
              className="mt-4 w-full py-3 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 disabled:bg-gray-300 transition-colors"
            >
              {processing ? `处理中... (${processProgress.completed}/${processProgress.total})` : '确认规则，开始处理全部日志'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AnalyzePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 flex items-center justify-center">加载中...</div>}>
      <AnalyzeContent />
    </Suspense>
  );
}