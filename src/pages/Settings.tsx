import { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Book, Trophy, Settings as SettingsIcon, Save, Mail, Bell, Lock } from 'lucide-react';

const Settings = () => {
  const [formData, setFormData] = useState({
    name: '张三',
    email: 'zhangsan@example.com',
    password: '',
    confirmPassword: ''
  });

  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    courseUpdates: true,
    projectDeadlines: true
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setNotifications(prev => ({ ...prev, [name]: checked }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 处理表单提交
    console.log('Form submitted:', formData);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-blue-900">
          个人设置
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
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 text-gray-700 hover:text-blue-700"
                  >
                    <Trophy className="h-5 w-5" />
                    <span>我的成就</span>
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/profile/settings" 
                    className="flex items-center gap-3 p-2 rounded-lg bg-blue-100 text-blue-900"
                  >
                    <SettingsIcon className="h-5 w-5" />
                    <span>个人设置</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            {/* Account Settings */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h2 className="text-xl font-bold mb-6 text-blue-900">
                账户设置
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">
                    姓名
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">
                    邮箱
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">
                    密码
                  </label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="输入新密码"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">
                    确认密码
                  </label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="确认新密码"
                  />
                </div>
                <div className="flex justify-end">
                  <button 
                    type="submit"
                    className="bg-blue-700 hover:bg-blue-800 text-white font-medium px-6 py-2 rounded-lg transition-colors flex items-center gap-2"
                  >
                    <Save className="h-4 w-4" />
                    保存修改
                  </button>
                </div>
              </form>
            </div>

            {/* Notification Settings */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold mb-6 text-blue-900">
                通知设置
              </h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-blue-700" />
                    <span className="text-gray-700">邮箱通知</span>
                  </div>
                  <input
                    type="checkbox"
                    name="email"
                    checked={notifications.email}
                    onChange={handleCheckboxChange}
                    className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Bell className="h-5 w-5 text-blue-700" />
                    <span className="text-gray-700">推送通知</span>
                  </div>
                  <input
                    type="checkbox"
                    name="push"
                    checked={notifications.push}
                    onChange={handleCheckboxChange}
                    className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Book className="h-5 w-5 text-blue-700" />
                    <span className="text-gray-700">课程更新通知</span>
                  </div>
                  <input
                    type="checkbox"
                    name="courseUpdates"
                    checked={notifications.courseUpdates}
                    onChange={handleCheckboxChange}
                    className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Trophy className="h-5 w-5 text-blue-700" />
                    <span className="text-gray-700">项目截止日期通知</span>
                  </div>
                  <input
                    type="checkbox"
                    name="projectDeadlines"
                    checked={notifications.projectDeadlines}
                    onChange={handleCheckboxChange}
                    className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="mt-6 flex justify-end">
                <button 
                  className="bg-blue-700 hover:bg-blue-800 text-white font-medium px-6 py-2 rounded-lg transition-colors flex items-center gap-2"
                >
                  <Save className="h-4 w-4" />
                  保存设置
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;