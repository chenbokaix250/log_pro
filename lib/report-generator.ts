import { FileProcessResult } from './rule-engine';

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

  // Summary table
  lines.push('## 统计总览');
  lines.push('');
  lines.push('| 车辆ID | 日志文件 | 匹配条数 | ANR | DisplayPowerController | PowerManagerService | PMS | CPMS | 状态 |');
  lines.push('|--------|----------|----------|-----|------------------------|---------------------|-----|------|------|');

  const completed = data.results.filter(r => r.status === 'completed');
  const errors = data.results.filter(r => r.status === 'error');

  for (const result of data.results) {
    const anr = result.categories['ANR'] || 0;
    const display = result.categories['DisplayPowerController'] || 0;
    const pmservice = result.categories['PowerManagerService'] || 0;
    const pms = result.categories['PMS'] || 0;
    const cpms = result.categories['CPMS'] || 0;
    const status = result.status === 'completed'
      ? (result.matchedLines > 0 ? '✅' : '⚠️ 无匹配')
      : '❌ 错误';

    lines.push(`| ${result.vehicleId} | ${result.filename} | ${result.matchedLines} | ${anr} | ${display} | ${pmservice} | ${pms} | ${cpms} | ${status} |`);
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