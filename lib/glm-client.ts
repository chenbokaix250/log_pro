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

// Add timeout controller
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

  // GLM-5 response format: content array with type field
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

// Generate rule from natural language description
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

  // Parse JSON from response
  try {
    let jsonStr = response.content;
    const jsonMatch = jsonStr.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      jsonStr = jsonMatch[0];
    }
    return JSON.parse(jsonStr);
  } catch {
    // Return default rule if parsing fails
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