import { Link } from 'react-router-dom';
import { Code, Book, Trophy, Users, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="text-2xl font-bold flex items-center gap-2 mb-4">
              <Code className="h-6 w-6" />
              <span>Python数据分析学习平台</span>
            </div>
            <p className="text-blue-200">
              专为商务数据分析与应用专业的学生设计，提供系统化的数据分析课程体系。
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">快速链接</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-orange-300 transition-colors">首页</Link></li>
              <li><Link to="/courses" className="hover:text-orange-300 transition-colors">课程中心</Link></li>
              <li><Link to="/projects" className="hover:text-orange-300 transition-colors">实战项目</Link></li>
              <li><Link to="/achievements" className="hover:text-orange-300 transition-colors">成就系统</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">联系我们</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>contact@example.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>123-456-7890</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>北京市海淀区</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">关于我们</h3>
            <p className="text-blue-200">
              我们致力于为商务数据分析专业的学生提供高质量的在线教育资源，帮助他们掌握Python数据分析技能。
            </p>
          </div>
        </div>
        
        <div className="border-t border-blue-800 mt-8 pt-8 text-center">
          <p>© 2026 Python数据分析学习平台. 保留所有权利.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;