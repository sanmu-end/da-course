import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Code, ChevronRight, BarChart3, Brain, Database, FileSpreadsheet } from 'lucide-react';

const Projects = () => {
  const [activeTab, setActiveTab] = useState('all');

  const projects = [
    {
      id: 'project-1',
      title: '数据清洗与预处理',
      description: '学习如何处理缺失值、异常值，进行数据类型转换和字符串处理',
      category: '基础',
      difficulty: '初级',
      icon: <FileSpreadsheet className="h-8 w-8" />
    },
    {
      id: 'project-2',
      title: '数据可视化分析',
      description: '使用Matplotlib和Seaborn创建各种图表，展示数据洞察',
      category: '基础',
      difficulty: '初级',
      icon: <BarChart3 className="h-8 w-8" />
    },
    {
      id: 'project-3',
      title: '统计分析与假设检验',
      description: '学习描述性统计、概率分布和假设检验方法',
      category: '基础',
      difficulty: '中级',
      icon: <Database className="h-8 w-8" />
    },
    {
      id: 'project-4',
      title: '线性回归模型',
      description: '构建线性回归模型，进行预测和评估',
      category: '进阶',
      difficulty: '中级',
      icon: <Brain className="h-8 w-8" />
    },
    {
      id: 'project-5',
      title: '分类算法应用',
      description: '使用决策树、随机森林和SVM进行分类任务',
      category: '进阶',
      difficulty: '中级',
      icon: <Brain className="h-8 w-8" />
    },
    {
      id: 'project-6',
      title: '聚类分析',
      description: '使用K-Means等算法进行数据聚类和模式发现',
      category: '进阶',
      difficulty: '高级',
      icon: <Brain className="h-8 w-8" />
    },
    {
      id: 'project-7',
      title: '特征工程',
      description: '学习如何创建、选择和转换特征，提升模型性能',
      category: '进阶',
      difficulty: '高级',
      icon: <Code className="h-8 w-8" />
    },
    {
      id: 'project-8',
      title: '时间序列分析',
      description: '分析时间序列数据，进行趋势识别和预测',
      category: '高级',
      difficulty: '高级',
      icon: <BarChart3 className="h-8 w-8" />
    },
    {
      id: 'project-9',
      title: '模型调优与评估',
      description: '学习交叉验证、超参数调优和模型评估方法',
      category: '高级',
      difficulty: '高级',
      icon: <Brain className="h-8 w-8" />
    },
    {
      id: 'project-10',
      title: '综合项目实战',
      description: '结合多个技术，完成一个完整的数据分析项目',
      category: '高级',
      difficulty: '高级',
      icon: <Code className="h-8 w-8" />
    }
  ];

  const filteredProjects = activeTab === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeTab);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-blue-900">
          项目实战
        </h1>

        {/* 项目分类标签 */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            className={`px-4 py-2 rounded-full ${activeTab === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
            onClick={() => setActiveTab('all')}
          >
            全部项目
          </button>
          <button
            className={`px-4 py-2 rounded-full ${activeTab === '基础' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
            onClick={() => setActiveTab('基础')}
          >
            基础项目
          </button>
          <button
            className={`px-4 py-2 rounded-full ${activeTab === '进阶' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
            onClick={() => setActiveTab('进阶')}
          >
            进阶项目
          </button>
          <button
            className={`px-4 py-2 rounded-full ${activeTab === '高级' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
            onClick={() => setActiveTab('高级')}
          >
            高级项目
          </button>
        </div>

        {/* 项目列表 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map(project => (
            <Link 
              key={project.id} 
              to={`/projects/${project.id}`}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="h-48 bg-blue-100 flex items-center justify-center">
                <div className="text-blue-700">
                  {project.icon}
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                    {project.category}
                  </span>
                  <span className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded">
                    {project.difficulty}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-blue-900">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {project.description}
                </p>
                <div className="flex justify-end">
                  <button className="flex items-center gap-1 text-blue-700 hover:text-blue-900 font-medium">
                    开始学习
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
