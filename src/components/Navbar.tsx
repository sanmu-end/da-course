import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Search, User, Book, Code, Trophy, UserPlus, LogIn, Layers, BookOpen } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold flex items-center gap-2">
            <Code className="h-8 w-8" />
            <span>Python数据分析学习平台</span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="hover:text-orange-300 transition-colors">首页</Link>
            <Link to="/knowledge-framework" className="hover:text-orange-300 transition-colors flex items-center gap-1">
              <Layers className="h-4 w-4" />
              知识框架
            </Link>
            <Link to="/course-system" className="hover:text-orange-300 transition-colors flex items-center gap-1">
              <BookOpen className="h-4 w-4" />
              课程体系
            </Link>
            <Link to="/courses" className="hover:text-orange-300 transition-colors">课程中心</Link>
            <Link to="/projects" className="hover:text-orange-300 transition-colors">实战项目</Link>
            <Link to="/achievements" className="hover:text-orange-300 transition-colors">成就系统</Link>
            <Link to="/profile" className="hover:text-orange-300 transition-colors flex items-center gap-1">
              <User className="h-4 w-4" />
              个人中心
            </Link>
            <Link to="/login" className="hover:text-orange-300 transition-colors flex items-center gap-1">
              <LogIn className="h-4 w-4" />
              登录
            </Link>
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        
        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 flex flex-col space-y-3">
            <Link to="/" className="hover:text-orange-300 transition-colors py-2">首页</Link>
            <Link to="/knowledge-framework" className="hover:text-orange-300 transition-colors py-2 flex items-center gap-1">
              <Layers className="h-4 w-4" />
              知识框架
            </Link>
            <Link to="/course-system" className="hover:text-orange-300 transition-colors py-2 flex items-center gap-1">
              <BookOpen className="h-4 w-4" />
              课程体系
            </Link>
            <Link to="/courses" className="hover:text-orange-300 transition-colors py-2">课程中心</Link>
            <Link to="/projects" className="hover:text-orange-300 transition-colors py-2">实战项目</Link>
            <Link to="/achievements" className="hover:text-orange-300 transition-colors py-2">成就系统</Link>
            <Link to="/profile" className="hover:text-orange-300 transition-colors py-2 flex items-center gap-1">
              <User className="h-4 w-4" />
              个人中心
            </Link>
            <Link to="/login" className="hover:text-orange-300 transition-colors py-2 flex items-center gap-1">
              <LogIn className="h-4 w-4" />
              登录
            </Link>
            <Link to="/register" className="hover:text-orange-300 transition-colors py-2 flex items-center gap-1">
              <UserPlus className="h-4 w-4" />
              注册
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;