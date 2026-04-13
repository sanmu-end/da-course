import { useState } from 'react';
import { Trophy, Star, Award, ChevronDown, ChevronRight } from 'lucide-react';

const Achievements = () => {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const achievements = [
    {
      id: 1,
      name: 'Python入门',
      description: '完成Python基础入门课程',
      icon: 'python-icon',
      category: '课程完成',
      rarity: '普通',
      progress: 100,
      earned: true
    },
    {
      id: 2,
      name: '数据分析新手',
      description: '完成第一个数据分析项目',
      icon: 'data-icon',
      category: '项目完成',
      rarity: '普通',
      progress: 0,
      earned: false
    },
    {
      id: 3,
      name: '学习之星',
      description: '连续7天学习',
      icon: 'star-icon',
      category: '学习习惯',
      rarity: '稀有',
      progress: 30,
      earned: false
    },
    {
      id: 4,
      name: '项目达人',
      description: '完成5个实战项目',
      icon: 'project-icon',
      category: '项目完成',
      rarity: '稀有',
      progress: 0,
      earned: false
    },
    {
      id: 5,
      name: '代码大师',
      description: '完成100道编程练习',
      icon: 'code-icon',
      category: '练习完成',
      rarity: '史诗',
      progress: 10,
      earned: false
    },
    {
      id: 6,
      name: '数据可视化专家',
      description: '完成数据可视化课程',
      icon: 'visual-icon',
      category: '课程完成',
      rarity: '普通',
      progress: 0,
      earned: false
    }
  ];

  const categories = ['课程完成', '项目完成', '学习习惯', '练习完成'];
  const userPoints = 150;

  const toggleCategory = (category: string) => {
    setExpandedCategory(expandedCategory === category ? null : category);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-blue-900">
          成就系统
        </h1>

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
              <span className="text-3xl font-bold text-blue-900">{userPoints}</span>
            </div>
          </div>
        </div>

        {/* Achievements by Category */}
        <div className="space-y-6">
          {categories.map(category => (
            <div key={category} className="bg-white rounded-xl shadow-md overflow-hidden">
              <div 
                className="flex justify-between items-center p-6 cursor-pointer hover:bg-gray-50"
                onClick={() => toggleCategory(category)}
              >
                <h2 className="text-xl font-bold text-blue-900">
                  {category}
                </h2>
                {expandedCategory === category ? 
                  <ChevronDown className="h-5 w-5 text-gray-500" /> : 
                  <ChevronRight className="h-5 w-5 text-gray-500" />
                }
              </div>
              {expandedCategory === category && (
                <div className="p-6 border-t border-gray-200">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {achievements
                      .filter(achievement => achievement.category === category)
                      .map(achievement => (
                        <div key={achievement.id} className={`p-4 rounded-lg ${achievement.earned ? 'bg-blue-50' : 'bg-gray-50'}`}>
                          <div className="flex items-start gap-4">
                            <div className={`w-16 h-16 rounded-full flex items-center justify-center ${achievement.earned ? 'bg-blue-100 text-blue-700' : 'bg-gray-200 text-gray-400'}`}>
                              <Trophy className="h-8 w-8" />
                            </div>
                            <div className="flex-1">
                              <div className="flex justify-between items-start mb-2">
                                <h3 className={`font-semibold ${achievement.earned ? 'text-blue-900' : 'text-gray-600'}`}>
                                  {achievement.name}
                                </h3>
                                <span className={`text-xs font-medium px-2 py-0.5 rounded ${achievement.rarity === '普通' ? 'bg-gray-100 text-gray-800' : achievement.rarity === '稀有' ? 'bg-purple-100 text-purple-800' : 'bg-orange-100 text-orange-800'}`}>
                                  {achievement.rarity}
                                </span>
                              </div>
                              <p className="text-gray-600 text-sm mb-3">
                                {achievement.description}
                              </p>
                              {!achievement.earned && (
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
                              )}
                              {achievement.earned && (
                                <div className="flex items-center text-green-600 text-sm">
                                  <Award className="h-4 w-4 mr-1" />
                                  <span>已获得</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      ))
                    }
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Achievement Stats */}
        <div className="bg-white rounded-xl shadow-md p-6 mt-8">
          <h2 className="text-xl font-bold mb-4 text-blue-900">
            成就统计
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-900 mb-1">
                {achievements.filter(a => a.earned).length}
              </div>
              <div className="text-gray-600 text-sm">
                已获得成就
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-900 mb-1">
                {achievements.length}
              </div>
              <div className="text-gray-600 text-sm">
                总成就数
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-900 mb-1">
                {userPoints}
              </div>
              <div className="text-gray-600 text-sm">
                总积分
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-900 mb-1">
                {Math.round(achievements.filter(a => a.earned).length / achievements.length * 100)}
              </div>
              <div className="text-gray-600 text-sm">
                完成率
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Achievements;