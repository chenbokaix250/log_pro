import { FileProcessResult } from './rule-engine';
import { AnalysisResult } from './types';

export interface ReportData {
  generatedAt: string;
  totalFiles: number;
  ruleName: string;
  results: FileProcessResult[];
}

export function generateMarkdownReport(data: ReportData): string {
  const lines: string[] = [];

  // Header
  lines.push('# 日志分析报告');
  lines.push('');
  lines.push(`**生成时间**: ${data.generatedAt}`);
  lines.push(`**日志文件**: ${data.totalFiles} 份（${data.totalFiles} 辆车）`);
  lines.push(`**筛查规则**: ${data.ruleName}`);
  lines.push('');

  // Collect all categories from all results
  const allCategories = new Set<string>();
  for (const result of data.results) {
    Object.keys(result.categories).forEach(cat => allCategories.add(cat));
  }
  const categoryList = Array.from(allCategories);

  // Summary table - dynamic columns based on actual categories
  lines.push('## 统计总览');
  lines.push('');

  // Table header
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

  // Detailed reports for each vehicle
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

    // 新增智能分析
    if (result.analysisResults?.length) {
      lines.push('**智能分析**');
      lines.push('');

      for (const analysis of result.analysisResults) {
        lines.push(`#### ${analysis.skillName} (${analysis.matchedLogCount} 条日志)`);
        lines.push(analysis.analysisContent);
        lines.push('');
      }
    }

    // Show top matches (up to 20)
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

  // Error reports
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