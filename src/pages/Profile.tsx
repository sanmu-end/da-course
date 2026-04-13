import { Link } from 'react-router-dom';
import { User, Book, Code, Trophy, Settings, BarChart2, Calendar, Clock, Check } from 'lucide-react';

const Profile = () => {
  const user = {
    name: '张三',
    email: 'zhangsan@example.com',
    role: '普通用户',
    joinDate: '2026-04-01'
  };

  const stats = {
    coursesEnrolled: 3,
    coursesCompleted: 1,
    projectsCompleted: 0,
    achievementsEarned: 1,
    learningHours: 15,
    points: 150
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-blue-900">
          个人中心
        </h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <div className="flex flex-col items-center">
                <div className="w-24 h-24 bg-blue-200 rounded-full flex items-center justify-center mb-4">
                  <User className="h-12 w-12 text-blue-700" />
                </div>
                <h2 className="text-xl font-bold text-blue-900 mb-1">
                  {user.name}
                </h2>
                <p className="text-gray-600 mb-4">
                  {user.email}
                </p>
                <div className="w-full border-t border-gray-200 pt-4">
                  <ul className="space-y-2">
                    <li>
                      <Link 
                        to="/profile/learning" 
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 text-gray-700 hover:text-blue-700"
                      >
                        <Book className="h-5 w-5" />
                        <span>学习记录</span>
                      </Link>
                    </li>
                    <li>
                      <Link 
                        to="/profile/achievements" 
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 text-gray-700 hover:text-blue-700"
                      >
                        <Trophy className="h-5 w-5" />
                        <span>我的成就</span>
                      </Link>
                    </li>
                    <li>
                      <Link 
                        to="/profile/settings" 
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 text-gray-700 hover:text-blue-700"
                      >
                        <Settings className="h-5 w-5" />
                        <span>个人设置</span>
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            {/* Stats Overview */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h2 className="text-xl font-bold mb-6 text-blue-900">
                学习统计
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg text-center">
                  <div className="text-3xl font-bold text-blue-900 mb-1">
                    {stats.coursesEnrolled}
                  </div>
                  <div className="text-gray-600 text-sm">
                    已报名课程
                  </div>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg text-center">
                  <div className="text-3xl font-bold text-blue-900 mb-1">
                    {stats.coursesCompleted}
                  </div>
                  <div className="text-gray-600 text-sm">
                    已完成课程
                  </div>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg text-center">
                  <div className="text-3xl font-bold text-blue-900 mb-1">
                    {stats.projectsCompleted}
                  </div>
                  <div className="text-gray-600 text-sm">
                    已完成项目
                  </div>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg text-center">
                  <div className="text-3xl font-bold text-blue-900 mb-1">
                    {stats.achievementsEarned}
                  </div>
                  <div className="text-gray-600 text-sm">
                    已获得成就
                  </div>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg text-center">
                  <div className="text-3xl font-bold text-blue-900 mb-1">
                    {stats.learningHours}
                  </div>
                  <div className="text-gray-600 text-sm">
                    学习时长(小时)
                  </div>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg text-center">
                  <div className="text-3xl font-bold text-blue-900 mb-1">
                    {stats.points}
                  </div>
                  <div className="text-gray-600 text-sm">
                    积分
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h2 className="text-xl font-bold mb-4 text-blue-900">
                最近活动
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center">
                    <Book className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-medium text-blue-900">开始学习 Python基础入门</h3>
                    <p className="text-gray-600 text-sm">2026-04-05 14:30</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-green-100 text-green-700 rounded-full flex items-center justify-center">
                    <Check className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-medium text-blue-900">完成 Python基础入门 课程</h3>
                    <p className="text-gray-600 text-sm">2026-04-08 16:45</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-yellow-100 text-yellow-700 rounded-full flex items-center justify-center">
                    <Trophy className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-medium text-blue-900">获得 Python入门 成就</h3>
                    <p className="text-gray-600 text-sm">2026-04-08 16:46</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recommended Courses */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold mb-4 text-blue-900">
                推荐课程
              </h2>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                  <div className="w-20 h-20 bg-blue-200 rounded-lg flex items-center justify-center">
                    <Book className="h-8 w-8 text-blue-700" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-blue-900 mb-1">数据分析实战</h3>
                    <p className="text-gray-600 text-sm mb-2">使用Python进行数据分析的实战课程</p>
                    <Link 
                      to="/courses/2" 
                      className="text-blue-700 hover:text-blue-900 text-sm font-medium"
                    >
                      查看详情
                    </Link>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                  <div className="w-20 h-20 bg-blue-200 rounded-lg flex items-center justify-center">
                    <Book className="h-8 w-8 text-blue-700" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-blue-900 mb-1">商务数据分析</h3>
                    <p className="text-gray-600 text-sm mb-2">针对商务场景的数据分析课程</p>
                    <Link 
                      to="/courses/3" 
                      className="text-blue-700 hover:text-blue-900 text-sm font-medium"
                    >
                      查看详情
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;