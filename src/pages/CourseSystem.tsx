import { useState } from 'react';
import { 
  BookOpen, 
  Code2, 
  BarChart3, 
  BrainCircuit, 
  Rocket, 
  ChevronDown, 
  ChevronUp,
  BookMarked,
  CheckCircle,
  Clock,
  FileText,
  Target
} from 'lucide-react';

const CourseSystem = () => {
  const [expandedStages, setExpandedStages] = useState<number[]>([0, 1, 2, 3]);

  const toggleStage = (index: number) => {
    setExpandedStages(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index) 
        : [...prev, index]
    );
  };

  const courseStages = [
    {
      title: '第一阶段：基石篇 — 编程与数据基础',
      duration: '预计8-10周',
      icon: <Code2 className="h-8 w-8" />,
      color: 'from-blue-500 to-blue-700',
      goal: '掌握Python编程，理解核心数据结构，学会使用数据分析的基础工具链。',
      modules: [
        {
          title: '1. Python编程入门',
          objectives: '掌握Python基础语法与编程思维。',
          content: '变量、数据类型、流程控制、函数、面向对象基础、文件读写。',
          resources: '《利用Python进行数据分析》第2-3章；完成“本地文本数据清洗与统计”小项目。'
        },
        {
          title: '2. 科学计算基础NumPy',
          objectives: '理解并操作多维数组，进行向量化计算。',
          content: 'ndarray对象创建与操作、通用函数、数组运算、广播机制。',
          resources: '《利用Python进行数据分析》第4章；《NumPy和Pandas数据分析实用指南》第2-3章；实现矩阵运算替代循环练习。'
        },
        {
          title: '3. 数据处理核心Pandas I',
          objectives: '掌握Pandas核心数据结构，能进行数据加载与查看。',
          content: 'Series与DataFrame对象、数据读取/写入（CSV, Excel）、数据查看与描述性统计。',
          resources: '《深入浅出Pandas》第1-2章；《Python数据分析:活用Pandas库》第1-2章；加载并探索一个真实数据集（如葡萄酒质量数据集）。'
        },
        {
          title: '4. 开发环境与协作',
          objectives: '搭建高效、可复现的分析环境。',
          content: 'Anaconda/Jupyter Notebook使用、包管理、Markdown写作、版本控制Git基础。',
          resources: '《NumPy和Pandas数据分析实用指南》第1章；在Jupyter中完成一份包含代码、图表和文字说明的数据探索报告。'
        }
      ],
      outcome: '能够熟练使用Python、NumPy和Pandas进行基础的数据读写、查看和简单计算。'
    },
    {
      title: '第二阶段：核心篇 — 数据分析与可视化',
      duration: '预计10-12周',
      icon: <BarChart3 className="h-8 w-8" />,
      color: 'from-green-500 to-green-700',
      goal: '全面掌握数据清洗、转换、探索性分析和可视化的全流程技能。',
      modules: [
        {
          title: '1. 数据清洗与预处理',
          objectives: '能够将原始数据整理为可供分析的整洁数据。',
          content: '处理缺失值、重复值、异常值；数据类型转换、字符串处理、数据替换。',
          resources: '《深入浅出Pandas》第10-12章；《Python数据处理》第7-8章；清洗一个包含多种问题的脏数据集。'
        },
        {
          title: '2. 数据操作与整合',
          objectives: '熟练进行数据筛选、聚合、合并与重塑。',
          content: '数据筛选与查询、分组聚合（groupby）、多表合并（merge/join）、数据透视、层次化索引。',
          resources: '《深入浅出Pandas》第3-9章；《利用Python进行数据分析》第8、10章；分析电商订单数据，计算各品类销售额、用户复购率等。'
        },
        {
          title: '3. 数据可视化',
          objectives: '运用图表有效探索数据并传达洞察。',
          content: 'Matplotlib基础绘图、Pandas内置绘图、Seaborn高级统计图表、图表定制与美化。',
          resources: '《利用Python进行数据分析》第9章；《Python数据科学手册》第4章；为清洗后的数据集创建一套完整的探索性分析图表集。'
        },
        {
          title: '4. 实战：探索性数据分析',
          objectives: '综合运用前序技能，完成端到端的EDA项目。',
          content: '问题定义、数据清洗、单变量/多变量分析、可视化、形成分析报告。',
          resources: '参考《Python数据分析实战》案例；选择一个感兴趣领域的数据集（如泰坦尼克号生存预测、电影评分数据），完成一份完整的EDA报告。'
        }
      ],
      outcome: '具备独立完成从脏数据到清晰洞察的数据分析全流程能力，并能通过可视化有效呈现。'
    },
    {
      title: '第三阶段：进阶篇 — 统计与机器学习',
      duration: '预计12-15周',
      icon: <BrainCircuit className="h-8 w-8" />,
      color: 'from-purple-500 to-purple-700',
      goal: '引入统计推断思想，掌握经典机器学习算法，使分析具备预测能力。',
      modules: [
        {
          title: '1. 统计分析基础',
          objectives: '理解数据分析背后的统计原理，进行推断分析。',
          content: '描述性统计、概率分布、假设检验、相关分析、线性回归。',
          resources: '《数据科学入门》第5-7章；《Python数据分析基础》第7章；使用统计检验分析A/B测试结果。'
        },
        {
          title: '2. 机器学习入门与scikit-learn',
          objectives: '理解机器学习范式，掌握最常用算法库。',
          content: '机器学习概念（监督/无监督、过拟合）、模型训练与评估流程、scikit-learn API。',
          resources: '《Python机器学习实践指南》第一部分；《Scikit－Learn教學》文章；在鸢尾花数据集上实践分类全流程。'
        },
        {
          title: '3. 经典监督学习算法',
          objectives: '掌握用于预测和分类的核心算法。',
          content: '线性回归与正则化、逻辑回归、决策树与随机森林、支持向量机(SVM)、模型评估与调优。',
          resources: '《Python机器学习——预测分析核心算法》第4-7章；《Python数据科学手册》第5章；预测房价或客户流失率项目。'
        },
        {
          title: '4. 无监督学习与特征工程',
          objectives: '掌握发现数据内在结构和提升模型性能的方法。',
          content: '聚类（K-Means）、降维（PCA）、特征工程（构造、选择、缩放）。',
          resources: '《数据挖掘导论》相关章节；《Python数据科学手册》第5章相关专题；对用户进行分群，或对高维数据进行可视化。'
        },
        {
          title: '5. 实战：端到端预测建模项目',
          objectives: '综合运用机器学习解决一个完整的预测问题。',
          content: '业务理解、数据预处理、特征工程、多模型训练与对比、模型评估与部署准备。',
          resources: '参考《机器学习实践指南》中的案例；参加Kaggle入门竞赛（如Titanic, House Prices），撰写项目总结。'
        }
      ],
      outcome: '能够针对明确的预测或分类问题，选择合适的机器学习模型进行建模、评估与初步应用。'
    },
    {
      title: '第四阶段：拓展篇 — 高级应用与系统思维',
      duration: '持续学习',
      icon: <Rocket className="h-8 w-8" />,
      color: 'from-orange-500 to-orange-700',
      goal: '拓宽技术视野，了解前沿方向，培养解决复杂问题的系统化能力。',
      modules: [
        {
          title: '1. 时序数据分析',
          objectives: '分析与时间相关的数据，进行预测。',
          content: '时间序列结构、重采样、滑动窗口、趋势与季节性分解、ARIMA等基础模型。',
          resources: '《深入浅出Pandas》第13-14章；《利用Python进行数据分析》第11章；分析股票价格或销售额时间序列。'
        },
        {
          title: '2. 数据库与大数据基础',
          objectives: '与数据存储系统交互，了解大数据处理概念。',
          content: 'SQL语言（查询、聚合、连接）、数据库连接（SQLAlchemy）、Hadoop/Spark简介。',
          resources: '《利用Python进行数据分析》第6章；《大型分布式网站架构设计与实践》第5章；从数据库提取数据完成分析项目。'
        },
        {
          title: '3. 深度学习与AI应用初探',
          objectives: '了解AI前沿，学会使用大模型辅助分析。',
          content: '神经网络基础概念、TensorFlow/PyTorch简介、大语言模型（LLM）在数据分析中的应用（如代码生成、报告摘要）。',
          resources: '《Deep Learning for Finance》第3章；《Python Data Analytics》第9章；使用OpenAI API对文本评论进行情感分析。'
        },
        {
          title: '4. 分析工程化与部署',
          objectives: '让分析脚本和模型可持续、可复用。',
          content: '编写可复用的函数与模块、使用Git进行版本管理、简单Web API部署（如Flask/FastAPI）、自动化调度。',
          resources: '《Python数据分析基础》第9章理念；将某个分析流程或模型封装成可定期运行的脚本或简单服务。'
        },
        {
          title: '5. 领域专题与软技能',
          objectives: '将技术应用于具体领域，提升综合素养。',
          content: '结合具体行业（如金融、互联网、零售）的指标体系与案例分析；分析报告撰写、故事线梳理、跨部门沟通。',
          resources: '阅读《从Excel到Power BI商业智能数据分析》学习业务呈现；研究一个您感兴趣行业的公开分析案例，并尝试复现与解读。'
        }
      ],
      outcome: '具备在特定领域纵深发展或向数据科学家、算法工程师方向进阶的潜力，能够系统性思考和解决复杂数据问题。'
    }
  ];

  const guidingPrinciples = [
    {
      title: '以Python为核心',
      description: '基于知识库中多本书籍（如《深入浅出Pandas》）的共识，Python因其简洁的语法、完善的生态（数据科学、机器学习、深度学习）和通用性，成为首选工具。'
    },
    {
      title: '理论与实践并重',
      description: '每个阶段都包含核心理论学习和对应的实战项目，确保“学以致用”。'
    },
    {
      title: '层次递进',
      description: '从基础编程到数据处理，再到统计分析、机器学习，最后到系统应用，难度逐步提升。'
    },
    {
      title: '面向AI时代',
      description: '在夯实传统数据分析根基上，纳入机器学习、模型应用等现代技能，使您具备预测和自动化分析能力。'
    }
  ];

  const learningSuggestions = [
    {
      title: '主路径资源',
      content: '建议以 《深入浅出Pandas》 作为数据处理核心教材，以 《利用Python进行数据分析》 作为综合参考，以 《Python机器学习实践指南》 或 《Python数据科学手册》 作为机器学习入门抓手。'
    },
    {
      title: '实践为王',
      content: '每个模块后都必须动手实践。从修改书中的代码开始，然后寻找开源数据集（如UCI、Kaggle）或自己感兴趣的数据进行独立分析。'
    },
    {
      title: '构建作品集',
      content: '将各阶段的实战项目整理成文档和代码，保存在GitHub上，形成个人作品集，这是能力的最佳证明。'
    },
    {
      title: '关注差异',
      content: '知识库中资料版本和侧重点不同（如有的基于Pandas 1.2.1，有的介绍较旧版本），学习时以核心概念和通用方法为主，具体函数用法可查阅最新官方文档。'
    },
    {
      title: '融入AI工具',
      content: '在学习后期，可尝试使用ChatGPT等AI助手辅助代码调试、解释概念、生成报告框架，提升学习效率，但务必以理解底层原理为前提。'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 text-blue-900">
            数据分析技术完整课程体系
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            从Python基础到AI应用，循序渐进的数据分析学习路径，帮助您成为AI时代的数据分析师。
          </p>
        </div>

        {/* Guiding Principles */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-blue-900 flex items-center gap-3">
            <BookMarked className="h-8 w-8" />
            课程指导思想
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {guidingPrinciples.map((principle, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-blue-800 mb-3">
                  {principle.title}
                </h3>
                <p className="text-gray-700">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Course Stages */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-blue-900 flex items-center gap-3">
            <Target className="h-8 w-8" />
            课程体系
          </h2>
          <div className="space-y-8">
            {courseStages.map((stage, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden">
                <button
                  onClick={() => toggleStage(index)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${stage.color} text-white`}>
                      {stage.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-xl font-bold text-blue-900">
                          {stage.title}
                        </h3>
                        <span className="bg-gray-100 text-gray-700 text-sm font-medium px-2 py-1 rounded flex items-center gap-1">
                          <Clock className="h-4 w-4" />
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
                    <div className="space-y-6">
                      {stage.modules.map((module, mIndex) => (
                        <div key={mIndex} className="bg-gray-50 p-5 rounded-lg">
                          <h4 className="font-bold text-blue-800 mb-2">
                            {module.title}
                          </h4>
                          <div className="space-y-3">
                            <div className="flex items-start gap-2">
                              <Target className="h-5 w-5 text-green-600 mt-0.5" />
                              <div>
                                <p className="font-medium text-gray-800">学习目标</p>
                                <p className="text-gray-700">{module.objectives}</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-2">
                              <BookOpen className="h-5 w-5 text-blue-600 mt-0.5" />
                              <div>
                                <p className="font-medium text-gray-800">核心内容</p>
                                <p className="text-gray-700">{module.content}</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-2">
                              <FileText className="h-5 w-5 text-purple-600 mt-0.5" />
                              <div>
                                <p className="font-medium text-gray-800">关键资源/实践项目</p>
                                <p className="text-gray-700">{module.resources}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                      <div className="bg-blue-50 p-4 rounded-lg mt-4">
                        <div className="flex items-center gap-2 mb-2">
                          <CheckCircle className="h-5 w-5 text-blue-600" />
                          <h4 className="font-bold text-blue-800">阶段成果</h4>
                        </div>
                        <p className="text-blue-700">{stage.outcome}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Learning Suggestions */}
        <section className="bg-white rounded-xl shadow-md p-8">
          <h2 className="text-3xl font-bold mb-6 text-blue-900 flex items-center gap-3">
            <BookOpen className="h-8 w-8" />
            学习建议与资源指引
          </h2>
          <div className="space-y-4">
            {learningSuggestions.map((suggestion, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="bg-blue-100 text-blue-800 p-2 rounded-full mt-0.5">
                  <CheckCircle className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="font-bold text-blue-800 mb-1">{suggestion.title}</h4>
                  <p className="text-gray-700">{suggestion.content}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default CourseSystem;
