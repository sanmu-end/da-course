import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Code, Filter, ChevronDown, Star } from 'lucide-react';

const Projects = () => {
  const [difficulty, setDifficulty] = useState('全部');
  const [category, setCategory] = useState('全部');

  const projects = [
    {
      id: 1,
      title: '销售数据分析',
      description: '分析销售数据，识别销售趋势和客户行为模式，提供业务决策建议。',
      category: '商务分析',
      difficulty: '初级',
      requiredSkills: ['Python', 'Pandas', 'Matplotlib'],
      completedCount: 120,
      duration: '1周'
    },
    {
      id: 2,
      title: '客户细分分析',
      description: '使用聚类算法对客户进行细分，制定针对性的营销策略。',
      category: '机器学习',
      difficulty: '中级',
      requiredSkills: ['Python', 'Scikit-learn', 'Pandas'],
      completedCount: 85,
      duration: '2周'
    },
    {
      id: 3,
      title: '库存优化',
      description: '分析库存数据，优化库存水平，减少库存成本。',
      category: '商务分析',
      difficulty: '中级',
      requiredSkills: ['Python', 'Pandas', 'Excel'],
      completedCount: 65,
      duration: '1.5周'
    },
    {
      id: 4,
      title: '市场预测',
      description: '使用时间序列分析预测市场需求，帮助企业制定生产计划。',
      category: '预测分析',
      difficulty: '高级',
      requiredSkills: ['Python', 'Statsmodels', 'Matplotlib'],
      completedCount: 45,
      duration: '2.5周'
    },
    {
      id: 5,
      title: '社交媒体分析',
      description: '分析社交媒体数据，了解品牌影响力和用户 sentiment。',
      category: '文本分析',
      difficulty: '中级',
      requiredSkills: ['Python', 'NLTK', 'Pandas'],
      completedCount: 70,
      duration: '2周'
    },
    {
      id: 6,
      title: '财务报表分析',
      description: '分析企业财务报表，评估企业财务状况和盈利能力。',
      category: '财务分析',
      difficulty: '初级',
      requiredSkills: ['Python', 'Pandas', 'Excel'],
      completedCount: 95,
      duration: '1周'
    }
  ];

  const filteredProjects = projects.filter(project => {
    return (
      (difficulty === '全部' || project.difficulty === difficulty) &&
      (category === '全部' || project.category === category)
    );
  });

  const difficulties = ['全部', '初级', '中级', '高级'];
  const categories = ['全部', '商务分析', '机器学习', '预测分析', '文本分析', '财务分析'];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-blue-900">
          实战项目
        </h1>

        {/* Filters */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-gray-700 mb-2 font-medium">
                项目分类
              </label>
              <select 
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div className="flex-1">
              <label className="block text-gray-700 mb-2 font-medium">
                难度等级
              </label>
              <select 
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
              >
                {difficulties.map(diff => (
                  <option key={diff} value={diff}>{diff}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Project List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map(project => (
            <div key={project.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-blue-200 flex items-center justify-center">
                <Code className="h-16 w-16 text-blue-700" />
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
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">
                    所需技能：
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.requiredSkills.map((skill, index) => (
                      <span key={index} className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between items-center mb-4">
                  <div className="text-gray-500 text-sm">
                    预计时长：{project.duration}
                  </div>
                  <div className="text-gray-500 text-sm">
                    {project.completedCount} 人已完成
                  </div>
                </div>
                <Link 
                  to={`/projects/${project.id}`} 
                  className="block w-full bg-blue-700 hover:bg-blue-800 text-white font-medium px-4 py-2 rounded-lg transition-colors text-center"
                >
                  查看详情
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;