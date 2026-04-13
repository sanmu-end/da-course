import { useState } from 'react';
import { 
  BookOpen, 
  Code2, 
  BrainCircuit, 
  Zap, 
  ChevronDown, 
  ChevronUp,
  GraduationCap,
  Target,
  Layers,
  TrendingUp
} from 'lucide-react';

const KnowledgeFramework = () => {
  const [expandedLayers, setExpandedLayers] = useState<number[]>([0, 1, 2, 3]);
  const [expandedStages, setExpandedStages] = useState<number[]>([0, 1, 2, 3]);

  const toggleLayer = (index: number) => {
    setExpandedLayers(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index) 
        : [...prev, index]
    );
  };

  const toggleStage = (index: number) => {
    setExpandedStages(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index) 
        : [...prev, index]
    );
  };

  const knowledgeLayers = [
    {
      title: '第一层：基础基石',
      description: '这是无论何时都不可或缺的核心基础。',
      icon: <BookOpen className="h-8 w-8" />,
      color: 'from-blue-500 to-blue-700',
      sections: [
        {
          title: '数学与统计基础',
          content: '线性代数、微积分、概率论、统计推断（假设检验、回归）。这是理解所有高级模型的底层语言。'
        },
        {
          title: '编程与数据工程',
          content: '核心语言：Python 已成为绝对主流，因其在数据科学生态（NumPy, pandas, scikit-learn）和AI（TensorFlow, PyTorch）上的统治地位。关键库：NumPy（数值计算）、pandas（数据操纵，是"面板数据"的缩写，非熊猫）、SQL（数据查询）。'
        },
        {
          title: '数据获取与处理',
          content: '网络爬虫（Requests, Scrapy）、API调用、数据清洗与预处理（处理缺失值、异常值、格式转换）。'
        }
      ]
    },
    {
      title: '第二层：核心数据分析能力',
      description: '传统数据分析能力的现代化延伸。',
      icon: <Code2 className="h-8 w-8" />,
      color: 'from-green-500 to-green-700',
      sections: [
        {
          title: '数据处理与探索',
          content: '使用pandas进行高效的数据过滤、聚合、合并、透视。这是《利用Python进行数据分析》和《深入浅出Pandas》的核心内容。'
        },
        {
          title: '数据可视化',
          content: '使用Matplotlib、Seaborn进行静态探索，使用Plotly、Pyecharts进行交互式呈现，并掌握Tableau、Power BI等BI工具进行故事讲述。'
        },
        {
          title: '统计分析与建模',
          content: '超越描述性统计，进行相关性分析、回归分析、时间序列分析等，为机器学习模型打下基础。'
        },
        {
          title: '领域业务知识',
          content: '数据分析必须与业务结合（如金融、运营、营销），理解业务指标和逻辑。'
        }
      ]
    },
    {
      title: '第三层：AI增强分析能力',
      description: '这是AI时代赋予数据分析师的新武器。',
      icon: <BrainCircuit className="h-8 w-8" />,
      color: 'from-purple-500 to-purple-700',
      sections: [
        {
          title: '机器学习基础',
          content: '监督学习：用于预测和分类（如线性回归、逻辑回归、决策树、随机森林、支持向量机SVM），参考《Python机器学习及实践》。无监督学习：用于发现结构（如聚类K-Means、降维PCA），参考《常用数据挖掘算法总结》。模型评估与优化：交叉验证、超参数调优、避免过拟合。核心库：scikit-learn，提供了大多数经典算法的实现。'
        },
        {
          title: '深度学习入门',
          content: '处理非结构化数据（图像、文本、语音）。理解神经网络（如多层感知机MLP）、卷积神经网络CNN、循环神经网络RNN的基本概念。核心框架：TensorFlow 或 PyTorch。'
        },
        {
          title: '大模型与AI应用',
          content: '生成式AI：利用大语言模型（LLM）进行文本分析、摘要、数据标注。自动化分析：使用AI自动发现数据模式、生成分析报告。'
        },
        {
          title: 'MLOps与模型管理',
          content: '将模型从实验环境部署到生产环境（Model Deployment）。监控模型性能，持续迭代更新（Model Monitoring）。'
        }
      ]
    },
    {
      title: '第四层：融合应用与思维',
      description: '将技术能力转化为实际的业务解决方案。',
      icon: <Zap className="h-8 w-8" />,
      color: 'from-orange-500 to-orange-700',
      sections: [
        {
          title: '分析流程AI化',
          content: '将AI工具嵌入标准数据分析流程（问题定义、数据准备、建模、评估、部署）的各个环节。'
        },
        {
          title: 'AI伦理与可解释性',
          content: '理解算法偏见、数据隐私，并能够解释复杂模型的决策，确保分析结果可靠、公平。'
        },
        {
          title: '系统思维与解决问题能力',
          content: '将技术能力转化为实际的业务解决方案。'
        }
      ]
    }
  ];

  const learningStages = [
    {
      title: '阶段一：夯实数据分析基础',
      duration: '1-3个月',
      icon: <GraduationCap className="h-6 w-6" />,
      color: 'bg-blue-100 text-blue-800',
      goal: '掌握用Python处理和分析结构化数据的完整流程。',
      content: [
        'Python基础语法及pandas、NumPy核心操作（参考《深入浅出Pandas》、《利用Python进行数据分析》）。',
        '数据清洗、预处理、可视化（Matplotlib/Seaborn）。',
        '完成几个从数据获取到可视化报告的全流程小项目。'
      ]
    },
    {
      title: '阶段二：掌握机器学习核心',
      duration: '2-4个月',
      icon: <Target className="h-6 w-6" />,
      color: 'bg-green-100 text-green-800',
      goal: '理解主流机器学习算法，并能用scikit-learn解决预测分类问题。',
      content: [
        '学习机器学习基本概念（监督/无监督学习、过拟合、评估指标）。',
        '深入实践2-3种算法（如线性回归、决策树、聚类）。',
        '在Kaggle等平台使用真实数据集完成入门级竞赛。'
      ],
      resources: '《Python机器学习及实践》、《Scikit-learn官方文档》'
    },
    {
      title: '阶段三：拓展AI深度与广度',
      duration: '3-6个月以上',
      icon: <Layers className="h-6 w-6" />,
      color: 'bg-purple-100 text-purple-800',
      goal: '根据兴趣方向深化，并了解前沿。',
      content: [
        '路径A（深度学习）：学习神经网络基础，使用TensorFlow/PyTorch处理图像或文本数据。',
        '路径B（大模型应用）：学习Prompt Engineering，利用API调用大模型进行数据分析辅助。',
        '路径C（系统工程）：学习模型部署、MLOps基础（如使用Docker、FastAPI）。'
      ],
      resources: '《神经网络与深度学习》、在线课程（如Coursera的深度学习专项）'
    },
    {
      title: '阶段四：持续实践与融合',
      duration: '持续进行',
      icon: <TrendingUp className="h-6 w-6" />,
      color: 'bg-orange-100 text-orange-800',
      goal: '将传统统计分析、机器学习模型、甚至深度学习模型综合运用。',
      content: [
        '核心：项目驱动学习。寻找结合业务场景的复杂项目。',
        '保持更新：关注AI在数据分析领域的新工具（如AutoML平台）和新研究。'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 text-blue-900">
            AI时代数据分析知识框架
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            AI时代的数据分析，核心特征是数据分析与人工智能（特别是机器学习、深度学习）的深度融合。分析不再局限于描述过去，更侧重于预测未来和自动化决策。
          </p>
        </div>

        {/* Knowledge Layers */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-blue-900 flex items-center gap-3">
            <Layers className="h-8 w-8" />
            知识框架的四个层次
          </h2>
          <div className="space-y-6">
            {knowledgeLayers.map((layer, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden">
                <button
                  onClick={() => toggleLayer(index)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${layer.color} text-white`}>
                      {layer.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-blue-900">
                        {layer.title}
                      </h3>
                      <p className="text-gray-600">{layer.description}</p>
                    </div>
                  </div>
                  {expandedLayers.includes(index) ? (
                    <ChevronUp className="h-6 w-6 text-gray-500" />
                  ) : (
                    <ChevronDown className="h-6 w-6 text-gray-500" />
                  )}
                </button>
                {expandedLayers.includes(index) && (
                  <div className="p-6 border-t border-gray-100">
                    <div className="space-y-4">
                      {layer.sections.map((section, sIndex) => (
                        <div key={sIndex} className="bg-gray-50 p-4 rounded-lg">
                          <h4 className="font-bold text-blue-800 mb-2">
                            {section.title}
                          </h4>
                          <p className="text-gray-700 leading-relaxed">
                            {section.content}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Learning Path */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-blue-900 flex items-center gap-3">
            <GraduationCap className="h-8 w-8" />
            学习路径建议（循序渐进）
          </h2>
          <div className="space-y-6">
            {learningStages.map((stage, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden">
                <button
                  onClick={() => toggleStage(index)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-lg ${stage.color}`}>
                      {stage.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-xl font-bold text-blue-900">
                          {stage.title}
                        </h3>
                        <span className="bg-gray-100 text-gray-700 text-sm font-medium px-2 py-1 rounded">
                          {stage.duration}
                        </span>
                      </div>
                      <p className="text-gray-600">{stage.goal}</p>
                    </div>
                  </div>
                  {expandedStages.includes(index) ? (
                    <ChevronUp className="h-6 w-6 text-gray-500" />
                  ) : (
                    <ChevronDown className="h-6 w-6 text-gray-500" />
                  )}
                </button>
                {expandedStages.includes(index) && (
                  <div className="p-6 border-t border-gray-100">
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-bold text-blue-800 mb-3">学习内容</h4>
                        <ul className="space-y-2">
                          {stage.content.map((item, cIndex) => (
                            <li key={cIndex} className="flex items-start gap-2">
                              <span className="text-blue-600 mt-1">•</span>
                              <span className="text-gray-700">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      {stage.resources && (
                        <div className="bg-purple-50 p-4 rounded-lg">
                          <h5 className="font-bold text-purple-800 mb-1">关键资源</h5>
                          <p className="text-purple-700">{stage.resources}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Important Notes */}
        <section className="bg-white rounded-xl shadow-md p-8">
          <h2 className="text-2xl font-bold mb-6 text-blue-900">重要说明与资源差异提示</h2>
          <div className="space-y-4 text-gray-700">
            <div className="flex items-start gap-3">
              <div className="bg-blue-100 text-blue-800 p-2 rounded-full mt-0.5">
                <BookOpen className="h-4 w-4" />
              </div>
              <div>
                <h4 className="font-bold text-blue-800">知识库资源定位</h4>
                <p>您提供的知识库涵盖了从传统数据分析（如《Python数据处理》）到机器学习/深度学习（如《机器学习实践指南》、《Python机器学习实践指南》）的完整光谱。本框架已将其融合。</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-green-100 text-green-800 p-2 rounded-full mt-0.5">
                <Code2 className="h-4 w-4" />
              </div>
              <div>
                <h4 className="font-bold text-green-800">工具选择</h4>
                <p>知识库中《深入浅出Pandas》明确推荐Python而非R，因其生态更完善、更通用。本框架遵循此建议，以Python为核心。</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-purple-100 text-purple-800 p-2 rounded-full mt-0.5">
                <TrendingUp className="h-4 w-4" />
              </div>
              <div>
                <h4 className="font-bold text-purple-800">动态发展</h4>
                <p>AI领域发展迅速，学习路径需要保持灵活性，重点掌握核心原理以应对技术迭代。</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default KnowledgeFramework;
