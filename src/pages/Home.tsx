import { Link } from 'react-router-dom';
import { Book, Code, Trophy, ChevronRight, PlayCircle } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/2">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                掌握Python数据分析技能
              </h1>
              <p className="text-xl mb-8 text-blue-100">
                专为商务数据分析与应用专业的学生设计，提供系统化的学习路径和实战项目。
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/courses" className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2">
                  <Book className="h-5 w-5" />
                  浏览课程
                </Link>
                <Link to="/projects" className="bg-white hover:bg-gray-100 text-blue-900 font-bold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2">
                  <Code className="h-5 w-5" />
                  实战项目
                </Link>
              </div>
            </div>
            <div className="md:w-1/2">
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl shadow-2xl">
                <div className="aspect-video bg-blue-800/50 rounded-lg flex items-center justify-center">
                  <PlayCircle className="h-16 w-16 text-white/80 hover:text-white transition-colors cursor-pointer" />
                </div>
                <p className="mt-4 text-center text-blue-100">
                  观看平台介绍视频
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Path */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-blue-900">
            学习路径
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 text-blue-900 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Code className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-900">Python基础</h3>
              <p className="text-gray-600 mb-4">
                掌握Python编程语言的基础知识，包括语法、数据类型和基本操作。
              </p>
              <Link to="/courses" className="text-blue-700 hover:text-blue-900 font-medium flex items-center gap-1">
                开始学习
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 text-blue-900 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Book className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-900">数据分析</h3>
              <p className="text-gray-600 mb-4">
                学习使用NumPy、Pandas等库进行数据处理和分析。
              </p>
              <Link to="/courses" className="text-blue-700 hover:text-blue-900 font-medium flex items-center gap-1">
                开始学习
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 text-blue-900 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Trophy className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-900">实战项目</h3>
              <p className="text-gray-600 mb-4">
                通过实际项目应用所学知识，提升数据分析能力。
              </p>
              <Link to="/projects" className="text-blue-700 hover:text-blue-900 font-medium flex items-center gap-1">
                开始项目
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-blue-900">
              推荐课程
            </h2>
            <Link to="/courses" className="text-blue-700 hover:text-blue-900 font-medium flex items-center gap-1">
              查看全部
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-blue-200 flex items-center justify-center">
                <Code className="h-16 w-16 text-blue-700" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-blue-900">Python基础入门</h3>
                <p className="text-gray-600 mb-4">
                  学习Python编程语言的基础知识，包括语法、数据类型和基本操作。
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-orange-500 font-bold">免费</span>
                  <Link to="/courses/1" className="text-blue-700 hover:text-blue-900 font-medium">
                    查看详情
                  </Link>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-blue-200 flex items-center justify-center">
                <Book className="h-16 w-16 text-blue-700" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-blue-900">数据分析实战</h3>
                <p className="text-gray-600 mb-4">
                  使用Python进行数据分析的实战课程，包括数据处理、可视化等。
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-orange-500 font-bold">免费</span>
                  <Link to="/courses/2" className="text-blue-700 hover:text-blue-900 font-medium">
                    查看详情
                  </Link>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-blue-200 flex items-center justify-center">
                <Trophy className="h-16 w-16 text-blue-700" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-blue-900">商务数据分析</h3>
                <p className="text-gray-600 mb-4">
                  针对商务场景的数据分析课程，学习如何从数据中提取商业价值。
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-orange-500 font-bold">免费</span>
                  <Link to="/courses/3" className="text-blue-700 hover:text-blue-900 font-medium">
                    查看详情
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Preview */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-blue-900">
              成就系统
            </h2>
            <Link to="/achievements" className="text-blue-700 hover:text-blue-900 font-medium flex items-center gap-1">
              查看全部
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg text-center">
              <div className="bg-blue-100 text-blue-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2">
                <Code className="h-8 w-8" />
              </div>
              <p className="font-medium text-blue-900">Python入门</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg text-center">
              <div className="bg-blue-100 text-blue-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2">
                <Book className="h-8 w-8" />
              </div>
              <p className="font-medium text-blue-900">数据分析新手</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg text-center">
              <div className="bg-blue-100 text-blue-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2">
                <Trophy className="h-8 w-8" />
              </div>
              <p className="font-medium text-blue-900">项目达人</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg text-center">
              <div className="bg-blue-100 text-blue-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2">
                <Trophy className="h-8 w-8" />
              </div>
              <p className="font-medium text-blue-900">学习之星</p>
            </div>
          </div>
        </div>
      </section>


    </div>
  );
};

export default Home;