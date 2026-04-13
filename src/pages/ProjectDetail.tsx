import { useParams, Link } from 'react-router-dom';
import { Code, FileText, Calendar, Users, CheckCircle, Upload } from 'lucide-react';

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();

  const project = {
    id: parseInt(id || '1'),
    title: '销售数据分析',
    description: '本项目旨在通过分析销售数据，识别销售趋势和客户行为模式，为企业提供数据驱动的业务决策建议。你将使用Python进行数据清洗、分析和可视化，最终生成一份详细的分析报告。',
    category: '商务分析',
    difficulty: '初级',
    requiredSkills: ['Python', 'Pandas', 'Matplotlib'],
    completedCount: 120,
    duration: '1周',
    objectives: [
      '掌握销售数据的清洗和预处理方法',
      '使用Pandas进行数据分析',
      '使用Matplotlib创建数据可视化图表',
      '识别销售趋势和客户行为模式',
      '撰写专业的数据分析报告'
    ],
    requirements: [
      '完成所有分析任务',
      '提交完整的Python代码',
      '生成至少5个数据可视化图表',
      '撰写详细的分析报告',
      '在截止日期前提交'
    ],
    submission: {
      method: '在线提交',
      deadline: '2026-04-30',
      format: 'Python代码 + 分析报告',
      instructions: '将代码和报告打包成ZIP文件，通过本页面上传'
    },
    evaluation: {
      criteria: [
        { name: '数据清洗和预处理', weight: 20 },
        { name: '分析深度和广度', weight: 30 },
        { name: '可视化效果', weight: 20 },
        { name: '报告质量', weight: 20 },
        { name: '代码质量', weight: 10 }
      ],
      scale: '100分制，60分及格'
    },
    materials: [
      '销售数据集',
      'Python环境搭建指南',
      '数据分析模板',
      '报告模板'
    ]
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="lg:w-2/3">
            {/* Project Header */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden mb-8">
              <div className="h-64 bg-blue-200 flex items-center justify-center">
                <Code className="h-20 w-20 text-blue-700" />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded mr-2">
                      {project.category}
                    </span>
                    <span className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded">
                      {project.difficulty}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 text-gray-500 mr-1" />
                    <span className="text-gray-500 text-sm">{project.completedCount} 人已完成</span>
                  </div>
                </div>
                <h1 className="text-3xl font-bold mb-4 text-blue-900">
                  {project.title}
                </h1>
                <p className="text-gray-600 mb-6">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-4 mb-6">
                  <div className="flex items-center">
                    <Calendar className="h-5 w-5 text-blue-700 mr-2" />
                    <span className="text-gray-700">预计时长：{project.duration}</span>
                  </div>
                  <div className="flex items-center">
                    <FileText className="h-5 w-5 text-blue-700 mr-2" />
                    <span className="text-gray-700">所需技能：{project.requiredSkills.join(', ')}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Project Objectives */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h2 className="text-2xl font-bold mb-4 text-blue-900">
                学习目标
              </h2>
              <ul className="space-y-2">
                {project.objectives.map((objective, index) => (
                  <li key={index} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                    <span className="text-gray-700">{objective}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Project Requirements */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h2 className="text-2xl font-bold mb-4 text-blue-900">
                项目要求
              </h2>
              <ul className="space-y-2">
                {project.requirements.map((requirement, index) => (
                  <li key={index} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-blue-600 mr-3" />
                    <span className="text-gray-700">{requirement}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Submission Guidelines */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h2 className="text-2xl font-bold mb-4 text-blue-900">
                提交指南
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-gray-700 mb-2">提交方式</h3>
                  <p className="text-gray-600">{project.submission.method}</p>
                </div>
                <div>
                  <h3 className="font-medium text-gray-700 mb-2">截止日期</h3>
                  <p className="text-gray-600">{project.submission.deadline}</p>
                </div>
                <div>
                  <h3 className="font-medium text-gray-700 mb-2">提交格式</h3>
                  <p className="text-gray-600">{project.submission.format}</p>
                </div>
                <div>
                  <h3 className="font-medium text-gray-700 mb-2">提交说明</h3>
                  <p className="text-gray-600">{project.submission.instructions}</p>
                </div>
              </div>
            </div>

            {/* Evaluation Criteria */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h2 className="text-2xl font-bold mb-4 text-blue-900">
                评分标准
              </h2>
              <div className="space-y-4">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          评分项
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          权重
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {project.evaluation.criteria.map((criterion, index) => (
                        <tr key={index}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                            {criterion.name}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                            {criterion.weight}%
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div>
                  <h3 className="font-medium text-gray-700 mb-2">评分 scale</h3>
                  <p className="text-gray-600">{project.evaluation.scale}</p>
                </div>
              </div>
            </div>

            {/* Project Materials */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold mb-4 text-blue-900">
                项目资料
              </h2>
              <ul className="space-y-2">
                {project.materials.map((material, index) => (
                  <li key={index} className="flex items-center">
                    <FileText className="h-5 w-5 text-blue-600 mr-3" />
                    <span className="text-gray-700">{material}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:w-1/3">
            {/* Project Stats */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h2 className="text-xl font-bold mb-4 text-blue-900">
                项目统计
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">难度等级</span>
                  <span className="font-medium text-blue-900">{project.difficulty}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">预计时长</span>
                  <span className="font-medium text-blue-900">{project.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">已完成人数</span>
                  <span className="font-medium text-blue-900">{project.completedCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">截止日期</span>
                  <span className="font-medium text-blue-900">{project.submission.deadline}</span>
                </div>
              </div>
            </div>

            {/* Required Skills */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h2 className="text-xl font-bold mb-4 text-blue-900">
                所需技能
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.requiredSkills.map((skill, index) => (
                  <span key={index} className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-1 rounded">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Submit Project */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold mb-4 text-blue-900">
                提交项目
              </h2>
              <div className="space-y-4">
                <p className="text-gray-600">
                  完成项目后，点击下方按钮上传你的作品。
                </p>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500 mb-2">点击或拖拽文件到此处</p>
                  <p className="text-gray-400 text-sm">支持 ZIP 文件</p>
                </div>
                <button className="w-full bg-blue-700 hover:bg-blue-800 text-white font-medium py-2 px-4 rounded-lg transition-colors">
                  提交项目
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;