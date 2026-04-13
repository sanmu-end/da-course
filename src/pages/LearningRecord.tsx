import { Link } from 'react-router-dom';
import { User, Book, Video, CheckCircle, Clock, Calendar, Trophy, Settings } from 'lucide-react';

const LearningRecord = () => {
  const courses = [
    {
      id: 1,
      title: 'Python基础入门',
      progress: 100,
      completed: true,
      enrolledDate: '2026-04-01',
      completedDate: '2026-04-08',
      duration: '10小时'
    },
    {
      id: 2,
      title: '数据分析实战',
      progress: 30,
      completed: false,
      enrolledDate: '2026-04-05',
      completedDate: null,
      duration: '15小时'
    },
    {
      id: 3,
      title: '商务数据分析',
      progress: 10,
      completed: false,
      enrolledDate: '2026-04-07',
      completedDate: null,
      duration: '12小时'
    }
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'course',
      action: '完成',
      course: 'Python基础入门',
      date: '2026-04-08 16:45'
    },
    {
      id: 2,
      type: 'lesson',
      action: '完成',
      course: '数据分析实战',
      lesson: '数据处理基础',
      date: '2026-04-07 14:30'
    },
    {
      id: 3,
      type: 'course',
      action: '开始',
      course: '商务数据分析',
      date: '2026-04-07 10:15'
    },
    {
      id: 4,
      type: 'lesson',
      action: '完成',
      course: '数据分析实战',
      lesson: '数据可视化',
      date: '2026-04-06 16:00'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-blue-900">
          学习记录
        </h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-4">
              <h2 className="text-xl font-bold mb-4 text-blue-900">
                快捷导航
              </h2>
              <ul className="space-y-2">
                <li>
                  <Link 
                    to="/profile" 
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 text-gray-700 hover:text-blue-700"
                  >
                    <User className="h-5 w-5" />
                    <span>个人中心</span>
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/profile/learning" 
                    className="flex items-center gap-3 p-2 rounded-lg bg-blue-100 text-blue-900"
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

          {/* Main Content */}
          <div className="lg:w-3/4">
            {/* Course Progress */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h2 className="text-xl font-bold mb-6 text-blue-900">
                课程进度
              </h2>
              <div className="space-y-6">
                {courses.map(course => (
                  <div key={course.id} className="border border-gray-200 rounded-lg overflow-hidden">
                    <div className="p-4">
                      <div className="flex justify-between items-center mb-3">
                        <div>
                          <h3 className="font-medium text-blue-900 mb-1">
                            {course.title}
                          </h3>
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              <span>开始于 {course.enrolledDate}</span>
                            </div>
                            {course.completed && (
                              <div className="flex items-center gap-1">
                                <CheckCircle className="h-4 w-4 text-green-600" />
                                <span>完成于 {course.completedDate}</span>
                              </div>
                            )}
                          </div>
                        </div>
                        <span className="font-medium text-blue-900">
                          {course.progress}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${course.progress}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>总时长: {course.duration}</span>
                        <Link 
                          to={`/courses/${course.id}`}
                          className="text-blue-700 hover:text-blue-900 font-medium"
                        >
                          继续学习
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activities */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold mb-4 text-blue-900">
                最近活动
              </h2>
              <div className="space-y-4">
                {recentActivities.map(activity => (
                  <div key={activity.id} className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${activity.type === 'course' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                      {activity.type === 'course' ? <Book className="h-5 w-5" /> : <Video className="h-5 w-5" />}
                    </div>
                    <div>
                      <h3 className="font-medium text-blue-900">
                        {activity.action} {activity.course}
                        {activity.lesson && ` - ${activity.lesson}`}
                      </h3>
                      <p className="text-gray-600 text-sm">{activity.date}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 text-center">
                <Link 
                  to="#" 
                  className="text-blue-700 hover:text-blue-900 font-medium"
                >
                  查看更多活动
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearningRecord;