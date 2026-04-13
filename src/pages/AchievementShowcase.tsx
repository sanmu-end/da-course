import { Link } from 'react-router-dom';
import { User, Book, Trophy, Star, Award, CheckCircle, Settings } from 'lucide-react';

const AchievementShowcase = () => {
  const user = {
    name: '张三',
    points: 150
  };

  const achievements = [
    {
      id: 1,
      name: 'Python入门',
      description: '完成Python基础入门课程',
      icon: 'python-icon',
      rarity: '普通',
      earnedAt: '2026-04-08',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Python%20programming%20achievement%20badge%20with%20blue%20background&image_size=square'
    },
    {
      id: 2,
      name: '学习之星',
      description: '连续7天学习',
      icon: 'star-icon',
      rarity: '稀有',
      earnedAt: '2026-04-15',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Star%20achievement%20badge%20with%20yellow%20background&image_size=square'
    }
  ];

  const upcomingAchievements = [
    {
      id: 3,
      name: '数据分析新手',
      description: '完成第一个数据分析项目',
      icon: 'data-icon',
      rarity: '普通',
      progress: 0
    },
    {
      id: 4,
      name: '项目达人',
      description: '完成5个实战项目',
      icon: 'project-icon',
      rarity: '稀有',
      progress: 0
    },
    {
      id: 5,
      name: '代码大师',
      description: '完成100道编程练习',
      icon: 'code-icon',
      rarity: '史诗',
      progress: 10
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-blue-900">
          我的成就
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
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 text-gray-700 hover:text-blue-700"
                  >
                    <Book className="h-5 w-5" />
                    <span>学习记录</span>
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/profile/achievements" 
                    className="flex items-center gap-3 p-2 rounded-lg bg-blue-100 text-blue-900"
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
            {/* User Points */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-blue-900 mb-2">
                    我的积分
                  </h2>
                  <p className="text-gray-600">
                    通过学习课程、完成练习和参与项目获得积分
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-8 w-8 text-yellow-500 fill-yellow-500" />
                  <span className="text-3xl font-bold text-blue-900">{user.points}</span>
                </div>
              </div>
            </div>

            {/* Earned Achievements */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h2 className="text-xl font-bold mb-6 text-blue-900">
                已获得成就
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {achievements.map(achievement => (
                  <div key={achievement.id} className="flex items-start gap-4 p-4 bg-blue-50 rounded-lg">
                    <div className="w-20 h-20 rounded-full overflow-hidden flex items-center justify-center">
                      <img 
                        src={achievement.image} 
                        alt={achievement.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-blue-900">
                          {achievement.name}
                        </h3>
                        <span className={`text-xs font-medium px-2 py-0.5 rounded ${achievement.rarity === '普通' ? 'bg-gray-100 text-gray-800' : achievement.rarity === '稀有' ? 'bg-purple-100 text-purple-800' : 'bg-orange-100 text-orange-800'}`}>
                          {achievement.rarity}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm mb-3">
                        {achievement.description}
                      </p>
                      <div className="flex items-center text-sm text-gray-600">
                        <Award className="h-4 w-4 mr-1 text-green-600" />
                        <span>获得于 {achievement.earnedAt}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Achievements */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold mb-6 text-blue-900">
                待解锁成就
              </h2>
              <div className="space-y-4">
                {upcomingAchievements.map(achievement => (
                  <div key={achievement.id} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                          <Trophy className="h-6 w-6 text-gray-400" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-700 mb-1">
                            {achievement.name}
                          </h3>
                          <p className="text-gray-600 text-sm">
                            {achievement.description}
                          </p>
                        </div>
                      </div>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded ${achievement.rarity === '普通' ? 'bg-gray-100 text-gray-800' : achievement.rarity === '稀有' ? 'bg-purple-100 text-purple-800' : 'bg-orange-100 text-orange-800'}`}>
                        {achievement.rarity}
                      </span>
                    </div>
                    <div className="mb-2">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">进度</span>
                        <span className="font-medium text-blue-900">{achievement.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${achievement.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AchievementShowcase;