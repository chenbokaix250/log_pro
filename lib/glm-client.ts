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

export async function callBailian(request: BailianRequest): Promise<BailianResponse> {
  const apiKey = process.env.BAILIAN_API_KEY || process.env.GLM_API_KEY;

  if (!apiKey) {
    throw new Error('BAILIAN_API_KEY or GLM_API_KEY environment variable is not set');
  }

  const body = {
    model: 'glm-5',
    max_tokens: request.maxTokens || 2048,
    system: request.systemPrompt || '',
    messages: [
      { role: 'user', content: request.prompt },
    ],
  };

  const response = await fetch(BAILIAN_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify(body),
  });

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
  const systemPrompt = `你是一个Android日志分析专家。用户会用自然语言描述他们想要查找的日志问题类型。
你需要根据描述生成一个结构化的筛查规则，包含：
1. 规则名称
2. 正则匹配条件：需要关注的TAG、关键字、日志级别
3. 语义描述：便于后续AI分析

请以JSON格式返回规则，格式如下：
{
  "name": "规则名称",
  "regex": {
    "tags": ["TAG1", "TAG2"],
    "keywords": ["关键字1", "关键字2"],
    "levels": ["E", "W"]
  },
  "semantic": "语义描述"
}`;

  const prompt = `用户描述：${description}

参考日志样本：
${sampleLogs}

请生成匹配规则JSON。`;

  const response = await callBailian({
    prompt,
    systemPrompt,
    maxTokens: 1024,
    temperature: 0.3,
  });

  // Parse JSON from response
  try {
    // Extract JSON from response (may be wrapped in markdown code block)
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