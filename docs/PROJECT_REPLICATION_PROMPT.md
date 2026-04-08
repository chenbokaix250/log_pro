# Android 日志分析工具 - 项目复刻提示词

## 项目概述

构建一个 Android Framework 日志分析工具，支持：
- 上传多份日志文件（来自不同车辆）
- 用自然语言描述筛查需求，AI 生成规则
- 支持直接输入正则表达式
- 在第一份日志上验证规则效果
- 批量并行处理其余日志
- 生成 Markdown 分析报告，支持导出

**技术栈**: Next.js 16 + TypeScript + Tailwind CSS + shadcn/ui

**工作流程**:
1. 上传单份日志 → 进入规则生成页
2. 描述需求或输入正则 → 测试验证规则
3. 确认规则 → 进入批量上传页
4. 上传其余日志 → 执行处理
5. 生成报告 → 下载 Markdown

---

## 步骤 1: 创建项目

```bash
npx create-next-app@latest log_pro --typescript --tailwind --app
cd log_pro
```

---

## 步骤 2: 安装依赖

```bash
npm install @base-ui/react class-variance-authority clsx lucide-react p-limit tailwind-merge tw-animate-css uuid shadcn
npm install -D @types/uuid
```

---

## 步骤 3: 初始化 shadcn/ui

```bash
npx shadcn init
```

选择 `base-nova` 样式。

然后添加组件：

```bash
npx shadcn add button card badge input textarea progress table
```

---

## 步骤 4: 配置环境变量

创建 `.env.local`:

```
BAILIAN_API_KEY=你的API密钥
BAILIAN_API_URL=https://coding.dashscope.aliyuncs.com/apps/anthropic/v1/messages
```

---

## 步骤 5: 创建文件结构

```
log_pro/
├── app/
│   ├── page.tsx              # 首页（单文件上传）
│   ├── layout.tsx            # 根布局
│   ├── globals.css           # 全局样式
│   ├── analyze/page.tsx      # 规则生成与验证
│   ├── batch/page.tsx        # 批量上传与处理
│   ├── report/page.tsx       # 报告展示
│   └── api/
│       ├── upload/route.ts   # 上传接口
│       ├── generate-rule/route.ts  # AI生成规则
│       ├── test-rule/route.ts      # 测试规则
│       ├── rule/route.ts           # 规则存取
│       ├── process/route.ts        # 批量处理
│       └── report/route.ts         # 报告生成
├── lib/
│   ├── utils.ts              # cn 工具函数
│   ├── log-parser.ts         # 日志解析
│   ├── rule-engine.ts        # 规则匹配引擎
│   ├── report-generator.ts   # Markdown 报告生成
│   ├── glm-client.ts         # 百炼 API 客户端
├── components/ui/            # shadcn 组件
├── tmp/                      # 临时文件目录（运行时创建）
```

---

## 步骤 6: 创建核心文件

### lib/utils.ts

```typescript
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

### lib/log-parser.ts

```typescript
// Android logcat format: MM-DD HH:MM:SS.mmm PID TID LEVEL TAG: Message
// Example: 04-08 10:23:45.123  1234  1234 E ActivityManager: ANR in com.example.app

export interface LogEntry {
  timestamp: string;
  pid: string;
  tid: string;
  level: 'V' | 'D' | 'I' | 'W' | 'E' | 'F';
  tag: string;
  message: string;
  raw: string;
}

export interface LogFileMeta {
  id: string;
  filename: string;
  originalName: string;
  size: number;
  lines: number;
  vehicleId: string;
  uploadedAt: Date;
  status: 'pending' | 'processing' | 'completed' | 'error';
}

const LOGCAT_PATTERN = /^(\d{2}-\d{2}\s\d{2}:\d{2}:\d{2}\.\d{3})\s+(\d+)\s+(\d+)\s([VDIWEF])\s(\S+):\s(.*)$/;

export function parseLogLine(line: string): LogEntry | null {
  const match = line.match(LOGCAT_PATTERN);
  if (!match) return null;

  return {
    timestamp: match[1],
    pid: match[2],
    tid: match[3],
    level: match[4] as LogEntry['level'],
    tag: match[5],
    message: match[6],
    raw: line,
  };
}

export function isValidLogcatLine(line: string): boolean {
  return LOGCAT_PATTERN.test(line.trim());
}

export function extractVehicleId(filename: string): string {
  const match = filename.match(/vehicle_(V\d+)/i);
  if (match) return match[1];
  return filename.replace(/\.log$/i, '').replace(/[^a-zA-Z0-9]/g, '_');
}

export async function countLogFileLines(filePath: string): Promise<number> {
  const fs = await import('fs/promises');
  const content = await fs.readFile(filePath, 'utf-8');
  return content.split('\n').filter(line => line.trim() && !line.startsWith('//')).length;
}

export function getLogLevelPriority(level: LogEntry['level']): number {
  const priorities = { V: 0, D: 1, I: 2, W: 3, E: 4, F: 5 };
  return priorities[level];
}
```

### lib/glm-client.ts

```typescript
// 百炼 API client (Anthropic compatible mode)

export interface BailianRequest {
  prompt: string;
  systemPrompt?: string;
  maxTokens?: number;
  temperature?: number;
}

export interface BailianResponse {
  content: string;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
}

const BAILIAN_API_URL = process.env.BAILIAN_API_URL || 'https://coding.dashscope.aliyuncs.com/apps/anthropic/v1/messages';

async function fetchWithTimeout(url: string, options: RequestInit, timeout = 60000): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    return response;
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function callBailian(request: BailianRequest): Promise<BailianResponse> {
  const apiKey = process.env.BAILIAN_API_KEY || process.env.GLM_API_KEY;

  if (!apiKey) {
    throw new Error('BAILIAN_API_KEY or GLM_API_KEY environment variable is not set');
  }

  const body = {
    model: 'glm-5',
    max_tokens: request.maxTokens || 512,
    system: request.systemPrompt || '',
    messages: [
      { role: 'user', content: request.prompt },
    ],
  };

  const response = await fetchWithTimeout(BAILIAN_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify(body),
  }, 60000);

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Bailian API error: ${response.status} - ${error}`);
  }

  const data = await response.json();
  const textContent = data.content?.find((c: { type: string; text?: string }) => c.type === 'text')?.text || '';

  return {
    content: textContent,
    usage: {
      promptTokens: data.usage?.input_tokens || 0,
      completionTokens: data.usage?.output_tokens || 0,
      totalTokens: (data.usage?.input_tokens || 0) + (data.usage?.output_tokens || 0),
    },
  };
}

export async function generateRuleFromDescription(
  description: string,
  sampleLogs: string
): Promise<{
  name: string;
  regex: {
    tags?: string[];
    keywords?: string[];
    levels?: string[];
  };
  semantic: string;
}> {
  const systemPrompt = `你是日志分析助手。只返回JSON，不要解释。

示例输出：
{"name":"ANR问题","regex":{"tags":["ActivityManager"],"keywords":["ANR"],"levels":["E","W"]},"semantic":"查找ANR相关错误"}`;

  const prompt = `描述：${description}

日志：
${sampleLogs.slice(0, 2000)}

直接返回JSON：`;

  const response = await callBailian({
    prompt,
    systemPrompt,
    maxTokens: 200,
    temperature: 0,
  });

  try {
    let jsonStr = response.content;
    const jsonMatch = jsonStr.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      jsonStr = jsonMatch[0];
    }
    return JSON.parse(jsonStr);
  } catch {
    return {
      name: '自定义规则',
      regex: {
        keywords: description.split(/[,，\s]+/).filter(k => k.length > 1),
        levels: ['E', 'W'],
      },
      semantic: description,
    };
  }
}
```

### lib/rule-engine.ts

```typescript
import { LogEntry } from './log-parser';

export interface RuleConfig {
  name: string;
  regex: {
    tags?: string[];
    keywords?: string[];
    levels?: string[];
    customPattern?: string;
  };
  semantic?: string;
}

export interface MatchResult {
  entry: LogEntry;
  matchedBy: 'regex' | 'semantic';
  matchedTags: string[];
  matchedKeywords: string[];
  category: string;
}

export interface FileProcessResult {
  fileId: string;
  filename: string;
  vehicleId: string;
  totalLines: number;
  matchedLines: number;
  matches: MatchResult[];
  categories: Record<string, number>;
  status: 'completed' | 'error';
  error?: string;
  processingTime: number;
}

export function buildRegexPattern(rule: RuleConfig): RegExp {
  const parts: string[] = [];

  if (rule.regex.tags && rule.regex.tags.length > 0) {
    const tagPattern = rule.regex.tags.join('|');
    parts.push(`(${tagPattern})`);
  }

  if (rule.regex.keywords && rule.regex.keywords.length > 0) {
    const keywordPattern = rule.regex.keywords.join('|');
    parts.push(`(${keywordPattern})`);
  }

  if (parts.length === 0) return /.*/;
  return new RegExp(parts.join('|'), 'i');
}

export function matchEntry(entry: LogEntry, rule: RuleConfig): MatchResult | null {
  if (rule.regex.levels && rule.regex.levels.length > 0) {
    if (!rule.regex.levels.includes(entry.level)) return null;
  }

  const matchedTags: string[] = [];
  const matchedKeywords: string[] = [];

  // Check custom pattern first
  if (rule.regex.customPattern) {
    try {
      const customRegex = new RegExp(rule.regex.customPattern, 'i');
      if (customRegex.test(entry.raw)) {
        let category = 'CustomMatch';
        const tagBasedCategories = ['ANR', 'DisplayPowerController', 'PowerManagerService', 'PMS', 'CPMS'];
        for (const cat of tagBasedCategories) {
          if (customRegex.source.includes(cat) || customRegex.test(cat)) {
            category = cat;
            break;
          }
        }
        return {
          entry,
          matchedBy: 'regex',
          matchedTags: [entry.tag],
          matchedKeywords: [rule.regex.customPattern],
          category,
        };
      }
    } catch { }
  }

  // Check tag patterns
  if (rule.regex.tags) {
    for (const tagPattern of rule.regex.tags) {
      const tagRegex = new RegExp(tagPattern, 'i');
      if (tagRegex.test(entry.tag)) {
        matchedTags.push(entry.tag);
      }
    }
  }

  // Check keywords
  if (rule.regex.keywords) {
    for (const keyword of rule.regex.keywords) {
      if (entry.message.toLowerCase().includes(keyword.toLowerCase())) {
        matchedKeywords.push(keyword);
      }
    }
  }

  if (matchedTags.length === 0 && matchedKeywords.length === 0) {
    return null;
  }

  let category = 'Other';
  const allMatched = [...matchedTags, ...matchedKeywords].join(' ').toLowerCase();

  if (allMatched.includes('anr') || matchedTags.some(t => t.includes('ActivityManager'))) {
    category = 'ANR';
  } else if (allMatched.includes('displaypowercontroller') || allMatched.includes('display')) {
    category = 'DisplayPowerController';
  } else if (allMatched.includes('powermanagerservice') || allMatched.includes('power')) {
    category = 'PowerManagerService';
  } else if (allMatched.includes('pms')) {
    category = 'PMS';
  } else if (allMatched.includes('cpms')) {
    category = 'CPMS';
  }

  return {
    entry,
    matchedBy: 'regex',
    matchedTags,
    matchedKeywords,
    category,
  };
}

export async function processLogFile(
  filePath: string,
  rule: RuleConfig,
  fileId: string,
  filename: string,
  vehicleId: string
): Promise<FileProcessResult> {
  const startTime = Date.now();
  const fsPromises = await import('fs/promises');
  const fs = await import('fs');
  const readline = await import('readline');
  const { parseLogLine, extractVehicleId } = await import('./log-parser');

  const matches: MatchResult[] = [];
  const categories: Record<string, number> = {};
  let totalLines = 0;

  try {
    const fileStream = fs.default.createReadStream(filePath);
    const rl = readline.createInterface({
      input: fileStream,
      crlfDelay: Infinity,
    });

    for await (const line of rl) {
      if (!line.trim() || line.startsWith('//')) continue;

      totalLines++;
      const entry = parseLogLine(line);
      if (!entry) continue;

      const match = matchEntry(entry, rule);
      if (match) {
        matches.push(match);
        categories[match.category] = (categories[match.category] || 0) + 1;
      }
    }

    return {
      fileId,
      filename,
      vehicleId: vehicleId || extractVehicleId(filename),
      totalLines,
      matchedLines: matches.length,
      matches,
      categories,
      status: 'completed',
      processingTime: Date.now() - startTime,
    };
  } catch (error) {
    return {
      fileId,
      filename,
      vehicleId: vehicleId || extractVehicleId(filename),
      totalLines,
      matchedLines: 0,
      matches: [],
      categories: {},
      status: 'error',
      error: error instanceof Error ? error.message : 'Unknown error',
      processingTime: Date.now() - startTime,
    };
  }
}
```

### lib/report-generator.ts

```typescript
import { FileProcessResult } from './rule-engine';

export interface ReportData {
  generatedAt: string;
  totalFiles: number;
  ruleName: string;
  results: FileProcessResult[];
}

export function generateMarkdownReport(data: ReportData): string {
  const lines: string[] = [];

  lines.push('# 日志分析报告');
  lines.push('');
  lines.push(`**生成时间**: ${data.generatedAt}`);
  lines.push(`**日志文件**: ${data.totalFiles} 份（${data.totalFiles} 辆车）`);
  lines.push(`**筛查规则**: ${data.ruleName}`);
  lines.push('');

  const allCategories = new Set<string>();
  for (const result of data.results) {
    Object.keys(result.categories).forEach(cat => allCategories.add(cat));
  }
  const categoryList = Array.from(allCategories);

  lines.push('## 统计总览');
  lines.push('');

  let header = '| 车辆ID | 日志文件 | 匹配条数';
  let separator = '|--------|----------|----------';
  for (const cat of categoryList) {
    header += ` | ${cat}`;
    separator += ` |------`;
  }
  header += ' | 状态 |';
  separator += ' |------|';

  lines.push(header);
  lines.push(separator);

  const errors = data.results.filter(r => r.status === 'error');

  for (const result of data.results) {
    let row = `| ${result.vehicleId} | ${result.filename} | ${result.matchedLines}`;
    for (const cat of categoryList) {
      row += ` | ${result.categories[cat] || 0}`;
    }
    const status = result.status === 'completed'
      ? (result.matchedLines > 0 ? '✅' : '⚠️ 无匹配')
      : '❌ 错误';
    row += ` | ${status} |`;
    lines.push(row);
  }

  lines.push('');
  lines.push('---');
  lines.push('');

  lines.push('## 各车辆详细报告');
  lines.push('');

  for (const result of data.results) {
    if (result.status !== 'completed') continue;

    lines.push(`### 车辆 ${result.vehicleId} - ${result.filename}`);
    lines.push('');
    lines.push('**基本信息**');
    lines.push(`- 日志行数: ${result.totalLines} 行`);
    lines.push(`- 匹配条数: ${result.matchedLines} 条`);
    lines.push(`- 处理耗时: ${result.processingTime} ms`);
    lines.push('');

    lines.push('**问题分布**');
    const sortedCategories = Object.entries(result.categories)
      .sort((a, b) => b[1] - a[1]);

    for (const [category, count] of sortedCategories) {
      lines.push(`- ${category}: ${count} 条`);
    }
    lines.push('');

    if (result.matches.length > 0) {
      lines.push('**匹配日志片段**');
      lines.push('```');
      const topMatches = result.matches.slice(0, 20);
      for (const match of topMatches) {
        lines.push(match.entry.raw);
      }
      if (result.matches.length > 20) {
        lines.push(`... 还有 ${result.matches.length - 20} 条匹配日志`);
      }
      lines.push('```');
    }

    lines.push('');
    lines.push('---');
    lines.push('');
  }

  if (errors.length > 0) {
    lines.push('## 处理错误');
    lines.push('');
    for (const result of errors) {
      lines.push(`### ${result.vehicleId} - ${result.filename}`);
      lines.push(`- 错误信息: ${result.error}`);
      lines.push('');
    }
  }

  return lines.join('\n');
}

export function escapeMarkdownFilename(name: string): string {
  return name.replace(/[^\w\u4e00-\u9fa5.-]/g, '_');
}
```

---

## 步骤 7: 创建 API 接口

### app/api/upload/route.ts

```typescript
import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import fs from 'fs/promises';
import path from 'path';
import { isValidLogcatLine, extractVehicleId } from '@/lib/log-parser';

const TMP_DIR = path.join(process.cwd(), 'tmp');

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const files = formData.getAll('files') as File[];
    const sessionId = formData.get('sessionId') as string || uuidv4();

    const sessionDir = path.join(TMP_DIR, sessionId, 'logs');
    await fs.mkdir(sessionDir, { recursive: true });

    const uploadedFiles: {
      id: string;
      filename: string;
      originalName: string;
      size: number;
      vehicleId: string;
      valid: boolean;
    }[] = [];

    for (const file of files) {
      const fileId = uuidv4();
      const buffer = Buffer.from(await file.arrayBuffer());
      const filename = `${fileId}_${file.name}`;
      const filePath = path.join(sessionDir, filename);

      await fs.writeFile(filePath, buffer);

      const content = buffer.toString('utf-8');
      const lines = content.split('\n').filter(l => l.trim() && !l.startsWith('//'));
      const validLines = lines.filter(l => isValidLogcatLine(l));
      const valid = validLines.length > lines.length * 0.5;

      uploadedFiles.push({
        id: fileId,
        filename,
        originalName: file.name,
        size: file.size,
        vehicleId: extractVehicleId(file.name),
        valid,
      });
    }

    const metadata = {
      sessionId,
      createdAt: new Date().toISOString(),
      files: uploadedFiles,
    };
    await fs.writeFile(
      path.join(TMP_DIR, sessionId, 'metadata.json'),
      JSON.stringify(metadata)
    );

    return NextResponse.json({
      success: true,
      sessionId,
      files: uploadedFiles,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Upload failed' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('sessionId');

    if (!sessionId) {
      return NextResponse.json({ success: false, error: 'sessionId required' }, { status: 400 });
    }

    const metadataPath = path.join(TMP_DIR, sessionId, 'metadata.json');
    const metadata = JSON.parse(await fs.readFile(metadataPath, 'utf-8'));

    return NextResponse.json({ success: true, ...metadata });
  } catch {
    return NextResponse.json({ success: false, error: 'Session not found' }, { status: 404 });
  }
}
```

### app/api/generate-rule/route.ts

```typescript
import { NextRequest, NextResponse } from 'next/server';
import { generateRuleFromDescription } from '@/lib/glm-client';
import fs from 'fs/promises';
import path from 'path';

interface FileMeta {
  id: string;
  filename: string;
  originalName: string;
}

interface Metadata {
  files: FileMeta[];
}

const TMP_DIR = path.join(process.cwd(), 'tmp');

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sessionId, description, firstFileId } = body;

    if (!sessionId || !description) {
      return NextResponse.json(
        { success: false, error: 'sessionId and description required' },
        { status: 400 }
      );
    }

    const metadataPath = path.join(TMP_DIR, sessionId, 'metadata.json');
    const metadata: Metadata = JSON.parse(await fs.readFile(metadataPath, 'utf-8'));
    const firstFile = metadata.files.find((f: FileMeta) => f.id === firstFileId) || metadata.files[0];

    if (!firstFile) {
      return NextResponse.json({ success: false, error: 'No log file found' }, { status: 400 });
    }

    const logPath = path.join(TMP_DIR, sessionId, 'logs', firstFile.filename);
    const content = await fs.readFile(logPath, 'utf-8');
    const lines = content.split('\n').filter(l => l.trim() && !l.startsWith('//'));

    const sampleLines: string[] = [];
    const step = Math.max(1, Math.floor(lines.length / 50));
    for (let i = 0; i < lines.length && sampleLines.length < 50; i += step) {
      sampleLines.push(lines[i]);
    }
    const sampleLogs = sampleLines.join('\n');

    const rule = await generateRuleFromDescription(description, sampleLogs);

    const rulePath = path.join(TMP_DIR, sessionId, 'rule.json');
    await fs.writeFile(rulePath, JSON.stringify(rule));

    return NextResponse.json({ success: true, rule });
  } catch (error) {
    console.error('Generate rule error:', error);
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Rule generation failed' },
      { status: 500 }
    );
  }
}
```

### app/api/test-rule/route.ts

```typescript
import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { processLogFile } from '@/lib/rule-engine';
import { RuleConfig } from '@/lib/rule-engine';

const TMP_DIR = path.join(process.cwd(), 'tmp');

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sessionId, rule } = body as { sessionId: string; rule: RuleConfig };

    if (!sessionId || !rule) {
      return NextResponse.json({ success: false, error: 'sessionId and rule required' }, { status: 400 });
    }

    const metadata = JSON.parse(await fs.readFile(path.join(TMP_DIR, sessionId, 'metadata.json'), 'utf-8'));
    const firstFile = metadata.files[0];

    if (!firstFile) {
      return NextResponse.json({ success: false, error: 'No file found' }, { status: 400 });
    }

    const result = await processLogFile(
      path.join(TMP_DIR, sessionId, 'logs', firstFile.filename),
      rule,
      firstFile.id,
      firstFile.filename,
      firstFile.vehicleId
    );

    const matches = result.matches.slice(0, 100);

    return NextResponse.json({
      success: true,
      matches,
      totalMatches: result.matchedLines,
      totalLines: result.totalLines,
    });
  } catch (error) {
    console.error('Test rule error:', error);
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Test failed' },
      { status: 500 }
    );
  }
}
```

### app/api/rule/route.ts

```typescript
import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { RuleConfig } from '@/lib/rule-engine';

const TMP_DIR = path.join(process.cwd(), 'tmp');

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('sessionId');

    if (!sessionId) {
      return NextResponse.json({ success: false, error: 'sessionId required' }, { status: 400 });
    }

    const rulePath = path.join(TMP_DIR, sessionId, 'rule.json');
    const rule = JSON.parse(await fs.readFile(rulePath, 'utf-8'));

    return NextResponse.json({ success: true, rule });
  } catch {
    return NextResponse.json({ success: false, error: 'Rule not found' }, { status: 404 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sessionId, rule } = body as { sessionId: string; rule: RuleConfig };

    if (!sessionId || !rule) {
      return NextResponse.json({ success: false, error: 'sessionId and rule required' }, { status: 400 });
    }

    const rulePath = path.join(TMP_DIR, sessionId, 'rule.json');
    await fs.writeFile(rulePath, JSON.stringify(rule, null, 2));

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Failed to save rule' },
      { status: 500 }
    );
  }
}
```

### app/api/process/route.ts

```typescript
import { NextRequest, NextResponse } from 'next/server';
import pLimit from 'p-limit';
import fs from 'fs/promises';
import path from 'path';
import { processLogFile } from '@/lib/rule-engine';
import { RuleConfig } from '@/lib/rule-engine';

const TMP_DIR = path.join(process.cwd(), 'tmp');
const CONCURRENCY_LIMIT = 5;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sessionId, concurrency = CONCURRENCY_LIMIT } = body;

    if (!sessionId) {
      return NextResponse.json({ success: false, error: 'sessionId required' }, { status: 400 });
    }

    const metadata = JSON.parse(await fs.readFile(path.join(TMP_DIR, sessionId, 'metadata.json'), 'utf-8'));
    const rule: RuleConfig = JSON.parse(await fs.readFile(path.join(TMP_DIR, sessionId, 'rule.json'), 'utf-8'));

    const files = metadata.files;
    const limit = pLimit(concurrency);

    const processPromises = files.map((file: { id: string; filename: string; vehicleId: string }) =>
      limit(() =>
        processLogFile(
          path.join(TMP_DIR, sessionId, 'logs', file.filename),
          rule,
          file.id,
          file.filename,
          file.vehicleId
        )
      )
    );

    const results = await Promise.all(processPromises);

    await fs.writeFile(
      path.join(TMP_DIR, sessionId, 'results.json'),
      JSON.stringify(results)
    );

    return NextResponse.json({
      success: true,
      results,
      totalProcessed: results.length,
      successful: results.filter(r => r.status === 'completed').length,
      errors: results.filter(r => r.status === 'error').length,
    });
  } catch (error) {
    console.error('Process error:', error);
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Processing failed' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('sessionId');

    if (!sessionId) {
      return NextResponse.json({ success: false, error: 'sessionId required' }, { status: 400 });
    }

    const resultsPath = path.join(TMP_DIR, sessionId, 'results.json');
    const results = JSON.parse(await fs.readFile(resultsPath, 'utf-8'));

    return NextResponse.json({ success: true, results });
  } catch {
    return NextResponse.json({ success: false, error: 'Results not found' }, { status: 404 });
  }
}
```

### app/api/report/route.ts

```typescript
import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { generateMarkdownReport, ReportData } from '@/lib/report-generator';

const TMP_DIR = path.join(process.cwd(), 'tmp');

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sessionId } = body;

    if (!sessionId) {
      return NextResponse.json({ success: false, error: 'sessionId required' }, { status: 400 });
    }

    const results = JSON.parse(await fs.readFile(path.join(TMP_DIR, sessionId, 'results.json'), 'utf-8'));
    const rule = JSON.parse(await fs.readFile(path.join(TMP_DIR, sessionId, 'rule.json'), 'utf-8'));

    const reportData: ReportData = {
      generatedAt: new Date().toLocaleString('zh-CN'),
      totalFiles: results.length,
      ruleName: rule.name,
      results,
    };

    const markdown = generateMarkdownReport(reportData);

    const reportPath = path.join(TMP_DIR, sessionId, 'report.md');
    await fs.writeFile(reportPath, markdown);

    return NextResponse.json({
      success: true,
      report: markdown,
      downloadPath: `/api/report?sessionId=${sessionId}`,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Report generation failed' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('sessionId');

    if (!sessionId) {
      return NextResponse.json({ success: false, error: 'sessionId required' }, { status: 400 });
    }

    const reportPath = path.join(TMP_DIR, sessionId, 'report.md');
    const report = await fs.readFile(reportPath, 'utf-8');

    return new NextResponse(report, {
      headers: {
        'Content-Type': 'text/markdown; charset=utf-8',
        'Content-Disposition': `attachment; filename="log-analysis-report-${sessionId}.md"`,
      },
    });
  } catch {
    return NextResponse.json({ success: false, error: 'Report not found' }, { status: 404 });
  }
}
```

---

## 步骤 8: 创建页面组件

### app/page.tsx

```typescript
'use client';

import { useState, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function Home() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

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
    if (droppedFiles.length > 0) {
      setFile(droppedFiles[0]);
    }
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  }, []);

  const triggerFileSelect = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const uploadAndAnalyze = useCallback(async () => {
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('files', file);

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      if (data.success) {
        router.push(`/analyze?sessionId=${data.sessionId}`);
      } else {
        alert('上传失败: ' + data.error);
      }
    } catch (error) {
      alert('上传失败: ' + (error instanceof Error ? error.message : '未知错误'));
    } finally {
      setUploading(false);
    }
  }, [file, router]);

  return (
    <div className="min-h-screen bg-muted/30 flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="max-w-2xl w-full">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight mb-3">Android 日志分析工具</h1>
            <p className="text-muted-foreground text-lg">
              先上传一份日志验证规则，确认后批量处理全部日志
            </p>
          </div>

          <div className="flex items-center justify-center gap-2 mb-10">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">1</div>
              <span className="text-sm font-medium">上传单份日志</span>
            </div>
            <div className="w-8 h-px bg-border" />
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-sm font-medium">2</div>
              <span className="text-sm text-muted-foreground">生成并验证规则</span>
            </div>
            <div className="w-8 h-px bg-border" />
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-sm font-medium">3</div>
              <span className="text-sm text-muted-foreground">批量处理日志</span>
            </div>
          </div>

          <Card>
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
                <p className="text-sm text-muted-foreground mb-4">支持 .log 格式</p>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".log,text/plain"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                <Button variant="outline" onClick={triggerFileSelect}>
                  选择文件
                </Button>
              </div>

              {file && (
                <div className="mt-4 p-4 bg-primary/5 border border-primary/20 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <div>
                        <p className="font-medium">{file.name}</p>
                        <p className="text-sm text-muted-foreground">{formatFileSize(file.size)}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => setFile(null)} className="text-destructive hover:text-destructive">
                      移除
                    </Button>
                  </div>
                </div>
              )}

              <Button
                onClick={uploadAndAnalyze}
                disabled={!file || uploading}
                className="w-full mt-4"
                size="lg"
              >
                {uploading ? '上传中...' : '上传并开始分析'}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
```

**注意**: `app/analyze/page.tsx`, `app/batch/page.tsx`, `app/report/page.tsx` 的完整代码已在对话历史中读取，请参考原文。

---

## 步骤 9: 运行项目

```bash
npm run dev
```

访问 http://localhost:3000

---

## 测试日志格式示例

创建 `vehicle_V001.log` 测试文件：

```
04-08 10:23:45.123  1234  1234 E ActivityManager: ANR in com.example.app
04-08 10:23:46.123  1234  1235 W DisplayPowerController: Screen brightness timeout
04-08 10:23:47.123  1236  1236 E PowerManagerService: Wake lock held too long
04-08 10:24:00.000  2000  2000 I SystemServer: CPU usage: 85%
```

---

## 关键注意事项

1. **API 密钥**: 必须配置正确的百炼 API 密钥
2. **规则保存**: 从 analyze 页面进入 batch 页面时，必须先 POST 保存规则
3. **自定义正则**: 支持用户直接输入正则表达式，优先级高于 AI 生成的规则
4. **动态分类**: 报告的分类列是动态生成的，基于实际匹配结果
5. **并发控制**: 使用 p-limit 控制批量处理的并发数（默认 5）

---

## 常见问题排查

| 问题 | 原因 | 解决方案 |
|------|------|----------|
| GLM API 401 | API 密钥错误或端点不对 | 检查 `.env.local` 配置 |
| 规则生成慢 | GLM-5 有 "thinking" 特性 | 正常，约 20-30 秒 |
| 批量处理 ENOENT rule.json | 未保存规则 | 确保 `confirmAndBatch` 先 POST 规则 |
| 自定义正则分类错误 | TAG 匹配优先级问题 | 使用 `rule.regex.customPattern` |