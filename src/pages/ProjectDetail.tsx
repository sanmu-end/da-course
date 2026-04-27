import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Code, FileText, Calendar, Users, CheckCircle, Upload, Play, Download, Save, RefreshCw, Clipboard, ChevronDown, ChevronRight } from 'lucide-react';
import Editor from '@monaco-editor/react';
import { runPythonCode } from '../utils/pyodide';
import { saveProjectProgress, getProjectProgress } from '../utils/localStorage';
import { projects } from '../projectsData';

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  
  // 状态变量
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showCsvData, setShowCsvData] = useState(false);
  const [copied, setCopied] = useState(false);
  
  // 获取当前项目
  const currentProject = projects.find(p => p.id === id) || projects[0];
  
  // 加载项目进度
  useEffect(() => {
    const progress = getProjectProgress(id || 'project-1');
    if (progress.code) {
      setCode(progress.code);
    } else {
      setCode(currentProject.codeTemplate);
    }
  }, [id, currentProject.codeTemplate]);
  
  // 复制CSV数据
  const handleCopyCsv = () => {
    if (currentProject.csvData) {
      navigator.clipboard.writeText(currentProject.csvData);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };
  
  // 运行代码
  const handleRunCode = async () => {
    setLoading(true);
    setError('');
    try {
      const result = await runPythonCode(code, currentProject.csvData);
      if (result.success) {
        setOutput(result.result || '代码执行成功');
      } else {
        setError(result.error || '代码执行失败');
        setOutput('');
      }
    } catch (err) {
      setError('执行过程中发生错误');
      setOutput('');
    } finally {
      setLoading(false);
    }
  };
  
  // 保存代码
  const handleSaveCode = () => {
    saveProjectProgress(id || 'project-1', { code, completed: true });
    alert('代码已保存');
  };
  
  // 重置代码
  const handleResetCode = () => {
    setCode(currentProject.codeTemplate);
  };

  // 项目详情数据
  const project = {
    id: currentProject.id,
    title: currentProject.title,
    description: currentProject.description,
    category: currentProject.category,
    difficulty: currentProject.difficulty,
    requiredSkills: ['Python', 'Pandas', 'Matplotlib', 'NumPy', 'Scikit-learn'],
    completedCount: 120,
    duration: '1周',
    objectives: [
      `掌握${currentProject.title}的核心概念和方法`,
      '使用Python进行数据处理和分析',
      '学习相关库的使用方法',
      '完成实际项目练习',
      '撰写分析报告'
    ],
    requirements: [
      '完成所有代码练习',
      '确保代码能够正常运行',
      '理解代码的逻辑和原理',
      '在截止日期前提交'
    ],
    submission: {
      method: '在线提交',
      deadline: '2026-04-30',
      format: 'Python代码',
      instructions: '在下方代码编辑器中完成代码，点击运行按钮检查结果'
    },
    evaluation: {
      criteria: [
        { name: '代码正确性', weight: 40 },
        { name: '代码可读性', weight: 20 },
        { name: '分析深度', weight: 30 },
        { name: '按时提交', weight: 10 }
      ],
      scale: '100分制，60分及格'
    },
    materials: [
      '相关数据集',
      'Python环境搭建指南',
      '相关库文档'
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
            
            {/* CSV Data Display (only for project 1) */}
            {currentProject.csvData && (
              <div className="bg-white rounded-xl shadow-md p-6 mb-8">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold text-blue-900">
                    项目数据
                  </h2>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setShowCsvData(!showCsvData)}
                      className="flex items-center gap-1 bg-blue-100 hover:bg-blue-200 text-blue-800 font-medium py-2 px-4 rounded-lg transition-colors"
                    >
                      {showCsvData ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                      {showCsvData ? '收起数据' : '查看数据'}
                    </button>
                    <button
                      onClick={handleCopyCsv}
                      className="flex items-center gap-1 bg-green-700 hover:bg-green-800 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                    >
                      <Clipboard className="h-4 w-4" />
                      {copied ? '已复制!' : '复制数据'}
                    </button>
                  </div>
                </div>
                
                {showCsvData && (
                  <>
                    <div className="bg-gray-50 rounded-lg p-4 overflow-x-auto">
                      <pre className="font-mono text-sm text-gray-800 whitespace-pre-wrap max-h-96 overflow-y-auto">
                        {currentProject.csvData}
                      </pre>
                    </div>
                    <p className="mt-3 text-gray-600 text-sm">
                      <strong>数据说明：</strong> 这是咖啡店3天的销售数据，包含日期、商品名称、杯型和销售额。
                    </p>
                  </>
                )}
                <p className="mt-2 text-gray-600 text-sm">
                  <strong>使用提示：</strong> 数据已包含在代码模板中，你可以直接运行代码进行分析。
                </p>
              </div>
            )}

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
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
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

            {/* Code Editor */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h2 className="text-2xl font-bold mb-4 text-blue-900">
                代码编辑器
              </h2>
              <div className="flex justify-between items-center mb-4">
                <div className="flex gap-2">
                  <button 
                    onClick={handleRunCode} 
                    disabled={loading}
                    className="flex items-center gap-1 bg-blue-700 hover:bg-blue-800 text-white font-medium py-2 px-4 rounded-lg transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    {loading ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
                    {loading ? '运行中...' : '运行代码'}
                  </button>
                  <button 
                    onClick={handleSaveCode} 
                    className="flex items-center gap-1 bg-green-700 hover:bg-green-800 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                  >
                    <Save className="h-4 w-4" />
                    保存代码
                  </button>
                  <button 
                    onClick={handleResetCode} 
                    className="flex items-center gap-1 bg-gray-700 hover:bg-gray-800 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                  >
                    <RefreshCw className="h-4 w-4" />
                    重置代码
                  </button>
                </div>
              </div>
              <div className="h-96 border border-gray-300 rounded-lg overflow-hidden">
                <Editor
                  height="100%"
                  defaultLanguage="python"
                  value={code}
                  onChange={(value) => setCode(value || '')}
                  options={{
                    minimap: { enabled: true },
                    scrollBeyondLastLine: false,
                    fontSize: 14,
                    tabSize: 4,
                    wordWrap: 'on',
                    lineNumbers: 'on',
                    automaticLayout: true
                  }}
                />
              </div>
            </div>

            {/* Output */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold mb-4 text-blue-900">
                运行结果
              </h2>
              <div className="border border-gray-300 rounded-lg p-4 min-h-48 bg-gray-50 font-mono text-sm">
                {error && (
                  <div className="text-red-600 mb-2">
                    <strong>错误:</strong> {error}
                  </div>
                )}
                {output && (
                  <div className="text-gray-800">
                    {output}
                  </div>
                )}
                {!output && !error && (
                  <div className="text-gray-500">
                    运行代码查看结果...
                  </div>
                )}
              </div>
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