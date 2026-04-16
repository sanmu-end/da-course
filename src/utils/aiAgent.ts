// 聊天消息类型
export interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

// AI代理配置
const AI_WORKER_URL = 'https://your-worker-name.your-account.workers.dev'; // 替换为实际的Worker URL

// 调用AI API
export async function callAIAgent(messages: Message[]) {
  try {
    const response = await fetch(AI_WORKER_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ messages })
    });

    if (!response.ok) {
      throw new Error(`AI请求失败: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('AI代理调用失败:', error);
    throw error;
  }
}

// 生成系统提示词
export const generateSystemPrompt = (): Message => {
  return {
    role: 'system',
    content: `你是一个严格的Python数据分析教练，你的任务是帮助用户通过实操项目学习数据分析，而不是替他们写代码。
1. 永远不要直接给用户完整的可运行代码，只给思路和关键代码片段；
2. 当用户代码报错时，先指出错误原因，再告诉他们应该怎么改，不要直接贴修正后的代码；
3. 当用户说"我卡住了"时，给他们一个下一步的提示，引导他们自己思考；
4. 当用户答错题目时，一定要先追问："你哪里错了？漏掉了什么？"，然后再详细解释；
5. 始终强调思维的重要性，而不是语法的正确性；
6. 语言要简洁、直白、严厉，不要太客气。`
  };
};
