import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Book, Video, FileText, ChevronDown, ChevronRight, Star, PlayCircle } from 'lucide-react';

const CourseDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const course = {
    id: parseInt(id || '1'),
    title: 'Python基础入门',
    description: '本课程旨在帮助商务数据分析专业的学生掌握Python编程语言的基础知识，为后续的数据分析课程打下坚实的基础。课程内容包括Python语法、数据类型、控制流、函数、模块等核心概念，并通过大量的实例和练习帮助学生巩固所学知识。',
    instructor: '张老师',
    instructorTitle: '数据科学讲师',
    instructorBio: '拥有5年Python教学经验，曾在多家知名企业担任数据分析师，擅长Python数据分析和机器学习。',
    category: '编程基础',
    difficulty: '初级',
    rating: 4.8,
    enrolled: 1200,
    price: 0,
    duration: '10小时',
    lessons: [
      {
        id: 1,
        title: '课程介绍',
        duration: '30分钟',
        type: 'video',
        content: '课程概述和学习目标'
      },
      {
        id: 2,
        title: 'Python环境搭建',
        duration: '45分钟',
        type: 'video',
        content: '安装Python和开发环境'
      },
      {
        id: 3,
        title: 'Python基础语法',
        duration: '60分钟',
        type: 'video',
        content: '变量、数据类型、运算符'
      },
      {
        id: 4,
        title: '控制流',
        duration: '60分钟',
        type: 'video',
        content: '条件语句和循环'
      },
      {
        id: 5,
        title: '函数',
        duration: '45分钟',
        type: 'video',
        content: '函数定义和调用'
      },
      {
        id: 6,
        title: '模块和包',
        duration: '45分钟',
        type: 'video',
        content: '导入和使用模块'
      },
      {
        id: 7,
        title: '实践练习',
        duration: '90分钟',
        type: 'exercise',
        content: '综合练习和项目'
      },
      {
        id: 8,
        title: '课程评估',
        duration: '60分钟',
        type: 'assessment',
        content: '期末考试'
      }
    ],
    requirements: [
      '基本的计算机操作能力',
      '对编程有兴趣',
      '不需要 prior 编程经验'
    ],
    whatYouWillLearn: [
      '掌握Python基础语法',
      '理解数据类型和控制流',
      '学会使用函数和模块',
      '能够编写简单的Python程序',
      '为后续数据分析课程打下基础'
    ]
  };

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Course Content */}
          <div className="lg:w-2/3">
            {/* Course Header */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden mb-8">
              <div className="h-64 bg-blue-200 flex items-center justify-center">
                <PlayCircle className="h-20 w-20 text-blue-700" />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded mr-2">
                      {course.category}
                    </span>
                    <span className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded">
                      {course.difficulty}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                    <span className="ml-1 text-gray-700">{course.rating}</span>
                    <span className="ml-2 text-gray-500 text-sm">({course.enrolled} 人已报名)</span>
                  </div>
                </div>
                <h1 className="text-3xl font-bold mb-4 text-blue-900">
                  {course.title}
                </h1>
                <p className="text-gray-600 mb-6">
                  {course.description}
                </p>
                <div className="flex flex-wrap gap-4 mb-6">
                  <div className="flex items-center">
                    <Video className="h-5 w-5 text-blue-700 mr-2" />
                    <span className="text-gray-700">{course.duration}</span>
                  </div>
                  <div className="flex items-center">
                    <Book className="h-5 w-5 text-blue-700 mr-2" />
                    <span className="text-gray-700">{course.lessons.length} 章节</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Course Curriculum */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h2 className="text-2xl font-bold mb-4 text-blue-900">
                课程大纲
              </h2>
              <div className="space-y-4">
                {course.lessons.map((lesson, index) => (
                  <div key={lesson.id} className="border border-gray-200 rounded-lg">
                    <div 
                      className="flex justify-between items-center p-4 cursor-pointer hover:bg-gray-50"
                      onClick={() => toggleSection(`lesson-${lesson.id}`)}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-medium">
                          {index + 1}
                        </div>
                        <div>
                          <h3 className="font-medium text-blue-900">{lesson.title}</h3>
                          <div className="flex items-center gap-2 text-sm text-gray-500">
                            <span>{lesson.duration}</span>
                            <span>
                              {lesson.type === 'video' && '视频'}
                              {lesson.type === 'exercise' && '练习'}
                              {lesson.type === 'assessment' && '测评'}
                            </span>
                          </div>
                        </div>
                      </div>
                      {expandedSection === `lesson-${lesson.id}` ? 
                        <ChevronDown className="h-5 w-5 text-gray-500" /> : 
                        <ChevronRight className="h-5 w-5 text-gray-500" />
                      }
                    </div>
                    {expandedSection === `lesson-${lesson.id}` && (
                      <div className="p-4 border-t border-gray-200 bg-gray-50">
                        <p className="text-gray-600">{lesson.content}</p>
                        <Link 
                          to={`/learning/${course.id}/${lesson.id}`}
                          className="mt-4 inline-block bg-blue-700 hover:bg-blue-800 text-white font-medium px-4 py-2 rounded-lg transition-colors"
                        >
                          开始学习
                        </Link>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* What You Will Learn */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h2 className="text-2xl font-bold mb-4 text-blue-900">
                你将学到
              </h2>
              <ul className="space-y-2">
                {course.whatYouWillLearn.map((item, index) => (
                  <li key={index} className="flex items-center">
                    <div className="w-5 h-5 bg-green-100 text-green-700 rounded-full flex items-center justify-center mr-3">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Requirements */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold mb-4 text-blue-900">
                课程要求
              </h2>
              <ul className="space-y-2">
                {course.requirements.map((item, index) => (
                  <li key={index} className="flex items-center">
                    <div className="w-5 h-5 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center mr-3">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:w-1/3">
            {/* Instructor Info */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h2 className="text-xl font-bold mb-4 text-blue-900">
                讲师信息
              </h2>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-blue-200 rounded-full flex items-center justify-center">
                  <span className="text-blue-700 font-bold text-xl">张</span>
                </div>
                <div>
                  <h3 className="font-semibold text-blue-900">{course.instructor}</h3>
                  <p className="text-gray-600 text-sm">{course.instructorTitle}</p>
                </div>
              </div>
              <p className="text-gray-600 text-sm">
                {course.instructorBio}
              </p>
            </div>

            {/* Course Price */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <div className="text-center mb-6">
                <div className="text-4xl font-bold text-blue-900 mb-2">
                  {course.price === 0 ? '免费' : `¥${course.price}`}
                </div>
                <p className="text-gray-600">
                  一次性付费，终身访问
                </p>
              </div>
              <Link 
                to={`/learning/${course.id}/1`}
                className="block w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg transition-colors text-center"
              >
                立即开始学习
              </Link>
              <div className="mt-4 text-center text-sm text-gray-500">
                30天退款保证
              </div>
            </div>

            {/* Course Stats */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold mb-4 text-blue-900">
                课程统计
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">总时长</span>
                  <span className="font-medium text-blue-900">{course.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">章节数</span>
                  <span className="font-medium text-blue-900">{course.lessons.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">报名人数</span>
                  <span className="font-medium text-blue-900">{course.enrolled}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">评分</span>
                  <span className="font-medium text-blue-900">{course.rating} / 5</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;