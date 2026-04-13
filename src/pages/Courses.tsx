import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Book, Filter, ChevronDown, Star } from 'lucide-react';

const Courses = () => {
  const [category, setCategory] = useState('全部');
  const [difficulty, setDifficulty] = useState('全部');

  const courses = [
    {
      id: 1,
      title: 'Python基础入门',
      description: '学习Python编程语言的基础知识，包括语法、数据类型和基本操作。',
      category: '编程基础',
      difficulty: '初级',
      rating: 4.8,
      enrolled: 1200,
      price: 0
    },
    {
      id: 2,
      title: '数据分析实战',
      description: '使用Python进行数据分析的实战课程，包括数据处理、可视化等。',
      category: '数据分析',
      difficulty: '中级',
      rating: 4.9,
      enrolled: 850,
      price: 0
    },
    {
      id: 3,
      title: '商务数据分析',
      description: '针对商务场景的数据分析课程，学习如何从数据中提取商业价值。',
      category: '商务分析',
      difficulty: '中级',
      rating: 4.7,
      enrolled: 620,
      price: 0
    },
    {
      id: 4,
      title: '数据可视化',
      description: '学习使用Matplotlib、Seaborn等库创建美观的数据可视化图表。',
      category: '数据分析',
      difficulty: '初级',
      rating: 4.6,
      enrolled: 480,
      price: 0
    },
    {
      id: 5,
      title: '机器学习入门',
      description: '介绍机器学习的基本概念和算法，使用Python实现简单的机器学习模型。',
      category: '机器学习',
      difficulty: '高级',
      rating: 4.9,
      enrolled: 350,
      price: 0
    },
    {
      id: 6,
      title: 'SQL基础',
      description: '学习SQL语言的基础知识，包括查询、过滤和聚合操作。',
      category: '数据库',
      difficulty: '初级',
      rating: 4.5,
      enrolled: 520,
      price: 0
    }
  ];

  const filteredCourses = courses.filter(course => {
    return (
      (category === '全部' || course.category === category) &&
      (difficulty === '全部' || course.difficulty === difficulty)
    );
  });

  const categories = ['全部', '编程基础', '数据分析', '商务分析', '机器学习', '数据库'];
  const difficulties = ['全部', '初级', '中级', '高级'];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-blue-900">
          课程中心
        </h1>

        {/* Filters */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-gray-700 mb-2 font-medium">
                课程分类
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

        {/* Course List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map(course => (
            <div key={course.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-blue-200 flex items-center justify-center">
                <Book className="h-16 w-16 text-blue-700" />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                    {course.category}
                  </span>
                  <span className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded">
                    {course.difficulty}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-blue-900">
                  {course.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {course.description}
                </p>
                <div className="flex items-center mb-4">
                  <div className="flex items-center mr-4">
                    <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                    <span className="ml-1 text-gray-700">{course.rating}</span>
                  </div>
                  <div className="text-gray-500 text-sm">
                    {course.enrolled} 人已报名
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-orange-500 font-bold">
                    {course.price === 0 ? '免费' : `¥${course.price}`}
                  </span>
                  <Link 
                    to={`/courses/${course.id}`} 
                    className="bg-blue-700 hover:bg-blue-800 text-white font-medium px-4 py-2 rounded-lg transition-colors"
                  >
                    查看详情
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Courses;